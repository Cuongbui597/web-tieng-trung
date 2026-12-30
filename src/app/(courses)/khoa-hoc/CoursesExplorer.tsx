'use client';

import { useState } from 'react';
import Link from 'next/link';
import type { CourseDetail } from '@/lib/coursesData';

type FilterTab = 'all' | 'hsk' | 'thuc-chien';

interface GoalOption {
    id: string;
    label: string;
    sublabel: string;
    recommendSlug: string;
    reason: string;
}

const GOAL_OPTIONS: GoalOption[] = [
    {
        id: 'zero',
        label: 'Mới bắt đầu từ số 0',
        sublabel: 'Chưa biết Pinyin / chữ Hán',
        recommendSlug: 'hsk-1',
        reason: 'Xây nền phát âm chuẩn ngay từ đầu, làm chủ 150+ từ vựng cốt lõi trong 2 tháng.',
    },
    {
        id: 'factory',
        label: 'Đi làm nhà máy / xưởng',
        sublabel: 'Cần nghe nói thực chiến nhanh',
        recommendSlug: 'cong-xuong',
        reason: 'Tập trung 100% khẩu ngữ hiện trường, QC/KCS, giao ca, không nặng viết chữ Hán.',
    },
    {
        id: 'office',
        label: 'Văn phòng / Đàm phán',
        sublabel: 'Email, họp hành, thương mại',
        recommendSlug: 'cong-ty',
        reason: 'Rèn văn phong thương mại, thuyết trình dự án, WeChat và thương lượng hợp đồng.',
    },
    {
        id: 'cert',
        label: 'Thi chứng chỉ HSK 3',
        sublabel: 'Xét tốt nghiệp / học bổng / việc làm',
        recommendSlug: 'hsk-3',
        reason: '600+ từ vựng, làm chủ câu chữ 把/被 và 5 buổi luyện giải đề HSK 3 thực chiến.',
    },
];

function CourseIcon({ slug, className = 'w-6 h-6' }: { slug: string; className?: string }) {
    switch (slug) {
        case 'hsk-1':
            return (
                <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
                    <circle cx="12" cy="12" r="9" />
                    <circle cx="12" cy="12" r="5" />
                    <circle cx="12" cy="12" r="1.5" fill="currentColor" />
                </svg>
            );
        case 'hsk-2':
            return (
                <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1 0-5H20" />
                    <path d="M8 7h8" />
                    <path d="M8 11h6" />
                </svg>
            );
        case 'hsk-3':
            return (
                <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M22 10v6M2 10l10-5 10 5-10 5z" />
                    <path d="M6 12v5c3 3 9 3 12 0v-5" />
                </svg>
            );
        case 'cong-xuong':
            return (
                <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M2 20a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V8l-7 5V8l-7 5V4a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2Z" />
                    <path d="M17 18h1" />
                    <path d="M12 18h1" />
                    <path d="M7 18h1" />
                </svg>
            );
        default:
            return (
                <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
                    <rect width="16" height="20" x="4" y="2" rx="2" ry="2" />
                    <path d="M9 22v-4h6v4" />
                    <path d="M8 6h.01M16 6h.01M12 6h.01M12 10h.01M12 14h.01M16 10h.01M16 14h.01M8 10h.01M8 14h.01" />
                </svg>
            );
    }
}

