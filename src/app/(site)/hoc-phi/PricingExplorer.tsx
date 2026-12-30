'use client';

import { useState } from 'react';
import Link from 'next/link';

export interface PricePlan {
    slug: string;
    name: string;
    hanzi: string;
    category: 'hsk' | 'thuc-chien';
    levelTag: string;
    basePrice: number;
    unit: string;
    sessions: number;
    duration: string;
    features: string[];
    highlight?: boolean;
    href: string;
    topBar: string;
}

type DiscountMode = 'standard' | 'group' | 'student';
type CategoryFilter = 'all' | 'hsk' | 'thuc-chien';

const DISCOUNT_OPTIONS: Array<{
    id: DiscountMode;
    label: string;
    sublabel: string;
    rate: number;
    badge?: string;
}> = [
    { id: 'standard', label: 'Học phí tiêu chuẩn', sublabel: 'Đăng ký cá nhân', rate: 0 },
    { id: 'group', label: 'Nhóm từ 2 người', sublabel: 'Đăng ký cùng bạn bè', rate: 0.1, badge: '-10%' },
    { id: 'student', label: 'Học sinh – Sinh viên', sublabel: 'Có thẻ HSSV còn hạn', rate: 0.15, badge: '-15%' },
];

function formatVnd(amount: number): string {
    return amount.toLocaleString('vi-VN');
}

