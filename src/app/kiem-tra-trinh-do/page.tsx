import { Metadata } from 'next';
import PlacementTestClient from './PlacementTestClient';

export const metadata: Metadata = {
    title: 'Test Trình Độ Tiếng Trung Đầu Vào (HSK 1 - 3) Miễn Phí',
    description: 'Bài kiểm tra năng lực tiếng Trung 20 câu trắc nghiệm chuẩn HSK 1 đến HSK 3 từ dễ đến khó. Nhận kết quả chấm điểm tức thì, đánh giá điểm mạnh yếu và tư vấn xếp lớp chuẩn xác.',
    keywords: [
        'test tiếng trung đầu vào',
        'kiểm tra trình độ hsk',
        'thi thử hsk 1 2 3',
        'bài test tiếng trung 20 câu',
        'xếp lớp tiếng trung đà nẵng',
    ],
};

export default function PlacementTestPage() {
    return (
        <main className="bg-slate-50 min-h-screen">
            <PlacementTestClient />
        </main>
    );
}
