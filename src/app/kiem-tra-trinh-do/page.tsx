import { Metadata } from 'next';
import { SITE_URL } from '@/lib/constants';
import { getBreadcrumbSchema, getWebApplicationSchema, toJsonLd } from '@/lib/schema';
import PlacementTestClient from './PlacementTestClient';

export const metadata: Metadata = {
    title: 'Test Trình Độ Tiếng Trung Đầu Vào (HSK 1–3) Miễn Phí',
    description:
        'Bài kiểm tra năng lực tiếng Trung 20 câu trắc nghiệm chuẩn HSK 1 đến HSK 3 từ dễ đến khó. Nhận kết quả chấm điểm tức thì, đánh giá điểm mạnh yếu và tư vấn xếp lớp chuẩn xác.',
    keywords: [
        'test tiếng trung đầu vào',
        'kiểm tra trình độ hsk',
        'thi thử hsk 1 2 3',
        'bài test tiếng trung 20 câu',
        'xếp lớp tiếng trung đà nẵng',
    ],
    alternates: {
        canonical: `${SITE_URL}/kiem-tra-trinh-do`,
    },
    openGraph: {
        title: 'Test Trình Độ Tiếng Trung Đầu Vào (20 Câu HSK 1–3) Miễn Phí',
        description:
            'Làm nhanh bài test 20 câu chuẩn HSK 1–3 để biết chính xác trình độ và nhận lộ trình học phù hợp nhất.',
        url: `${SITE_URL}/kiem-tra-trinh-do`,
        type: 'website',
        images: [{ url: `${SITE_URL}/og-image.png`, width: 1200, height: 630, alt: 'Test Trình Độ Tiếng Trung HSK Việt' }],
    },
};

export default function PlacementTestPage() {
    const breadcrumbSchema = getBreadcrumbSchema([
        { name: 'Trang chủ', url: '/' },
        { name: 'Kiểm tra trình độ', url: '/kiem-tra-trinh-do' },
    ]);

    const appSchema = getWebApplicationSchema({
        url: '/kiem-tra-trinh-do',
        name: 'Bài Kiểm Tra Trình Độ Tiếng Trung Đầu Vào (20 Câu HSK 1–3)',
        description:
            'Công cụ trắc nghiệm trực tuyến miễn phí gồm 20 câu hỏi đánh giá trình độ HSK 1 đến HSK 3 và gợi ý lộ trình học cá nhân hóa.',
        featureList: [
            '20 câu hỏi trắc nghiệm chuẩn cấu trúc HSK 1–3',
            'Chấm điểm tức thì và phân tích năng lực từng mảng',
            'Đề xuất lộ trình khóa học phù hợp ngay sau khi nộp bài',
        ],
    });

    return (
        <main className="bg-slate-50 min-h-screen">
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: toJsonLd(breadcrumbSchema) }} />
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: toJsonLd(appSchema) }} />
            <PlacementTestClient />
        </main>
    );
}
