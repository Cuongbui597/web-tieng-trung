'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';

export interface BlogCardItem {
    slug: string;
    title: string;
    description: string;
    date: string;
    image: string;
    author: string;
    tags: string[];
    readMinutes: number;
}

const FILTER_GROUPS = [
    { id: 'all', label: 'Tất cả bài viết' },
    { id: 'hsk', label: 'HSK & Ngữ pháp' },
    { id: 'xuong', label: 'Công xưởng & Đời sống' },
    { id: 'on-tap', label: 'Ôn tập & Mẹo học' },
] as const;

type FilterGroupId = (typeof FILTER_GROUPS)[number]['id'];

function matchGroup(article: BlogCardItem, group: FilterGroupId): boolean {
    if (group === 'all') return true;
    const hay = `${article.title} ${article.description} ${article.tags.join(' ')}`.toLowerCase();
    if (group === 'hsk') return /hsk|ngữ pháp|new hsk|slide/.test(hay);
    if (group === 'xuong') return /công xưởng|chuyền may|bếp|trang phục|buổi 1|buổi 3|buổi 4/.test(hay);
    if (group === 'on-tap') return /ôn tập|mẹo|kiểm tra|phản xạ|tự học/.test(hay);
    return true;
}

function formatDateVi(dateStr: string): string {
    const d = new Date(dateStr);
    if (isNaN(d.getTime())) return 'Mới cập nhật';
    return d.toLocaleDateString('vi-VN', { day: '2-digit', month: '2-digit', year: 'numeric' });
}