export default function PricingExplorer({ plans }: { plans: PricePlan[] }) {
    const [discountMode, setDiscountMode] = useState<DiscountMode>('standard');
    const [category, setCategory] = useState<CategoryFilter>('all');

    const activeDiscount = DISCOUNT_OPTIONS.find((d) => d.id === discountMode) || DISCOUNT_OPTIONS[0];
    const filteredPlans = category === 'all' ? plans : plans.filter((p) => p.category === category);

    return (
        <div className="space-y-9 sm:space-y-11">
            {/* Interactive Discount Calculator & Category Filter */}
            <div className="rounded-3xl bg-white border border-slate-200/80 shadow-xs p-5 sm:p-6 space-y-5">
                <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                    <div>
                        <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-[var(--accent)]">
                            <span className="w-1.5 h-1.5 rounded-full bg-[var(--accent)]" />
                            Tính ưu đãi học phí tự động
                        </span>
                        <h2 className="text-base sm:text-lg font-bold text-[var(--text)] mt-0.5">
                            Chọn đối tượng đăng ký để xem mức học phí thực đóng
                        </h2>
                    </div>

                    {/* Category switcher */}
                    <div className="inline-flex p-1 rounded-2xl bg-slate-100 border border-slate-200/80 self-start lg:self-auto">
                        {[
                            { id: 'all' as const, label: `Tất cả (${plans.length})` },
                            { id: 'hsk' as const, label: 'Chứng chỉ HSK (3)' },
                            { id: 'thuc-chien' as const, label: 'Thực chiến (2)' },
                        ].map((tab) => (
                            <button
                                key={tab.id}
                                type="button"
                                onClick={() => setCategory(tab.id)}
                                className={`px-3 py-1.5 rounded-xl text-xs font-bold transition cursor-pointer whitespace-nowrap ${
                                    category === tab.id
                                        ? 'bg-white text-[var(--text)] shadow-2xs'
                                        : 'text-slate-600 hover:text-[var(--text)]'
                                }`}
                            >
                                {tab.label}
                            </button>
                        ))}
                    </div>
                </div>

                {/* Discount pills */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    {DISCOUNT_OPTIONS.map((opt) => {
                        const isSelected = discountMode === opt.id;
                        return (
                            <button
                                key={opt.id}
                                type="button"
                                onClick={() => setDiscountMode(opt.id)}
                                className={`p-3.5 rounded-2xl border text-left transition-all cursor-pointer flex items-center justify-between gap-2 ${
                                    isSelected
                                        ? 'bg-rose-50/90 border-[var(--accent)] ring-2 ring-[var(--accent)]/15'
                                        : 'bg-slate-50/70 border-slate-200/80 hover:bg-white hover:border-slate-300'
                                }`}
                            >
                                <div>
                                    <div className={`text-sm font-bold ${isSelected ? 'text-[var(--accent)]' : 'text-[var(--text)]'}`}>
                                        {opt.label}
                                    </div>
                                    <div className="text-xs text-[var(--muted)] mt-0.5">{opt.sublabel}</div>
                                </div>
                                {opt.badge && (
                                    <span
                                        className={`px-2.5 py-1 rounded-full text-xs font-extrabold shrink-0 ${
                                            isSelected
                                                ? 'bg-[var(--accent)] text-white'
                                                : 'bg-emerald-100 text-emerald-800'
                                        }`}
                                    >
                                        {opt.badge}
                                    </span>
                                )}
                            </button>
                        );
                    })}
                </div>
            </div>

            {/* Pricing Cards Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredPlans.map((plan) => {
                    const finalPrice = Math.round(plan.basePrice * (1 - activeDiscount.rate));
                    const savedAmount = plan.basePrice - finalPrice;
                    const perSession = Math.round(finalPrice / plan.sessions);

                    return (
                        <div
                            key={plan.slug}
                            className={`relative rounded-3xl bg-white border flex flex-col justify-between overflow-hidden transition-all duration-300 hover:-translate-y-1 ${
                                plan.highlight
                                    ? 'border-[var(--accent)] ring-2 ring-[var(--accent)]/20 shadow-xl'
                                    : 'border-slate-200/80 shadow-sm hover:shadow-xl hover:border-slate-300'
                            }`}
                        >
                            {/* Top gradient accent bar */}
                            <div className={`h-1.5 w-full bg-gradient-to-r ${plan.topBar}`} />

                            <div className="p-6 sm:p-7 flex-1 flex flex-col">
                                <div className="flex items-start justify-between gap-2 mb-3">
                                    <div>
                                        <span className="text-xl font-[family:var(--font-serif)] font-bold text-[var(--accent)]">
                                            {plan.hanzi}
                                        </span>
                                        <div className="text-[11px] font-semibold text-slate-500 mt-0.5">
                                            {plan.levelTag}
                                        </div>
                                    </div>
                                    {plan.highlight && (
                                        <span className="px-3 py-1 rounded-full bg-[var(--accent)] text-white text-[11px] font-bold shadow-xs shrink-0">
                                            Phổ biến nhất
                                        </span>
                                    )}
                                </div>

                                <h3 className="text-xl font-extrabold text-[var(--text)] mb-4">
                                    {plan.name}
                                </h3>

                                {/* Dynamic Price Display */}
                                <div className="p-4 rounded-2xl bg-[#fcfbf9] border border-slate-200/70 mb-5">
                                    {savedAmount > 0 && (
                                        <div className="flex items-center gap-2 mb-1">
                                            <span className="text-xs text-slate-400 line-through">
                                                {formatVnd(plan.basePrice)}đ
                                            </span>
                                            <span className="px-2 py-0.5 rounded-md bg-emerald-100 text-emerald-800 text-[10px] font-extrabold">
                                                Tiết kiệm {formatVnd(savedAmount)}đ
                                            </span>
                                        </div>
                                    )}
                                    <div className="flex items-baseline gap-1.5">
                                        <span className="text-3xl font-extrabold text-[var(--text)] tracking-tight tabular-nums">
                                            {formatVnd(finalPrice)}
                                        </span>
                                        <span className="text-sm font-bold text-[var(--accent)]">VNĐ</span>
                                    </div>
                                    <div className="mt-1.5 flex flex-wrap items-center justify-between gap-1 text-xs text-[var(--muted)]">
                                        <span>
                                            / {plan.unit} • {plan.sessions} buổi ({plan.duration})
                                        </span>
                                        <span className="font-bold text-slate-700">
                                            ~{formatVnd(perSession)}đ/buổi
                                        </span>
                                    </div>
                                </div>

                                {/* Feature checklist */}
                                <div className="text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-3">
                                    Quyền lợi trọn gói
                                </div>
                                <ul className="space-y-2.5 text-xs sm:text-sm text-slate-700 flex-1">
                                    {plan.features.map((f, i) => (
                                        <li key={i} className="flex items-start gap-2">
                                            <svg className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                                                <polyline points="20 6 9 17 4 12" />
                                            </svg>
                                            <span className="leading-snug">{f}</span>
                                        </li>
                                    ))}
                                </ul>
                            </div>

                            {/* Card Footer Actions */}
                            <div className="px-6 sm:px-7 py-5 bg-slate-50/70 border-t border-slate-100 space-y-2.5">
                                <Link
                                    href={`/dang-ky?course=${encodeURIComponent(plan.name)}`}
                                    className={`w-full inline-flex items-center justify-center px-5 py-3 rounded-2xl text-sm font-bold transition shadow-xs ${
                                        plan.highlight
                                            ? 'bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-white shadow-md'
                                            : 'bg-slate-900 hover:bg-[var(--accent)] text-white'
                                    }`}
                                >
                                    Đăng ký giữ chỗ ngay
                                </Link>
                                <Link
                                    href={plan.href}
                                    className="block text-center text-xs font-bold text-slate-600 hover:text-[var(--accent)] transition pt-0.5"
                                >
                                    Xem khung chương trình chi tiết →
                                </Link>
                            </div>
                        </div>
                    );
                })}
            </div>
        </div>
    );
}
