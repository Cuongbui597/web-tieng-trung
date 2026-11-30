import fs from 'fs';
import path from 'path';
import { ensureDbReady, sql } from '@/lib/db';

export interface SubmissionAnswer {
    questionId: number;
    questionPrompt: string;
    sentenceHanzi?: string;
    studentAnswer: string;
    correctAnswer: string;
    isCorrect: boolean;
    topic: string;
}

export interface PlacementSubmission {
    id: string;
    studentName: string;
    studentPhone: string;
    targetNote?: string;
    score: number;
    totalQuestions: number;
    hsk1Score: number;
    hsk2Score: number;
    levelTier: 'HSK 1' | 'HSK 2' | 'HSK 2+';
    levelTitle: string;
    timeSpentSeconds: number;
    submittedAt: string;
    status: 'new' | 'contacted' | 'enrolled';
    answers: SubmissionAnswer[];
}

const DATA_DIR = path.join(process.cwd(), 'src', 'data');
const DATA_FILE = path.join(DATA_DIR, 'placement-submissions.json');

// In-memory cache phòng khi serverless không có database và không ghi được disk
declare global {
    var __inMemoryPlacementSubmissions: PlacementSubmission[] | undefined;
}
if (!globalThis.__inMemoryPlacementSubmissions) {
    globalThis.__inMemoryPlacementSubmissions = [];
}

// Đọc file JSON cục bộ
function getFileSubmissions(): PlacementSubmission[] {
    try {
        if (!fs.existsSync(DATA_FILE)) return [];
        const content = fs.readFileSync(DATA_FILE, 'utf-8');
        return JSON.parse(content || '[]');
    } catch {
        return [];
    }
}

// Ghi file JSON cục bộ an toàn
function saveFileSubmissions(submissions: PlacementSubmission[]): void {
    try {
        if (!fs.existsSync(DATA_DIR)) {
            fs.mkdirSync(DATA_DIR, { recursive: true });
        }
        fs.writeFileSync(DATA_FILE, JSON.stringify(submissions, null, 2), 'utf-8');
    } catch (err) {
        // Trên Vercel môi trường serverless là read-only filesystem
        console.warn('[PlacementSubmissions] File save skipped (read-only environment):', err);
    }
}

// Đảm bảo bảng placement_submissions tồn tại độc lập
async function ensurePlacementTable(): Promise<void> {
    try {
        await sql`
            create table if not exists placement_submissions (
                id text primary key,
                created_at timestamptz not null default now(),
                student_name text not null,
                student_phone text not null,
                target_note text,
                score integer not null default 0,
                total_questions integer not null default 20,
                hsk1_score integer not null default 0,
                hsk2_score integer not null default 0,
                level_tier text not null default 'HSK 1',
                level_title text not null default '',
                time_spent_seconds integer not null default 0,
                status text not null default 'new',
                answers jsonb not null default '[]'::jsonb
            );
        `;
    } catch (err) {
        console.warn('[PlacementSubmissions] ensurePlacementTable error:', err);
    }
}

