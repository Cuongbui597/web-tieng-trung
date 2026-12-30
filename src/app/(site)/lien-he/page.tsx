import Link from 'next/link';
import { getBreadcrumbSchema, getContactPageSchema, toJsonLd } from '@/lib/schema';
import { Metadata } from 'next';
import { SITE_PHONE, SITE_EMAIL, SITE_ADDRESS, SITE_HOURS, SITE_URL, AUTHOR_INFO } from '@/lib/constants';

export const metadata: Metadata = {
    title: 'Liên Hệ Tuyển Sinh',
    description:
        'Liên hệ Trung Tâm Tiếng Trung HSK Việt tại Đà Nẵng để được tư vấn lộ trình học HSK 1–3 và giao tiếp công xưởng, văn phòng.',
    alternates: {
        canonical: `${SITE_URL}/lien-he`,
    },
    openGraph: {
        title: 'Liên Hệ Tuyển Sinh – Trung Tâm Tiếng Trung HSK Việt',
        description: 'Hỗ trợ và tư vấn lộ trình học tiếng Trung HSK 1–3, công xưởng & văn phòng.',
        url: `${SITE_URL}/lien-he`,
        type: 'website',
        images: [{ url: `${SITE_URL}/og-image.png`, width: 1200, height: 630, alt: 'Liên Hệ Tiếng Trung HSK Việt' }],
    },
};

