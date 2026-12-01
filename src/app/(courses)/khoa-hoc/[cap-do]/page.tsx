import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Metadata } from 'next';
import { getLessonsByCategory } from '@/lib/lessons';
import LessonCard from '@/components/LessonCard';

const COURSE_INFO: Record<string, {
    title: string;
    hanzi: string;
    desc: string;
    icon: string;
    color: string;
    vocab: number;
    duration: string;
    format: string;
    materials: string;
    targetAudience: string[];
    outcomes: string[];
    topics: string[];
    faqs: Array<{ q: string; a: string }>;
}> = {
    'hsk-1': {
        title: 'HSK 1 – Sơ Cấp',
        hanzi: '初级',
        desc: 'Khóa học HSK 1 dành cho người mới bắt đầu từ con số 0. Học 150 từ vựng thiết yếu, phát âm pinyin chuẩn xác, hội thoại chào hỏi và sinh hoạt căn bản.',
        icon: '🎯',
        color: 'from-red-500/20 to-orange-400/10',
        vocab: 150,
        duration: '24 buổi (2 - 2.5 tháng)',
        format: 'Nhóm nhỏ 6-10 học viên hoặc 1 kèm 1 (Online / Offline)',
        materials: 'Giáo trình HSK 1 Chuẩn + Bộ Flashcard & App luyện nói Shadowing',
        targetAudience: [
            'Người mới bắt đầu từ con số 0, chưa biết gì về tiếng Trung.',
            'Học sinh, sinh viên hoặc người đi làm muốn xây nền tảng phát âm Pinyin chuẩn.',
            'Người chuẩn bị đi du lịch, du học hoặc làm việc bước đầu với đối tác Trung Quốc.',
        ],
        outcomes: [
            'Phát âm chuẩn 4 thanh điệu và ghép vần Pinyin không bị ngọng.',
            'Nắm vững 150+ từ vựng cốt lõi và 30+ mẫu câu giao tiếp hàng ngày.',
            'Nghe hiểu và phản xạ trôi chảy các tình huống chào hỏi, mua sắm, hỏi giờ, ăn uống.',
            'Đủ năng lực thi đỗ chứng chỉ HSK 1 quốc tế với điểm số cao.',
        ],
        topics: ['Phát âm Pinyin & Thanh điệu', 'Chào hỏi & Xưng hô', 'Số đếm, Ngày tháng, Giờ giấc', 'Gia đình & Bản thân', 'Mua sắm đồ dùng hàng ngày', 'Ăn uống & Nhà hàng'],
        faqs: [
            { q: 'Mất gốc hoàn toàn, chưa biết chữ Hán có học được không?', a: 'Hoàn toàn được. Khóa học bắt đầu từ bảng chữ cái Pinyin và cách viết nét cơ bản trong 3 buổi đầu tiên.' },
            { q: 'Học xong HSK 1 có giao tiếp được không?', a: 'Bạn có thể nghe hiểu và phản xạ các câu giao tiếp sinh hoạt cơ bản, tự giới thiệu bản thân và hỏi đáp đơn giản.' },
            { q: 'Nếu bận đột xuất có được học bù không?', a: 'Trung tâm hỗ trợ xem lại video bài giảng, học bù sang lớp song song hoặc bảo lưu buổi học.' },
        ],
    },
    'hsk-2': {
        title: 'HSK 2 – Cơ Bản',
        hanzi: '基础',
        desc: 'Khóa học HSK 2 mở rộng vốn từ lên 300 từ, cấu trúc câu phức vừa phải, kỹ năng nghe hiểu và phản xạ giao tiếp đời thường trôi chảy.',
        icon: '📗',
        color: 'from-emerald-500/20 to-teal-400/10',
        vocab: 300,
        duration: '26 buổi (2.5 - 3 tháng)',
        format: 'Nhóm nhỏ 6-10 học viên hoặc 1 kèm 1 (Online / Offline)',
        materials: 'Giáo trình HSK 2 Chuẩn + Kho bài tập phản xạ & Game từ vựng',
        targetAudience: [
            'Học viên đã hoàn thành HSK 1 hoặc có nền tảng ~150 từ vựng cơ bản.',
            'Người muốn mở rộng khả năng diễn đạt câu dài, hỏi đường, khám bệnh, du lịch.',
            'Người cần nền tảng vững chắc để bước lên trình độ trung cấp HSK 3.',
        ],
        outcomes: [
            'Làm chủ 300+ từ vựng thông dụng và các cấu trúc so sánh, thời gian, trạng thái.',
            'Giao tiếp tự nhiên trong các tình huống du lịch, công việc hàng ngày, sở thích.',
            'Đọc hiểu đoạn văn ngắn và gõ tiếng Trung Pinyin nhanh trên điện thoại/máy tính.',
            'Tự tin chinh phục kỳ thi HSK 2 quốc tế.',
        ],
        topics: ['Thời tiết & Mùa màng', 'Du lịch & Hỏi đường', 'Sức khỏe & Khám bệnh', 'Công việc & Thói quen', 'Sở thích & Giải trí', 'Phương tiện giao thông'],
        faqs: [
            { q: 'Chưa thi HSK 1 nhưng tự học ở nhà rồi có vào thẳng HSK 2 được không?', a: 'Bạn có thể làm bài Test đầu vào 20 câu miễn phí trên web để trung tâm xếp lớp đúng trình độ.' },
            { q: 'Khóa HSK 2 có luyện nói nhiều không?', a: 'Hơn 60% thời lượng trên lớp dành cho thực hành hội thoại theo cặp và sửa phát âm trực tiếp.' },
            { q: 'Có tài liệu tự luyện ở nhà không?', a: 'Bạn được dùng miễn phí tính năng Luyện nói Shadowing và Game từ vựng trên website.' },
        ],
    },
    'hsk-3': {
        title: 'HSK 3 – Trung Cấp',
        hanzi: '中级',
        desc: 'Khóa học HSK 3 nâng cao lên 600 từ vựng, diễn đạt quan điểm cá nhân, đọc hiểu đoạn văn dài và tự tin thi đạt chứng chỉ HSK 3 quốc tế.',
        icon: '📘',
        color: 'from-blue-500/20 to-indigo-400/10',
        vocab: 600,
        duration: '30 buổi (3 tháng)',
        format: 'Nhóm nhỏ 6-10 học viên hoặc 1 kèm 1 (Online / Offline)',
        materials: 'Giáo trình HSK 3 Chuẩn + Bộ đề thi thử HSK 3 thực chiến',
        targetAudience: [
            'Học viên đã có nền tảng HSK 2 (~300 từ vựng).',
            'Người cần chứng chỉ HSK 3 để xét tốt nghiệp, xin học bổng hoặc ứng tuyển việc làm.',
            'Người muốn giao tiếp lưu loát, trình bày quan điểm cá nhân bằng tiếng Trung.',
        ],
        outcomes: [
            'Thành thạo 600+ từ vựng và các cấu trúc ngữ pháp trung cấp quan trọng (bổ ngữ kết quả, câu chữ 把/被).',
            'Đọc hiểu văn bản dài, viết đoạn văn ngắn và trả lời phỏng vấn cơ bản.',
            'Nghe hiểu hội thoại tốc độ tự nhiên của người bản xứ.',
            'Đạt mục tiêu chứng chỉ HSK 3 quốc tế ngay sau khóa học.',
        ],
        topics: ['Phỏng vấn & Xin việc làm', 'Kinh tế & Thương mại cơ bản', 'Văn hóa & Đời sống xã hội', 'Môi trường sống', 'Thể thao & Sức khỏe tinh thần', 'Công nghệ & Mạng xã hội'],
        faqs: [
            { q: 'HSK 3 có bắt buộc phải viết tay chữ Hán không?', a: 'Bạn sẽ được luyện nhận mặt chữ, gõ máy tính chuẩn xác và luyện viết các chữ trọng tâm phục vụ thi HSK 3.' },
            { q: 'Khóa học có luyện đề thi HSK 3 không?', a: 'Có, 5 buổi cuối khóa tập trung giải đề thi thật và rèn kỹ năng phân bổ thời gian làm bài.' },
            { q: 'Sau HSK 3 có thể đi làm công ty Trung Quốc được chưa?', a: 'Hoàn toàn có thể ứng tuyển các vị trí nhân viên văn phòng, trợ lý hoặc tiếp tục học chuyên ngành công ty/công xưởng.' },
        ],
    },
    'cong-xuong': {
        title: 'Giao Tiếp Công Xưởng',
        hanzi: '工厂',
        desc: 'Tiếng Trung thực chiến tại nhà máy, xí nghiệp, khu công nghiệp. Từ vựng chuyên ngành cơ khí, may mặc, điện tử, quy trình vận hành máy và an toàn lao động.',
        icon: '🏭',
        color: 'from-amber-500/20 to-yellow-400/10',
        vocab: 250,
        duration: '20 buổi (2 tháng)',
        format: 'Nhóm nhỏ hoặc 1 kèm 1 theo ngành nghề thực tế',
        materials: 'Giáo trình Tiếng Trung Công Xưởng độc quyền + Audio khẩu ngữ nhà máy',
        targetAudience: [
            'Công nhân, tổ trưởng, kỹ thuật viên, QC/KCS đang làm việc tại nhà máy Trung Quốc/Đài Loan.',
            'Người chuẩn bị phỏng vấn vào các khu công nghiệp, xưởng sản xuất.',
            'Người cần giao tiếp nhanh ngoài hiện trường mà không cần học nặng về viết chữ Hán.',
        ],
        outcomes: [
            'Nghe nói phản xạ nhanh các mệnh lệnh sản xuất, giao ca, báo cáo sản lượng.',
            'Nắm vững 250+ từ vựng chuyên ngành: máy móc, bảo hộ, kiểm tra chất lượng (QC), kho vận.',
            'Giao tiếp tự tin với quản đốc, chuyên gia người Trung Quốc/Đài Loan.',
            'Tăng cơ hội thăng tiến lên tổ trưởng, quản lý chuyền và tăng thu nhập.',
        ],
        topics: ['Quy tắc an toàn & Thiết bị bảo hộ', 'Vận hành máy & Báo cáo sự cố', 'Báo cáo sản lượng & Giao ca', 'Kiểm tra chất lượng (QC/KCS)', 'Đặt hàng vật tư & Quản lý kho', 'Giao tiếp đốc công & quản đốc Đài Loan/Trung Quốc'],
        faqs: [
            { q: 'Chưa biết tiếng Trung có học thẳng khóa Công xưởng được không?', a: 'Được, khóa học có phần ghép âm Pinyin thực chiến để bạn nói được ngay trong tuần đầu tiên.' },
            { q: 'Tôi làm ngành may mặc/điện tử có được học từ vựng riêng ngành mình không?', a: 'Có, giảng viên sẽ bổ sung bộ từ vựng chuyên ngành sát với xưởng bạn đang làm.' },
            { q: 'Lịch học có phù hợp với người làm ca không?', a: 'Trung tâm có các ca tối và cuối tuần linh hoạt cho người đi làm.' },
        ],
    },
    'cong-ty': {
        title: 'Giao Tiếp Công Ty & Văn Phòng',
        hanzi: '公司',
        desc: 'Tiếng Trung công sở, thương mại: Giới thiệu dự án, soạn thảo email, văn bản kinh doanh, đàm phán hợp đồng và giao tiếp lịch sự trong môi trường tập đoàn.',
        icon: '🏢',
        color: 'from-purple-500/20 to-pink-400/10',
        vocab: 300,
        duration: '24 buổi (2.5 tháng)',
        format: 'Nhóm nhỏ 4-8 học viên hoặc 1 kèm 1 cho doanh nghiệp',
        materials: 'Giáo trình Tiếng Trung Thương Mại & Mẫu Email/Hợp đồng thực tế',
        targetAudience: [
            'Nhân viên văn phòng, sale, thu mua, xuất nhập khẩu, kế toán làm việc với đối tác Trung Quốc.',
            'Trợ lý giám đốc, phiên dịch viên muốn nâng cao văn phong thương mại chuyên nghiệp.',
            'Chủ doanh nghiệp, người kinh doanh nhập hàng cần đàm phán trực tiếp.',
        ],
        outcomes: [
            'Thành thạo kỹ năng họp hành, thuyết trình dự án và báo cáo công việc bằng tiếng Trung.',
            'Soạn thảo email, tin nhắn WeChat/Zalo chuyên nghiệp, đúng lễ nghi công sở.',
            'Tự tin đàm phán giá cả, điều khoản hợp đồng và xử lý khiếu nại khách hàng.',
            'Mở rộng vốn từ chuyên ngành kinh tế, xuất nhập khẩu và tài chính.',
        ],
        topics: ['Giới thiệu doanh nghiệp & Năng lực', 'Họp giao ban & Thuyết trình dự án', 'Soạn email & Tin nhắn Wechat/Zalo', 'Điện thoại & Đón tiếp đối tác', 'Thương lượng giá cả & Hợp đồng', 'Báo cáo tài chính & Kế toán tổng quan'],
        faqs: [
            { q: 'Khóa học yêu cầu trình độ đầu vào như thế nào?', a: 'Phù hợp nhất với học viên đã có nền tảng tương đương HSK 2 trở lên.' },
            { q: 'Có được thực hành tình huống đàm phán thật không?', a: 'Mỗi buổi đều có phần đóng vai (role-play) xử lý email, gọi điện và thương lượng với đối tác.' },
            { q: 'Công ty muốn đăng ký đào tạo cho cả phòng ban có được không?', a: 'Có, trung tâm có gói đào tạo doanh nghiệp thiết kế riêng theo ngành hàng của công ty.' },
        ],
    },
};