// Lấy danh sách bài nộp
export async function getPlacementSubmissions(): Promise<PlacementSubmission[]> {
    let dbSubmissions: PlacementSubmission[] = [];

    // 1. Lấy từ bảng placement_submissions trong PostgreSQL
    try {
        await ensureDbReady();
        await ensurePlacementTable();

        const res = await sql`
            select id,
                   created_at as "submittedAt",
                   student_name as "studentName",
                   student_phone as "studentPhone",
                   target_note as "targetNote",
                   score,
                   total_questions as "totalQuestions",
                   hsk1_score as "hsk1Score",
                   hsk2_score as "hsk2Score",
                   level_tier as "levelTier",
                   level_title as "levelTitle",
                   time_spent_seconds as "timeSpentSeconds",
                   status,
                   answers
            from placement_submissions
            order by created_at desc;
        `;

        if (res?.rows) {
            dbSubmissions = res.rows.map((r: any) => ({
                id: String(r.id),
                studentName: String(r.studentName || ''),
                studentPhone: String(r.studentPhone || ''),
                targetNote: r.targetNote || '',
                score: Number(r.score || 0),
                totalQuestions: Number(r.totalQuestions || 20),
                hsk1Score: Number(r.hsk1Score || 0),
                hsk2Score: Number(r.hsk2Score || 0),
                levelTier: r.levelTier || 'HSK 1',
                levelTitle: r.levelTitle || '',
                timeSpentSeconds: Number(r.timeSpentSeconds || 0),
                submittedAt: r.submittedAt instanceof Date ? r.submittedAt.toISOString() : String(r.submittedAt || new Date().toISOString()),
                status: r.status || 'new',
                answers: typeof r.answers === 'string' ? JSON.parse(r.answers || '[]') : (r.answers || []),
            }));
        }
    } catch (dbErr) {
        console.warn('[PlacementSubmissions] DB query placement_submissions skipped:', dbErr);
    }

    // 2. Tự động phục hồi từ bảng contacts nếu có bài test gửi qua contact form trước đó
    try {
        await ensureDbReady();
        const contactsRes = await sql`
            select id, created_at, name, phone, subject, message
            from contacts
            where subject ilike '%[BÀI TEST%' or message ilike '%[KẾT QUẢ TEST%'
            order by created_at desc;
        `;

        if (contactsRes?.rows?.length) {
            const existingPhones = new Set(dbSubmissions.map(s => s.studentPhone));

            for (const c of contactsRes.rows) {
                const cleanPhone = (c.phone || '').replace(/[\s.-]/g, '');
                if (!existingPhones.has(cleanPhone)) {
                    let score = 0;
                    const scoreMatch = (c.subject + ' ' + c.message).match(/(\d+)\s*\/\s*20/);
                    if (scoreMatch) score = parseInt(scoreMatch[1], 10);

                    let levelTier: 'HSK 1' | 'HSK 2' | 'HSK 2+' = 'HSK 1';
                    if (c.subject.includes('HSK 2+') || c.message.includes('HSK 2+')) levelTier = 'HSK 2+';
                    else if (c.subject.includes('HSK 2') || c.message.includes('HSK 2')) levelTier = 'HSK 2';

                    dbSubmissions.push({
                        id: `contact_${c.id}`,
                        studentName: c.name || 'Học viên',
                        studentPhone: cleanPhone,
                        targetNote: c.message || '',
                        score,
                        totalQuestions: 20,
                        hsk1Score: Math.min(score, 15),
                        hsk2Score: Math.max(0, score - 15),
                        levelTier,
                        levelTitle: levelTier === 'HSK 1' ? 'Sơ Cấp' : levelTier === 'HSK 2' ? 'Cơ Bản' : 'Đạt Chuẩn HSK 2',
                        timeSpentSeconds: 0,
                        submittedAt: c.created_at instanceof Date ? c.created_at.toISOString() : String(c.created_at || new Date().toISOString()),
                        status: 'new',
                        answers: [],
                    });
                    existingPhones.add(cleanPhone);
                }
            }
        }
    } catch (recoverErr) {
        console.warn('[PlacementSubmissions] Contact recovery check skipped:', recoverErr);
    }

    // 3. Kết hợp với file JSON cục bộ
    const fileSubmissions = getFileSubmissions();
    const existingIds = new Set(dbSubmissions.map(s => s.id));
    const merged = [...dbSubmissions];

    for (const fs of fileSubmissions) {
        if (!existingIds.has(fs.id)) {
            merged.push(fs);
            existingIds.add(fs.id);
        }
    }

    // 4. Kết hợp với in-memory cache
    if (globalThis.__inMemoryPlacementSubmissions) {
        for (const mem of globalThis.__inMemoryPlacementSubmissions) {
            if (!existingIds.has(mem.id)) {
                merged.push(mem);
                existingIds.add(mem.id);
            }
        }
    }

    return merged.sort(
        (a, b) => new Date(b.submittedAt).getTime() - new Date(a.submittedAt).getTime()
    );
}