export default function ContactPage() {
    const breadcrumbSchema = getBreadcrumbSchema([
        { name: 'Trang chủ', url: '/' },
        { name: 'Liên hệ', url: '/lien-he' },
    ]);
    const contactSchema = getContactPageSchema();

    return (
        <main className="min-h-screen bg-[#fcfbf9]">
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: toJsonLd(breadcrumbSchema) }}
            />
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: toJsonLd(contactSchema) }}
            />

            {/* Editorial Hero */}
            <section className="relative overflow-hidden border-b border-slate-200/70 bg-gradient-to-b from-rose-50/70 via-[#fcfbf9] to-[#fcfbf9] pt-12 pb-12 sm:pt-16 sm:pb-16 px-4">
                <div
                    aria-hidden="true"
                    className="pointer-events-none select-none absolute -top-6 right-4 sm:right-12 text-[9rem] sm:text-[14rem] font-[family:var(--font-serif)] font-bold text-[var(--accent)]/[0.045] leading-none"
                >
                    联系
                </div>

                <div className="container-app relative z-10">
                    <div className="max-w-3xl mx-auto text-center">
                        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-rose-200/80 shadow-xs text-xs font-bold text-[var(--accent)] mb-4">
                            <span className="w-2 h-2 rounded-full bg-[var(--accent)]" />
                            Tư Vấn Tận Tình · Phản Hồi Nhanh
                        </div>
                        <h1 className="text-3xl sm:text-5xl font-extrabold text-[var(--text)] mb-3 tracking-tight">
                            Liên Hệ{' '}
                            <span className="text-[var(--accent)] font-[family:var(--font-serif)]">
                                Tuyển Sinh
                            </span>
                        </h1>
                        <p className="text-sm sm:text-lg text-[var(--muted)] max-w-xl mx-auto leading-relaxed">
                            Chúng tôi luôn sẵn sàng hỗ trợ bạn chọn đúng khóa học HSK hoặc giao tiếp công xưởng, văn phòng phù hợp nhất.
                        </p>
                    </div>
                </div>
            </section>

            {/* Contact Cards Grid */}
            <section className="py-10 sm:py-16 px-4">
                <div className="container-app max-w-4xl">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6 mb-10 sm:mb-12">
                        {/* Phone & Zalo */}
                        <div className="rounded-3xl bg-white border border-slate-200/80 hover:border-[var(--accent)]/40 p-6 sm:p-7 shadow-xs hover:shadow-lg transition-all flex flex-col justify-between">
                            <div>
                                <div className="w-12 h-12 rounded-2xl bg-rose-50 text-[var(--accent)] border border-rose-200/70 flex items-center justify-center mb-4">
                                    <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                        <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" />
                                    </svg>
                                </div>
                                <h2 className="text-base sm:text-lg font-bold text-[var(--text)]">Hotline &amp; Zalo Tuyển Sinh</h2>
                                <p className="text-xs sm:text-sm text-[var(--muted)] mt-1">
                                    Tư vấn lộ trình trực tiếp cùng cô Lê Nguyễn Hồng Yên
                                </p>
                            </div>
                            <div className="mt-5 pt-4 border-t border-slate-100 flex flex-wrap items-center gap-3">
                                <a
                                    href={`tel:${SITE_PHONE}`}
                                    className="text-lg font-extrabold text-[var(--accent)] hover:underline"
                                >
                                    {SITE_PHONE}
                                </a>
                                <a
                                    href={AUTHOR_INFO.zaloUrl}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="px-3 py-1.5 rounded-xl bg-rose-50 hover:bg-rose-100 text-xs font-bold text-[var(--accent)] border border-rose-200 transition"
                                >
                                    Nhắn Zalo →
                                </a>
                            </div>
                        </div>

                        {/* Email */}
                        <div className="rounded-3xl bg-white border border-slate-200/80 hover:border-blue-300 p-6 sm:p-7 shadow-xs hover:shadow-lg transition-all flex flex-col justify-between">
                            <div>
                                <div className="w-12 h-12 rounded-2xl bg-blue-50 text-blue-700 border border-blue-200/70 flex items-center justify-center mb-4">
                                    <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                        <rect width="20" height="16" x="2" y="4" rx="2" />
                                        <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                                    </svg>
                                </div>
                                <h2 className="text-base sm:text-lg font-bold text-[var(--text)]">Hòm Thư Điện Tử</h2>
                                <p className="text-xs sm:text-sm text-[var(--muted)] mt-1">
                                    Tiếp nhận hợp tác đào tạo doanh nghiệp &amp; thắc mắc
                                </p>
                            </div>
                            <div className="mt-5 pt-4 border-t border-slate-100">
                                <a
                                    href={`mailto:${SITE_EMAIL}`}
                                    className="text-sm sm:text-base font-bold text-blue-700 hover:underline break-all"
                                >
                                    {SITE_EMAIL}
                                </a>
                            </div>
                        </div>

                        {/* Address */}
                        <div className="rounded-3xl bg-white border border-slate-200/80 hover:border-emerald-300 p-6 sm:p-7 shadow-xs hover:shadow-lg transition-all flex flex-col justify-between">
                            <div>
                                <div className="w-12 h-12 rounded-2xl bg-emerald-50 text-emerald-700 border border-emerald-200/70 flex items-center justify-center mb-4">
                                    <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                        <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
                                        <circle cx="12" cy="10" r="3" />
                                    </svg>
                                </div>
                                <h2 className="text-base sm:text-lg font-bold text-[var(--text)]">Địa Chỉ Cơ Sở Đào Tạo</h2>
                                <p className="text-xs sm:text-sm text-[var(--muted)] mt-1">
                                    Đón tiếp học viên kiểm tra đầu vào &amp; đăng ký trực tiếp
                                </p>
                            </div>
                            <div className="mt-5 pt-4 border-t border-slate-100">
                                <p className="text-sm font-bold text-[var(--text)] leading-relaxed">
                                    {SITE_ADDRESS}
                                </p>
                            </div>
                        </div>

                        {/* Hours */}
                        <div className="rounded-3xl bg-white border border-slate-200/80 hover:border-amber-300 p-6 sm:p-7 shadow-xs hover:shadow-lg transition-all flex flex-col justify-between">
                            <div>
                                <div className="w-12 h-12 rounded-2xl bg-amber-50 text-amber-800 border border-amber-200/70 flex items-center justify-center mb-4">
                                    <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                        <circle cx="12" cy="12" r="10" />
                                        <polyline points="12 6 12 12 16 14" />
                                    </svg>
                                </div>
                                <h2 className="text-base sm:text-lg font-bold text-[var(--text)]">Thời Gian Làm Việc</h2>
                                <p className="text-xs sm:text-sm text-[var(--muted)] mt-1">
                                    Hỗ trợ tư vấn &amp; xếp lịch học tất cả các ngày trong tuần
                                </p>
                            </div>
                            <div className="mt-5 pt-4 border-t border-slate-100">
                                <p className="text-sm font-bold text-[var(--text)]">
                                    {SITE_HOURS} (kể cả Thứ 7 &amp; Chủ Nhật)
                                </p>
                            </div>
                        </div>
                    </div>

                    {/* Dark Heritage CTA */}
                    <div className="rounded-[2rem] bg-gradient-to-br from-[#1c1917] via-[#29201d] to-[#3a1d1a] text-white p-7 sm:p-10 shadow-xl text-center">
                        <span className="inline-block px-3 py-1 rounded-full bg-white/10 border border-white/15 text-xs font-bold text-amber-300 mb-3">
                            Đăng ký trực tuyến chỉ 30 giây
                        </span>
                        <h2 className="text-2xl sm:text-3xl font-extrabold mb-3">
                            Sẵn Sàng Trải Nghiệm Buổi Học Thử Đầu Tiên?
                        </h2>
                        <p className="text-sm text-white/75 mb-7 max-w-xl mx-auto leading-relaxed">
                            Nhận ngay 01 buổi học thử miễn phí và đánh giá phát âm Pinyin chi tiết cùng giảng viên HSK 6.
                        </p>
                        <div className="flex flex-col sm:flex-row gap-3 justify-center">
                            <Link
                                href="/dang-ky"
                                className="w-full sm:w-auto px-7 py-3.5 rounded-2xl bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-white text-sm sm:text-base font-bold shadow-lg transition"
                            >
                                Đi đến form đăng ký học ngay →
                            </Link>
                            <Link
                                href="/kiem-tra-trinh-do"
                                className="w-full sm:w-auto px-7 py-3.5 rounded-2xl bg-white text-slate-900 hover:bg-slate-100 text-sm sm:text-base font-bold transition"
                            >
                                Làm Test Đầu Vào Miễn Phí
                            </Link>
                        </div>
                    </div>
                </div>
            </section>
        </main>
    );
}
