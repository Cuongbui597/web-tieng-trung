import Link from 'next/link';
import Image from 'next/image';
import { getAllArticles } from '@/lib/server';
import { HeroBackground } from '@/components/HeroBackground';
import { getBreadcrumbSchema, toJsonLd } from '@/lib/schema';
import { AUTHOR_INFO, SITE_URL } from '@/lib/constants';
import { Metadata } from 'next';

export const revalidate = 3600;

export const metadata: Metadata = {
    title: {
        absolute: 'Trung Tâm Tiếng Trung HSK Việt – Luyện Thi HSK 1–3 & Giao Tiếp Thực Chiến',
    },
    description:
        'Học tiếng Trung bài bản tại Đà Nẵng & Online toàn quốc: HSK 1–3, giao tiếp công xưởng giày da – may mặc, văn phòng công ty. Miễn phí Game từ vựng & Luyện nói Shadowing AI.',
    alternates: { canonical: SITE_URL },
    openGraph: {
        title: 'Trung Tâm Tiếng Trung HSK Việt – Luyện Thi HSK 1–3 & Giao Tiếp Thực Chiến',
        description:
            'Lộ trình học rõ ràng từ HSK 1 đến HSK 3, giao tiếp công xưởng & công ty. Giảng viên HSK 6 kèm sát, lớp nhỏ 6–8 học viên.',
        url: SITE_URL,
        type: 'website',
        images: [
            {
                url: `${SITE_URL}/og-image.png`,
                width: 1200,
                height: 630,
                alt: 'Trung Tâm Tiếng Trung HSK Việt',
            },
        ],
    },
};

const COURSES = [
    {
        slug: 'hsk-1',
        title: 'HSK 1 – Sơ Cấp',
        hanzi: '初级',
        desc: 'Làm quen 150 từ vựng cơ bản, phát âm pinyin, hội thoại chào hỏi đơn giản. Phù hợp người mới bắt đầu.',
        badge: '150+ từ',
        icon: '🎯',
        href: '/khoa-hoc/hsk-1',
        topBar: 'from-rose-600 to-orange-500',
    },
    {
        slug: 'hsk-2',
        title: 'HSK 2 – Cơ Bản',
        hanzi: '基础',
        desc: 'Mở rộng lên 300 từ, ngữ pháp câu đơn giản, kỹ năng nghe hiểu đời thường. Phù hợp người đã biết HSK 1.',
        badge: '300+ từ',
        icon: '📗',
        href: '/khoa-hoc/hsk-2',
        topBar: 'from-emerald-600 to-teal-500',
    },
    {
        slug: 'hsk-3',
        title: 'HSK 3 – Trung Cấp',
        hanzi: '中级',
        desc: 'Thành thạo 600 từ, diễn đạt ý kiến, đọc hiểu văn bản ngắn, chuẩn bị thi chứng chỉ HSK 3.',
        badge: '600+ từ',
        icon: '📘',
        href: '/khoa-hoc/hsk-3',
        topBar: 'from-blue-600 to-indigo-500',
    },
    {
        slug: 'cong-xuong',
        title: 'Giao Tiếp Công Xưởng',
        hanzi: '工厂',
        desc: 'Từ vựng, mẫu câu thực tế tại nhà máy, xưởng sản xuất. Báo cáo công việc, an toàn lao động, đặt hàng vật tư.',
        badge: 'Thực chiến',
        icon: '🏭',
        href: '/khoa-hoc/cong-xuong',
        topBar: 'from-amber-600 to-yellow-500',
    },
    {
        slug: 'cong-ty',
        title: 'Giao Tiếp Công Ty',
        hanzi: '公司',
        desc: 'Tiếng Trung văn phòng, họp hành, giới thiệu bản thân, email, điện thoại. Phù hợp nhân viên văn phòng.',
        badge: 'Văn phòng',
        icon: '🏢',
        href: '/khoa-hoc/cong-ty',
        topBar: 'from-purple-600 to-rose-500',
    },
];