interface Props {
    params: Promise<{ 'cap-do': string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
    const { 'cap-do': capDo } = await params;
    const info = COURSE_INFO[capDo];
    if (!info) return {};
    return {
        title: `${info.title} | Khóa Học Tiếng Trung`,
        description: info.desc,
    };
}

export default async function CourseDetailPage({ params }: Props) {
    const { 'cap-do': capDo } = await params;
    const info = COURSE_INFO[capDo];
    if (!info) notFound();

    const lessons = await getLessonsByCategory(capDo);

    return (
        <div className="min-h-screen py-16 px-4">
            <div className="container-app">
                {/* Breadcrumb */}
                <nav className="flex items-center gap-2 text-xs sm:text-sm text-[var(--muted)] mb-8">
                    <Link href="/" className="hover:text-[var(--text)] transition">Trang chủ</Link>
                    <span>/</span>
                    <Link href="/khoa-hoc" className="hover:text-[var(--text)] transition">Khóa học</Link>
                    <span>/</span>
                    <span className="text-[var(--text)] font-semibold">{info.title}</span>
                </nav>

                {/* Hero khóa học */}
                <div className={`rounded-[2.5rem] bg-gradient-to-br ${info.color} border border-white/30 p-8 sm:p-12 mb-12 shadow-xl backdrop-blur-lg`}>
                    <div className="flex flex-col sm:flex-row items-start gap-6">
                        <span className="text-6xl sm:text-7xl p-3 bg-white/40 rounded-3xl shadow-sm shrink-0">
                            {info.icon}
                        </span>
                        <div>
                            <div className="text-3xl sm:text-4xl font-[family:var(--font-serif)] font-bold text-[var(--accent)] mb-2">
                                {info.hanzi}
                            </div>
                            <h1 className="text-2xl sm:text-4xl font-bold text-[var(--text)] mb-3">
                                {info.title}
                            </h1>
                            <p className="text-base text-[var(--muted)] max-w-2xl leading-relaxed mb-6">
                                {info.desc}
                            </p>
                            <div className="flex gap-3 flex-wrap">
                                <span className="badge">📚 Chuẩn {info.vocab}+ từ vựng</span>
                                <span className="badge">🎓 {info.topics.length} học phần lớn</span>
                                <span className="badge">⏱ {info.duration}</span>
                                <span className="badge">🎯 Cam kết đầu ra</span>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Đối tượng phù hợp & Mục tiêu đầu ra */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-14">
                    <div className="card p-6 sm:p-8 rounded-[2rem] bg-white/35 backdrop-blur-lg border border-white/30 shadow-md">
                        <h2 className="text-lg sm:text-xl font-bold text-[var(--text)] mb-4 flex items-center gap-2">
                            <span>👥</span> Khóa Học Này Dành Cho Ai?
                        </h2>
                        <ul className="space-y-3 text-sm text-[var(--muted)]">
                            {info.targetAudience.map((item, idx) => (
                                <li key={idx} className="flex items-start gap-2.5">
                                    <span className="text-[var(--accent)] font-bold mt-0.5">•</span>
                                    <span>{item}</span>
                                </li>
                            ))}
                        </ul>
                    </div>
                    <div className="card p-6 sm:p-8 rounded-[2rem] bg-white/35 backdrop-blur-lg border border-white/30 shadow-md">
                        <h2 className="text-lg sm:text-xl font-bold text-[var(--text)] mb-4 flex items-center gap-2">
                            <span>🏆</span> Mục Tiêu Đầu Ra Cam Kết
                        </h2>
                        <ul className="space-y-3 text-sm text-[var(--muted)]">
                            {info.outcomes.map((item, idx) => (
                                <li key={idx} className="flex items-start gap-2.5">
                                    <span className="text-emerald-600 font-bold mt-0.5">✓</span>
                                    <span>{item}</span>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>

                {/* Bài học mẫu trực tuyến */}
                {lessons.length > 0 && (
                    <div className="mb-14">
                        <div className="flex items-center justify-between gap-4 mb-6">
                            <div>
                                <h2 className="text-xl sm:text-2xl font-bold text-[var(--text)]">Bài Học Trực Tuyến Đã Xuất Bản</h2>
                                <p className="text-xs sm:text-sm text-[var(--muted)]">Nhấp vào bài để xem đầy đủ hội thoại pinyin và từ vựng</p>
                            </div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            {lessons.map((lesson) => (
                                <LessonCard key={lesson.slug} lesson={lesson} />
                            ))}
                        </div>
                    </div>
                )}

                {/* Khung chương trình chi tiết */}
                <div className="mb-14">
                    <h2 className="text-xl sm:text-2xl font-bold text-[var(--text)] mb-6">Nội Dung Khung Chương Trình Đào Tạo</h2>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                        {info.topics.map((topic, i) => (
                            <div key={i} className="card p-6 rounded-[1.5rem] bg-white/30 backdrop-blur-lg border border-white/30 shadow-md hover:bg-white/45 transition-all">
                                <div className="flex items-center gap-3">
                                    <span className="w-9 h-9 rounded-full bg-[var(--accent)] text-white flex items-center justify-center font-bold text-sm shrink-0">
                                        {i + 1}
                                    </span>
                                    <p className="font-semibold text-sm sm:text-base text-[var(--text)]">{topic}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Phương pháp, Giáo trình & Công cụ tự luyện */}
                <div className="card p-6 sm:p-8 rounded-[2rem] bg-white/30 backdrop-blur-lg border border-white/30 shadow-md mb-14">
                    <h2 className="text-xl sm:text-2xl font-bold text-[var(--text)] mb-4">Hình Thức Học &amp; Tài Liệu Đi Kèm</h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-[var(--muted)] mb-6">
                        <div className="p-4 rounded-2xl bg-white/40 border border-white/30">
                            <div className="font-bold text-[var(--text)] mb-1">🏫 Hình thức đào tạo</div>
                            <p>{info.format}</p>
                        </div>
                        <div className="p-4 rounded-2xl bg-white/40 border border-white/30">
                            <div className="font-bold text-[var(--text)] mb-1">📖 Giáo trình &amp; Học liệu</div>
                            <p>{info.materials}</p>
                        </div>
                    </div>
                    <div className="flex flex-wrap gap-3">
                        <Link href="/luyen-noi" className="btn btn-secondary px-4 py-2 text-xs sm:text-sm font-semibold">
                            🎙️ Luyện Nói Shadowing
                        </Link>
                        <Link href="/tro-choi" className="btn btn-secondary px-4 py-2 text-xs sm:text-sm font-semibold">
                            🎮 Game Từ Vựng &amp; Ghép Câu
                        </Link>
                        <Link href="/kiem-tra-trinh-do" className="btn btn-secondary px-4 py-2 text-xs sm:text-sm font-semibold">
                            📝 Test Đầu Vào Miễn Phí
                        </Link>
                    </div>
                </div>

                {/* Câu hỏi thường gặp (FAQ) */}
                <div className="mb-14">
                    <h2 className="text-xl sm:text-2xl font-bold text-[var(--text)] mb-6">Câu Hỏi Thường Gặp</h2>
                    <div className="space-y-4">
                        {info.faqs.map((faq, idx) => (
                            <div key={idx} className="card p-5 sm:p-6 rounded-2xl bg-white/30 backdrop-blur-lg border border-white/30 shadow-sm">
                                <h3 className="font-bold text-sm sm:text-base text-[var(--text)] mb-1.5">
                                    ❓ {faq.q}
                                </h3>
                                <p className="text-sm text-[var(--muted)] leading-relaxed">{faq.a}</p>
                            </div>
                        ))}
                    </div>
                </div>

                {/* CTA */}
                <div className="card p-10 rounded-[2.5rem] bg-white/30 backdrop-blur-xl border border-white/30 shadow-xl text-center max-w-2xl mx-auto">
                    <h3 className="text-2xl font-bold text-[var(--text)] mb-3">Sẵn Sàng Chinh Phục {info.title}?</h3>
                    <p className="text-sm text-[var(--muted)] mb-8">
                        Đăng ký ngay hôm nay để nhận ưu đãi học phí và được xếp lớp phù hợp với trình độ hiện tại của bạn.
                    </p>
                    <div className="flex gap-4 justify-center flex-wrap">
                        <Link href="/dang-ky" className="btn btn-primary px-8 py-3.5 text-base font-semibold shadow-md">
                            Đăng Ký Khóa Học Này
                        </Link>
                        <Link href="/hoc-phi" className="btn btn-secondary px-8 py-3.5 text-base font-semibold">
                            Xem Bảng Học Phí
                        </Link>
                    </div>
                </div>
            </div>
        </div>
    );
}
