'use client';

import { useState, useRef, useEffect } from 'react';

interface Message {
    role: 'user' | 'model';
    text: string;
}

const QUICK_PROMPTS = [
    'Mới bắt đầu nên học khóa nào?',
    'Phân biệt 吗 và 呢 giúp mình',
    'Tư vấn khóa Tiếng Trung Công xưởng',
];

export default function GeminiChatWidget() {
    const [isOpen, setIsOpen] = useState(false);
    const [messages, setMessages] = useState<Message[]>([
        {
            role: 'model',
            text: 'Chào bạn! 👋 Mình là trợ lý AI của Tiếng Trung HSK Việt. Bạn cần hỏi về từ vựng, ngữ pháp hay tư vấn lộ trình học nào?',
        },
    ]);
    const [input, setInput] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const listRef = useRef<HTMLDivElement | null>(null);

    useEffect(() => {
        if (listRef.current) {
            listRef.current.scrollTop = listRef.current.scrollHeight;
        }
    }, [messages, isOpen]);

    const sendMessage = async (textToSend?: string) => {
        const content = (textToSend ?? input).trim();
        if (!content || isLoading) return;

        const nextMessages: Message[] = [...messages, { role: 'user', text: content }];
        setMessages(nextMessages);
        if (!textToSend) setInput('');
        setIsLoading(true);

        try {
            const res = await fetch('/api/chat', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ messages: nextMessages }),
            });
            const data = await res.json();

            if (!res.ok) {
                setMessages(prev => [
                    ...prev,
                    { role: 'model', text: `⚠️ ${data?.error || 'Không thể kết nối trợ lý AI lúc này.'}` },
                ]);
            } else {
                setMessages(prev => [...prev, { role: 'model', text: data.reply }]);
            }
        } catch {
            setMessages(prev => [
                ...prev,
                { role: 'model', text: '⚠️ Lỗi mạng, vui lòng thử lại sau.' },
            ]);
        } finally {
            setIsLoading(false);
        }
    };

    const handleReset = () => {
        setMessages([
            {
                role: 'model',
                text: 'Chào bạn! 👋 Mình là trợ lý AI của Tiếng Trung HSK Việt. Bạn cần hỏi về từ vựng, ngữ pháp hay tư vấn lộ trình học nào?',
            },
        ]);
    };

    return (
        <div className="relative">
            {isOpen && (
                <div className="fixed inset-x-3 sm:inset-x-auto top-16 sm:right-4 z-50 sm:w-96 rounded-2xl sm:rounded-3xl bg-white/95 backdrop-blur-xl border border-[var(--border)] shadow-2xl overflow-hidden flex flex-col max-h-[70vh] sm:max-h-[72vh]">
                    {/* Header */}
                    <div className="px-3.5 py-2.5 bg-gradient-to-r from-[var(--accent)] to-rose-600 text-white flex items-center justify-between">
                        <div className="flex items-center gap-2">
                            <span className="text-base">🐼</span>
                            <div>
                                <div className="font-bold text-xs sm:text-sm leading-tight">Trợ Lý Tiếng Trung AI</div>
                                <div className="text-[10px] sm:text-[11px] text-white/85">Hỏi đáp HSK &amp; Lộ trình học</div>
                            </div>
                        </div>
                        <div className="flex items-center gap-1.5">
                            <button
                                type="button"
                                onClick={handleReset}
                                title="Làm mới hội thoại"
                                className="px-2 py-1 rounded-lg bg-white/15 hover:bg-white/25 text-xs transition"
                            >
                                ↻
                            </button>
                            <button
                                type="button"
                                onClick={() => setIsOpen(false)}
                                title="Đóng"
                                className="px-2 py-1 rounded-lg bg-white/15 hover:bg-white/25 text-xs transition"
                            >
                                ✕
                            </button>
                        </div>
                    </div>

                    {/* Messages */}
                    <div ref={listRef} className="flex-1 overflow-y-auto p-3 space-y-2.5 bg-slate-50/70">
                        {messages.map((msg, idx) => (
                            <div
                                key={idx}
                                className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
                            >
                                <div
                                    className={`max-w-[85%] rounded-2xl px-3.5 py-2.5 text-xs sm:text-sm whitespace-pre-wrap leading-relaxed shadow-xs ${
                                        msg.role === 'user'
                                            ? 'bg-[var(--accent)] text-white rounded-br-sm'
                                            : 'bg-white text-[var(--text)] border border-slate-200 rounded-bl-sm'
                                    }`}
                                >
                                    {msg.text}
                                </div>
                            </div>
                        ))}

                        {isLoading && (
                            <div className="flex justify-start">
                                <div className="bg-white border border-slate-200 rounded-2xl rounded-bl-sm px-3.5 py-2 text-xs text-[var(--muted)] animate-pulse">
                                    Đang suy nghĩ...
                                </div>
                            </div>
                        )}
                    </div>

                    {/* Quick prompts */}
                    {messages.length <= 2 && !isLoading && (
                        <div className="px-3 py-2 bg-white border-t border-slate-100 flex flex-wrap gap-1.5">
                            {QUICK_PROMPTS.map((q, i) => (
                                <button
                                    key={i}
                                    type="button"
                                    onClick={() => sendMessage(q)}
                                    className="text-[11px] px-2.5 py-1 rounded-full bg-slate-100 hover:bg-slate-200 text-[var(--text)] transition"
                                >
                                    {q}
                                </button>
                            ))}
                        </div>
                    )}

                    {/* Input */}
                    <form
                        onSubmit={(e) => {
                            e.preventDefault();
                            sendMessage();
                        }}
                        className="p-2.5 bg-white border-t border-slate-200 flex items-center gap-2"
                    >
                        <input
                            type="text"
                            value={input}
                            onChange={(e) => setInput(e.target.value)}
                            placeholder="Nhập câu hỏi tiếng Trung..."
                            className="flex-1 text-xs sm:text-sm px-3 py-2 rounded-xl border border-slate-200 focus:outline-none focus:border-[var(--accent)] bg-slate-50"
                        />
                        <button
                            type="submit"
                            disabled={isLoading || !input.trim()}
                            className="px-3.5 py-2 rounded-xl bg-[var(--accent)] text-white text-xs sm:text-sm font-semibold disabled:opacity-50 hover:opacity-90 transition"
                        >
                            Gửi
                        </button>
                    </form>
                </div>
            )}

            {/* Toggle button on header */}
            <button
                type="button"
                onClick={() => setIsOpen(prev => !prev)}
                aria-label="Mở trợ lý AI Tiếng Trung"
                className="inline-flex items-center gap-1 px-2.5 sm:px-3 py-1.5 rounded-full bg-gradient-to-r from-[var(--accent)] to-rose-600 text-white text-xs xl:text-[13px] font-bold shadow-sm hover:opacity-90 transition whitespace-nowrap"
            >
                <span>{isOpen ? '✕' : '💬'}</span>
                <span className="hidden sm:inline">{isOpen ? 'Đóng AI' : 'Hỏi AI'}</span>
            </button>
        </div>
    );
}
