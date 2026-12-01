import Link from 'next/link';
import MobileMenuComponent from './MobileMenuComponent';
import SearchToggle from '@/components/header/SearchToggle';
import { SITE_NAME, SITE_PHONE } from '@/lib/constants';

export default function HeaderServer() {
    const phone = SITE_PHONE;

    const mobileCategories = [
        { label: '🎯 HSK 1 – Sơ Cấp', href: '/khoa-hoc/hsk-1' },
        { label: '📗 HSK 2 – Cơ Bản', href: '/khoa-hoc/hsk-2' },
        { label: '📘 HSK 3 – Trung Cấp', href: '/khoa-hoc/hsk-3' },
        { label: '🏭 Giao tiếp Công xưởng', href: '/khoa-hoc/cong-xuong' },
        { label: '🏢 Giao tiếp Công ty', href: '/khoa-hoc/cong-ty' },
        { label: '🎨 Tiếng Trung Trẻ em', href: '/tre-em' },
        { label: '📝 Test Trình Độ Đầu Vào', href: '/kiem-tra-trinh-do' },
        { label: '🎙️ Luyện Nói Shadowing', href: '/luyen-noi' },
        { label: '🎮 Game Từ Vựng', href: '/tro-choi' },
    ];

    return (
        <header className="bg-[color:rgba(255,250,245,0.88)] border-b border-[var(--border)] sticky top-0 z-50 backdrop-blur-md">
            {/* Top bar - gọn nhẹ */}
            <div className="hidden md:block bg-[color:rgba(255,255,255,0.65)] border-b border-[var(--border)]">
                <div className="container-app h-8 flex items-center justify-between text-[11px] text-[var(--muted)]">
                    <div className="flex items-center gap-4">
                        <a href={`tel:${phone}`} className="hover:text-[var(--text)] transition font-medium whitespace-nowrap" aria-label="Gọi hotline">
                            Hotline: {phone}
                        </a>
                        <span className="hidden lg:inline whitespace-nowrap">Giờ học: 08:00 – 21:00</span>
                        <span className="hidden xl:inline whitespace-nowrap">Đào tạo HSK 1→3, Giao tiếp thực chiến & Trẻ em</span>
                    </div>
                    <div className="flex items-center gap-3.5">
                        <Link href="/gioi-thieu" className="hover:text-[var(--text)] transition whitespace-nowrap lg:hidden">
                            Giới thiệu
                        </Link>
                        <Link href="/chinh-sach" className="hover:text-[var(--text)] transition whitespace-nowrap">
                            Chính sách
                        </Link>
                        <Link href="/lien-he" className="hover:text-[var(--text)] transition whitespace-nowrap">
                            Liên hệ
                        </Link>
                    </div>
                </div>
            </div>

            {/* Main header - nhỏ gọn, thoáng và dễ đọc */}
            <div className="container-app">
                <div className="flex justify-between items-center h-14 gap-2 xl:gap-3">
                    <Link
                        href="/"
                        className="font-[family:var(--font-serif)] font-bold text-base sm:text-lg tracking-tight hover:opacity-90 transition flex items-center gap-1.5 shrink-0 whitespace-nowrap"
                    >
                        <span className="w-7 h-7 rounded-lg bg-[var(--accent)] text-white flex items-center justify-center text-sm font-bold shadow-sm">
                            汉
                        </span>
                        <span className="text-gradient-accent">HSK Việt</span>
                        <span className="hidden xl:inline-flex badge-gradient text-[10px] px-2 py-0.5">Đà Nẵng</span>
                    </Link>

                    {/* Desktop nav */}
                    <nav className="hidden lg:flex items-center gap-0.5 xl:gap-1 min-w-0">
                        <Link href="/" prefetch={true} className="text-[13px] font-medium text-[var(--muted)] hover:text-[var(--text)] transition-all px-2 xl:px-2.5 py-1.5 rounded-lg hover:bg-white/70 whitespace-nowrap">
                            Trang chủ
                        </Link>

                        {/* Dropdown Khóa học */}
                        <div className="relative group">
                            <Link href="/khoa-hoc" className="text-[13px] font-medium text-[var(--muted)] hover:text-[var(--text)] transition-all px-2 xl:px-2.5 py-1.5 rounded-lg hover:bg-white/70 inline-flex items-center gap-1 whitespace-nowrap">
                                Khóa học
                                <svg className="w-3 h-3 text-[var(--muted)] group-hover:rotate-180 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                                </svg>
                            </Link>

                            <div className="absolute top-full left-0 mt-1 w-64 bg-white/95 backdrop-blur-xl border border-[var(--border)] rounded-2xl shadow-2xl p-2 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50">
                                <div className="text-xs font-semibold uppercase tracking-wider text-[var(--muted)] px-3 py-1">Luyện thi chứng chỉ</div>
                                <Link href="/khoa-hoc/hsk-1" className="flex items-center gap-2 px-3 py-2 rounded-xl text-sm text-[var(--text)] hover:bg-[var(--earth-100)] transition">
                                    <span>🎯</span>
                                    <div>
                                        <div className="font-medium">HSK 1 – Sơ Cấp</div>
                                        <div className="text-xs text-[var(--muted)]">150 từ vựng & pinyin</div>
                                    </div>
                                </Link>
                                <Link href="/khoa-hoc/hsk-2" className="flex items-center gap-2 px-3 py-2 rounded-xl text-sm text-[var(--text)] hover:bg-[var(--earth-100)] transition">
                                    <span>📗</span>
                                    <div>
                                        <div className="font-medium">HSK 2 – Cơ Bản</div>
                                        <div className="text-xs text-[var(--muted)]">300 từ & ngữ pháp đơn</div>
                                    </div>
                                </Link>
                                <Link href="/khoa-hoc/hsk-3" className="flex items-center gap-2 px-3 py-2 rounded-xl text-sm text-[var(--text)] hover:bg-[var(--earth-100)] transition">
                                    <span>📘</span>
                                    <div>
                                        <div className="font-medium">HSK 3 – Trung Cấp</div>
                                        <div className="text-xs text-[var(--muted)]">600 từ & đọc viết trôi chảy</div>
                                    </div>
                                </Link>

                                <div className="border-t border-[var(--border)] my-1.5"></div>
                                <div className="text-xs font-semibold uppercase tracking-wider text-[var(--muted)] px-3 py-1">Giao tiếp & Trẻ em</div>

                                <Link href="/khoa-hoc/cong-xuong" className="flex items-center gap-2 px-3 py-2 rounded-xl text-sm text-[var(--text)] hover:bg-[var(--earth-100)] transition">
                                    <span>🏭</span>
                                    <div>
                                        <div className="font-medium">Giao tiếp Công xưởng</div>
                                        <div className="text-xs text-[var(--muted)]">Nhà máy, sản xuất, máy móc</div>
                                    </div>
                                </Link>
                                <Link href="/khoa-hoc/cong-ty" className="flex items-center gap-2 px-3 py-2 rounded-xl text-sm text-[var(--text)] hover:bg-[var(--earth-100)] transition">
                                    <span>🏢</span>
                                    <div>
                                        <div className="font-medium">Giao tiếp Công ty</div>
                                        <div className="text-xs text-[var(--muted)]">Văn phòng, họp, email, báo cáo</div>
                                    </div>
                                </Link>
                                <Link href="/tre-em" className="flex items-center gap-2 px-3 py-2 rounded-xl text-sm text-[var(--text)] hover:bg-[var(--earth-100)] transition">
                                    <span>🎨</span>
                                    <div>
                                        <div className="font-medium">Tiếng Trung Trẻ em</div>
                                        <div className="text-xs text-[var(--muted)]">Vui học qua bài hát, hình ảnh</div>
                                    </div>
                                </Link>
                            </div>
                        </div>

                        <Link href="/hoc-phi" prefetch={true} className="text-[13px] font-medium text-[var(--muted)] hover:text-[var(--text)] transition-all px-2 xl:px-2.5 py-1.5 rounded-lg hover:bg-white/70 whitespace-nowrap">
                            Học phí
                        </Link>
                        <Link href="/bai-viet" prefetch={true} className="text-[13px] font-medium text-[var(--muted)] hover:text-[var(--text)] transition-all px-2 xl:px-2.5 py-1.5 rounded-lg hover:bg-white/70 whitespace-nowrap">
                            Kinh nghiệm
                        </Link>
                        <Link href="/gioi-thieu" prefetch={true} className="text-[13px] font-medium text-[var(--muted)] hover:text-[var(--text)] transition-all px-2 xl:px-2.5 py-1.5 rounded-lg hover:bg-white/70 whitespace-nowrap">
                            Giới thiệu
                        </Link>
                        <Link href="/luyen-noi" prefetch={true} className="text-[13px] font-bold text-rose-600 hover:bg-rose-100/70 transition-all px-2.5 py-1 rounded-full flex items-center gap-1 border border-rose-500/25 bg-rose-50/80 whitespace-nowrap ml-0.5">
                            <span>🎙️</span> Luyện Nói
                        </Link>
                        <Link href="/tro-choi" prefetch={true} className="text-[13px] font-bold text-[var(--accent)] hover:opacity-85 transition-all px-2.5 py-1 rounded-full flex items-center gap-1 border border-[var(--accent)]/25 bg-[var(--accent)]/5 whitespace-nowrap ml-0.5">
                            <span>🎮</span> Trò chơi
                        </Link>
                    </nav>

                    <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
                        <Link href="/luyen-noi" className="sm:hidden inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-rose-50 border border-rose-200 text-rose-600 text-[11px] font-extrabold whitespace-nowrap">
                            <span>🎙️</span>
                            <span>Luyện Nói</span>
                        </Link>
                        <Link href="/kiem-tra-trinh-do" className="hidden sm:inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-[var(--accent)] text-white text-xs xl:text-[13px] font-bold shadow-sm hover:opacity-90 transition whitespace-nowrap">
                            <span>📝</span>
                            <span>Test HSK</span>
                        </Link>

                        <div className="hidden lg:block">
                            <SearchToggle />
                        </div>

                        <MobileMenuComponent categories={mobileCategories} includePolicy />
                    </div>
                </div>
            </div>
        </header>
    );
}
