import fs from 'fs';
import path from 'path';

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

function ensureDataFile(): void {
    try {
        if (!fs.existsSync(DATA_DIR)) {
            fs.mkdirSync(DATA_DIR, { recursive: true });
        }
        if (!fs.existsSync(DATA_FILE)) {
            fs.writeFileSync(DATA_FILE, JSON.stringify([], null, 2), 'utf-8');
        }
    } catch (err) {
        console.error('[PlacementSubmissions] Error ensuring data file:', err);
    }
}

export function getPlacementSubmissions(): PlacementSubmission[] {
    try {
        ensureDataFile();
        const content = fs.readFileSync(DATA_FILE, 'utf-8');
        const submissions: PlacementSubmission[] = JSON.parse(content || '[]');
        // Sắp xếp mới nhất lên đầu
        return submissions.sort(
            (a, b) => new Date(b.submittedAt).getTime() - new Date(a.submittedAt).getTime()
        );
    } catch (err) {
        console.error('[PlacementSubmissions] Error reading submissions:', err);
        return [];
    }
}

export function savePlacementSubmission(
    data: Omit<PlacementSubmission, 'id' | 'submittedAt' | 'status'> & {
        id?: string;
        submittedAt?: string;
        status?: 'new' | 'contacted' | 'enrolled';
    }
): PlacementSubmission {
    ensureDataFile();
    const submissions = getPlacementSubmissions();

    const newSubmission: PlacementSubmission = {
        ...data,
        id: data.id || `sub_${Date.now()}_${Math.random().toString(36).substring(2, 7)}`,
        submittedAt: data.submittedAt || new Date().toISOString(),
        status: data.status || 'new',
    };

    submissions.unshift(newSubmission);

    try {
        fs.writeFileSync(DATA_FILE, JSON.stringify(submissions, null, 2), 'utf-8');
    } catch (err) {
        console.error('[PlacementSubmissions] Error writing submission to file:', err);
    }

    return newSubmission;
}

export function updatePlacementSubmissionStatus(
    id: string,
    status: 'new' | 'contacted' | 'enrolled'
): boolean {
    ensureDataFile();
    const submissions = getPlacementSubmissions();
    const index = submissions.findIndex(s => s.id === id);
    if (index === -1) return false;

    submissions[index].status = status;
    try {
        fs.writeFileSync(DATA_FILE, JSON.stringify(submissions, null, 2), 'utf-8');
        return true;
    } catch (err) {
        console.error('[PlacementSubmissions] Error updating submission:', err);
        return false;
    }
}

export function deletePlacementSubmission(id: string): boolean {
    ensureDataFile();
    const submissions = getPlacementSubmissions();
    const filtered = submissions.filter(s => s.id !== id);
    if (filtered.length === submissions.length) return false;

    try {
        fs.writeFileSync(DATA_FILE, JSON.stringify(filtered, null, 2), 'utf-8');
        return true;
    } catch (err) {
        console.error('[PlacementSubmissions] Error deleting submission:', err);
        return false;
    }
}
