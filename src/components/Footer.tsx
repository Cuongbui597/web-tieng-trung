import Link from 'next/link';
import { SITE_NAME, SITE_PHONE, SITE_EMAIL, SITE_ADDRESS, SITE_HOURS } from '@/lib/constants';

export default function Footer() {
    return (
        <footer className="relative z-10 bg-white text-[var(--text)] border-t border-slate-200/90 mt-12">
            {/* Subtle crimson top accent line */}
            <div className="h-1 w-full bg-gradient-to-r from-[var(--accent)] via-rose-500 to-amber-500" />

            <div className="container-app pt-12 pb-8 sm:pt-16 sm:pb-10 px-4">
                {/* Main footer grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-10 mb-10 sm:mb-12">
                    {/* Brand info */}
                    <div className="sm:col-span-2 lg:col-span-4">
                        <div className="flex items-center gap-2.5 mb-3.5">
                            <span className="w-8 h-8 rounded-xl bg-[var(--accent)] text-white flex items-center justify-center text-base font-bold shadow-xs">
                                汉
                            </span>
                            <p className="font-[family:var(--font-serif)] font-bold text-lg text-[var(--text)] tracking-tight">
                                Tiếng Trung HSK Việt
                            </p>
                        </div>
                        <p className="text-[var(--muted)] text-sm leading-relaxed mb-4 max-w-sm">
                            Trung tâm đào tạo tiếng Trung thực chiến tại Đà Nẵng &amp; Online toàn quốc. Chuyên luyện thi HSK 1→3 và tiếng Trung công xưởng – doanh nghiệp.
                        </p>
                        <div className="flex flex-wrap gap-2">
                            <span className="px-2.5 py-1 rounded-full bg-rose-50 text-[var(--accent)] border border-rose-200/70 text-[11px] font-bold">
                                HSK 1–3 Chuẩn Quốc Tế
                            </span>
                            <span className="px-2.5 py-1 rounded-full bg-slate-100 text-slate-700 border border-slate-200/70 text-[11px] font-bold">
                                Lớp Nhỏ 6–8 HV
                            </span>
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div className="lg:col-span-2">
                        <h4 className="font-bold text-xs uppercase tracking-wider text-slate-900 mb-3.5">
                            Điều hướng
                        </h4>
                        <ul className="space-y-2.5 text-sm">
                            <li><Link href="/" className="text-[var(--muted)] hover:text-[var(--accent)] transition">Trang chủ</Link></li>
                            <li><Link href="/khoa-hoc" className="text-[var(--muted)] hover:text-[var(--accent)] transition">Các khóa học</Link></li>
                            <li><Link href="/hoc-phi" className="text-[var(--muted)] hover:text-[var(--accent)] transition">Học phí &amp; Ưu đãi</Link></li>
                            <li><Link href="/bai-viet" className="text-[var(--muted)] hover:text-[var(--accent)] transition">Kinh nghiệm &amp; Blog</Link></li>
                            <li><Link href="/gioi-thieu" className="text-[var(--muted)] hover:text-[var(--accent)] transition">Về trung tâm</Link></li>
                        </ul>
                    </div>

                    {/* Chương trình học & Tự luyện */}
                    <div className="lg:col-span-3">
                        <h4 className="font-bold text-xs uppercase tracking-wider text-slate-900 mb-3.5">
                            Khóa học &amp; Tự luyện
                        </h4>
                        <ul className="space-y-2.5 text-sm">
                            <li><Link href="/khoa-hoc/hsk-1" className="text-[var(--muted)] hover:text-[var(--accent)] transition">Khóa học HSK 1 (Sơ cấp)</Link></li>
                            <li><Link href="/khoa-hoc/hsk-2" className="text-[var(--muted)] hover:text-[var(--accent)] transition">Khóa học HSK 2 (Cơ bản)</Link></li>
                            <li><Link href="/khoa-hoc/hsk-3" className="text-[var(--muted)] hover:text-[var(--accent)] transition">Khóa học HSK 3 (Trung cấp)</Link></li>
                            <li><Link href="/khoa-hoc/cong-xuong" className="text-[var(--muted)] hover:text-[var(--accent)] transition">Tiếng Trung Công xưởng</Link></li>
                            <li><Link href="/tro-choi" className="text-[var(--muted)] hover:text-[var(--accent)] transition font-medium">🎮 Game Từ Vựng &amp; Ghép Câu</Link></li>
                            <li><Link href="/luyen-noi" className="text-[var(--muted)] hover:text-[var(--accent)] transition font-medium">🎙️ Luyện Nói Shadowing</Link></li>
                        </ul>
                    </div>

                    {/* Contact */}
                    <div className="lg:col-span-3">
                        <h4 className="font-bold text-xs uppercase tracking-wider text-slate-900 mb-3.5">
                            Liên hệ
                        </h4>
                        <ul className="space-y-2.5 text-sm text-[var(--muted)]">
                            <li className="leading-relaxed">📍 {SITE_ADDRESS}</li>
                            <li>
                                📞{' '}
                                <a href={`tel:${SITE_PHONE}`} className="font-bold text-slate-800 hover:text-[var(--accent)] transition">
                                    {SITE_PHONE}
                                </a>
                            </li>
                            <li>
                                ✉️{' '}
                                <a href={`mailto:${SITE_EMAIL}`} className="hover:text-[var(--accent)] transition break-all">
                                    {SITE_EMAIL}
                                </a>
                            </li>
                            <li>⏰ {SITE_HOURS} (T2 – CN)</li>
                        </ul>
                    </div>
                </div>

                {/* Middle Action Bar */}
                <div className="border-t border-slate-100 py-5 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                    <div className="flex flex-wrap gap-4 sm:gap-5 text-xs sm:text-sm font-semibold">
                        <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="text-slate-600 hover:text-[var(--accent)] transition">
                            Facebook
                        </a>
                        <a href="https://youtube.com" target="_blank" rel="noopener noreferrer" className="text-slate-600 hover:text-[var(--accent)] transition">
                            YouTube
                        </a>
                        <a href="https://tiktok.com" target="_blank" rel="noopener noreferrer" className="text-slate-600 hover:text-[var(--accent)] transition">
                            TikTok Học Tiếng Trung
                        </a>
                    </div>
                    <Link
                        href="/kiem-tra-trinh-do"
                        className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-rose-50 hover:bg-rose-100 border border-rose-200/80 text-xs sm:text-sm font-bold text-[var(--accent)] transition"
                    >
                        <span>📝</span> Test trình độ &amp; nhận lộ trình miễn phí →
                    </Link>
                </div>

                {/* Bottom Copyright */}
                <div className="border-t border-slate-100 pt-5 flex flex-col md:flex-row justify-between items-center gap-3 text-xs text-slate-500">
                    <p>© 2026 {SITE_NAME}. Bảo lưu mọi quyền.</p>
                    <div className="flex flex-wrap justify-center gap-4 sm:gap-6">
                        <Link href="/chinh-sach" className="hover:text-[var(--accent)] transition">Chính sách đào tạo</Link>
                        <Link href="/hoc-phi" className="hover:text-[var(--accent)] transition">Học phí &amp; Ưu đãi</Link>
                        <Link href="/lien-he" className="hover:text-[var(--accent)] transition">Tư vấn tuyển sinh</Link>
                        <Link href="/sitemap.xml" className="hover:text-[var(--accent)] transition">Sitemap</Link>
                    </div>
                </div>
            </div>
        </footer>
    );
}
