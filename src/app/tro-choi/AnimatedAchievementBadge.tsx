"use client";

import { useState, useRef, useEffect } from 'react';

export interface PilotTier {
    level: 1 | 2 | 3 | 4 | 5 | 6;
    rankCode: 'SSS+' | 'SSS' | 'SS' | 'S' | 'A' | 'B';
    title: string;
    subtitle: string;
    description: string;
    stars: number;
    color: {
        primary: string;
        secondary: string;
        accent: string;
        glow: string;
        badgeBg: string;
        ring: string;
        banner: string;
        text: string;
    };
    icon: string;
}

export function getPilotTier(rescuedSeconds: number, maxAltitude: number = 0): PilotTier {
    if (rescuedSeconds >= 120 && maxAltitude >= 90) {
        return {
            level: 1,
            rankCode: 'SSS+',
            title: 'CƠ TRƯỞNG HUYỀN THOẠI',
            subtitle: 'Phá Đảo Bầu Trời 120s · Độ Cao 5000m',
            description: 'Đỉnh cao tuyệt đối! Sống sót trọn vẹn 120 giây phá đảo game, làm chủ toàn bộ thử thách HSK 5 tối thượng!',
            stars: 5,
            color: {
                primary: '#fbbf24',
                secondary: '#d97706',
                accent: '#c084fc',
                glow: 'rgba(234, 179, 8, 0.8)',
                badgeBg: 'from-amber-400 via-purple-600 to-indigo-950',
                ring: '#f59e0b',
                banner: 'from-amber-500 via-amber-400 to-amber-600',
                text: 'text-amber-300',
            },
            icon: '👑',
        };
    } else if (rescuedSeconds >= 90 && maxAltitude >= 75) {
        return {
            level: 2,
            rankCode: 'SSS',
            title: 'ĐẠI BÀNG KHÔNG QUÂN',
            subtitle: 'Làm Chủ Tầng Bình Lưu HSK 5',
            description: 'Phản xạ phi thường! Trụ vững hơn 80 giây trong bão từ vựng HSK 5, làm chủ độ cao ngoạn mục!',
            stars: 4,
            color: {
                primary: '#f59e0b',
                secondary: '#ef4444',
                accent: '#f97316',
                glow: 'rgba(239, 68, 68, 0.7)',
                badgeBg: 'from-rose-500 via-amber-500 to-slate-950',
                ring: '#ef4444',
                banner: 'from-rose-600 via-amber-500 to-rose-700',
                text: 'text-rose-300',
            },
            icon: '🦅',
        };
    } else if (rescuedSeconds >= 70 && maxAltitude >= 60) {
        return {
            level: 3,
            rankCode: 'SS',
            title: 'PHI CÔNG THẦN TỐC',
            subtitle: 'Đột Phá Bão Mây HSK 4 & 5',
            description: 'Cực kỳ nhạy bén, xuất sắc vượt qua bão mây HSK 4 và tiến thẳng vào tầng bình lưu rực lửa!',
            stars: 3,
            color: {
                primary: '#38bdf8',
                secondary: '#0284c7',
                accent: '#06b6d4',
                glow: 'rgba(56, 189, 248, 0.7)',
                badgeBg: 'from-sky-400 via-indigo-600 to-slate-950',
                ring: '#38bdf8',
                banner: 'from-sky-500 via-indigo-500 to-sky-600',
                text: 'text-sky-300',
            },
            icon: '⚡',
        };
    } else if (rescuedSeconds >= 50 && maxAltitude >= 45) {
        return {
            level: 4,
            rankCode: 'S',
            title: 'DŨNG SĨ BẦU TRỜI',
            subtitle: 'Chinh Phục Tầng Mây HSK 4',
            description: 'Bình tĩnh vượt qua thử thách HSK 2 & 3 và bứt phá vươn tới mốc HSK 4 an toàn!',
            stars: 2,
            color: {
                primary: '#10b981',
                secondary: '#059669',
                accent: '#34d399',
                glow: 'rgba(16, 185, 129, 0.7)',
                badgeBg: 'from-emerald-400 via-teal-700 to-slate-950',
                ring: '#10b981',
                banner: 'from-emerald-500 via-teal-500 to-emerald-600',
                text: 'text-emerald-300',
            },
            icon: '🛡️',
        };
    } else if (rescuedSeconds >= 35 && maxAltitude >= 30) {
        return {
            level: 5,
            rankCode: 'A',
            title: 'HỌC VIÊN BAY KIÊN CƯỜNG',
            subtitle: 'Vượt Qua Thử Thách Khởi Đầu',
            description: 'Đã bắt nhịp tốt với tốc độ bay và ghi điểm cộng giờ đầu tiên, tiếp tục bứt phá nhé!',
            stars: 2,
            color: {
                primary: '#cd7f32',
                secondary: '#b45309',
                accent: '#f59e0b',
                glow: 'rgba(217, 119, 6, 0.6)',
                badgeBg: 'from-amber-700 via-amber-800 to-slate-950',
                ring: '#d97706',
                banner: 'from-amber-700 via-amber-600 to-amber-800',
                text: 'text-amber-200',
            },
            icon: '🎖️',
        };
    } else {
        return {
            level: 6,
            rankCode: 'B',
            title: 'PHI CÔNG TẬP SỰ',
            subtitle: 'Bước Đầu Làm Quen Bầu Trời',
            description: 'Hãy đọc kỹ đáp án và trả lời đúng nhiều câu hơn để tích thêm giây bay nhé!',
            stars: 1,
            color: {
                primary: '#94a3b8',
                secondary: '#475569',
                accent: '#cbd5e1',
                glow: 'rgba(148, 163, 184, 0.5)',
                badgeBg: 'from-slate-600 via-slate-800 to-slate-950',
                ring: '#64748b',
                banner: 'from-slate-600 via-slate-500 to-slate-700',
                text: 'text-slate-200',
            },
            icon: '🛫',
        };
    }
}

