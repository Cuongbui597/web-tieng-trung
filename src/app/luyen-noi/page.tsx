import { Metadata } from 'next';
import { SITE_URL } from '@/lib/constants';
import { getBreadcrumbSchema, getWebApplicationSchema, toJsonLd } from '@/lib/schema';
import SpeakingClient from './SpeakingClient';

export const metadata: Metadata = {
    title: 'Luyện Nói Tiếng Trung Shadowing (165+ Câu & Chấm Điểm Phát Âm %)',
    description:
        'Công cụ luyện nói tiếng Trung miễn phí theo phương pháp Shadowing với 165+ câu giao tiếp thực tế, New HSK Course 1 (15 bài) & công xưởng: nghe giọng mẫu, thu âm đối chiếu và chấm điểm phát âm % tự động.',
    keywords: [
        'luyện nói tiếng trung',
        'shadowing tiếng trung',
        'chấm điểm phát âm tiếng trung',
        'tập phát âm tiếng trung miễn phí',
        'giao tiếp tiếng trung công xưởng',
        'luyện nói new hsk 1',
    ],
    alternates: {
        canonical: `${SITE_URL}/luyen-noi`,
    },
    openGraph: {
        title: 'Luyện Nói Tiếng Trung Shadowing (165+ Câu & Chấm Điểm %)',
        description:
            'Nghe giọng chuẩn, nói theo và nhận điểm chuẩn phát âm % tự động ngay trên trình duyệt hoàn toàn miễn phí.',
        url: `${SITE_URL}/luyen-noi`,
        type: 'website',
        images: [{ url: `${SITE_URL}/og-image.png`, width: 1200, height: 630, alt: 'Luyện Nói Tiếng Trung Shadowing AI' }],
    },
};

export default function LuyenNoiPage() {
    const breadcrumbSchema = getBreadcrumbSchema([
        { name: 'Trang chủ', url: '/' },
        { name: 'Luyện nói Shadowing', url: '/luyen-noi' },
    ]);

    const appSchema = getWebApplicationSchema({
        url: '/luyen-noi',
        name: 'Công Cụ Luyện Nói Tiếng Trung Shadowing – Chấm Điểm Phát Âm %',
        description:
            'Ứng dụng web miễn phí giúp luyện phát âm tiếng Trung theo phương pháp Shadowing với 165+ câu giao tiếp, công xưởng và New HSK Course 1 (Bài 1–15).',
        featureList: [
            '165+ câu luyện nói chuẩn Pinyin và nghĩa tiếng Việt',
            'Nghe phát âm mẫu tiếng Trung chuẩn (zh-CN)',
            'Thu âm giọng nói và nghe đối chiếu trực tiếp',
            'Chấm điểm độ chuẩn phát âm % tự động bằng AI nhận diện giọng nói',
        ],
    });

    return (
        <>
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: toJsonLd(breadcrumbSchema) }} />
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: toJsonLd(appSchema) }} />
            <SpeakingClient />
        </>
    );
}
