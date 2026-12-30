'use client';

import { useState } from 'react';
import type { CourseFaq } from '@/lib/coursesData';

export default function CourseFaqAccordion({ faqs }: { faqs: CourseFaq[] }) {
    const [openIdx, setOpenIdx] = useState<number | null>(0);

    return (
        <div className="space-y-3">
            {faqs.map((faq, idx) => {
                const isOpen = openIdx === idx;
                return (
                    <div
                        key={idx}
                        className={`rounded-2xl bg-white border transition-all overflow-hidden ${
                            isOpen ? 'border-[var(--accent)]/40 shadow-sm' : 'border-slate-200/80 hover:border-slate-300'
                        }`}
                    >
                        <button
                            type="button"
                            onClick={() => setOpenIdx(isOpen ? null : idx)}
                            aria-expanded={isOpen}
                            className="w-full px-5 py-4 text-left flex items-center justify-between gap-4 cursor-pointer"
                        >
                            <span className="font-bold text-sm sm:text-base text-[var(--text)] leading-snug">
                                {faq.q}
                            </span>
                            <span
                                className={`w-7 h-7 rounded-full flex items-center justify-center shrink-0 transition-transform duration-200 ${
                                    isOpen ? 'bg-rose-50 text-[var(--accent)] rotate-180' : 'bg-slate-100 text-slate-500'
                                }`}
                            >
                                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                                    <polyline points="6 9 12 15 18 9" />
                                </svg>
                            </span>
                        </button>
                        {isOpen && (
                            <div className="px-5 pb-4 pt-0 text-sm text-[var(--muted)] leading-relaxed border-t border-slate-100/80">
                                <p className="pt-3">{faq.a}</p>
                            </div>
                        )}
                    </div>
                );
            })}
        </div>
    );
}
