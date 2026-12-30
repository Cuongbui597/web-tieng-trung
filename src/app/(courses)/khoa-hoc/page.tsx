import Link from 'next/link';
import { Metadata } from 'next';
import { COURSES_DATA } from '@/lib/coursesData';
import { SITE_URL } from '@/lib/constants';
import { getBreadcrumbSchema, getCollectionPageSchema, toJsonLd } from '@/lib/schema';
import CoursesExplorer from './CoursesExplorer';

export const metadata: Metadata = {
    title: 'Tất Cả Khóa Học Tiếng Trung – HSK 1–3, Công Xưởng & Văn Phòng',
    description:
        'Hệ thống lộ trình đào tạo tiếng Trung bài bản: HSK 1, HSK 2, HSK 3, Giao tiếp Công xưởng và Tiếng Trung Công ty Văn phòng. Lớp nhỏ, thực hành 60%, cam kết đầu ra.',
    alternates: {
        canonical: `${SITE_URL}/khoa-hoc`,
    },
    openGraph: {
        title: 'Tất Cả Khóa Học Tiếng Trung – HSK 1–3, Công Xưởng & Văn Phòng',
        description:
            'Chọn đúng lộ trình tiếng Trung HSK 1–3 hoặc giao tiếp thực chiến công xưởng, văn phòng. Lớp nhỏ kèm sát, cam kết đầu ra.',
        url: `${SITE_URL}/khoa-hoc`,
        type: 'website',
        images: [{ url: `${SITE_URL}/og-image.png`, width: 1200, height: 630, alt: 'Khóa học Tiếng Trung HSK Việt' }],
    },
};

const TRUST_METRICS = [
    { value: '5 Lộ Trình', label: 'Chuẩn HSK & Thực chiến' },
    { value: '60%+', label: 'Thời lượng luyện nói trên lớp' },
    { value: '6 – 10 HV', label: 'Sĩ số lớp nhỏ kèm sát' },
    { value: 'Miễn phí', label: 'Game từ vựng & Shadowing AI' },
];

const ROADMAP_STEPS = [
    {
        step: '01',
        title: 'Nền tảng HSK 1',
        time: '2 – 2.5 tháng',
        desc: 'Phát âm Pinyin chuẩn, 150+ từ cốt lõi, giao tiếp sinh hoạt căn bản.',
        href: '/khoa-hoc/hsk-1',
    },
    {
        step: '02',
        title: 'Mở rộng HSK 2',
        time: '2.5 – 3 tháng',
        desc: '300+ từ vựng, phản xạ đời thường, câu so sánh và đọc hiểu ngắn.',
        href: '/khoa-hoc/hsk-2',
    },
    {
        step: '03',
        title: 'Trung cấp HSK 3',
        time: '3 tháng',
        desc: '600+ từ vựng, làm chủ câu chữ 把/被, tự tin thi chứng chỉ HSK 3.',
        href: '/khoa-hoc/hsk-3',
    },
    {
        step: '04',
        title: 'Thực chiến Nghề nghiệp',
        time: '2 – 2.5 tháng',
        desc: 'Chuyên sâu Tiếng Trung Công xưởng (QC/nhà máy) hoặc Văn phòng – Thương mại.',
        href: '/khoa-hoc/cong-ty',
    },
];