// Lưu bài thi mới vào PostgreSQL, file cục bộ và in-memory cache
export async function savePlacementSubmission(
    data: Omit<PlacementSubmission, 'id' | 'submittedAt' | 'status'> & {
        id?: string;
        submittedAt?: string;
        status?: 'new' | 'contacted' | 'enrolled';
    }
): Promise<PlacementSubmission> {
    const id = data.id || `sub_${Date.now()}_${Math.random().toString(36).substring(2, 7)}`;
    const submittedAt = data.submittedAt || new Date().toISOString();
    const status = data.status || 'new';

    const newSubmission: PlacementSubmission = {
        ...data,
        id,
        submittedAt,
        status,
    };

    // 1. Lưu vào In-memory Cache
    if (!globalThis.__inMemoryPlacementSubmissions) {
        globalThis.__inMemoryPlacementSubmissions = [];
    }
    globalThis.__inMemoryPlacementSubmissions.unshift(newSubmission);

    // 2. Lưu vào PostgreSQL
    try {
        await ensureDbReady();
        await ensurePlacementTable();
        await sql`
            insert into placement_submissions (
                id, student_name, student_phone, target_note,
                score, total_questions, hsk1_score, hsk2_score,
                level_tier, level_title, time_spent_seconds, status, answers
            ) values (
                ${id}, ${data.studentName}, ${data.studentPhone}, ${data.targetNote || null},
                ${data.score}, ${data.totalQuestions}, ${data.hsk1Score}, ${data.hsk2Score},
                ${data.levelTier}, ${data.levelTitle}, ${data.timeSpentSeconds}, ${status},
                ${JSON.stringify(data.answers)}
            );
        `;
        console.log(`[PlacementSubmissions] Saved submission ${id} to PostgreSQL`);
    } catch (dbErr) {
        console.warn('[PlacementSubmissions] DB insert error, writing to file fallback:', dbErr);
    }

    // 3. Lưu vào file cục bộ
    try {
        const fileSubs = getFileSubmissions();
        fileSubs.unshift(newSubmission);
        saveFileSubmissions(fileSubs);
    } catch (err) {
        console.warn('[PlacementSubmissions] File save error:', err);
    }

    return newSubmission;
}

// Cập nhật trạng thái bài thi
export async function updatePlacementSubmissionStatus(
    id: string,
    status: 'new' | 'contacted' | 'enrolled'
): Promise<boolean> {
    let updatedInDb = false;

    // Cập nhật memory cache
    if (globalThis.__inMemoryPlacementSubmissions) {
        const idx = globalThis.__inMemoryPlacementSubmissions.findIndex(s => s.id === id);
        if (idx !== -1) globalThis.__inMemoryPlacementSubmissions[idx].status = status;
    }

    try {
        await ensureDbReady();
        await ensurePlacementTable();
        await sql`
            update placement_submissions
            set status = ${status}
            where id = ${id};
        `;
        updatedInDb = true;
    } catch (dbErr) {
        console.warn('[PlacementSubmissions] DB status update skipped:', dbErr);
    }

    const fileSubs = getFileSubmissions();
    const index = fileSubs.findIndex(s => s.id === id);
    if (index !== -1) {
        fileSubs[index].status = status;
        saveFileSubmissions(fileSubs);
        return true;
    }

    return updatedInDb;
}

// Xóa bài thi
export async function deletePlacementSubmission(id: string): Promise<boolean> {
    let deletedInDb = false;

    // Xóa khỏi memory cache
    if (globalThis.__inMemoryPlacementSubmissions) {
        globalThis.__inMemoryPlacementSubmissions = globalThis.__inMemoryPlacementSubmissions.filter(s => s.id !== id);
    }

    try {
        await ensureDbReady();
        await ensurePlacementTable();
        await sql`
            delete from placement_submissions
            where id = ${id};
        `;
        deletedInDb = true;
    } catch (dbErr) {
        console.warn('[PlacementSubmissions] DB delete skipped:', dbErr);
    }

    const fileSubs = getFileSubmissions();
    const filtered = fileSubs.filter(s => s.id !== id);
    if (filtered.length !== fileSubs.length) {
        saveFileSubmissions(filtered);
        return true;
    }

    return deletedInDb;
}
