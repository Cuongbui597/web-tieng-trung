import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Metadata } from 'next';
import { getLessonsByCategory } from '@/lib/lessons';
import { COURSES_DATA, getCourseBySlug } from '@/lib/coursesData';
import { SITE_URL } from '@/lib/constants';
import { getBreadcrumbSchema, getCourseSchema, getFAQSchema, toJsonLd } from '@/lib/schema';
import LessonCard from '@/components/LessonCard';
import CourseFaqAccordion from './CourseFaqAccordion';

interface Props {
    params: Promise<{ 'cap-do': string }>;
}

export async function generateStaticParams() {
    return COURSES_DATA.map((course) => ({ 'cap-do': course.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
    const { 'cap-do': capDo } = await params;
    const info = getCourseBySlug(capDo);
    if (!info) return {};
    const pageUrl = `${SITE_URL}${info.href}`;
    return {
        title: `Khóa Học ${info.title}`,
        description: info.desc,
        keywords: [
            `khóa học ${info.shortTitle.toLowerCase()}`,
            info.title.toLowerCase(),
            'học tiếng trung đà nẵng',
            'luyện thi hsk',
            'tiếng trung thực chiến',
        ],
        alternates: {
            canonical: pageUrl,
        },
        openGraph: {
            title: `Khóa Học ${info.title} | Tiếng Trung HSK Việt`,
            description: info.desc,
            url: pageUrl,
            type: 'website',
            images: [{ url: `${SITE_URL}/og-image.png`, width: 1200, height: 630, alt: `Khóa học ${info.title}` }],
        },
    };
}

export default async function CourseDetailPage({ params }: Props) {
    const { 'cap-do': capDo } = await params;
    const info = getCourseBySlug(capDo);
    if (!info) notFound();

    const lessons = await getLessonsByCategory(capDo);
    const nextCourse = info.nextCourseSlug ? getCourseBySlug(info.nextCourseSlug) : null;
    const otherCourses = COURSES_DATA.filter((c) => c.slug !== info.slug);

    const breadcrumbSchema = getBreadcrumbSchema([
        { name: 'Trang chủ', url: '/' },
        { name: 'Khóa học', url: '/khoa-hoc' },
        { name: info.title, url: info.href },
    ]);

    const courseSchema = getCourseSchema({
        url: info.href,
        name: `Khóa Học Tiếng Trung ${info.title}`,
        description: info.desc,
        courseCode: info.slug.toUpperCase(),
        educationalLevel: info.levelTag,
        sessions: info.sessions,
        priceVnd: info.priceVnd,
        teaches: info.outcomes,
    });

    const faqSchema = getFAQSchema(info.faqs.map((f) => ({ question: f.q, answer: f.a })));

    return (
        <div className="min-h-screen bg-[#fcfbf9]">
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: toJsonLd(breadcrumbSchema) }} />
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: toJsonLd(courseSchema) }} />
            {faqSchema && (
                <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: toJsonLd(faqSchema) }} />
            )}
            {/* Editorial Course Hero */}
            <section className={`relative overflow-hidden border-b border-slate-200/70 bg-gradient-to-br ${info.theme.heroBg} pt-8 pb-12 sm:pt-12 sm:pb-16 px-4`}>
                <div
                    aria-hidden="true"
                    className="pointer-events-none select-none absolute -bottom-8 right-4 sm:right-12 text-[9rem] sm:text-[14rem] font-[family:var(--font-serif)] font-bold text-slate-900/[0.045] leading-none"
                >
                    {info.hanzi}
                </div>

                <div className="container-app relative z-10">
                    {/* Breadcrumb */}
                    <nav className="flex items-center flex-wrap gap-2 text-xs sm:text-sm text-[var(--muted)] mb-6">
                        <Link href="/" className="hover:text-[var(--text)] transition">Trang chủ</Link>
                        <span className="text-slate-300">/</span>
                        <Link href="/khoa-hoc" className="hover:text-[var(--text)] transition">Khóa học</Link>
                        <span className="text-slate-300">/</span>
                        <span className="text-[var(--text)] font-bold">{info.title}</span>
                    </nav>

                    <div className="max-w-3xl">
                        <div className="flex flex-wrap items-center gap-2 mb-4">
                            <span className={`px-3 py-1 rounded-full text-xs font-bold ${info.theme.badgeBg} ${info.theme.badgeText}`}>
                                {info.levelTag}
                            </span>
                            <span className="px-3 py-1 rounded-full text-xs font-bold bg-white/90 text-slate-700 border border-slate-200/80">
                                {info.categoryLabel}
                            </span>
                        </div>

                        <div className="flex items-baseline gap-3 mb-2">
                            <span className={`text-3xl sm:text-4xl font-[family:var(--font-serif)] font-bold ${info.theme.accentText}`}>
                                {info.hanzi}
                            </span>
                            <span className="text-sm font-semibold text-slate-500">{info.pinyin}</span>
                        </div>

                        <h1 className="text-3xl sm:text-5xl font-extrabold text-[var(--text)] tracking-tight leading-[1.12] mb-4">
                            {info.title}
                        </h1>

                        <p className="text-base sm:text-lg text-[var(--muted)] leading-relaxed mb-7">
                            {info.desc}
                        </p>

                        {/* 4 Key KPI Cards */}
                        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                            <div className="rounded-2xl bg-white/95 border border-slate-200/80 p-3.5 shadow-2xs">
                                <div className="text-[11px] font-semibold text-slate-500">Vốn từ mục tiêu</div>
                                <div className="text-base sm:text-lg font-extrabold text-[var(--text)] mt-0.5">{info.vocab}+ từ</div>
                            </div>
                            <div className="rounded-2xl bg-white/95 border border-slate-200/80 p-3.5 shadow-2xs">
                                <div className="text-[11px] font-semibold text-slate-500">Khung chương trình</div>
                                <div className="text-base sm:text-lg font-extrabold text-[var(--text)] mt-0.5">{info.modules.length} học phần</div>
                            </div>
                            <div className="rounded-2xl bg-white/95 border border-slate-200/80 p-3.5 shadow-2xs">
                                <div className="text-[11px] font-semibold text-slate-500">Thời lượng</div>
                                <div className="text-base sm:text-lg font-extrabold text-[var(--text)] mt-0.5">{info.sessions} buổi</div>
                            </div>
                            <div className="rounded-2xl bg-white/95 border border-slate-200/80 p-3.5 shadow-2xs">
                                <div className="text-[11px] font-semibold text-slate-500">Cam kết</div>
                                <div className="text-base sm:text-lg font-extrabold text-emerald-700 mt-0.5">Chuẩn đầu ra</div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Main 2-Column Content + Sticky Enrollment Sidebar */}
            <section className="py-10 sm:py-14 px-4">
                <div className="container-app grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
                    {/* Left Content Column */}
                    <div className="lg:col-span-8 space-y-10 sm:space-y-12">
                        {/* Đối tượng & Đầu ra */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                            <div className="rounded-3xl bg-white border border-slate-200/80 p-6 sm:p-7 shadow-xs">
                                <div className="inline-flex items-center justify-center w-10 h-10 rounded-2xl bg-rose-50 text-[var(--accent)] border border-rose-200/70 mb-4">
                                    <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                        <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
                                        <circle cx="9" cy="7" r="4" />
                                        <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
                                        <path d="M16 3.13a4 4 0 0 1 0 7.75" />
                                    </svg>
                                </div>
                                <h2 className="text-lg font-bold text-[var(--text)] mb-3.5">
                                    Khóa Học Này Dành Cho Ai?
                                </h2>
                                <ul className="space-y-3 text-sm text-[var(--muted)] leading-relaxed">
                                    {info.targetAudience.map((item, idx) => (
                                        <li key={idx} className="flex items-start gap-2.5">
                                            <span className="w-1.5 h-1.5 rounded-full bg-[var(--accent)] shrink-0 mt-2" />
                                            <span>{item}</span>
                                        </li>
                                    ))}
                                </ul>
                            </div>

                            <div className="rounded-3xl bg-white border border-slate-200/80 p-6 sm:p-7 shadow-xs">
                                <div className="inline-flex items-center justify-center w-10 h-10 rounded-2xl bg-emerald-50 text-emerald-700 border border-emerald-200/70 mb-4">
                                    <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                                        <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
                                        <polyline points="22 4 12 14.01 9 11.01" />
                                    </svg>
                                </div>
                                <h2 className="text-lg font-bold text-[var(--text)] mb-3.5">
                                    Mục Tiêu Đầu Ra Cam Kết
                                </h2>
                                <ul className="space-y-3 text-sm text-[var(--muted)] leading-relaxed">
                                    {info.outcomes.map((item, idx) => (
                                        <li key={idx} className="flex items-start gap-2.5">
                                            <svg className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                                                <polyline points="20 6 9 17 4 12" />
                                            </svg>
                                            <span>{item}</span>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </div>

                        {/* Khung chương trình chi tiết */}
                        <div>
                            <div className="mb-5">
                                <span className="text-xs font-bold uppercase tracking-wider text-[var(--accent)]">
                                    Giáo trình có hệ thống
                                </span>
                                <h2 className="text-xl sm:text-2xl font-bold text-[var(--text)] mt-0.5">
                                    Nội Dung Khung Chương Trình ({info.modules.length} Học Phần)
                                </h2>
                            </div>

                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                {info.modules.map((mod, i) => (
                                    <div
                                        key={i}
                                        className="rounded-2xl bg-white border border-slate-200/80 hover:border-[var(--accent)]/40 p-5 shadow-2xs hover:shadow-md transition-all"
                                    >
                                        <div className="flex items-center gap-2.5 mb-2">
                                            <span className="inline-flex items-center justify-center px-2.5 py-0.5 rounded-lg bg-rose-50 text-[var(--accent)] text-xs font-extrabold border border-rose-200/70">
                                                Học phần 0{i + 1}
                                            </span>
                                        </div>
                                        <h3 className="font-bold text-sm sm:text-base text-[var(--text)] mb-1.5">
                                            {mod.title}
                                        </h3>
                                        <p className="text-xs sm:text-sm text-[var(--muted)] leading-relaxed">
                                            {mod.detail}
                                        </p>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Bài học mẫu trực tuyến */}
                        {lessons.length > 0 && (
                            <div>
                                <div className="mb-5">
                                    <span className="text-xs font-bold uppercase tracking-wider text-[var(--accent)]">
                                        Học thử ngay
                                    </span>
                                    <h2 className="text-xl sm:text-2xl font-bold text-[var(--text)] mt-0.5">
                                        Bài Học Trực Tuyến Đã Xuất Bản
                                    </h2>
                                    <p className="text-xs sm:text-sm text-[var(--muted)] mt-1">
                                        Nhấp vào bài để xem đầy đủ hội thoại, Pinyin và từ vựng trọng tâm.
                                    </p>
                                </div>

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                                    {lessons.map((lesson) => (
                                        <LessonCard key={lesson.slug} lesson={lesson} />
                                    ))}
                                </div>
                            </div>
                        )}

                        {/* Hình thức đào tạo & Công cụ đi kèm */}
                        <div className="rounded-3xl bg-white border border-slate-200/80 p-6 sm:p-8 shadow-xs">
                            <h2 className="text-xl font-bold text-[var(--text)] mb-5">
                                Hình Thức Học &amp; Hệ Sinh Thái Tự Luyện
                            </h2>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
                                <div className="p-4 rounded-2xl bg-[#fcfbf9] border border-slate-200/70">
                                    <div className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-1">
                                        Hình thức đào tạo
                                    </div>
                                    <p className="text-sm font-medium text-[var(--text)] leading-relaxed">
                                        {info.format}
                                    </p>
                                </div>
                                <div className="p-4 rounded-2xl bg-[#fcfbf9] border border-slate-200/70">
                                    <div className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-1">
                                        Giáo trình &amp; Học liệu
                                    </div>
                                    <p className="text-sm font-medium text-[var(--text)] leading-relaxed">
                                        {info.materials}
                                    </p>
                                </div>
                            </div>
                            <div className="flex flex-wrap gap-2.5">
                                <Link href="/luyen-noi" className="px-4 py-2.5 rounded-xl bg-rose-50 hover:bg-rose-100 border border-rose-200 text-xs sm:text-sm font-bold text-rose-800 transition">
                                    Luyện Nói Shadowing (%) →
                                </Link>
                                <Link href="/tro-choi" className="px-4 py-2.5 rounded-xl bg-amber-50 hover:bg-amber-100 border border-amber-200 text-xs sm:text-sm font-bold text-amber-900 transition">
                                    Game Từ Vựng &amp; Ghép Câu →
                                </Link>
                                <Link href="/kiem-tra-trinh-do" className="px-4 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 border border-slate-200 text-xs sm:text-sm font-bold text-slate-800 transition">
                                    Test Đầu Vào Miễn Phí →
                                </Link>
                            </div>
                        </div>

                        {/* Interactive FAQ Accordion */}
                        <div>
                            <div className="mb-5">
                                <span className="text-xs font-bold uppercase tracking-wider text-[var(--accent)]">
                                    Giải đáp thắc mắc
                                </span>
                                <h2 className="text-xl sm:text-2xl font-bold text-[var(--text)] mt-0.5">
                                    Câu Hỏi Thường Gặp
                                </h2>
                            </div>
                            <CourseFaqAccordion faqs={info.faqs} />
                        </div>

                        {/* Next Course Progression */}
                        {nextCourse && (
                            <div className="rounded-3xl bg-gradient-to-r from-slate-900 to-slate-800 text-white p-6 sm:p-7 flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-md">
                                <div>
                                    <span className="text-[11px] font-bold uppercase tracking-wider text-amber-300">
                                        Lộ trình tiếp theo gợi ý
                                    </span>
                                    <h3 className="text-lg sm:text-xl font-bold mt-1">
                                        {nextCourse.hanzi} · {nextCourse.title}
                                    </h3>
                                    <p className="text-xs sm:text-sm text-white/75 mt-1 max-w-md">
                                        {nextCourse.focusSummary}
                                    </p>
                                </div>
                                <Link
                                    href={nextCourse.href}
                                    className="shrink-0 px-5 py-3 rounded-xl bg-white text-slate-900 hover:bg-slate-100 text-xs sm:text-sm font-bold transition text-center"
                                >
                                    Xem khóa tiếp theo →
                                </Link>
                            </div>
                        )}
                    </div>

                    {/* Right Sticky Enrollment Sidebar */}
                    <aside className="lg:col-span-4 lg:sticky lg:top-24 space-y-5">
                        <div className="rounded-3xl bg-white border border-slate-200/90 shadow-lg overflow-hidden">
                            <div className={`h-2 w-full bg-gradient-to-r ${info.theme.topBar}`} />
                            <div className="p-6 space-y-5">
                                <div>
                                    <span className="text-xs font-bold uppercase tracking-wider text-[var(--accent)]">
                                        Đăng ký tư vấn &amp; xếp lớp
                                    </span>
                                    <h3 className="text-xl font-extrabold text-[var(--text)] mt-1">
                                        {info.title}
                                    </h3>
                                    <p className="text-xs text-[var(--muted)] mt-1">
                                        {info.duration}
                                    </p>
                                </div>

                                <ul className="space-y-2.5 text-xs sm:text-sm text-slate-700 pt-2 border-t border-slate-100">
                                    {[
                                        'Tặng 01 buổi học thử & đánh giá phát âm miễn phí',
                                        'Miễn phí kho Game từ vựng & Luyện nói Shadowing',
                                        'Hỗ trợ học bù, bảo lưu & chuyển ca linh hoạt',
                                        'Giáo viên kèm sát, sửa phát âm từng học viên',
                                    ].map((perk, idx) => (
                                        <li key={idx} className="flex items-start gap-2">
                                            <svg className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                                                <polyline points="20 6 9 17 4 12" />
                                            </svg>
                                            <span>{perk}</span>
                                        </li>
                                    ))}
                                </ul>

                                <div className="space-y-2.5 pt-2">
                                    <Link
                                        href="/dang-ky"
                                        className="w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-2xl bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-white font-bold text-sm shadow-md transition"
                                    >
                                        Đăng Ký Khóa Học Này
                                    </Link>
                                    <Link
                                        href="/hoc-phi"
                                        className="w-full inline-flex items-center justify-center px-5 py-3 rounded-2xl bg-slate-100 hover:bg-slate-200 text-[var(--text)] font-bold text-sm transition"
                                    >
                                        Xem Bảng Học Phí
                                    </Link>
                                    <Link
                                        href="/kiem-tra-trinh-do"
                                        className="w-full inline-flex items-center justify-center px-5 py-2.5 rounded-2xl border border-slate-200 hover:border-[var(--accent)] hover:text-[var(--accent)] text-slate-600 font-semibold text-xs transition"
                                    >
                                        Làm Test Đầu Vào Miễn Phí (20 câu)
                                    </Link>
                                </div>
                            </div>
                        </div>

                        {/* Quick Switch Other Courses */}
                        <div className="rounded-3xl bg-white border border-slate-200/80 p-5 shadow-xs">
                            <div className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-3">
                                Các khóa học khác
                            </div>
                            <div className="space-y-2">
                                {otherCourses.map((c) => (
                                    <Link
                                        key={c.slug}
                                        href={c.href}
                                        className="flex items-center justify-between gap-2 px-3 py-2.5 rounded-xl hover:bg-slate-50 border border-transparent hover:border-slate-200/80 transition group"
                                    >
                                        <div className="min-w-0">
                                            <div className="text-xs font-bold text-[var(--text)] group-hover:text-[var(--accent)] truncate">
                                                <span className={`font-[family:var(--font-serif)] mr-1.5 ${c.theme.accentText}`}>{c.hanzi}</span>
                                                {c.title}
                                            </div>
                                            <div className="text-[11px] text-slate-400">{c.vocab}+ từ · {c.sessions} buổi</div>
                                        </div>
                                        <span className="text-xs text-slate-400 group-hover:text-[var(--accent)] shrink-0">→</span>
                                    </Link>
                                ))}
                            </div>
                        </div>
                    </aside>
                </div>
            </section>
        </div>
    );
}
