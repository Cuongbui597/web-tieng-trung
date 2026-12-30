import Link from 'next/link';
import { getAboutPageSchema, getBreadcrumbSchema, getFounderPersonSchema, toJsonLd } from '@/lib/schema';
import { Metadata } from 'next';
import { SITE_NAME, SITE_PHONE, SITE_EMAIL, SITE_ADDRESS, SITE_URL, AUTHOR_INFO } from '@/lib/constants';

export const metadata: Metadata = {
    title: 'Giới Thiệu Trung Tâm & Giảng Viên',
    description:
        'Tìm hiểu về Trung Tâm Tiếng Trung HSK Việt – Đơn vị đào tạo tiếng Trung HSK 1–3 và giao tiếp công xưởng, văn phòng thực chiến hàng đầu tại Đà Nẵng.',
    keywords: [
        'giới thiệu trung tâm tiếng trung',
        'học tiếng trung đà nẵng',
        'hsk việt',
        'trung tâm hsk',
        'cô lê nguyễn hồng yên',
    ],
    alternates: {
        canonical: `${SITE_URL}/gioi-thieu`,
    },
    openGraph: {
        title: 'Giới Thiệu Trung Tâm Tiếng Trung HSK Việt',
        description: 'Trung tâm đào tạo tiếng Trung thực chiến hàng đầu tại Đà Nẵng cùng Founder Cô Lê Nguyễn Hồng Yên (HSK 6).',
        url: `${SITE_URL}/gioi-thieu`,
        type: 'website',
        images: [{ url: `${SITE_URL}/og-image.png`, width: 1200, height: 630, alt: 'Giới Thiệu Tiếng Trung HSK Việt' }],
    },
};

const STATS = [
    { value: '1.000+', label: 'Học viên tốt nghiệp', sub: 'Đạt chuẩn HSK 1–3 & đi làm', accent: 'text-[var(--accent)]' },
    { value: '98%', label: 'Đỗ kỳ thi HSK', sub: 'Ngay trong lần thi đầu tiên', accent: 'text-emerald-700' },
    { value: 'HSK 6', label: 'Chuẩn năng lực giảng viên', sub: 'Kèm 3+ năm phiên dịch thực chiến', accent: 'text-blue-700' },
    { value: '6 – 8', label: 'Học viên / lớp nhỏ', sub: 'Sửa phát âm từng người mỗi buổi', accent: 'text-amber-700' },
];

const CORE_VALUES = [
    {
        num: '01',
        title: 'Thực Chiến Là Số 1',
        desc: 'Nói được, nghe được, phản xạ tức thì trong nhà máy, văn phòng và đời sống. Loại bỏ lối học vẹt ngữ pháp khô khan không áp dụng được.',
        icon: (
            <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="12" r="9" />
                <circle cx="12" cy="12" r="5" />
                <circle cx="12" cy="12" r="1.5" fill="currentColor" />
            </svg>
        ),
        badge: 'bg-rose-50 text-[var(--accent)] border-rose-200/80',
    },
    {
        num: '02',
        title: 'Tận Tâm Đồng Hành 24/7',
        desc: 'Giảng viên theo sát tiến độ từng buổi, chấm phát âm chi tiết qua bài tập về nhà và hỗ trợ giải đáp thắc mắc ngay trong nhóm lớp.',
        icon: (
            <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
                <circle cx="9" cy="7" r="4" />
                <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
                <path d="M16 3.13a4 4 0 0 1 0 7.75" />
            </svg>
        ),
        badge: 'bg-amber-50 text-amber-800 border-amber-200/80',
    },
    {
        num: '03',
        title: 'Cam Kết Đầu Ra Minh Bạch',
        desc: 'Lộ trình đo lường rõ ràng qua từng bài kiểm tra định kỳ. Hỗ trợ học bù, bảo lưu và học lại miễn phí nếu chưa đạt mục tiêu cam kết.',
        icon: (
            <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
                <polyline points="22 4 12 14.01 9 11.01" />
            </svg>
        ),
        badge: 'bg-emerald-50 text-emerald-700 border-emerald-200/80',
    },
];