export default function CoursesExplorer({ courses }: { courses: CourseDetail[] }) {
    const [activeTab, setActiveTab] = useState<FilterTab>('all');
    const [selectedGoalId, setSelectedGoalId] = useState<string | null>(null);

    const activeGoal = GOAL_OPTIONS.find((g) => g.id === selectedGoalId) || null;
    const filteredCourses =
        activeTab === 'all' ? courses : courses.filter((c) => c.category === activeTab);

    return (
        <div className="space-y-10 sm:space-y-12">
            {/* Bộ gợi ý chọn khóa nhanh theo mục tiêu */}
            <div className="rounded-3xl bg-white border border-slate-200/80 shadow-sm p-5 sm:p-7">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4">
                    <div>
                        <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-[var(--accent)]">
                            <span className="w-1.5 h-1.5 rounded-full bg-[var(--accent)]" />
                            Gợi ý lộ trình nhanh
                        </span>
                        <h2 className="text-base sm:text-lg font-bold text-[var(--text)] mt-0.5">
                            Mục tiêu học tiếng Trung hiện tại của bạn là gì?
                        </h2>
                    </div>
                    {activeGoal && (
                        <button
                            type="button"
                            onClick={() => setSelectedGoalId(null)}
                            className="text-xs font-semibold text-slate-500 hover:text-[var(--accent)] transition cursor-pointer self-start sm:self-auto"
                        >
                            ✕ Bỏ chọn
                        </button>
                    )}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5 sm:gap-3">
                    {GOAL_OPTIONS.map((goal) => {
                        const isSelected = selectedGoalId === goal.id;
                        return (
                            <button
                                key={goal.id}
                                type="button"
                                onClick={() => {
                                    setSelectedGoalId(isSelected ? null : goal.id);
                                    setActiveTab('all');
                                }}
                                className={`text-left p-3.5 rounded-2xl border transition-all cursor-pointer ${
                                    isSelected
                                        ? 'bg-rose-50/90 border-[var(--accent)] ring-2 ring-[var(--accent)]/15'
                                        : 'bg-slate-50/70 border-slate-200/80 hover:bg-white hover:border-slate-300'
                                }`}
                            >
                                <div className={`text-sm font-bold ${isSelected ? 'text-[var(--accent)]' : 'text-[var(--text)]'}`}>
                                    {goal.label}
                                </div>
                                <div className="text-xs text-[var(--muted)] mt-0.5">{goal.sublabel}</div>
                            </button>
                        );
                    })}
                </div>

                {activeGoal && (
                    <div className="mt-4 p-4 rounded-2xl bg-gradient-to-r from-rose-50 to-amber-50/80 border border-rose-200/80 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                        <div className="text-sm text-[var(--text)]">
                            <span className="font-bold text-[var(--accent)]">Gợi ý dành cho bạn:</span>{' '}
                            <strong>{courses.find((c) => c.slug === activeGoal.recommendSlug)?.title}</strong> — {activeGoal.reason}
                        </div>
                        <Link
                            href={`/khoa-hoc/${activeGoal.recommendSlug}`}
                            className="shrink-0 inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-xl bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-white text-xs sm:text-sm font-bold transition shadow-sm"
                        >
                            Xem khóa này →
                        </Link>
                    </div>
                )}
            </div>

            {/* Thanh lọc danh mục */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                    <h2 className="text-2xl sm:text-3xl font-bold text-[var(--text)] tracking-tight">
                        Chương Trình Đào Tạo Chính Thức
                    </h2>
                    <p className="text-sm text-[var(--muted)] mt-1">
                        Chọn khóa học để xem chi tiết khung chương trình, đầu ra và bài học mẫu trực tuyến.
                    </p>
                </div>

                <div className="inline-flex p-1 rounded-2xl bg-slate-100/90 border border-slate-200/80 self-start sm:self-auto">
                    {[
                        { id: 'all' as const, label: `Tất cả (${courses.length})` },
                        { id: 'hsk' as const, label: 'Chứng chỉ HSK (3)' },
                        { id: 'thuc-chien' as const, label: 'Thực chiến (2)' },
                    ].map((tab) => {
                        const isActive = activeTab === tab.id;
                        return (
                            <button
                                key={tab.id}
                                type="button"
                                onClick={() => setActiveTab(tab.id)}
                                className={`px-3.5 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer whitespace-nowrap ${
                                    isActive
                                        ? 'bg-white text-[var(--text)] shadow-sm'
                                        : 'text-slate-600 hover:text-[var(--text)]'
                                }`}
                            >
                                {tab.label}
                            </button>
                        );
                    })}
                </div>
            </div>

            {/* Lưới thẻ khóa học Pro Max */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredCourses.map((course) => {
                    const isRecommendedByGoal = activeGoal?.recommendSlug === course.slug;
                    return (
                        <div
                            key={course.slug}
                            className={`group relative rounded-3xl bg-white border transition-all duration-300 flex flex-col justify-between overflow-hidden ${
                                isRecommendedByGoal
                                    ? 'border-[var(--accent)] ring-4 ring-[var(--accent)]/15 shadow-xl -translate-y-1'
                                    : `border-slate-200/80 shadow-sm hover:shadow-xl hover:-translate-y-1 ${course.theme.ringHover}`
                            }`}
                        >
                            {/* Dải màu điểm nhấn trên cùng */}
                            <div className={`h-1.5 w-full bg-gradient-to-r ${course.theme.topBar}`} />

                            {/* Chữ Hán mờ nghệ thuật góc phải */}
                            <div
                                aria-hidden="true"
                                className="pointer-events-none select-none absolute top-4 right-5 text-6xl font-[family:var(--font-serif)] font-bold text-slate-900/[0.04] group-hover:text-[var(--accent)]/[0.07] transition-colors"
                            >
                                {course.hanzi}
                            </div>

                            <div className="p-6 sm:p-7 flex-1 flex flex-col">
                                {/* Top badges */}
                                <div className="flex items-start justify-between gap-3 mb-5">
                                    <div className={`w-12 h-12 rounded-2xl border flex items-center justify-center shrink-0 ${course.theme.iconBg}`}>
                                        <CourseIcon slug={course.slug} className="w-6 h-6" />
                                    </div>
                                    <div className="flex flex-col items-end gap-1.5">
                                        {isRecommendedByGoal ? (
                                            <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-[var(--accent)] text-white shadow-xs">
                                                Phù hợp nhất với bạn
                                            </span>
                                        ) : course.popular ? (
                                            <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-amber-100 text-amber-900 border border-amber-200">
                                                Phổ biến nhất
                                            </span>
                                        ) : null}
                                        <span className={`px-2.5 py-0.5 rounded-full text-[11px] font-bold ${course.theme.badgeBg} ${course.theme.badgeText}`}>
                                            {course.levelTag}
                                        </span>
                                    </div>
                                </div>

                                {/* Hanzi + Title */}
                                <div className="flex items-baseline gap-2 mb-1">
                                    <span className={`text-xl font-[family:var(--font-serif)] font-bold ${course.theme.accentText}`}>
                                        {course.hanzi}
                                    </span>
                                    <span className="text-xs font-medium text-slate-400">{course.pinyin}</span>
                                </div>
                                <h3 className="text-lg sm:text-xl font-bold text-[var(--text)] group-hover:text-[var(--accent)] transition-colors mb-2.5">
                                    {course.title}
                                </h3>
                                <p className="text-sm text-[var(--muted)] leading-relaxed mb-5">
                                    {course.desc}
                                </p>

                                {/* Metadata pills */}
                                <div className="flex flex-wrap gap-2 mb-5 pb-5 border-b border-slate-100">
                                    <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-slate-50 border border-slate-200/70 text-xs font-semibold text-slate-700">
                                        <svg className="w-3.5 h-3.5 text-slate-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1 0-5H20" /></svg>
                                        {course.vocab}+ từ
                                    </span>
                                    <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-slate-50 border border-slate-200/70 text-xs font-semibold text-slate-700">
                                        <svg className="w-3.5 h-3.5 text-slate-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10" /><polyline points="12 6 12 12 16 14" /></svg>
                                        {course.sessions} buổi
                                    </span>
                                    <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-slate-50 border border-slate-200/70 text-xs font-semibold text-slate-700">
                                        <svg className="w-3.5 h-3.5 text-slate-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 20h9" /><path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4Z" /></svg>
                                        {course.modules.length} học phần
                                    </span>
                                </div>

                                {/* Key highlights */}
                                <ul className="space-y-2 text-xs sm:text-sm text-slate-600 flex-1">
                                    {course.highlights.map((item, idx) => (
                                        <li key={idx} className="flex items-start gap-2">
                                            <svg className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                                                <polyline points="20 6 9 17 4 12" />
                                            </svg>
                                            <span>{item}</span>
                                        </li>
                                    ))}
                                </ul>
                            </div>

                            {/* Card Footer CTA */}
                            <div className="px-6 sm:px-7 py-4 bg-slate-50/70 border-t border-slate-100 flex items-center justify-between gap-3">
                                <Link
                                    href={course.href}
                                    className="inline-flex items-center gap-1.5 text-sm font-bold text-[var(--accent)] hover:text-[var(--accent-hover)] transition group-hover:translate-x-0.5"
                                >
                                    <span>Xem chi tiết lộ trình</span>
                                    <span aria-hidden="true">→</span>
                                </Link>
                                <Link
                                    href="/dang-ky"
                                    className="px-3 py-1.5 rounded-xl bg-white border border-slate-200 hover:border-[var(--accent)] hover:text-[var(--accent)] text-xs font-bold text-slate-700 transition"
                                >
                                    Đăng ký
                                </Link>
                            </div>
                        </div>
                    );
                })}
            </div>
        </div>
    );
}
