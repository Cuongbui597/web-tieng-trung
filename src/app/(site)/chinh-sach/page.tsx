import Link from 'next/link';
import { policyPages } from '@/lib/server';
import { SITE_URL } from '@/lib/constants';
import { getBreadcrumbSchema, toJsonLd } from '@/lib/schema';
import { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'Chính Sách Đào Tạo & Quy Định',
    description:
        'Thông tin minh bạch về hướng dẫn thanh toán học phí, giao giáo trình, bảo lưu chuyển lớp và bảo mật thông tin học viên tại Tiếng Trung HSK Việt.',
    keywords: ['chính sách đào tạo', 'hướng dẫn thanh toán học phí', 'bảo lưu học phí', 'tiếng trung hsk việt'],
    alternates: {
        canonical: `${SITE_URL}/chinh-sach`,
    },
    openGraph: {
        title: 'Chính Sách Đào Tạo & Quy Định – Tiếng Trung HSK Việt',
        description: 'Cam kết minh bạch về quyền lợi học viên tại Tiếng Trung HSK Việt.',
        url: `${SITE_URL}/chinh-sach`,
        type: 'website',
        images: [{ url: `${SITE_URL}/og-image.png`, width: 1200, height: 630, alt: 'Chính Sách Tiếng Trung HSK Việt' }],
    },
};

export default function PoliciesIndexPage() {
    const breadcrumbSchema = getBreadcrumbSchema([
        { name: 'Trang chủ', url: '/' },
        { name: 'Chính sách', url: '/chinh-sach' },
    ]);

    return (
        <main className="min-h-screen bg-[#fcfbf9]">
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: toJsonLd(breadcrumbSchema) }}
            />
            <section className="relative overflow-hidden border-b border-slate-200/70 bg-gradient-to-b from-rose-50/70 via-[#fcfbf9] to-[#fcfbf9] pt-12 pb-12 sm:pt-16 sm:pb-16 px-4">
                <div className="container-app max-w-3xl text-center">
                    <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-rose-200/80 shadow-xs text-xs font-bold text-[var(--accent)] mb-4">
                        <span className="w-2 h-2 rounded-full bg-[var(--accent)]" />
                        Minh Bạch Quyền Lợi Học Viên
                    </div>
                    <h1 className="text-3xl sm:text-5xl font-extrabold text-[var(--text)] mb-3 tracking-tight">
                        Chính Sách &amp;{' '}
                        <span className="text-[var(--accent)] font-[family:var(--font-serif)]">Quy Định</span>
                    </h1>
                    <p className="text-sm sm:text-lg text-[var(--muted)]">
                        Cam kết rõ ràng về học phí, kích hoạt khóa học, bảo lưu và bảo mật dữ liệu cá nhân.
                    </p>
                </div>
            </section>

            <section className="py-10 sm:py-16 px-4">
                <div className="container-app max-w-4xl grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
                    {policyPages.map((p, idx) => (
                        <Link
                            key={p.slug}
                            href={`/chinh-sach/${p.slug}`}
                            className="group rounded-3xl bg-white border border-slate-200/80 hover:border-[var(--accent)]/40 p-6 sm:p-7 shadow-xs hover:shadow-lg hover:-translate-y-0.5 transition-all flex flex-col justify-between"
                        >
                            <div>
                                <span className="inline-flex items-center justify-center px-2.5 py-0.5 rounded-lg bg-rose-50 text-[var(--accent)] border border-rose-200/70 text-xs font-extrabold mb-3">
                                    0{idx + 1}
                                </span>
                                <h2 className="text-base sm:text-lg font-bold text-[var(--text)] group-hover:text-[var(--accent)] transition-colors mb-2">
                                    {p.title}
                                </h2>
                                <p className="text-xs sm:text-sm text-[var(--muted)] leading-relaxed">
                                    {p.excerpt}
                                </p>
                            </div>
                            <div className="mt-5 pt-3 border-t border-slate-100 flex items-center justify-between text-xs font-bold text-[var(--accent)]">
                                <span>Xem chi tiết</span>
                                <span className="group-hover:translate-x-1 transition-transform">→</span>
                            </div>
                        </Link>
                    ))}
                </div>
            </section>
        </main>
    );
}