const JOURNEY_STEPS = [
    { step: '01', title: 'Đánh giá đầu vào', desc: 'Làm bài test 20 câu hoặc test phát âm trực tiếp để xếp đúng lớp.' },
    { step: '02', title: 'Thực hành 60% trên lớp', desc: 'Sửa thanh điệu, luyện phản xạ theo tình huống công việc & đời sống.' },
    { step: '03', title: 'Tự luyện Game & AI 24/7', desc: 'Ôn từ vựng qua Game, Ghép câu và Shadowing chấm điểm % miễn phí.' },
    { step: '04', title: 'Đạt chuẩn đầu ra', desc: 'Tự tin thi chứng chỉ HSK 1–3 hoặc giao tiếp thực chiến tại công ty/xưởng.' },
];

export default function AboutPage() {
    const breadcrumbSchema = getBreadcrumbSchema([
        { name: 'Trang chủ', url: '/' },
        { name: 'Giới thiệu', url: '/gioi-thieu' },
    ]);
    const aboutSchema = getAboutPageSchema('/gioi-thieu', 'Giới Thiệu Trung Tâm Tiếng Trung HSK Việt');
    const founderSchema = getFounderPersonSchema();

    return (
        <main className="min-h-screen bg-[#fcfbf9]">
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: toJsonLd(breadcrumbSchema) }}
            />
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: toJsonLd(aboutSchema) }}
            />
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: toJsonLd(founderSchema) }}
            />

            {/* Editorial Hero */}
            <section className="relative overflow-hidden border-b border-slate-200/70 bg-gradient-to-b from-rose-50/75 via-[#fcfbf9] to-[#fcfbf9] pt-12 pb-14 sm:pt-16 sm:pb-20 px-4">
                <div
                    aria-hidden="true"
                    className="pointer-events-none select-none absolute -top-6 right-4 sm:right-12 text-[9rem] sm:text-[15rem] font-[family:var(--font-serif)] font-bold text-[var(--accent)]/[0.045] leading-none"
                >
                    笃学
                </div>

                <div className="container-app relative z-10">
                    <div className="max-w-3xl mx-auto text-center">
                        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-rose-200/80 shadow-xs text-xs font-bold text-[var(--accent)] mb-5">
                            <span className="w-2 h-2 rounded-full bg-[var(--accent)]" />
                            Tâm Huyết · Thực Chiến · Hiệu Quả Bền Vững
                        </div>
                        <h1 className="text-3xl sm:text-5xl lg:text-[3.3rem] font-extrabold text-[var(--text)] tracking-tight leading-[1.12] mb-5">
                            Về{' '}
                            <span className="text-[var(--accent)] font-[family:var(--font-serif)]">
                                {SITE_NAME}
                            </span>
                        </h1>
                        <p className="text-base sm:text-lg text-[var(--muted)] leading-relaxed max-w-2xl mx-auto">
                            Chúng tôi xây dựng lộ trình học tiếng Trung thực tế, dễ tiếp thu và ứng dụng ngay vào công việc — giúp học viên tự tin mở rộng cơ hội nghề nghiệp và thu nhập.
                        </p>
                    </div>

                    {/* 4 Stat KPI Cards */}
                    <div className="mt-12 grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 max-w-5xl mx-auto">
                        {STATS.map((s) => (
                            <div
                                key={s.label}
                                className="rounded-2xl sm:rounded-3xl bg-white border border-slate-200/80 p-5 sm:p-6 text-center shadow-xs"
                            >
                                <div className={`text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight ${s.accent}`}>
                                    {s.value}
                                </div>
                                <div className="text-xs sm:text-sm font-bold text-[var(--text)] mt-1">
                                    {s.label}
                                </div>
                                <div className="text-[11px] sm:text-xs text-[var(--muted)] mt-0.5">
                                    {s.sub}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Mission & Two Core Pillars */}
            <section className="py-14 sm:py-20 px-4">
                <div className="container-app grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
                    <div className="lg:col-span-7 space-y-4">
                        <div className="text-2xl sm:text-3xl font-[family:var(--font-serif)] font-bold text-[var(--accent)]">
                            笃学尚行 · 止于至善
                        </div>
                        <h2 className="text-2xl sm:text-3xl font-extrabold text-[var(--text)] tracking-tight">
                            Sứ Mệnh Đào Tạo Thực Chiến Từ Kinh Nghiệm Thật
                        </h2>
                        <p className="text-sm sm:text-base text-[var(--muted)] leading-relaxed">
                            {SITE_NAME} được sáng lập bởi cô <strong>Lê Nguyễn Hồng Yên</strong> – Cử nhân loại Giỏi chuyên ngành Ngôn ngữ Trung Quốc tại <strong>Đại học Ngoại ngữ – Đại học Đà Nẵng</strong>, đạt chứng chỉ <strong>HSK 6</strong> cao cấp cùng hơn 3 năm kinh nghiệm phiên dịch hiện trường tại các tập đoàn sản xuất Đài Loan ngành Giày da – May mặc.
                        </p>
                        <p className="text-sm sm:text-base text-[var(--muted)] leading-relaxed">
                            Chúng tôi hiểu rằng học ngoại ngữ không chỉ là ghi nhớ từ vựng trên giấy mà là xây dựng phản xạ nghe – nói tự nhiên, nắm chắc thuật ngữ chuyên ngành và áp dụng ngay để nâng cao thu nhập.
                        </p>
                    </div>

                    <div className="lg:col-span-5 space-y-4">
                        <div className="rounded-3xl bg-white border border-slate-200/80 p-6 shadow-xs">
                            <span className="inline-block px-2.5 py-0.5 rounded-full bg-rose-100 text-rose-800 text-[11px] font-bold mb-2">
                                Trụ cột 01
                            </span>
                            <h3 className="text-base sm:text-lg font-bold text-[var(--text)] mb-1.5">
                                Luyện Thi HSK Chuẩn Quốc Tế (HSK 1 – 3)
                            </h3>
                            <p className="text-xs sm:text-sm text-[var(--muted)] leading-relaxed">
                                Giáo trình chuẩn hóa từ Pinyin sơ cấp đến trung cấp 600+ từ, kết hợp luyện đề sát thực tế giúp học viên thi đậu ngay lần đầu.
                            </p>
                        </div>

                        <div className="rounded-3xl bg-white border border-slate-200/80 p-6 shadow-xs">
                            <span className="inline-block px-2.5 py-0.5 rounded-full bg-amber-100 text-amber-900 text-[11px] font-bold mb-2">
                                Trụ cột 02
                            </span>
                            <h3 className="text-base sm:text-lg font-bold text-[var(--text)] mb-1.5">
                                Tiếng Trung Công Xưởng &amp; Doanh Nghiệp
                            </h3>
                            <p className="text-xs sm:text-sm text-[var(--muted)] leading-relaxed">
                                Chương trình chuyên biệt cho công nhân, QC/KCS, quản lý chuyền và nhân viên văn phòng, xuất nhập khẩu làm việc với đối tác Hoa – Đài.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Founder & Lead Instructor Spotlight */}
            <section className="py-14 sm:py-20 px-4 bg-white border-y border-slate-200/70">
                <div className="container-app max-w-5xl">
                    <div className="text-center max-w-2xl mx-auto mb-10">
                        <span className="inline-block px-3.5 py-1 rounded-full bg-rose-50 border border-rose-200/80 text-xs font-bold text-[var(--accent)] mb-3">
                            Đội Ngũ Giảng Dạy &amp; Chuyên Môn
                        </span>
                        <h2 className="text-2xl sm:text-4xl font-extrabold text-[var(--text)] tracking-tight">
                            Người Đồng Hành Trực Tiếp Cùng Bạn
                        </h2>
                        <p className="text-sm text-[var(--muted)] mt-2">
                            Giảng viên chuẩn HSK 6 quốc tế, trực tiếp kèm sát tiến độ phát âm của từng học viên.
                        </p>
                    </div>

                    <div className="rounded-[2rem] bg-[#fcfbf9] border border-slate-200/80 p-6 sm:p-10 shadow-sm grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                        {/* Left Profile Card */}
                        <div className="lg:col-span-5 rounded-3xl bg-white border border-slate-200/80 p-6 text-center shadow-xs">
                            <div className="w-28 h-28 mx-auto rounded-full bg-gradient-to-tr from-[var(--accent)] via-rose-500 to-amber-500 p-1 shadow-md mb-4">
                                <div className="w-full h-full rounded-full bg-white flex flex-col items-center justify-center">
                                    <span className="text-3xl font-[family:var(--font-serif)] font-bold text-[var(--accent)]">
                                        燕
                                    </span>
                                    <span className="text-[10px] font-extrabold text-slate-600 uppercase tracking-wider mt-0.5">
                                        Cô Hồng Yên
                                    </span>
                                </div>
                            </div>

                            <h3 className="text-xl font-extrabold text-[var(--text)]">
                                {AUTHOR_INFO.name}
                            </h3>
                            <p className="text-xs font-bold text-[var(--accent)] mt-0.5">
                                {AUTHOR_INFO.role}
                            </p>
                            <p className="text-xs text-[var(--muted)] mt-1">
                                Sinh năm {AUTHOR_INFO.birthYear} • Hotline: {AUTHOR_INFO.phone}
                            </p>

                            <ul className="mt-5 pt-4 border-t border-slate-100 space-y-2.5 text-left text-xs sm:text-sm text-slate-700">
                                {[
                                    'Cử nhân loại Giỏi – ĐH Ngoại ngữ Đà Nẵng',
                                    'Chứng chỉ HSK 5+, HSK 6 & HSKK Cao cấp',
                                    '3+ năm phiên dịch Giày da – May mặc Đài Loan',
                                    '3+ năm kinh nghiệm giảng dạy HSK & thực chiến',
                                ].map((cred, idx) => (
                                    <li key={idx} className="flex items-start gap-2">
                                        <svg className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                                            <polyline points="20 6 9 17 4 12" />
                                        </svg>
                                        <span className="font-medium">{cred}</span>
                                    </li>
                                ))}
                            </ul>

                            <a
                                href={AUTHOR_INFO.zaloUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="mt-5 w-full inline-flex items-center justify-center gap-2 px-4 py-3 rounded-2xl bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-white text-xs sm:text-sm font-bold shadow-sm transition"
                            >
                                Liên Hệ Trực Tiếp Cô Yên ({AUTHOR_INFO.phone})
                            </a>
                        </div>

                        {/* Right Experience Details */}
                        <div className="lg:col-span-7 space-y-4">
                            <div className="rounded-2xl bg-white border border-slate-200/80 p-5 shadow-2xs">
                                <div className="text-xs font-extrabold uppercase tracking-wider text-amber-800 mb-1.5">
                                    01 · Trình Độ Học Vấn &amp; Bằng Cấp
                                </div>
                                <p className="text-sm text-[var(--muted)] leading-relaxed">
                                    Tốt nghiệp <strong>loại Giỏi ngành Ngôn ngữ Trung Quốc</strong> tại Trường Đại học Ngoại ngữ – Đại học Đà Nẵng. Sở hữu chứng chỉ <strong>HSK 6</strong> (cấp độ cao nhất theo chuẩn Hán ngữ quốc tế) cùng <strong>HSK 5+</strong> và khẩu ngữ <strong>HSKK Cao cấp</strong>.
                                </p>
                            </div>

                            <div className="rounded-2xl bg-white border border-slate-200/80 p-5 shadow-2xs">
                                <div className="text-xs font-extrabold uppercase tracking-wider text-rose-800 mb-1.5">
                                    02 · Kinh Nghiệm Phiên Dịch Thực Chiến
                                </div>
                                <p className="text-sm text-[var(--muted)] leading-relaxed">
                                    Hơn <strong>3 năm làm phiên dịch viên hiện trường</strong> cho các tập đoàn &amp; doanh nghiệp Đài Loan ngành Giày da – May mặc xuất khẩu. Trực tiếp dịch đàm phán hợp đồng, dịch kỹ thuật dây chuyền, an toàn nhà xưởng và điều hành sản xuất cùng chuyên gia bản ngữ.
                                </p>
                            </div>

                            <div className="rounded-2xl bg-white border border-slate-200/80 p-5 shadow-2xs">
                                <div className="text-xs font-extrabold uppercase tracking-wider text-emerald-800 mb-1.5">
                                    03 · Triết Lý Giảng Dạy &amp; Tâm Huyết
                                </div>
                                <p className="text-sm text-[var(--muted)] leading-relaxed">
                                    Mang 100% kinh nghiệm làm việc thực tế vào từng giáo án. Học viên không chỉ được rèn phát âm chuẩn, đặt câu tự nhiên mà còn được trang bị kỹ năng giao tiếp công xưởng, đàm phán và văn hóa ứng xử doanh nghiệp Hoa – Đài.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Core Values */}
            <section className="py-14 sm:py-20 px-4">
                <div className="container-app">
                    <div className="max-w-2xl mb-10">
                        <span className="text-xs font-bold uppercase tracking-wider text-[var(--accent)]">
                            Nguyên tắc đào tạo
                        </span>
                        <h2 className="text-2xl sm:text-3xl font-extrabold text-[var(--text)] mt-1">
                            3 Giá Trị Cốt Lõi Tại {SITE_NAME}
                        </h2>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        {CORE_VALUES.map((val) => (
                            <div
                                key={val.num}
                                className="rounded-3xl bg-white border border-slate-200/80 p-6 sm:p-7 shadow-xs hover:shadow-md transition"
                            >
                                <div className="flex items-center justify-between mb-5">
                                    <div className={`w-12 h-12 rounded-2xl border flex items-center justify-center ${val.badge}`}>
                                        {val.icon}
                                    </div>
                                    <span className="text-xs font-extrabold text-slate-300 font-mono">
                                        {val.num}
                                    </span>
                                </div>
                                <h3 className="text-lg font-bold text-[var(--text)] mb-2">
                                    {val.title}
                                </h3>
                                <p className="text-sm text-[var(--muted)] leading-relaxed">
                                    {val.desc}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Student Learning Journey */}
            <section className="py-14 sm:py-16 px-4 bg-white border-y border-slate-200/70">
                <div className="container-app">
                    <div className="max-w-2xl mb-9">
                        <span className="text-xs font-bold uppercase tracking-wider text-[var(--accent)]">
                            Quy trình bài bản
                        </span>
                        <h2 className="text-2xl sm:text-3xl font-extrabold text-[var(--text)] mt-1">
                            4 Bước Để Học Viên Làm Chủ Tiếng Trung
                        </h2>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                        {JOURNEY_STEPS.map((s) => (
                            <div
                                key={s.step}
                                className="rounded-2xl bg-[#fcfbf9] border border-slate-200/80 p-5"
                            >
                                <span className="inline-flex items-center justify-center w-9 h-9 rounded-xl bg-[var(--accent)] text-white text-xs font-extrabold mb-3.5">
                                    {s.step}
                                </span>
                                <h3 className="font-bold text-base text-[var(--text)] mb-1.5">
                                    {s.title}
                                </h3>
                                <p className="text-xs sm:text-sm text-[var(--muted)] leading-relaxed">
                                    {s.desc}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Campus & Contact CTA */}
            <section className="py-14 sm:py-20 px-4">
                <div className="container-app">
                    <div className="rounded-[2rem] bg-gradient-to-br from-[#1c1917] via-[#29201d] to-[#3a1d1a] text-white p-8 sm:p-12 shadow-xl relative overflow-hidden">
                        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                            <div className="lg:col-span-7 space-y-3">
                                <span className="inline-block px-3 py-1 rounded-full bg-white/10 border border-white/15 text-xs font-bold text-amber-300">
                                    Cơ sở đào tạo tại Đà Nẵng &amp; Online toàn quốc
                                </span>
                                <h2 className="text-2xl sm:text-4xl font-extrabold leading-tight">
                                    Ghé Thăm Cơ Sở Hoặc Đăng Ký Học Thử Miễn Phí
                                </h2>
                                <div className="text-sm text-white/80 space-y-1 pt-1">
                                    <p><strong>Địa chỉ:</strong> {SITE_ADDRESS}</p>
                                    <p><strong>Hotline:</strong> {SITE_PHONE} • <strong>Email:</strong> {SITE_EMAIL}</p>
                                </div>
                            </div>
                            <div className="lg:col-span-5 flex flex-col sm:flex-row lg:flex-col gap-3">
                                <Link
                                    href="/dang-ky"
                                    className="w-full text-center px-6 py-4 rounded-2xl bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-white font-bold text-sm sm:text-base shadow-lg transition"
                                >
                                    Đăng Ký Học Thử Miễn Phí
                                </Link>
                                <Link
                                    href="/lien-he"
                                    className="w-full text-center px-6 py-3.5 rounded-2xl bg-white text-slate-900 hover:bg-slate-100 font-bold text-sm sm:text-base transition"
                                >
                                    Liên Hệ Tuyển Sinh
                                </Link>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </main>
    );
}
