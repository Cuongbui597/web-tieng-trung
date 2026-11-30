import { NextRequest, NextResponse } from 'next/server';
import { savePlacementSubmission } from '@/lib/placementSubmissions';
import { sanitizeText } from '@/lib/apiGuards';
import { ensureDbReady, sql } from '@/lib/db';

export async function POST(request: NextRequest) {
    try {
        const body = await request.json();

        const studentName = sanitizeText(body?.studentName, { min: 2, max: 100 });
        const studentPhone = sanitizeText(body?.studentPhone, { min: 8, max: 30 });
        const targetNote = sanitizeText(body?.targetNote, { max: 500 });
        const score = typeof body?.score === 'number' ? body.score : 0;
        const totalQuestions = typeof body?.totalQuestions === 'number' ? body.totalQuestions : 20;
        const hsk1Score = typeof body?.hsk1Score === 'number' ? body.hsk1Score : 0;
        const hsk2Score = typeof body?.hsk2Score === 'number' ? body.hsk2Score : 0;
        const levelTier = body?.levelTier || 'HSK 1';
        const levelTitle = sanitizeText(body?.levelTitle, { max: 120 }) || 'Trình độ sơ cấp';
        const timeSpentSeconds = typeof body?.timeSpentSeconds === 'number' ? body.timeSpentSeconds : 0;
        const answers = Array.isArray(body?.answers) ? body.answers : [];

        if (!studentName) {
            return NextResponse.json(
                { ok: false, error: 'Vui lòng nhập họ và tên của bạn' },
                { status: 400 }
            );
        }

        const cleanPhone = studentPhone.replace(/[\s.-]/g, '');
        if (!cleanPhone || cleanPhone.length < 9) {
            return NextResponse.json(
                { ok: false, error: 'Vui lòng cung cấp số điện thoại hoặc Zalo hợp lệ (tối thiểu 9 số)' },
                { status: 400 }
            );
        }

        // Lưu bài nộp vào kho lưu trữ (PostgreSQL + file fallback)
        const submission = await savePlacementSubmission({
            studentName,
            studentPhone: cleanPhone,
            targetNote,
            score,
            totalQuestions,
            hsk1Score,
            hsk2Score,
            levelTier,
            levelTitle,
            timeSpentSeconds,
            answers,
        });

        // Đồng thời lưu vào bảng contacts của database nếu có Postgres
        try {
            await ensureDbReady();
            const email = `hocvien_${cleanPhone}@tiengtrunghsk.vn`;
            const subject = `[BÀI TEST ĐẦU VÀO] ${studentName} - Điểm: ${score}/${totalQuestions} (${levelTier})`;
            const message = `Thí sinh: ${studentName} | SĐT: ${cleanPhone} | Kết quả: ${score}/${totalQuestions} câu (HSK 1: ${hsk1Score}/15, HSK 2: ${hsk2Score}/5) | Xếp lớp: ${levelTier} (${levelTitle}) | Thời gian làm: ${Math.floor(timeSpentSeconds / 60)}p${timeSpentSeconds % 60}s | Mục tiêu: ${targetNote || 'Chưa ghi'}`;

            await sql`
                insert into contacts (name, email, phone, subject, message)
                values (${studentName}, ${email}, ${cleanPhone}, ${subject}, ${message});
            `;
        } catch (dbErr) {
            // Không làm crash bài thi nếu database chưa cấu hình
            console.warn('[PlacementSubmit] Optional DB sync skipped:', dbErr);
        }

        return NextResponse.json({
            ok: true,
            message: 'Gửi bài kiểm tra thành công! Giáo viên đã nhận được kết quả của bạn.',
            submissionId: submission.id,
        });
    } catch (error) {
        console.error('POST /api/placement-test/submit error:', error);
        return NextResponse.json(
            { ok: false, error: 'Có lỗi xảy ra khi lưu bài thi. Vui lòng thử lại!' },
            { status: 500 }
        );
    }
}