export default function BlogExplorer({ articles }: { articles: BlogCardItem[] }) {
    const [activeGroup, setActiveGroup] = useState<FilterGroupId>('all');
    const [query, setQuery] = useState('');

    const filtered = useMemo(() => {
        const q = query.trim().toLowerCase();
        return articles.filter((art) => {
            if (!matchGroup(art, activeGroup)) return false;
            if (!q) return true;
            const hay = `${art.title} ${art.description} ${art.tags.join(' ')}`.toLowerCase();
            return hay.includes(q);
        });
    }, [articles, activeGroup, query]);

    const featured = filtered[0] || null;
    const rest = filtered.slice(1);

    return (
        <div className="space-y-8 sm:space-y-10">
            {/* Thanh tìm kiếm & bộ lọc chủ đề */}
            <div className="rounded-3xl bg-white border border-slate-200/80 shadow-xs p-4 sm:p-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                <div className="flex flex-wrap gap-2">
                    {FILTER_GROUPS.map((g) => {
                        const isActive = activeGroup === g.id;
                        return (
                            <button
                                key={g.id}
                                type="button"
                                onClick={() => setActiveGroup(g.id)}
                                className={`px-3.5 py-2 rounded-xl text-xs sm:text-sm font-bold transition cursor-pointer ${
                                    isActive
                                        ? 'bg-[var(--accent)] text-white shadow-xs'
                                        : 'bg-slate-100/90 text-slate-700 hover:bg-slate-200/70'
                                }`}
                            >
                                {g.label}
                            </button>
                        );
                    })}
                </div>

                <div className="relative w-full lg:w-72 shrink-0">
                    <svg
                        className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2.2"
                    >
                        <circle cx="11" cy="11" r="8" />
                        <path d="m21 21-4.3-4.3" />
                    </svg>
                    <input
                        type="text"
                        value={query}
                        onChange={(e) => setQuery(e.target.value)}
                        placeholder="Tìm bài viết, HSK, xưởng..."
                        className="w-full pl-10 pr-8 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-xs sm:text-sm text-[var(--text)] placeholder:text-slate-400 focus:outline-none focus:border-[var(--accent)] focus:bg-white transition"
                    />
                    {query && (
                        <button
                            type="button"
                            onClick={() => setQuery('')}
                            aria-label="Xóa tìm kiếm"
                            className="absolute right-2.5 top-1/2 -translate-y-1/2 text-xs text-slate-400 hover:text-slate-700 cursor-pointer"
                        >
                            ✕
                        </button>
                    )}
                </div>
            </div>

            {filtered.length === 0 ? (
                <div className="rounded-3xl bg-white border border-slate-200/80 p-12 text-center">
                    <p className="text-base font-bold text-[var(--text)] mb-1">
                        Không tìm thấy bài viết phù hợp
                    </p>
                    <p className="text-sm text-[var(--muted)] mb-4">
                        Thử đổi từ khóa hoặc chọn lại mục &ldquo;Tất cả bài viết&rdquo;.
                    </p>
                    <button
                        type="button"
                        onClick={() => {
                            setQuery('');
                            setActiveGroup('all');
                        }}
                        className="px-4 py-2 rounded-xl bg-[var(--accent)] text-white text-xs sm:text-sm font-bold cursor-pointer"
                    >
                        Xem tất cả bài viết
                    </button>
                </div>
            ) : (
                <>
                    {/* Featured Spotlight Article */}
                    {featured && (
                        <Link
                            href={`/bai-viet/${featured.slug}`}
                            className="group block rounded-3xl bg-white border border-slate-200/80 hover:border-[var(--accent)]/40 shadow-sm hover:shadow-xl transition-all overflow-hidden"
                        >
                            <div className="grid grid-cols-1 lg:grid-cols-12">
                                <div className="relative lg:col-span-5 min-h-[220px] sm:min-h-[280px] lg:min-h-[340px] bg-slate-100 overflow-hidden">
                                    <Image
                                        src={featured.image}
                                        alt={featured.title}
                                        fill
                                        className="object-cover group-hover:scale-105 transition-transform duration-500"
                                        sizes="(max-width: 1024px) 100vw, 45vw"
                                        quality={75}
                                        priority
                                    />
                                    <span className="absolute top-4 left-4 px-3 py-1 rounded-full bg-[var(--accent)] text-white text-[11px] font-bold shadow-sm">
                                        Bài viết nổi bật
                                    </span>
                                </div>

                                <div className="lg:col-span-7 p-6 sm:p-8 lg:p-10 flex flex-col justify-between">
                                    <div>
                                        <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 mb-3">
                                            <span className="font-semibold text-[var(--accent)]">
                                                {featured.author || 'Cô Lê Nguyễn Hồng Yên'}
                                            </span>
                                            <span>•</span>
                                            <span>{formatDateVi(featured.date)}</span>
                                            <span>•</span>
                                            <span>{featured.readMinutes} phút đọc</span>
                                        </div>

                                        <h2 className="text-xl sm:text-2xl lg:text-3xl font-extrabold text-[var(--text)] group-hover:text-[var(--accent)] transition-colors leading-snug mb-3 font-[family:var(--font-serif)]">
                                            {featured.title}
                                        </h2>

                                        <p className="text-sm sm:text-base text-[var(--muted)] leading-relaxed line-clamp-3 mb-5">
                                            {featured.description}
                                        </p>

                                        {featured.tags.length > 0 && (
                                            <div className="flex flex-wrap gap-1.5 mb-5">
                                                {featured.tags.slice(0, 4).map((tag) => (
                                                    <span
                                                        key={tag}
                                                        className="px-2.5 py-0.5 rounded-full bg-rose-50 text-rose-800 border border-rose-200/70 text-[11px] font-semibold"
                                                    >
                                                        #{tag}
                                                    </span>
                                                ))}
                                            </div>
                                        )}
                                    </div>

                                    <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
                                        <span className="inline-flex items-center gap-1.5 text-sm font-bold text-[var(--accent)] group-hover:translate-x-1 transition-transform">
                                            Đọc chi tiết bài viết →
                                        </span>
                                    </div>
                                </div>
                            </div>
                        </Link>
                    )}

                    {/* Remaining Articles Grid */}
                    {rest.length > 0 && (
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                            {rest.map((article) => (
                                <Link
                                    key={article.slug}
                                    href={`/bai-viet/${article.slug}`}
                                    className="group rounded-3xl bg-white border border-slate-200/80 hover:border-[var(--accent)]/40 shadow-xs hover:shadow-xl hover:-translate-y-1 transition-all duration-300 overflow-hidden flex flex-col justify-between"
                                >
                                    <div>
                                        <div className="relative aspect-[16/10] w-full bg-slate-100 overflow-hidden">
                                            <Image
                                                src={article.image}
                                                alt={article.title}
                                                fill
                                                className="object-cover group-hover:scale-105 transition-transform duration-500"
                                                sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                                                quality={70}
                                            />
                                            <span className="absolute bottom-3 left-3 px-2.5 py-0.5 rounded-lg bg-slate-900/75 text-white text-[11px] font-semibold">
                                                {article.readMinutes} phút đọc
                                            </span>
                                        </div>

                                        <div className="p-5 sm:p-6">
                                            <div className="flex items-center gap-2 text-[11px] font-medium text-slate-500 mb-2">
                                                <span>{formatDateVi(article.date)}</span>
                                                {article.tags[0] && (
                                                    <>
                                                        <span>•</span>
                                                        <span className="text-[var(--accent)] font-bold truncate">
                                                            {article.tags[0]}
                                                        </span>
                                                    </>
                                                )}
                                            </div>

                                            <h3 className="text-base sm:text-lg font-bold text-[var(--text)] group-hover:text-[var(--accent)] transition-colors leading-snug mb-2.5 line-clamp-2 font-[family:var(--font-serif)]">
                                                {article.title}
                                            </h3>

                                            <p className="text-xs sm:text-sm text-[var(--muted)] leading-relaxed line-clamp-3">
                                                {article.description}
                                            </p>
                                        </div>
                                    </div>

                                    <div className="px-5 sm:px-6 py-3.5 bg-slate-50/70 border-t border-slate-100 flex items-center justify-between text-xs font-bold text-[var(--accent)]">
                                        <span>Đọc bài viết</span>
                                        <span className="group-hover:translate-x-1 transition-transform">→</span>
                                    </div>
                                </Link>
                            ))}
                        </div>
                    )}
                </>
            )}
        </div>
    );
}
