import { Suspense } from 'react';
import { Metadata } from 'next';
import { SITE_URL } from '@/lib/constants';
import { getBreadcrumbSchema, getWebApplicationSchema, toJsonLd } from '@/lib/schema';
import GameHubClient from './GameHubClient';

export const metadata: Metadata = {
    title: 'Đấu Trường Trò Chơi Tiếng Trung – Từ Vựng & Bậc Thầy Ghép Câu',
    description:
        'Trung tâm game học tiếng Trung tương tác miễn phí: Kho 880+ từ vựng HSK 1–5, New HSK Course 1 (15 bài), Bậc thầy ghép câu công xưởng & đời sống và thử thách Máy bay 5000m.',
    keywords: [
        'game tiếng trung',
        'ghép câu tiếng trung',
        'bậc thầy ghép câu',
        'game từ vựng hsk 1 2 3',
        'học tiếng trung qua trò chơi miễn phí',
        'new hsk course 1',
    ],
    alternates: {
        canonical: `${SITE_URL}/tro-choi`,
    },
    openGraph: {
        title: 'Đấu Trường Trò Chơi Tiếng Trung – Từ Vựng & Bậc Thầy Ghép Câu',
        description:
            'Luyện phản xạ 880+ từ vựng HSK, ghép câu thực chiến và chinh phục thử thách Máy bay 5000m hoàn toàn miễn phí.',
        url: `${SITE_URL}/tro-choi`,
        type: 'website',
        images: [{ url: `${SITE_URL}/og-image.png`, width: 1200, height: 630, alt: 'Game Học Tiếng Trung HSK Việt' }],
    },
};

export default function TroChoiPage() {
    const breadcrumbSchema = getBreadcrumbSchema([
        { name: 'Trang chủ', url: '/' },
        { name: 'Game học tiếng Trung', url: '/tro-choi' },
    ]);

    const appSchema = getWebApplicationSchema({
        url: '/tro-choi',
        name: 'Đấu Trường Trò Chơi Học Tiếng Trung – Từ Vựng & Ghép Câu',
        description:
            'Ứng dụng trò chơi học tiếng Trung miễn phí với hơn 880 từ vựng HSK 1–5, New HSK Course 1 (15 bài), trò chơi Bậc thầy ghép câu và thử thách Máy bay độ cao 5000m.',
        featureList: [
            'Kho 880+ từ vựng HSK 1–5, Công xưởng & New HSK Course 1 (15 bài)',
            'Trò chơi Bậc thầy ghép câu luyện ngữ pháp câu chữ 把, lượng từ và giao tiếp thực chiến',
            'Mini-game Máy bay giải cứu 5000m tăng dần độ khó theo độ cao',
        ],
    });

    return (
        <>
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: toJsonLd(breadcrumbSchema) }} />
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: toJsonLd(appSchema) }} />
            <Suspense
                fallback={
                    <div className="min-h-screen flex items-center justify-center">
                        <div className="animate-spin text-3xl">🎮</div>
                    </div>
                }
            >
                <GameHubClient />
            </Suspense>
        </>
    );
}
