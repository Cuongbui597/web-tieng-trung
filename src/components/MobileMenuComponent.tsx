"use client";

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';

interface Category {
    label: string;
    href: string;
}

interface MobileMenuProps {
    categories?: Category[];
    includePolicy?: boolean;
}

export default function MobileMenuComponent({ categories = [], includePolicy = true }: MobileMenuProps) {
    const pathname = usePathname();

    // Avoid setState-in-effect by tying "open" to the pathname it was opened on.
    // When navigation happens, pathname changes and the menu auto-closes (isOpen becomes false).
    const [openRequested, setOpenRequested] = useState(false);
    const [openPathname, setOpenPathname] = useState(pathname);
    const isOpen = openRequested && openPathname === pathname;

    const handleToggle = () => {
        if (isOpen) {
            setOpenRequested(false);
            return;
        }
        setOpenPathname(pathname);
        setOpenRequested(true);
    };

    const handleClose = () => setOpenRequested(false);

    // Lọc các khóa học chính (tránh trùng lặp với khối Luyện tập nhanh bên trên)
    const courseCategories = categories.filter(
        c => c.href !== '/luyen-noi' && c.href !== '/tro-choi' && c.href !== '/kiem-tra-trinh-do'
    );

    return (
        <div className="lg:hidden">
            <button
                type="button"
                className="list-none cursor-pointer px-2.5 py-1.5 min-h-[36px] rounded-xl border border-[var(--border)] bg-white/80 hover:bg-white text-xs font-bold text-[var(--text)] inline-flex items-center gap-1.5 active:scale-95 transition"
                aria-label="Mở menu"
                aria-expanded={isOpen}
                onClick={handleToggle}
                suppressHydrationWarning
            >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    {isOpen ? (
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.2} d="M6 18L18 6M6 6l12 12" />
                    ) : (
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.2} d="M4 6h16M4 12h16M4 18h16" />
                    )}
                </svg>
                <span>{isOpen ? 'Đóng' : 'Menu'}</span>
            </button>

            {isOpen ? (
                <div className="fixed left-0 right-0 top-14 z-50 border-t border-[var(--border)] bg-white/95 backdrop-blur-md shadow-xl">
                    <div className="max-h-[calc(100dvh-3.5rem)] overflow-y-auto overscroll-contain">
                        <div className="container-app py-3.5 pb-8 space-y-3">
                            {/* Truy cập nhanh các khu vực luyện tập */}
                            <div>
                                <div className="px-1 pb-1.5 text-[11px] font-bold uppercase tracking-wider text-[var(--muted)]">
                                    Luyện tập & Kiểm tra
                                </div>
                                <div className="grid grid-cols-3 gap-1.5">
                                    <Link
                                        href="/luyen-noi"
                                        onClick={handleClose}
                                        className="flex flex-col items-center justify-center text-center gap-1 px-2 py-2.5 rounded-2xl bg-rose-50 border border-rose-200 text-rose-700 font-extrabold text-[11px] active:scale-95 transition"
                                    >
                                        <span className="text-base">🎙️</span>
                                        <span>Luyện Nói</span>
                                    </Link>
                                    <Link
                                        href="/tro-choi"
                                        onClick={handleClose}
                                        className="flex flex-col items-center justify-center text-center gap-1 px-2 py-2.5 rounded-2xl bg-amber-50 border border-amber-200 text-amber-800 font-extrabold text-[11px] active:scale-95 transition"
                                    >
                                        <span className="text-base">🎮</span>
                                        <span>Trò chơi</span>
                                    </Link>
                                    <Link
                                        href="/kiem-tra-trinh-do"
                                        onClick={handleClose}
                                        className="flex flex-col items-center justify-center text-center gap-1 px-2 py-2.5 rounded-2xl bg-[var(--earth-100)] border border-rose-200/80 text-[var(--accent)] font-extrabold text-[11px] active:scale-95 transition"
                                    >
                                        <span className="text-base">📝</span>
                                        <span>Test HSK</span>
                                    </Link>
                                </div>
                            </div>

                            {/* Khóa học */}
                            <div>
                                <div className="px-1 pt-1 pb-1.5 text-[11px] font-bold uppercase tracking-wider text-[var(--muted)]">
                                    Khóa học & Giao tiếp
                                </div>
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-1">
                                    {courseCategories.map((c) => (
                                        <Link
                                            key={c.href}
                                            href={c.href}
                                            className="block rounded-xl px-3 py-2 text-sm font-medium text-[var(--text)] hover:bg-[var(--earth-100)] active:scale-[0.99] transition"
                                            onClick={handleClose}
                                        >
                                            {c.label}
                                        </Link>
                                    ))}
                                </div>
                            </div>

                            {/* Thông tin khác */}
                            <div className="border-t border-[var(--border)] pt-2">
                                <div className="grid grid-cols-2 gap-1 text-sm">
                                    <Link
                                        href="/"
                                        className="block rounded-xl px-3 py-2 text-[var(--muted)] hover:bg-[var(--earth-100)] hover:text-[var(--text)] transition"
                                        onClick={handleClose}
                                    >
                                        Trang chủ
                                    </Link>
                                    <Link
                                        href="/hoc-phi"
                                        className="block rounded-xl px-3 py-2 font-semibold text-[var(--accent)] hover:bg-[var(--earth-100)] transition"
                                        onClick={handleClose}
                                    >
                                        Học phí
                                    </Link>
                                    <Link
                                        href="/bai-viet"
                                        className="block rounded-xl px-3 py-2 text-[var(--muted)] hover:bg-[var(--earth-100)] hover:text-[var(--text)] transition"
                                        onClick={handleClose}
                                    >
                                        Kinh nghiệm
                                    </Link>
                                    <Link
                                        href="/gioi-thieu"
                                        className="block rounded-xl px-3 py-2 text-[var(--muted)] hover:bg-[var(--earth-100)] hover:text-[var(--text)] transition"
                                        onClick={handleClose}
                                    >
                                        Giới thiệu
                                    </Link>
                                    {includePolicy ? (
                                        <Link
                                            href="/chinh-sach"
                                            className="block rounded-xl px-3 py-2 text-[var(--muted)] hover:bg-[var(--earth-100)] hover:text-[var(--text)] transition"
                                            onClick={handleClose}
                                        >
                                            Chính sách
                                        </Link>
                                    ) : null}
                                    <Link
                                        href="/lien-he"
                                        className="block rounded-xl px-3 py-2 text-[var(--muted)] hover:bg-[var(--earth-100)] hover:text-[var(--text)] transition"
                                        onClick={handleClose}
                                    >
                                        Liên hệ
                                    </Link>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            ) : null}
        </div>
    );
}
