import { Metadata } from 'next';
import SpeakingClient from './SpeakingClient';

export const metadata: Metadata = {
    title: 'Luyện Nói Tiếng Trung Shadowing (20 Câu Giao Tiếp Chuẩn) | HSK Việt',
    description: 'Khu vực luyện nói tiếng Trung theo phương pháp Shadowing độc lập: máy đọc mẫu, đếm ngược 3 giây lấy hơi, ghi âm giọng nói và nghe lại để so sánh 2 giọng đọc.',
    keywords: [
        'luyện nói tiếng trung',
        'shadowing tiếng trung',
        'tập phát âm tiếng trung',
        'giao tiếp tiếng trung cơ bản',
        'thu âm so sánh giọng nói tiếng trung',
    ],
    openGraph: {
        title: 'Luyện Nói Tiếng Trung Shadowing - HSK Việt',
        description: 'Nghe giọng chuẩn, đếm ngược 3 giây nói theo và thu âm đối chiếu trực tiếp 2 giọng đọc.',
        url: 'https://tiengtrunghsk.vn/luyen-noi',
        type: 'website',
    },
};

export default function LuyenNoiPage() {
    return <SpeakingClient />;
}