export default function AllCoursesPage() {
    const breadcrumbSchema = getBreadcrumbSchema([
        { name: 'Trang chủ', url: '/' },
        { name: 'Khóa học', url: '/khoa-hoc' },
    ]);

    const collectionSchema = getCollectionPageSchema({
        url: '/khoa-hoc',
        name: 'Tất Cả Khóa Học Tiếng Trung – HSK 1–3, Công Xưởng & Văn Phòng',
        description: 'Danh sách 5 chương trình đào tạo tiếng Trung bài bản và thực chiến tại Tiếng Trung HSK Việt.',
        items: COURSES_DATA.map((c) => ({ url: c.href, name: c.title })),
    });

    return (
        <div className="min-h-screen bg-[#fcfbf9]">
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: toJsonLd(breadcrumbSchema) }} />
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: toJsonLd(collectionSchema) }} />
            {/* Hero Section */}
            <section className="relative overflow-hidden border-b border-slate-200/70 bg-gradient-to-b from-rose-50/70 via-[#fcfbf9] to-[#fcfbf9] pt-12 pb-14 sm:pt-16 sm:pb-20 px-4">
                <div
                    aria-hidden="true"
                    className="pointer-events-none select-none absolute -top-6 right-4 sm:right-12 text-[10rem] sm:text-[15rem] font-[family:var(--font-serif)] font-bold text-[var(--accent)]/[0.045] leading-none"
                >
                    中文
                </div>

                <div className="container-app relative z-10">
                    <div className="max-w-3xl mx-auto text-center">
                        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-rose-200/80 shadow-xs text-xs font-bold text-[var(--accent)] mb-5">
                            <span className="w-2 h-2 rounded-full bg-[var(--accent)]" />
                            Lộ Trình Đào Tạo Chuẩn Quốc Tế &amp; Thực Chiến
                        </div>

                        <h1 className="text-3xl sm:text-5xl lg:text-[3.4rem] font-extrabold text-[var(--text)] tracking-tight leading-[1.12] mb-5">
                            Chọn Đúng Khóa Học,{' '}
                            <span className="text-[var(--accent)] font-[family:var(--font-serif)]">
                                Rút Ngắn Nửa Đường
                            </span>{' '}
                            Chinh Phục Tiếng Trung
                        </h1>

                        <p className="text-base sm:text-lg text-[var(--muted)] leading-relaxed max-w-2xl mx-auto mb-8">
                            Chương trình thiết kế sát thực tế cho người mới bắt đầu, học viên luyện thi HSK 1–3 và người đi làm tại nhà máy, doanh nghiệp.
                        </p>

                        <div className="flex flex-wrap items-center justify-center gap-3">
                            <Link
                                href="/kiem-tra-trinh-do"
                                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-2xl bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-white text-sm sm:text-base font-bold shadow-md transition"
                            >
                                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                                    <path d="M9 11l3 3L22 4" />
                                    <path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11" />
                                </svg>
                                Test Đầu Vào Miễn Phí (20 câu)
                            </Link>
                            <Link
                                href="/dang-ky"
                                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-2xl bg-white hover:bg-slate-50 text-[var(--text)] border border-slate-200 text-sm sm:text-base font-bold shadow-xs transition"
                            >
                                Đăng Ký Học Thử 1 Buổi
                            </Link>
                        </div>
                    </div>

                    {/* Trust Metrics Strip */}
                    <div className="mt-12 grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 max-w-4xl mx-auto">
                        {TRUST_METRICS.map((m, idx) => (
                            <div
                                key={idx}
                                className="rounded-2xl bg-white border border-slate-200/80 px-4 py-4 text-center shadow-xs"
                            >
                                <div className="text-lg sm:text-xl font-extrabold text-[var(--accent)]">
                                    {m.value}
                                </div>
                                <div className="text-xs text-[var(--muted)] font-medium mt-0.5">
                                    {m.label}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Main Interactive Explorer */}
            <section className="py-12 sm:py-16 px-4">
                <div className="container-app">
                    <CoursesExplorer courses={COURSES_DATA} />
                </div>
            </section>

            {/* Visual Roadmap Section */}
            <section className="py-12 sm:py-16 px-4 bg-white border-y border-slate-200/70">
                <div className="container-app">
                    <div className="max-w-2xl mb-10">
                        <span className="text-xs font-bold uppercase tracking-wider text-[var(--accent)]">
                            Lộ trình từng bước
                        </span>
                        <h2 className="text-2xl sm:text-3xl font-bold text-[var(--text)] mt-1">
                            Đi Từ Con Số 0 Đến Giao Tiếp &amp; Làm Việc Tự Tin
                        </h2>
                        <p className="text-sm text-[var(--muted)] mt-2">
                            Bạn có thể đi theo lộ trình chuẩn HSK hoặc rẽ thẳng vào khóa Công xưởng nếu cần giao tiếp nhà máy cấp tốc.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
                        {ROADMAP_STEPS.map((item, idx) => (
                            <Link
                                key={item.step}
                                href={item.href}
                                className="group relative rounded-3xl bg-[#fcfbf9] hover:bg-white border border-slate-200/80 hover:border-[var(--accent)]/40 p-6 transition-all hover:shadow-md flex flex-col justify-between"
                            >
                                <div>
                                    <div className="flex items-center justify-between mb-4">
                                        <span className="inline-flex items-center justify-center w-10 h-10 rounded-2xl bg-[var(--accent)] text-white text-sm font-extrabold">
                                            {item.step}
                                        </span>
                                        <span className="text-xs font-semibold text-slate-500 bg-white border border-slate-200 px-2.5 py-1 rounded-full">
                                            {item.time}
                                        </span>
                                    </div>
                                    <h3 className="text-base font-bold text-[var(--text)] group-hover:text-[var(--accent)] transition-colors mb-2">
                                        {item.title}
                                    </h3>
                                    <p className="text-xs sm:text-sm text-[var(--muted)] leading-relaxed">
                                        {item.desc}
                                    </p>
                                </div>
                                <div className="mt-4 pt-3 border-t border-slate-200/60 flex items-center justify-between text-xs font-bold text-[var(--accent)]">
                                    <span>Giai đoạn {idx + 1}</span>
                                    <span className="group-hover:translate-x-1 transition-transform">→</span>
                                </div>
                            </Link>
                        ))}
                    </div>
                </div>
            </section>

            {/* Quick Comparison Matrix */}
            <section className="py-12 sm:py-16 px-4">
                <div className="container-app">
                    <div className="max-w-2xl mb-8">
                        <span className="text-xs font-bold uppercase tracking-wider text-[var(--accent)]">
                            So sánh tổng quan
                        </span>
                        <h2 className="text-2xl sm:text-3xl font-bold text-[var(--text)] mt-1">
                            Bảng So Sánh Nhanh 5 Khóa Học
                        </h2>
                    </div>

                    <div className="rounded-3xl bg-white border border-slate-200/80 shadow-sm overflow-hidden">
                        <div className="overflow-x-auto">
                            <table className="w-full text-left border-collapse min-w-[700px]">
                                <thead>
                                    <tr className="bg-slate-50/90 border-b border-slate-200/80 text-xs font-bold uppercase tracking-wider text-slate-500">
                                        <th className="py-4 px-5">Khóa học</th>
                                        <th className="py-4 px-4">Cấp độ</th>
                                        <th className="py-4 px-4">Vốn từ</th>
                                        <th className="py-4 px-4">Thời lượng</th>
                                        <th className="py-4 px-4">Trọng tâm đào tạo</th>
                                        <th className="py-4 px-5 text-right">Chi tiết</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-slate-100 text-sm">
                                    {COURSES_DATA.map((c) => (
                                        <tr key={c.slug} className="hover:bg-rose-50/30 transition-colors">
                                            <td className="py-4 px-5 font-bold text-[var(--text)] whitespace-nowrap">
                                                <span className={`font-[family:var(--font-serif)] mr-2 ${c.theme.accentText}`}>
                                                    {c.hanzi}
                                                </span>
                                                {c.title}
                                            </td>
                                            <td className="py-4 px-4 whitespace-nowrap">
                                                <span className={`px-2.5 py-0.5 rounded-full text-xs font-bold ${c.theme.badgeBg} ${c.theme.badgeText}`}>
                                                    {c.levelTag}
                                                </span>
                                            </td>
                                            <td className="py-4 px-4 font-semibold text-slate-700 whitespace-nowrap">
                                                {c.vocab}+ từ
                                            </td>
                                            <td className="py-4 px-4 text-slate-600 whitespace-nowrap">
                                                {c.sessions} buổi
                                            </td>
                                            <td className="py-4 px-4 text-slate-600 max-w-xs">
                                                {c.focusSummary}
                                            </td>
                                            <td className="py-4 px-5 text-right whitespace-nowrap">
                                                <Link
                                                    href={c.href}
                                                    className="inline-flex items-center gap-1 font-bold text-xs text-[var(--accent)] hover:underline"
                                                >
                                                    Xem →
                                                </Link>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>
            </section>

            {/* Free Practice Ecosystem + Final CTA */}
            <section className="pb-16 sm:pb-24 px-4">
                <div className="container-app">
                    <div className="rounded-[2rem] bg-gradient-to-br from-[#1c1917] via-[#29201d] to-[#3a1d1a] text-white p-7 sm:p-12 shadow-xl relative overflow-hidden">
                        <div
                            aria-hidden="true"
                            className="pointer-events-none select-none absolute -bottom-8 right-6 text-[9rem] font-[family:var(--font-serif)] font-bold text-white/[0.04] leading-none"
                        >
                            学习
                        </div>

                        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                            <div className="lg:col-span-7 space-y-4">
                                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 border border-white/15 text-xs font-bold text-amber-300">
                                    Đặc quyền học viên Tiếng Trung HSK Việt
                                </span>
                                <h2 className="text-2xl sm:text-4xl font-extrabold leading-tight">
                                    Học Trên Lớp Kết Hợp Tự Luyện Tương Tác Miễn Phí 24/7
                                </h2>
                                <p className="text-sm sm:text-base text-white/75 leading-relaxed max-w-xl">
                                    Mọi khóa học đều tích hợp miễn phí kho Game từ vựng, Bậc thầy ghép câu và Luyện nói Shadowing chấm điểm phát âm tự động ngay trên website.
                                </p>
                                <div className="flex flex-wrap gap-2.5 pt-2">
                                    <Link
                                        href="/tro-choi"
                                        className="px-4 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 border border-white/15 text-xs sm:text-sm font-bold text-white transition"
                                    >
                                        Game Từ Vựng &amp; Ghép Câu →
                                    </Link>
                                    <Link
                                        href="/luyen-noi"
                                        className="px-4 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 border border-white/15 text-xs sm:text-sm font-bold text-white transition"
                                    >
                                        Luyện Nói Shadowing (%) →
                                    </Link>
                                </div>
                            </div>

                            <div className="lg:col-span-5 flex flex-col sm:flex-row lg:flex-col gap-3">
                                <Link
                                    href="/dang-ky"
                                    className="w-full text-center px-6 py-4 rounded-2xl bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-white font-bold text-sm sm:text-base shadow-lg transition"
                                >
                                    Đăng Ký Tư Vấn &amp; Học Thử Miễn Phí
                                </Link>
                                <Link
                                    href="/hoc-phi"
                                    className="w-full text-center px-6 py-3.5 rounded-2xl bg-white text-slate-900 hover:bg-slate-100 font-bold text-sm sm:text-base transition"
                                >
                                    Xem Bảng Học Phí Chi Tiết
                                </Link>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
}