interface AnimatedAchievementBadgeProps {
    airplaneStats: {
        bonusScore: number;
        correctCount: number;
        wrongCount: number;
        totalRescuedSeconds: number;
        maxAltitude: number;
    };
    baseScore: number;
    totalScore: number;
}

export default function AnimatedAchievementBadge({
    airplaneStats,
    baseScore,
    totalScore,
}: AnimatedAchievementBadgeProps) {
    const tier = getPilotTier(airplaneStats.totalRescuedSeconds, airplaneStats.maxAltitude);
    const [isExporting, setIsExporting] = useState(false);
    const [exportNotice, setExportNotice] = useState<string | null>(null);
    const canvasRef = useRef<HTMLCanvasElement | null>(null);

    // Xuất ảnh thẻ chứng nhận phi công chất lượng cao để khoe lên MXH
    const handleDownloadCertificate = async () => {
        setIsExporting(true);
        setExportNotice('Đang vẽ thẻ vinh danh HD...');

        try {
            const width = 850;
            const height = 980;
            const canvas = document.createElement('canvas');
            canvas.width = width;
            canvas.height = height;
            const ctx = canvas.getContext('2d');
            if (!ctx) throw new Error('Cannot get canvas context');

            // 1. Nền sang trọng (Dark Space Gradient)
            const bgGrad = ctx.createLinearGradient(0, 0, width, height);
            bgGrad.addColorStop(0, '#090d16');
            bgGrad.addColorStop(0.5, '#0f172a');
            bgGrad.addColorStop(1, '#020617');
            ctx.fillStyle = bgGrad;
            ctx.fillRect(0, 0, width, height);

            // Các hạt sao lấp lánh ở nền
            for (let i = 0; i < 40; i++) {
                const sx = (Math.sin(i * 99) * 0.5 + 0.5) * width;
                const sy = (Math.cos(i * 77) * 0.5 + 0.5) * height;
                ctx.fillStyle = 'rgba(255, 255, 255, 0.4)';
                ctx.beginPath();
                ctx.arc(sx, sy, (i % 3) + 1, 0, Math.PI * 2);
                ctx.fill();
            }

            // 2. Viền kim loại mạ vàng sang trọng
            ctx.strokeStyle = tier.color.primary;
            ctx.lineWidth = 6;
            ctx.strokeRect(30, 30, width - 60, height - 60);

            ctx.strokeStyle = 'rgba(255, 255, 255, 0.2)';
            ctx.lineWidth = 2;
            ctx.strokeRect(40, 40, width - 80, height - 80);

            // Hoa văn góc
            const drawCorner = (x: number, y: number) => {
                ctx.fillStyle = tier.color.primary;
                ctx.beginPath();
                ctx.arc(x, y, 8, 0, Math.PI * 2);
                ctx.fill();
            };
            drawCorner(40, 40);
            drawCorner(width - 40, 40);
            drawCorner(40, height - 40);
            drawCorner(width - 40, height - 40);

            // 3. Tiêu đề Chứng Nhận
            ctx.textAlign = 'center';
            ctx.fillStyle = '#94a3b8';
            ctx.font = 'bold 20px "Segoe UI", sans-serif';
            ctx.letterSpacing = '4px';
            ctx.fillText('★ CHỨNG NHẬN CHIẾN TÍCH BẦU TRỜI ★', width / 2, 95);

            ctx.fillStyle = '#ffffff';
            ctx.font = '900 36px "Segoe UI", sans-serif';
            ctx.letterSpacing = '2px';
            ctx.fillText('BẢNG VINH DANH PHI CÔNG', width / 2, 145);

            // 4. Vòng tròn hào quang & Huy hiệu ở giữa
            const centerX = width / 2;
            const centerY = 370;

            // Vòng hào quang tỏa sáng
            const glowGrad = ctx.createRadialGradient(centerX, centerY, 40, centerX, centerY, 210);
            glowGrad.addColorStop(0, tier.color.glow);
            glowGrad.addColorStop(1, 'rgba(0,0,0,0)');
            ctx.fillStyle = glowGrad;
            ctx.beginPath();
            ctx.arc(centerX, centerY, 210, 0, Math.PI * 2);
            ctx.fill();

            // Đôi cánh đại bàng mở rộng
            ctx.fillStyle = tier.color.primary;
            // Cánh trái
            ctx.beginPath();
            ctx.moveTo(centerX - 60, centerY);
            ctx.bezierCurveTo(centerX - 180, centerY - 90, centerX - 260, centerY - 20, centerX - 300, centerY - 80);
            ctx.bezierCurveTo(centerX - 240, centerY + 50, centerX - 140, centerY + 70, centerX - 50, centerY + 30);
            ctx.closePath();
            ctx.fill();

            // Cánh phải
            ctx.beginPath();
            ctx.moveTo(centerX + 60, centerY);
            ctx.bezierCurveTo(centerX + 180, centerY - 90, centerX + 260, centerY - 20, centerX + 300, centerY - 80);
            ctx.bezierCurveTo(centerX + 240, centerY + 50, centerX + 140, centerY + 70, centerX + 50, centerY + 30);
            ctx.closePath();
            ctx.fill();

            // Huy chương trung tâm
            ctx.beginPath();
            ctx.arc(centerX, centerY, 95, 0, Math.PI * 2);
            ctx.fillStyle = '#1e293b';
            ctx.fill();
            ctx.lineWidth = 8;
            ctx.strokeStyle = tier.color.primary;
            ctx.stroke();

            // Vòng đệm kim loại
            ctx.beginPath();
            ctx.arc(centerX, centerY, 80, 0, Math.PI * 2);
            ctx.lineWidth = 3;
            ctx.strokeStyle = 'rgba(255, 255, 255, 0.4)';
            ctx.stroke();

            // Biểu tượng máy bay / vương miện trung tâm
            ctx.font = '64px sans-serif';
            ctx.fillText(tier.icon === '👑' ? '✈️' : tier.icon, centerX, centerY + 22);

            // Dàn sao cấp bậc to lớn và rực rỡ
            let starsStr = '';
            for (let i = 0; i < tier.stars; i++) starsStr += '★ ';
            ctx.fillStyle = '#fbbf24';
            ctx.font = 'bold 34px sans-serif';
            ctx.fillText(starsStr.trim(), centerX, centerY + 145);

            // 5. Cấp Bậc & Danh Hiệu Lớn
            ctx.fillStyle = tier.color.primary;
            ctx.font = '900 46px "Segoe UI", sans-serif';
            ctx.fillText(`HẠNG ${tier.rankCode} · ${tier.title}`, centerX, 580);

            ctx.fillStyle = '#e2e8f0';
            ctx.font = 'italic 22px "Segoe UI", sans-serif';
            ctx.fillText(`"${tier.subtitle}"`, centerX, 622);

            // 6. Lời khen vinh danh trong khung trang trọng
            const descBoxY = 665;
            const descBoxW = 660;
            const descBoxH = 75;
            const descBoxX = (width - descBoxW) / 2;

            ctx.fillStyle = 'rgba(15, 23, 42, 0.85)';
            ctx.fillRect(descBoxX, descBoxY, descBoxW, descBoxH);
            ctx.strokeStyle = tier.color.primary;
            ctx.lineWidth = 2;
            ctx.strokeRect(descBoxX, descBoxY, descBoxW, descBoxH);

            ctx.fillStyle = '#fef08a';
            ctx.font = 'bold 18px "Segoe UI", sans-serif';
            ctx.fillText(tier.description, centerX, descBoxY + 44);

            // 7. Tổng Điểm Ván Đấu
            ctx.fillStyle = '#ffffff';
            ctx.font = 'bold 22px "Segoe UI", sans-serif';
            ctx.fillText(`TỔNG ĐIỂM CHIẾN DỊCH: ${totalScore} ĐIỂM`, centerX, 790);

            // 8. Footer chân trang
            ctx.strokeStyle = 'rgba(255, 255, 255, 0.15)';
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(60, 840);
            ctx.lineTo(width - 60, 840);
            ctx.stroke();

            const today = new Date().toLocaleDateString('vi-VN');
            ctx.fillStyle = '#64748b';
            ctx.font = '14px "Segoe UI", sans-serif';
            ctx.fillText(`Ứng dụng Học Tiếng Trung · Trò Chơi Tan Biến · Cấp ngày ${today}`, centerX, 885);
            ctx.fillText('https://web-tieng-trung.vercel.app', centerX, 910);

            // 9. Tải ảnh về máy hoặc mở Web Share
            const dataUrl = canvas.toDataURL('image/png');
            
            // Thử chia sẻ trực tiếp trên điện thoại qua Web Share API
            if (navigator.share && navigator.canShare) {
                try {
                    const blob = await (await fetch(dataUrl)).blob();
                    const file = new File([blob], `chung-nhan-phi-cong-${tier.rankCode.toLowerCase()}.png`, { type: 'image/png' });
                    if (navigator.canShare({ files: [file] })) {
                        await navigator.share({
                            title: `Chiến tích Phi Công Hạng ${tier.rankCode}!`,
                            text: `Chiến tích Phi Công Hạng ${tier.rankCode} - ${tier.title}! ✈️🌟 Hãy thử thách cùng tôi nhé!`,
                            files: [file],
                        });
                        setExportNotice('✓ Đã mở chia sẻ thành công!');
                        setTimeout(() => setExportNotice(null), 3500);
                        setIsExporting(false);
                        return;
                    }
                } catch {
                    // Fallback sang tự động tải file
                }
            }

            // Tự động tải file ảnh PNG chất lượng cao
            const link = document.createElement('a');
            link.download = `chung-nhan-phi-cong-${tier.rankCode.toLowerCase()}.png`;
            link.href = dataUrl;
            link.click();

            setExportNotice('✓ Đã lưu ảnh thẻ vinh danh HD!');
            setTimeout(() => setExportNotice(null), 3500);
        } catch (err) {
            console.error('Lỗi xuất ảnh:', err);
            setExportNotice('⚠️ Chưa thể xuất ảnh, vui lòng thử lại.');
            setTimeout(() => setExportNotice(null), 3000);
        } finally {
            setIsExporting(false);
        }
    };

    return (
        <div className="relative w-full max-w-xl mx-auto my-4 text-center select-none">
            {/* ==================== KHỐI HUY HIỆU ĐỘNG TO LỚN 3D ==================== */}
            <div className="relative py-6 sm:py-8 px-4 rounded-[2.5rem] bg-gradient-to-b from-slate-900/90 via-indigo-950/80 to-slate-950/95 border-2 border-amber-400/80 shadow-[0_0_50px_rgba(245,158,11,0.25)] overflow-hidden">
                {/* Vầng hào quang ánh sáng xoay tròn ở nền */}
                <div className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-40">
                    <div className="w-[420px] h-[420px] rounded-full bg-[conic-gradient(from_0deg,_transparent_0deg,_#fbbf24_30deg,_transparent_60deg,_#fbbf24_90deg,_transparent_120deg,_#fbbf24_150deg,_transparent_180deg,_#fbbf24_210deg,_transparent_240deg,_#fbbf24_270deg,_transparent_300deg,_#fbbf24_330deg,_transparent_360deg)] animate-[spin_20s_linear_infinite]" />
                </div>

                {/* Hạt bụi sáng lấp lánh */}
                <div className="absolute top-4 left-6 text-xl animate-bounce">✨</div>
                <div className="absolute top-10 right-8 text-2xl animate-pulse">🌟</div>
                <div className="absolute bottom-8 left-10 text-lg animate-ping">⚡</div>
                <div className="absolute bottom-6 right-12 text-xl animate-bounce">✨</div>

                {/* HUY CHƯƠNG ĐẠI BÀNG ĐỘNG - SVG SẮC NÉT KHỔNG LỒ */}
                <div className="relative z-10 flex flex-col items-center justify-center mb-3">
                    <div className="relative flex items-center justify-center animate-[bounce_2.5s_ease-in-out_infinite]">
                        {/* Hào quang phát sáng theo tier */}
                        <div
                            className="absolute w-44 h-44 rounded-full blur-2xl opacity-70 animate-pulse pointer-events-none"
                            style={{ backgroundColor: tier.color.glow }}
                        />

                        {/* Đôi cánh vinh quang & Huy chương SVG */}
                        <svg viewBox="0 0 400 240" className="w-64 sm:w-80 h-auto drop-shadow-[0_15px_30px_rgba(0,0,0,0.7)]">
                            <defs>
                                <linearGradient id="goldWing" x1="0%" y1="0%" x2="100%" y2="100%">
                                    <stop offset="0%" stopColor="#fef08a" />
                                    <stop offset="50%" stopColor="#f59e0b" />
                                    <stop offset="100%" stopColor="#b45309" />
                                </linearGradient>
                                <linearGradient id="medalFace" x1="0%" y1="0%" x2="100%" y2="100%">
                                    <stop offset="0%" stopColor="#fef08a" />
                                    <stop offset="40%" stopColor="#f59e0b" />
                                    <stop offset="100%" stopColor="#78350f" />
                                </linearGradient>
                                <linearGradient id="innerGlow" x1="0%" y1="0%" x2="0%" y2="100%">
                                    <stop offset="0%" stopColor="#1e293b" />
                                    <stop offset="100%" stopColor="#020617" />
                                </linearGradient>
                            </defs>

                            {/* Cánh trái */}
                            <g className="animate-[pulse_3s_ease-in-out_infinite]">
                                <path
                                    d="M 160 120 C 100 70 30 90 10 50 C 40 140 100 170 170 145 Z"
                                    fill="url(#goldWing)"
                                />
                                <path
                                    d="M 155 125 C 110 90 50 110 30 80 C 60 140 110 160 165 140 Z"
                                    fill="#fef08a"
                                    opacity="0.6"
                                />
                            </g>

                            {/* Cánh phải */}
                            <g className="animate-[pulse_3s_ease-in-out_infinite]">
                                <path
                                    d="M 240 120 C 300 70 370 90 390 50 C 360 140 300 170 230 145 Z"
                                    fill="url(#goldWing)"
                                />
                                <path
                                    d="M 245 125 C 290 90 350 110 370 80 C 340 140 290 160 235 140 Z"
                                    fill="#fef08a"
                                    opacity="0.6"
                                />
                            </g>

                            {/* Vòng nguyệt quế */}
                            <circle cx="200" cy="120" r="75" fill="none" stroke="url(#goldWing)" strokeWidth="6" />
                            <circle cx="200" cy="120" r="68" fill="url(#innerGlow)" stroke="#fef08a" strokeWidth="2" />

                            {/* Biểu tượng trung tâm phi cơ */}
                            <text x="200" y="138" fontSize="48" textAnchor="middle" dominantBaseline="middle">
                                ✈️
                            </text>
                        </svg>

                        {/* Tag Cấp Bậc Hạng (Badge Pill) gắn ngay tâm */}
                        <div className="absolute -bottom-1 px-4 py-0.5 rounded-full text-xs sm:text-sm font-black uppercase tracking-wider bg-gradient-to-r from-amber-400 via-rose-500 to-amber-500 text-slate-950 shadow-lg border border-white/40">
                            HẠNG {tier.rankCode}
                        </div>
                    </div>

                    {/* Dàn sao đánh giá cấp bậc - To lớn và rực rỡ */}
                    <div className="flex items-center gap-2 mt-3 text-3xl sm:text-4xl text-amber-400 drop-shadow-[0_2px_12px_rgba(251,191,36,0.9)]">
                        {Array.from({ length: 5 }).map((_, i) => (
                            <span key={i} className={i < tier.stars ? 'opacity-100 scale-110' : 'opacity-20'}>
                                ★
                            </span>
                        ))}
                    </div>

                    {/* Tên danh hiệu phi công */}
                    <h3 className="text-2xl sm:text-4xl font-black text-transparent bg-clip-text bg-gradient-to-r from-amber-200 via-amber-400 to-amber-100 tracking-tight mt-3 drop-shadow-md">
                        {tier.title}
                    </h3>
                    <p className="text-xs sm:text-sm font-bold text-gray-300 italic mt-1">
                        "{tier.subtitle}"
                    </p>

                    {/* Lời khen vinh danh trang trọng */}
                    <div className="mt-3.5 px-5 py-2.5 rounded-2xl bg-white/5 border border-amber-400/30 text-xs sm:text-sm text-amber-200/90 font-medium max-w-md mx-auto shadow-inner">
                        {tier.description}
                    </div>
                </div>

                {/* ==================== NÚT CHỤP ẢNH & LƯU THÀNH TÍCH ĐỂ KHOE ==================== */}
                <div className="relative z-10 flex flex-col items-center gap-2 pt-4">
                    <button
                        type="button"
                        disabled={isExporting}
                        onClick={handleDownloadCertificate}
                        className="w-full max-w-sm py-3.5 px-6 rounded-2xl font-black text-sm sm:text-base bg-gradient-to-r from-amber-400 via-amber-300 to-amber-500 hover:from-amber-300 hover:to-amber-400 text-slate-950 shadow-xl shadow-amber-500/30 hover:scale-105 active:scale-95 transition-all cursor-pointer flex items-center justify-center gap-2 touch-manipulation disabled:opacity-50"
                    >
                        <span className="text-xl">📸</span>
                        <span>{isExporting ? 'Đang tạo thẻ HD...' : 'Lưu Thẻ Vinh Danh Để Khoe Bạn Bè'}</span>
                        <span>✨</span>
                    </button>

                    {exportNotice && (
                        <div className="text-xs font-bold text-amber-300 animate-fade-in bg-black/60 px-3 py-1 rounded-full border border-amber-400/40">
                            {exportNotice}
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
