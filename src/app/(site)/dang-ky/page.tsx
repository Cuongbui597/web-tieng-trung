import { Metadata } from 'next';
import Link from 'next/link';
import { SITE_PHONE, SITE_ADDRESS, SITE_HOURS, SITE_URL, AUTHOR_INFO } from '@/lib/constants';
import { getBreadcrumbSchema, toJsonLd } from '@/lib/schema';
import RegistrationForm from './RegistrationForm';

export const metadata: Metadata = {
    title: 'Đăng Ký Học Tiếng Trung',
    description:
        'Đăng ký khóa học tiếng Trung HSK 1–3, giao tiếp công xưởng, công ty tại Đà Nẵng. Nhận 1 buổi học thử miễn phí và tư vấn xếp lớp 1-1.',
    alternates: {
        canonical: `${SITE_URL}/dang-ky`,
    },
    openGraph: {
        title: 'Đăng Ký Học Tiếng Trung – Nhận 1 Buổi Học Thử Miễn Phí',
        description: 'Đăng ký giữ chỗ lớp HSK 1–3, Giao tiếp công xưởng & văn phòng. Sĩ số nhỏ 6–8 học viên.',
        url: `${SITE_URL}/dang-ky`,
        type: 'website',
        images: [{ url: `${SITE_URL}/og-image.png`, width: 1200, height: 630, alt: 'Đăng Ký Học Tiếng Trung HSK Việt' }],
    },
};

export default function DangKyPage() {
    const breadcrumbSchema = getBreadcrumbSchema([
        { name: 'Trang chủ', url: '/' },
        { name: 'Đăng ký khóa học', url: '/dang-ky' },
    ]);

    return (
        <main className="min-h-screen bg-[#fcfbf9]">
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: toJsonLd(breadcrumbSchema) }}
            />
            {/* Editorial Hero */}
            <section className="relative overflow-hidden border-b border-slate-200/70 bg-gradient-to-b from-rose-50/70 via-[#fcfbf9] to-[#fcfbf9] pt-10 pb-10 sm:pt-14 sm:pb-12 px-4">
                <div
                    aria-hidden="true"
                    className="pointer-events-none select-none absolute -top-6 right-4 sm:right-12 text-[9rem] sm:text-[14rem] font-[family:var(--font-serif)] font-bold text-[var(--accent)]/[0.045] leading-none"
                >
                    报名
                </div>

                <div className="container-app max-w-4xl relative z-10 text-center">
                    <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-rose-200/80 shadow-xs text-xs font-bold text-[var(--accent)] mb-4">
                        <span className="w-2 h-2 rounded-full bg-[var(--accent)]" />
                        Đăng Ký Nhanh · Tư Vấn &amp; Học Thử Miễn Phí
                    </div>
                    <h1 className="text-3xl sm:text-5xl font-extrabold text-[var(--text)] mb-3 tracking-tight">
                        Đăng Ký{' '}
                        <span className="text-[var(--accent)] font-[family:var(--font-serif)]">
                            Khóa Học
                        </span>{' '}
                        Tiếng Trung
                    </h1>
                    <p className="text-sm sm:text-lg text-[var(--muted)] max-w-2xl mx-auto leading-relaxed mb-6">
                        Điền thông tin bên dưới để đăng ký giữ chỗ hoặc nhận tư vấn xếp lớp. Chuyên viên đào tạo sẽ liên hệ lại với bạn trong vòng 24 giờ.
                    </p>

                    <div className="inline-flex flex-col sm:flex-row items-center gap-3 p-3.5 sm:px-5 rounded-2xl bg-white border border-indigo-200/90 shadow-xs max-w-xl mx-auto">
                        <span className="text-xs sm:text-sm font-bold text-slate-800">
                            💡 Chưa biết mình hợp lớp HSK 1, 2 hay 3?
                        </span>
                        <Link
                            href="/kiem-tra-trinh-do"
                            className="w-full sm:w-auto inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs sm:text-sm font-bold shadow-xs transition whitespace-nowrap"
                        >
                            <span>📝</span> Test đầu vào 20 câu →
                        </Link>
                    </div>
                </div>
            </section>

            {/* Form + Sidebar */}
            <section className="py-10 sm:py-14 px-4">
                <div className="container-app max-w-5xl">
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
                        {/* Form column */}
                        <div className="lg:col-span-8">
                            <RegistrationForm />
                        </div>

                        {/* Sidebar info */}
                        <aside className="lg:col-span-4 lg:sticky lg:top-24 space-y-5">
                            <div className="rounded-3xl bg-white border border-slate-200/80 p-6 shadow-sm">
                                <h2 className="text-base sm:text-lg font-extrabold text-[var(--text)] mb-4">
                                    Lợi Ích Khi Đăng Ký
                                </h2>
                                <ul className="space-y-3 text-xs sm:text-sm text-slate-700">
                                    {[
                                        'Miễn phí 01 buổi học thử trải nghiệm thực tế.',
                                        'Kiểm tra trình độ đầu vào chuẩn HSK miễn phí.',
                                        'Tặng trọn bộ giáo trình & audio luyện nghe Pinyin.',
                                        'Giảm 10% nhóm 2 người, giảm 15% cho HSSV.',
                                    ].map((item, idx) => (
                                        <li key={idx} className="flex items-start gap-2.5">
                                            <svg className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                                                <polyline points="20 6 9 17 4 12" />
                                            </svg>
                                            <span>{item}</span>
                                        </li>
                                    ))}
                                </ul>
                            </div>

                            <div className="rounded-3xl bg-white border border-slate-200/80 p-6 shadow-sm">
                                <h2 className="text-base sm:text-lg font-extrabold text-[var(--text)] mb-4">
                                    Thông Tin Trung Tâm
                                </h2>
                                <div className="space-y-3 text-xs sm:text-sm text-[var(--muted)]">
                                    <p>
                                        <strong className="text-[var(--text)]">Cơ sở:</strong> {SITE_ADDRESS}
                                    </p>
                                    <p>
                                        <strong className="text-[var(--text)]">Hotline / Zalo:</strong>{' '}
                                        <a href={`tel:${SITE_PHONE}`} className="text-[var(--accent)] font-bold hover:underline">
                                            {SITE_PHONE}
                                        </a>
                                    </p>
                                    <p>
                                        <strong className="text-[var(--text)]">Giờ tư vấn:</strong> {SITE_HOURS} (tất cả các ngày)
                                    </p>
                                </div>

                                <div className="mt-5 pt-4 border-t border-slate-100 space-y-2.5">
                                    <a
                                        href={AUTHOR_INFO.zaloUrl}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="w-full inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl bg-rose-50 hover:bg-rose-100 border border-rose-200 text-xs font-bold text-[var(--accent)] transition"
                                    >
                                        Nhắn Zalo trực tiếp Cô Yên →
                                    </a>
                                    <Link
                                        href="/hoc-phi"
                                        className="text-xs font-bold text-slate-600 hover:text-[var(--accent)] block text-center pt-1 transition"
                                    >
                                        Xem bảng học phí &amp; tính ưu đãi →
                                    </Link>
                                </div>
                            </div>
                        </aside>
                    </div>
                </div>
            </section>
        </main>
    );
}
