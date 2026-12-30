import Link from 'next/link';
import { notFound } from 'next/navigation';
import { policyPages, getPolicyBySlug } from '@/lib/server';
import { SITE_URL } from '@/lib/constants';
import { getBreadcrumbSchema, toJsonLd } from '@/lib/schema';

interface PageProps {
    params: Promise<{
        slug: string;
    }>;
}

export async function generateStaticParams() {
    return policyPages.map((p) => ({ slug: p.slug }));
}

export const dynamic = 'force-static';
export const dynamicParams = false;
export const revalidate = 3600;

export async function generateMetadata({ params }: PageProps) {
    const { slug } = await params;
    const policy = getPolicyBySlug(slug);
    if (!policy) return { title: 'Chính sách không tìm thấy' };
    return {
        title: policy.title,
        description: policy.excerpt,
        alternates: {
            canonical: `${SITE_URL}/chinh-sach/${slug}`,
        },
        openGraph: {
            title: `${policy.title} – Tiếng Trung HSK Việt`,
            description: policy.excerpt,
            url: `${SITE_URL}/chinh-sach/${slug}`,
            type: 'article',
        },
    };
}

export default async function PolicyPage({ params }: PageProps) {
    const { slug } = await params;
    const policy = getPolicyBySlug(slug);
    if (!policy) notFound();

    const breadcrumbSchema = getBreadcrumbSchema([
        { name: 'Trang chủ', url: '/' },
        { name: 'Chính sách', url: '/chinh-sach' },
        { name: policy.title, url: `/chinh-sach/${slug}` },
    ]);

    return (
        <main className="min-h-screen bg-[#fcfbf9]">
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: toJsonLd(breadcrumbSchema) }}
            />
            <section className="border-b border-slate-200/70 bg-gradient-to-b from-rose-50/70 via-[#fcfbf9] to-[#fcfbf9] pt-10 pb-10 sm:pt-14 sm:pb-12 px-4">
                <div className="container-app max-w-3xl">
                    <Link
                        href="/chinh-sach"
                        className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-[var(--accent)] hover:underline mb-4"
                    >
                        ← Quay lại danh sách chính sách
                    </Link>
                    <h1 className="text-2xl sm:text-4xl font-extrabold text-[var(--text)] tracking-tight leading-snug">
                        {policy.title}
                    </h1>
                    <p className="text-sm sm:text-base text-[var(--muted)] mt-2.5 leading-relaxed">
                        {policy.excerpt}
                    </p>
                </div>
            </section>

            <section className="py-10 sm:py-14 px-4">
                <div className="container-app max-w-3xl space-y-6">
                    <div className="rounded-3xl bg-white border border-slate-200/80 shadow-xs p-6 sm:p-9">
                        <ul className="space-y-4 text-sm sm:text-base text-slate-700 leading-relaxed">
                            {policy.content.map((para, idx) => (
                                <li key={idx} className="flex items-start gap-3">
                                    <span className="w-6 h-6 rounded-full bg-rose-50 text-[var(--accent)] border border-rose-200/70 flex items-center justify-center text-xs font-extrabold shrink-0 mt-0.5">
                                        {idx + 1}
                                    </span>
                                    <span>{para}</span>
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div className="rounded-2xl bg-white border border-slate-200/80 p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                        <p className="text-xs sm:text-sm text-[var(--muted)]">
                            Cần giải đáp thêm về chính sách này? Liên hệ ngay đội ngũ hỗ trợ.
                        </p>
                        <Link
                            href="/lien-he"
                            className="shrink-0 inline-flex items-center justify-center px-4 py-2 rounded-xl bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-white text-xs sm:text-sm font-bold transition"
                        >
                            Liên hệ hỗ trợ →
                        </Link>
                    </div>
                </div>
            </section>
        </main>
    );
}
