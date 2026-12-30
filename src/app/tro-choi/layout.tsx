import { ReactNode } from 'react';
import type { Metadata, Viewport } from 'next';

export const viewport: Viewport = {
    width: 'device-width',
    initialScale: 1,
    viewportFit: 'cover',
    interactiveWidget: 'resizes-content',
};

export const metadata: Metadata = {
    title: 'Đấu Trường Trò Chơi Tiếng Trung – Từ Vựng & Ghép Câu',
    description:
        'Ứng dụng học tiếng Trung tương tác miễn phí: Game từ vựng 880+ từ, Máy bay giải cứu 5000m và Bậc thầy ghép câu thực chiến (HSK 1–5, New HSK 15 bài, Công xưởng).',
};

export default function GameLayout({ children }: { children: ReactNode }) {
    return (
        <div className="min-h-dvh flex flex-col bg-slate-50 text-slate-900 overscroll-none touch-manipulation antialiased selection:bg-rose-500 selection:text-white">
            {children}
        </div>
    );
}
