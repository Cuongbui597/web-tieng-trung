import { NextRequest, NextResponse } from 'next/server';

interface ChatMessage {
    role: 'user' | 'model';
    text: string;
}

const SYSTEM_INSTRUCTION = `Bạn là trợ lý AI thân thiện của Trung Tâm Tiếng Trung HSK Việt (tiengtrunghsk.vn).
Nhiệm vụ của bạn:
1. Giải đáp thắc mắc về tiếng Trung: phát âm Pinyin, thanh điệu, từ vựng, ngữ pháp, mẫu câu giao tiếp (ưu tiên HSK 1–3, tiếng Trung công xưởng, văn phòng).
2. Tư vấn lộ trình học phù hợp tại trung tâm:
   - HSK 1 (/khoa-hoc/hsk-1): Cho người mới bắt đầu từ số 0 (150+ từ).
   - HSK 2 (/khoa-hoc/hsk-2): Cơ bản (300+ từ).
   - HSK 3 (/khoa-hoc/hsk-3): Trung cấp (600+ từ).
   - Giao tiếp Công xưởng (/khoa-hoc/cong-xuong): Nhà máy, sản xuất, QC.
   - Giao tiếp Công ty (/khoa-hoc/cong-ty): Văn phòng, email, đàm phán.
3. Gợi ý học viên tự luyện miễn phí trên web: Test đầu vào (/kiem-tra-trinh-do), Luyện nói Shadowing (/luyen-noi), Game từ vựng (/tro-choi).
Trả lời ngắn gọn, rõ ràng, dễ hiểu bằng tiếng Việt (kèm chữ Hán + Pinyin khi giải thích tiếng Trung).`;

export async function POST(req: NextRequest) {
    try {
        const apiKey = process.env.GEMINI_API_KEY;
        if (!apiKey) {
            return NextResponse.json(
                { error: 'Chưa cấu hình GEMINI_API_KEY trên server.' },
                { status: 500 }
            );
        }

        const body = await req.json();
        const messages: ChatMessage[] = Array.isArray(body?.messages) ? body.messages : [];

        if (messages.length === 0) {
            return NextResponse.json(
                { error: 'Tin nhắn không được để trống.' },
                { status: 400 }
            );
        }

        const recentMessages = messages.slice(-10).map((m) => ({
            role: m.role === 'model' ? 'model' : 'user',
            parts: [{ text: String(m.text || '').slice(0, 1000) }],
        }));

        const response = await fetch(
            `https://generativelanguage.googleapis.com/v1beta/models/gemini-3.5-flash-lite:generateContent?key=${encodeURIComponent(apiKey)}`,
            {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    system_instruction: {
                        parts: [{ text: SYSTEM_INSTRUCTION }],
                    },
                    contents: recentMessages,
                    generationConfig: {
                        temperature: 0.7,
                        maxOutputTokens: 600,
                    },
                }),
            }
        );

        const data = await response.json();

        if (!response.ok) {
            const errMsg = data?.error?.message || 'Lỗi kết nối Gemini API.';
            return NextResponse.json({ error: errMsg }, { status: response.status });
        }

        const reply =
            data?.candidates?.[0]?.content?.parts?.[0]?.text ||
            'Xin lỗi, mình chưa thể trả lời lúc này. Bạn thử hỏi lại nhé!';

        return NextResponse.json({ reply });
    } catch {
        return NextResponse.json(
            { error: 'Có lỗi xảy ra khi xử lý yêu cầu.' },
            { status: 500 }
        );
    }
}