const FEATURES = [
    { icon: '👨‍🏫', title: 'Giáo viên kinh nghiệm', desc: 'Giáo viên có chứng chỉ HSK 6 quốc tế, nhiều năm kinh nghiệm giảng dạy & phiên dịch.' },
    { icon: '📋', title: 'Lộ trình rõ ràng', desc: 'Từ HSK 1 đến HSK 3 theo chuẩn quốc tế. Học có hệ thống, đúng trọng tâm.' },
    { icon: '📱', title: 'Học mọi lúc, mọi nơi', desc: 'Tài liệu PDF, audio, bài tập online. Học online qua Zoom hoặc trực tiếp tại Đà Nẵng.' },
    { icon: '🏆', title: 'Cam kết đầu ra', desc: 'Học viên được thi thử, luyện đề trước kỳ thi HSK chính thức. Đảm bảo chất lượng.' },
    { icon: '💬', title: 'Lớp nhỏ, cá nhân hóa', desc: 'Lớp tối đa 8 người. Giáo viên theo dõi tiến độ từng học viên.' },
    { icon: '🔄', title: 'Học lại miễn phí', desc: 'Nếu chưa đạt, học viên được học lại buổi đó miễn phí trong vòng 3 tháng.' },
];

export default async function Home() {
    const latestArticles = (await getAllArticles()).slice(0, 3);

    const formatDateVi = (dateLike: string | Date | undefined): string => {
        const ts = Date.parse(String(dateLike ?? ''));
        if (!Number.isFinite(ts) || ts <= 0) return '';
        return new Date(ts).toLocaleDateString('vi-VN');
    };

    const breadcrumbSchema = getBreadcrumbSchema([{ name: 'Trang chủ', url: '/' }]);

    return (
        <main className="min-h-screen relative">
            <HeroBackground />
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: toJsonLd(breadcrumbSchema) }} />

            <div className="relative z-10">
                {/* Hero */}
                <section className="pt-8 pb-8 sm:pt-14 sm:pb-12 md:pt-20 md:pb-16 px-3 sm:px-4">
                    <div className="container-app">
                        <div className="max-w-4xl mx-auto text-center p-6 sm:p-10 md:p-14 rounded-[1.75rem] sm:rounded-[2.5rem] bg-white/88 sm:bg-white/80 backdrop-blur-xl border border-white/80 shadow-2xl ring-1 ring-slate-900/5">
                            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-rose-50 border border-rose-200/80 text-[var(--accent)] font-bold text-xs sm:text-sm mb-4 sm:mb-6">
                                <span className="w-2 h-2 rounded-full bg-[var(--accent)]" />
                                HSK 1 · HSK 2 · HSK 3 · Giao tiếp Thực chiến
                            </div>

                            <h1 className="text-3xl sm:text-5xl md:text-6xl font-extrabold text-slate-900 mb-4 sm:mb-5 tracking-tight leading-[1.12]">
                                Học Tiếng Trung{' '}
                                <span className="text-[var(--accent)] font-[family:var(--font-serif)]">
                                    Đúng Trọng Tâm
                                </span>
                            </h1>

                            <p className="text-sm sm:text-lg md:text-xl text-slate-700 mb-2.5 sm:mb-3 max-w-2xl mx-auto font-medium leading-relaxed">
                                Lộ trình từ HSK 1 → HSK 3. Giao tiếp công xưởng, văn phòng công ty thực chiến.
                            </p>
                            <p className="text-xs sm:text-base text-slate-500 mb-7 sm:mb-9 max-w-xl mx-auto">
                                Học online &amp; offline tại Đà Nẵng · Lớp nhỏ 6–8 HV · Giáo viên HSK 6 kèm sát
                            </p>

                            <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center">
                                <Link
                                    href="/khoa-hoc"
                                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-2xl bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-white text-sm sm:text-base font-bold shadow-lg shadow-rose-600/20 hover:-translate-y-0.5 transition-all"
                                >
                                    <span>Khám Phá Khóa Học</span>
                                    <span aria-hidden="true">→</span>
                                </Link>
                                <Link
                                    href="/kiem-tra-trinh-do"
                                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-2xl bg-white hover:bg-slate-50 text-slate-900 border border-slate-200/90 text-sm sm:text-base font-bold shadow-sm hover:-translate-y-0.5 transition-all"
                                >
                                    <span>📝</span>
                                    <span>Test Đầu Vào (20 câu)</span>
                                </Link>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Khu vực Tự Luyện Tương Tác: Luyện Nói & Trò Chơi */}
                <section className="py-10 sm:py-16 px-3 sm:px-4">
                    <div className="container-app">
                        <div className="text-center max-w-2xl mx-auto mb-7 sm:mb-10">
                            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/95 border border-rose-200/80 text-rose-700 text-xs font-extrabold uppercase tracking-wider mb-2.5 shadow-2xs">
                                <span>✨</span> Tự Luyện Phản Xạ Miễn Phí 24/7
                            </div>
                            <h2 className="text-2xl sm:text-3xl md:text-4xl font-[family:var(--font-serif)] font-bold text-slate-900 tracking-tight">
                                Học Đi Đôi Với Thực Hành Tức Thì
                            </h2>
                            <p className="text-xs sm:text-base text-slate-600 mt-2">
                                Mở miệng luyện phát âm mỗi ngày và rèn phản xạ từ vựng – ghép câu ngay trên trình duyệt
                            </p>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6">
                            {/* Card 1: Luyện Nói Shadowing */}
                            <div className="rounded-3xl p-5 sm:p-8 bg-white/95 border border-rose-200/80 shadow-lg hover:shadow-xl transition-all flex flex-col justify-between gap-5 relative overflow-hidden">
                                <div className="h-1.5 w-full bg-gradient-to-r from-rose-600 to-amber-500 absolute top-0 left-0" />
                                <div className="space-y-3 pt-1">
                                    <div className="flex items-center justify-between gap-2">
                                        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-rose-50 text-rose-700 text-xs font-extrabold border border-rose-200">
                                            <span>🎙️</span> Khu Vực Luyện Nói
                                        </span>
                                        <span className="text-xl font-[family:var(--font-serif)] font-bold text-rose-600/80">
                                            开口说
                                        </span>
                                    </div>

                                    <h3 className="text-xl sm:text-2xl font-extrabold text-slate-900">
                                        Luyện Nói Tiếng Trung Shadowing
                                    </h3>

                                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                                        Máy đọc mẫu giọng bản ngữ (Chữ Hán, Pinyin, Nghĩa Việt), đếm ngược <strong>3 giây lấy hơi</strong> để bạn đọc theo và <strong>tự động chấm điểm % độ chuẩn phát âm</strong> kèm nghe so sánh 2 giọng đọc.
                                    </p>

                                    <div className="flex flex-wrap gap-1.5 pt-1">
                                        <span className="px-2.5 py-1 rounded-lg bg-rose-50/80 border border-rose-100 text-[11px] font-bold text-slate-700">
                                            🗣️ 165+ câu chuẩn HSK 1
                                        </span>
                                        <span className="px-2.5 py-1 rounded-lg bg-rose-50/80 border border-rose-100 text-[11px] font-bold text-slate-700">
                                            🎯 Chấm điểm % tự động
                                        </span>
                                        <span className="px-2.5 py-1 rounded-lg bg-rose-50/80 border border-rose-100 text-[11px] font-bold text-slate-700">
                                            🎧 So sánh Máy → Bạn
                                        </span>
                                    </div>
                                </div>

                                <div className="pt-1">
                                    <Link
                                        href="/luyen-noi"
                                        className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-2xl bg-gradient-to-r from-rose-600 to-amber-500 text-white text-sm sm:text-base font-bold shadow-md shadow-rose-500/20 hover:brightness-105 active:scale-[0.99] transition"
                                    >
                                        <span>🎙️</span>
                                        <span>Vào Luyện Nói Ngay</span>
                                        <span>→</span>
                                    </Link>
                                </div>
                            </div>

                            {/* Card 2: Đấu Trường Trò Chơi */}
                            <div className="rounded-3xl p-5 sm:p-8 bg-white/95 border border-amber-200/90 shadow-lg hover:shadow-xl transition-all flex flex-col justify-between gap-5 relative overflow-hidden">
                                <div className="h-1.5 w-full bg-gradient-to-r from-amber-500 to-rose-600 absolute top-0 left-0" />
                                <div className="space-y-3 pt-1">
                                    <div className="flex items-center justify-between gap-2">
                                        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-50 text-amber-800 text-xs font-extrabold border border-amber-200">
                                            <span>🎮</span> Đấu Trường Trò Chơi
                                        </span>
                                        <span className="text-xl font-[family:var(--font-serif)] font-bold text-amber-600/80">
                                            边玩边学
                                        </span>
                                    </div>

                                    <h3 className="text-xl sm:text-2xl font-extrabold text-slate-900">
                                        Game Từ Vựng &amp; Bậc Thầy Ghép Câu
                                    </h3>

                                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                                        Thử thách phản xạ 60 giây với hơn <strong>880+ từ vựng (gồm New HSK 1 – 15 bài)</strong>, rèn ghép câu thực chiến và mở khóa màn chơi ẩn <strong>Cứu Máy Bay Rơi 5000m</strong>.
                                    </p>

                                    <div className="flex flex-wrap gap-1.5 pt-1">
                                        <span className="px-2.5 py-1 rounded-lg bg-amber-50/80 border border-amber-100 text-[11px] font-bold text-slate-700">
                                            ⚡ Từ Vựng Tan Biến
                                        </span>
                                        <span className="px-2.5 py-1 rounded-lg bg-amber-50/80 border border-amber-100 text-[11px] font-bold text-slate-700">
                                            🧩 Bậc Thầy Ghép Câu
                                        </span>
                                        <span className="px-2.5 py-1 rounded-lg bg-amber-50/80 border border-amber-100 text-[11px] font-bold text-slate-700">
                                            ✈️ Cứu Máy Bay 5000m
                                        </span>
                                    </div>
                                </div>

                                <div className="flex flex-col sm:flex-row gap-2.5 pt-1">
                                    <Link
                                        href="/tro-choi"
                                        className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3 rounded-2xl bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-white text-sm sm:text-base font-bold shadow-md active:scale-[0.99] transition whitespace-nowrap"
                                    >
                                        <span>⚡</span>
                                        <span>Chơi Từ Vựng</span>
                                    </Link>
                                    <Link
                                        href="/tro-choi?mode=sentence"
                                        className="w-full sm:w-auto inline-flex items-center justify-center gap-1.5 px-5 py-3 rounded-2xl bg-amber-50/60 hover:bg-amber-100/70 text-slate-800 border border-amber-200 text-sm font-bold active:scale-[0.99] transition whitespace-nowrap"
                                    >
                                        <span>🧩</span>
                                        <span>Ghép Câu</span>
                                    </Link>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* 5 Khóa học */}
                <section className="py-14 sm:py-20 px-3 sm:px-4 bg-[#fcfbf9]/95 border-y border-slate-200/70">
                    <div className="container-app">
                        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8 sm:mb-10">
                            <div>
                                <span className="text-xs font-bold uppercase tracking-wider text-[var(--accent)]">
                                    Chương trình đào tạo
                                </span>
                                <h2 className="text-2xl sm:text-3xl md:text-4xl font-[family:var(--font-serif)] font-bold text-[var(--text)] tracking-tight mt-1">
                                    Các Khóa Học Tiếng Trung
                                </h2>
                                <p className="text-sm sm:text-base text-[var(--muted)] mt-1.5">
                                    Lộ trình học rõ ràng cho từng mục tiêu cá nhân &amp; công việc
                                </p>
                            </div>
                            <Link
                                href="/khoa-hoc"
                                className="inline-flex items-center gap-1.5 text-sm font-bold text-[var(--accent)] hover:underline self-start sm:self-auto"
                            >
                                Xem tất cả &amp; so sánh lộ trình →
                            </Link>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
                            {COURSES.map((course) => (
                                <Link
                                    key={course.slug}
                                    href={course.href}
                                    className="group relative rounded-3xl bg-white border border-slate-200/80 hover:border-[var(--accent)]/40 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 overflow-hidden flex flex-col justify-between"
                                >
                                    <div className={`h-1.5 w-full bg-gradient-to-r ${course.topBar}`} />
                                    <div className="p-6 sm:p-7 flex-1 flex flex-col">
                                        <div className="flex items-start justify-between mb-4">
                                            <span className="text-3xl sm:text-4xl p-2 rounded-2xl bg-slate-50 border border-slate-100">
                                                {course.icon}
                                            </span>
                                            <span className="px-3 py-1 rounded-full bg-rose-50 text-[var(--accent)] border border-rose-200/70 text-xs font-bold">
                                                {course.badge}
                                            </span>
                                        </div>
                                        <div className="text-2xl font-[family:var(--font-serif)] font-bold text-[var(--accent)] mb-1">
                                            {course.hanzi}
                                        </div>
                                        <h3 className="text-lg font-bold text-[var(--text)] mb-2 group-hover:text-[var(--accent)] transition-colors">
                                            {course.title}
                                        </h3>
                                        <p className="text-xs sm:text-sm text-[var(--muted)] leading-relaxed mb-5 flex-1">
                                            {course.desc}
                                        </p>
                                        <div className="pt-3.5 border-t border-slate-100 flex items-center justify-between text-xs sm:text-sm font-bold text-[var(--accent)]">
                                            <span>Xem chi tiết khóa học</span>
                                            <span className="group-hover:translate-x-1 transition-transform">→</span>
                                        </div>
                                    </div>
                                </Link>
                            ))}
                        </div>
                    </div>
                </section>

                {/* Tại sao chọn chúng tôi */}
                <section className="py-14 sm:py-20 px-3 sm:px-4 bg-white/95">
                    <div className="container-app">
                        <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-12">
                            <span className="text-xs font-bold uppercase tracking-wider text-[var(--accent)]">
                                Điểm khác biệt
                            </span>
                            <h2 className="text-2xl sm:text-3xl md:text-4xl font-[family:var(--font-serif)] font-bold text-[var(--text)] tracking-tight mt-1">
                                Tại Sao Chọn Chúng Tôi?
                            </h2>
                        </div>
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
                            {FEATURES.map((f, i) => (
                                <div
                                    key={i}
                                    className="rounded-3xl p-6 sm:p-7 bg-[#fcfbf9] border border-slate-200/80 hover:bg-white hover:shadow-md transition-all"
                                >
                                    <div className="w-12 h-12 rounded-2xl bg-white border border-slate-200/80 flex items-center justify-center text-2xl mb-4 shadow-2xs">
                                        {f.icon}
                                    </div>
                                    <h3 className="text-base font-bold text-[var(--text)] mb-1.5">{f.title}</h3>
                                    <p className="text-xs sm:text-sm text-[var(--muted)] leading-relaxed">{f.desc}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* Founder & Lead Teacher Section */}
                <section className="py-14 sm:py-20 px-3 sm:px-4 bg-gradient-to-b from-amber-50/50 via-[#fcfbf9] to-[#fcfbf9] border-t border-slate-200/70">
                    <div className="container-app">
                        <div className="rounded-[2rem] sm:rounded-[2.5rem] p-5 sm:p-8 md:p-12 bg-white border border-slate-200/80 shadow-xl">
                            <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-10 items-center">
                                {/* Left: Profile Card */}
                                <div className="lg:col-span-5 flex flex-col items-center text-center p-6 rounded-3xl bg-[#fcfbf9] border border-slate-200/80">
                                    <div className="w-28 h-28 sm:w-32 sm:h-32 rounded-full bg-gradient-to-tr from-[var(--accent)] via-rose-500 to-amber-500 p-1 shadow-lg mb-3.5">
                                        <div className="w-full h-full rounded-full bg-white flex flex-col items-center justify-center">
                                            <span className="text-4xl font-[family:var(--font-serif)] font-bold text-[var(--accent)]">
                                                燕
                                            </span>
                                            <span className="text-[10px] font-extrabold text-slate-600 uppercase tracking-wider mt-0.5">
                                                Cô Hồng Yên
                                            </span>
                                        </div>
                                    </div>
                                    <h3 className="text-xl sm:text-2xl font-extrabold text-[var(--text)]">
                                        {AUTHOR_INFO.name}
                                    </h3>
                                    <p className="text-xs text-[var(--accent)] font-bold mt-0.5">
                                        {AUTHOR_INFO.role}
                                    </p>
                                    <p className="text-xs text-[var(--muted)] mt-1">
                                        Sinh năm {AUTHOR_INFO.birthYear} • Hotline / Zalo: {AUTHOR_INFO.phone}
                                    </p>

                                    <div className="flex flex-wrap gap-1.5 justify-center mt-3.5">
                                        <span className="px-2.5 py-1 rounded-full text-[11px] font-bold bg-rose-50 text-rose-800 border border-rose-200">
                                            HSK 6 Quốc Tế
                                        </span>
                                        <span className="px-2.5 py-1 rounded-full text-[11px] font-bold bg-amber-50 text-amber-900 border border-amber-200">
                                            HSK 5+ Xuất Sắc
                                        </span>
                                        <span className="px-2.5 py-1 rounded-full text-[11px] font-bold bg-emerald-50 text-emerald-900 border border-emerald-200">
                                            Bằng Giỏi ĐH Ngoại Ngữ
                                        </span>
                                    </div>

                                    <a
                                        href={AUTHOR_INFO.zaloUrl}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="mt-5 w-full inline-flex items-center justify-center gap-2 px-4 py-3 rounded-2xl bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-white text-xs sm:text-sm font-bold shadow-md transition"
                                    >
                                        <span>💬</span>
                                        <span>Chat Zalo Cô Yên ({AUTHOR_INFO.phone})</span>
                                    </a>
                                </div>

                                {/* Right: Credentials & Message */}
                                <div className="lg:col-span-7">
                                    <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-rose-50 text-rose-800 border border-rose-200/80 uppercase tracking-wider mb-3">
                                        <span>🌟</span> Giảng Viên Trực Tiếp Đào Tạo
                                    </div>
                                    <h2 className="text-2xl sm:text-3xl font-extrabold text-[var(--text)] mb-4 leading-tight">
                                        Học Tiếng Trung Thực Chiến Cùng Chuyên Gia Phiên Dịch
                                    </h2>
                                    <p className="text-sm sm:text-base text-[var(--muted)] leading-relaxed mb-4">
                                        Cô <strong>Lê Nguyễn Hồng Yên</strong> tốt nghiệp loại <strong>Giỏi khoa Tiếng Trung trường Đại học Ngoại ngữ – ĐH Đà Nẵng</strong>, đạt chứng chỉ <strong>HSK 6</strong> quốc tế cùng hơn <strong>3 năm kinh nghiệm làm phiên dịch viên</strong> cho các tập đoàn giày da Đài Loan xuất khẩu.
                                    </p>
                                    <p className="text-sm sm:text-base text-[var(--muted)] leading-relaxed mb-6">
                                        Phương pháp giảng dạy trực quan, xóa bỏ lối học vẹt. Học viên được trực tiếp rèn luyện phản xạ ngữ cảnh thực tế, thuật ngữ nhà xưởng và kỹ năng giao tiếp công xưởng – doanh nghiệp để ứng dụng ngay vào công việc.
                                    </p>

                                    <div className="grid grid-cols-3 gap-2.5 sm:gap-3 pt-2">
                                        <div className="p-3 sm:p-4 rounded-2xl bg-[#fcfbf9] border border-slate-200/80 text-center">
                                            <div className="text-base sm:text-xl font-extrabold text-rose-600">3+ Năm</div>
                                            <div className="text-[11px] sm:text-xs text-[var(--muted)] font-semibold mt-0.5">Phiên dịch xưởng</div>
                                        </div>
                                        <div className="p-3 sm:p-4 rounded-2xl bg-[#fcfbf9] border border-slate-200/80 text-center">
                                            <div className="text-base sm:text-xl font-extrabold text-amber-600">3+ Năm</div>
                                            <div className="text-[11px] sm:text-xs text-[var(--muted)] font-semibold mt-0.5">Giảng dạy HSK</div>
                                        </div>
                                        <div className="p-3 sm:p-4 rounded-2xl bg-[#fcfbf9] border border-slate-200/80 text-center">
                                            <div className="text-base sm:text-xl font-extrabold text-emerald-600">100%</div>
                                            <div className="text-[11px] sm:text-xs text-[var(--muted)] font-semibold mt-0.5">Kèm sát học viên</div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Bài viết mới nhất */}
                <section className="py-14 sm:py-20 px-3 sm:px-4 bg-white border-t border-slate-200/70">
                    <div className="container-app">
                        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8 sm:mb-10">
                            <div>
                                <span className="text-xs font-bold uppercase tracking-wider text-[var(--accent)]">
                                    Góc học tập &amp; Tài liệu
                                </span>
                                <h2 className="text-2xl sm:text-3xl md:text-4xl font-[family:var(--font-serif)] font-bold text-[var(--text)] mt-1 tracking-tight">
                                    Bài Viết Mới Nhất
                                </h2>
                                <p className="text-sm sm:text-base text-[var(--muted)] mt-1.5">
                                    Mẹo học tiếng Trung, tổng hợp New HSK 1 &amp; tài liệu thực chiến
                                </p>
                            </div>
                            <Link
                                href="/bai-viet"
                                className="inline-flex items-center gap-1.5 text-sm font-bold text-[var(--accent)] hover:underline self-start sm:self-auto"
                            >
                                Xem tất cả bài viết →
                            </Link>
                        </div>

                        {latestArticles.length > 0 ? (
                            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                                {latestArticles.map((article) => {
                                    const dateText = formatDateVi(article.date);
                                    const imgSrc = article.image || '/images/blog/hoc-tieng-trung.jpg';
                                    return (
                                        <Link
                                            key={article.slug}
                                            href={`/bai-viet/${article.slug}`}
                                            className="group rounded-3xl bg-[#fcfbf9] hover:bg-white border border-slate-200/80 hover:border-[var(--accent)]/40 shadow-xs hover:shadow-xl hover:-translate-y-1 transition-all overflow-hidden flex flex-col justify-between"
                                        >
                                            <div>
                                                <div className="relative aspect-[16/10] w-full bg-slate-100 overflow-hidden">
                                                    <Image
                                                        src={imgSrc}
                                                        alt={article.title || 'Bài viết'}
                                                        fill
                                                        className="object-cover group-hover:scale-105 transition-transform duration-500"
                                                        sizes="(max-width: 768px) 100vw, 33vw"
                                                        quality={70}
                                                    />
                                                </div>
                                                <div className="p-5 sm:p-6">
                                                    {dateText && (
                                                        <p className="text-xs font-medium text-slate-500 mb-2">{dateText}</p>
                                                    )}
                                                    <h3 className="text-base sm:text-lg font-bold text-[var(--text)] group-hover:text-[var(--accent)] transition-colors mb-2 leading-snug line-clamp-2 font-[family:var(--font-serif)]">
                                                        {article.title}
                                                    </h3>
                                                    {article.description && (
                                                        <p className="text-xs sm:text-sm text-[var(--muted)] line-clamp-2 leading-relaxed">
                                                            {article.description}
                                                        </p>
                                                    )}
                                                </div>
                                            </div>
                                            <div className="px-5 sm:px-6 py-3.5 border-t border-slate-200/60 flex items-center justify-between text-xs font-bold text-[var(--accent)]">
                                                <span>Đọc tiếp</span>
                                                <span className="group-hover:translate-x-1 transition-transform">→</span>
                                            </div>
                                        </Link>
                                    );
                                })}
                            </div>
                        ) : (
                            <p className="text-center text-[var(--muted)]">Chưa có bài viết nào.</p>
                        )}
                    </div>
                </section>

                {/* CTA Đăng ký */}
                <section className="py-12 sm:py-20 px-3 sm:px-4 bg-[#fcfbf9]">
                    <div className="container-app">
                        <div className="rounded-[2rem] sm:rounded-[2.5rem] bg-gradient-to-br from-[#1c1917] via-[#29201d] to-[#3a1d1a] text-white p-7 sm:p-12 md:p-14 shadow-2xl relative overflow-hidden">
                            <div
                                aria-hidden="true"
                                className="pointer-events-none select-none absolute -bottom-8 right-6 text-[9rem] sm:text-[13rem] font-[family:var(--font-serif)] font-bold text-white/[0.045] leading-none"
                            >
                                汉语
                            </div>
                            <div className="relative z-10 max-w-2xl">
                                <span className="inline-block px-3 py-1 rounded-full bg-white/10 border border-white/15 text-xs font-bold text-amber-300 mb-4">
                                    Đánh giá trình độ chuẩn HSK 1 → 3
                                </span>
                                <h2 className="text-2xl sm:text-4xl font-extrabold mb-3 tracking-tight leading-tight">
                                    Bạn Đang Ở Trình Độ Tiếng Trung Nào?
                                </h2>
                                <p className="text-sm sm:text-base text-white/75 mb-7 leading-relaxed">
                                    Làm bài test 20 câu trắc nghiệm (HSK 1 → 3) hoàn toàn miễn phí. Biết ngay kết quả và nhận gợi ý xếp lớp chuẩn xác.
                                </p>
                                <div className="flex flex-col sm:flex-row gap-3">
                                    <Link
                                        href="/kiem-tra-trinh-do"
                                        className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-2xl bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-white text-sm sm:text-base font-bold shadow-lg transition"
                                    >
                                        <span>📝</span>
                                        <span>Làm Bài Test Đầu Vào (Miễn Phí)</span>
                                    </Link>
                                    <Link
                                        href="/lien-he"
                                        className="w-full sm:w-auto inline-flex items-center justify-center px-6 py-3.5 rounded-2xl bg-white text-slate-900 hover:bg-slate-100 text-sm sm:text-base font-bold transition"
                                    >
                                        Liên hệ tư vấn
                                    </Link>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>
            </div>
        </main>
    );
}
