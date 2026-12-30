import Link from 'next/link';
import { getAllArticles } from '@/lib/server';
import { getBreadcrumbSchema, getCollectionPageSchema, toJsonLd } from '@/lib/schema';
import { SITE_URL } from '@/lib/constants';
import { Metadata } from 'next';
import BlogExplorer, { BlogCardItem } from './BlogExplorer';

export const revalidate = 60;

export const metadata: Metadata = {
    title: 'Kinh Nghiệm & Góc Học Tập Tiếng Trung',
    description:
        'Tổng hợp kinh nghiệm học tiếng Trung, trọn bộ New HSK 1, luyện thi HSK 1–3, từ vựng công xưởng giày da – may mặc và tài liệu ôn tập thực chiến từ cô Lê Nguyễn Hồng Yên.',
    keywords: [
        'kinh nghiệm học tiếng trung',
        'học tiếng trung',
        'mẹo thi hsk',
        'từ vựng công xưởng',
        'tiếng trung giao tiếp',
        'phiên dịch tiếng trung',
    ],
    alternates: {
        canonical: `${SITE_URL}/bai-viet`,
    },
    openGraph: {
        title: 'Kinh Nghiệm & Góc Học Tập Tiếng Trung – Tiếng Trung HSK Việt',
        description:
            'Chia sẻ kinh nghiệm luyện thi HSK, tiếng Trung công xưởng và tài liệu tự học thực tế.',
        url: `${SITE_URL}/bai-viet`,
        type: 'website',
        images: [{ url: `${SITE_URL}/og-image.png`, width: 1200, height: 630, alt: 'Kinh Nghiệm Học Tiếng Trung' }],
    },
};

function estimateReadMinutes(content?: string): number {
    const words = String(content || '').trim().split(/\s+/).filter(Boolean).length;
    return Math.max(3, Math.min(18, Math.round(words / 180)));
}

export default async function ArticleListPage() {
    const allArticles = await getAllArticles();

    const cards: BlogCardItem[] = allArticles.map((art) => ({
        slug: art.slug,
        title: art.title || 'Bài viết tiếng Trung',
        description: art.description || '',
        date: art.date || '',
        image: art.image || '/images/blog/hoc-tieng-trung.jpg',
        author: art.author || 'Cô Lê Nguyễn Hồng Yên',
        tags: Array.isArray(art.tags) ? art.tags : [],
        readMinutes: estimateReadMinutes(art.content),
    }));

    const breadcrumbSchema = getBreadcrumbSchema([
        { name: 'Trang chủ', url: '/' },
        { name: 'Kinh nghiệm & Bài viết', url: '/bai-viet' },
    ]);

    const collectionSchema = getCollectionPageSchema({
        url: '/bai-viet',
        name: 'Kinh Nghiệm & Góc Học Tập Tiếng Trung',
        description: 'Tổng hợp tài liệu HSK 1–3, New HSK Course 1, từ vựng công xưởng và mẹo luyện thi thực chiến.',
        items: cards.map((c) => ({ url: `/bai-viet/${c.slug}`, name: c.title })),
    });

    return (
        <main className="min-h-screen bg-[#fcfbf9]">
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: toJsonLd(collectionSchema) }}
            />
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: toJsonLd(breadcrumbSchema) }}
            />

            {/* Editorial Hero */}
            <section className="relative overflow-hidden border-b border-slate-200/70 bg-gradient-to-b from-rose-50/70 via-[#fcfbf9] to-[#fcfbf9] pt-12 pb-12 sm:pt-16 sm:pb-16 px-4">
                <div
                    aria-hidden="true"
                    className="pointer-events-none select-none absolute -top-6 right-4 sm:right-12 text-[9rem] sm:text-[14rem] font-[family:var(--font-serif)] font-bold text-[var(--accent)]/[0.045] leading-none"
                >
                    学海
                </div>

                <div className="container-app relative z-10">
                    <div className="max-w-3xl mx-auto text-center">
                        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-rose-200/80 shadow-xs text-xs font-bold text-[var(--accent)] mb-5">
                            <span className="w-2 h-2 rounded-full bg-[var(--accent)]" />
                            Kho Tài Liệu &amp; Kinh Nghiệm Thực Chiến ({cards.length} bài)
                        </div>
                        <h1 className="text-3xl sm:text-5xl font-extrabold text-[var(--text)] tracking-tight leading-[1.12] mb-4">
                            Góc Học Tập &amp;{' '}
                            <span className="text-[var(--accent)] font-[family:var(--font-serif)]">
                                Kinh Nghiệm
                            </span>{' '}
                            Tiếng Trung
                        </h1>
                        <p className="text-base sm:text-lg text-[var(--muted)] leading-relaxed max-w-2xl mx-auto">
                            Trọn bộ tài liệu New HSK 1, từ vựng chuyền may – công xưởng, mẹo nhớ Hán tự và bộ đề ôn tập biên soạn trực tiếp bởi cô Lê Nguyễn Hồng Yên.
                        </p>
                    </div>
                </div>
            </section>

            {/* Interactive Blog Explorer */}
            <section className="py-10 sm:py-14 px-4">
                <div className="container-app">
                    <BlogExplorer articles={cards} />
                </div>
            </section>

            {/* Practice Ecosystem CTA */}
            <section className="pb-16 sm:pb-24 px-4">
                <div className="container-app">
                    <div className="rounded-[2rem] bg-gradient-to-br from-[#1c1917] via-[#29201d] to-[#3a1d1a] text-white p-7 sm:p-10 shadow-xl flex flex-col lg:flex-row lg:items-center justify-between gap-6">
                        <div className="max-w-xl">
                            <span className="text-xs font-bold uppercase tracking-wider text-amber-300">
                                Học lý thuyết xong — Thực hành ngay!
                            </span>
                            <h2 className="text-2xl sm:text-3xl font-extrabold mt-1 mb-2">
                                Biến Từ Vựng Trong Bài Viết Thành Phản Xạ Thật
                            </h2>
                            <p className="text-sm text-white/75 leading-relaxed">
                                Toàn bộ từ vựng New HSK 1 (Bài 1–15), Buổi 1–4 và Ôn tập đã được nạp sẵn vào Game từ vựng, Ghép câu và Luyện nói Shadowing chấm điểm %.
                            </p>
                        </div>
                        <div className="flex flex-wrap gap-3 shrink-0">
                            <Link
                                href="/tro-choi"
                                className="px-5 py-3.5 rounded-2xl bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-white text-sm font-bold shadow-md transition"
                            >
                                Chơi Game Từ Vựng →
                            </Link>
                            <Link
                                href="/luyen-noi"
                                className="px-5 py-3.5 rounded-2xl bg-white text-slate-900 hover:bg-slate-100 text-sm font-bold transition"
                            >
                                Luyện Nói Shadowing
                            </Link>
                        </div>
                    </div>
                </div>
            </section>
        </main>
    );
}
