"use client";

import { useState, useEffect, useRef, useMemo, useCallback } from 'react';
import { airplaneSfx } from './airplaneSfx';

export interface AirplaneWordItem {
    id: string;
    hanzi: string;
    pinyin: string;
    meanings: string[];
    category: string;
    categoryLabel?: string;
}

interface AirplaneBonusGameProps {
    allVocab: AirplaneWordItem[];
    onComplete: (stats: {
        bonusScore: number;
        correctCount: number;
        wrongCount: number;
        totalRescuedSeconds: number;
        maxAltitude: number;
    }) => void;
    onQuit: () => void;
    soundEnabled?: boolean;
}

interface ChoiceOption {
    id: string;
    text: string;
    isCorrect: boolean;
}

// Hàm phát âm tiếng Trung chuẩn giọng đọc quốc tế
function speakChinese(text: string) {
    if (typeof window === 'undefined' || !window.speechSynthesis) return;
    try {
        window.speechSynthesis.cancel();
        if (window.speechSynthesis.paused) {
            window.speechSynthesis.resume();
        }
        const utterance = new SpeechSynthesisUtterance(text);
        utterance.lang = 'zh-CN';
        utterance.rate = 0.82; // Tốc độ vừa phải, rõ ràng từng thanh điệu
        utterance.pitch = 1.0;

        const voices = window.speechSynthesis.getVoices();
        const zhVoice = voices.find(v => v.lang === 'zh-CN' || v.lang === 'zh_CN' || v.lang === 'cmn-Hans-CN') ||
            voices.find(v => v.name.includes('Ting-Ting') || v.name.includes('Yaoyao') || v.name.includes('Huihui') || v.name.includes('Chinese') || v.name.includes('Zhiwei')) ||
            voices.find(v => v.lang.startsWith('zh') || v.lang.includes('cmn'));
        if (zhVoice) {
            utterance.voice = zhVoice;
        }

        setTimeout(() => {
            if (typeof window !== 'undefined' && window.speechSynthesis) {
                window.speechSynthesis.speak(utterance);
            }
        }, 40);
    } catch {}
}

function stopChineseSpeech() {
    if (typeof window !== 'undefined' && window.speechSynthesis) {
        try {
            window.speechSynthesis.cancel();
        } catch {}
    }
}

export default function AirplaneBonusGame({
    allVocab,
    onComplete,
    onQuit,
    soundEnabled = true,
}: AirplaneBonusGameProps) {
    // 1. Lọc kho từ vựng: CHỈ LẤY TỪ HSK 2 VÀ HSK 3 ĐỂ TĂNG ĐỘ KHÓ THEO YÊU CẦU CỦA NGƯỜI DÙNG
    const hsk2And3Pool = useMemo(() => {
        const filtered = allVocab.filter(w => w.category === 'hsk-2' || w.category === 'hsk-3');
        if (filtered.length >= 10) return filtered;
        // Dự phòng an toàn nếu pool rỗng
        return allVocab;
    }, [allVocab]);

    // Hàng đợi từ vựng xáo trộn ngẫu nhiên
    const [shuffledQueue, setShuffledQueue] = useState<AirplaneWordItem[]>(() => {
        return [...hsk2And3Pool].sort(() => Math.random() - 0.5);
    });

    const [currentIndex, setCurrentIndex] = useState(0);

    // Đồng hồ đếm ngược: Khởi điểm đúng 20 giây
    const [timeLeft, setTimeLeft] = useState<number>(20);
    const [totalElapsed, setTotalElapsed] = useState<number>(0);

    // Điểm thưởng & thống kê
    const [bonusScore, setBonusScore] = useState<number>(0);
    const [correctCount, setCorrectCount] = useState<number>(0);
    const [wrongCount, setWrongCount] = useState<number>(0);
    const [streak, setStreak] = useState<number>(0);

    // Độ cao máy bay (0% -> 100%, ban đầu 55%)
    const [altitude, setAltitude] = useState<number>(55);
    const [maxAltitude, setMaxAltitude] = useState<number>(55);

    // Trạng thái máy bay: bình thường, bay vút lên (boosting) hoặc rơi lắc (dropping)
    const [planeAction, setPlaneAction] = useState<'normal' | 'boosting' | 'dropping'>('normal');

    // Hiệu ứng chữ nổi bay lên (+5s! 🚀 hoặc -2s ⚠️)
    const [floatingPopups, setFloatingPopups] = useState<Array<{
        id: number;
        text: string;
        color: string;
        x: number;
        y: number;
    }>>([]);

    // 4 đáp án trắc nghiệm hiện tại
    const [choices, setChoices] = useState<ChoiceOption[]>([]);
    const [selectedChoiceIdx, setSelectedChoiceIdx] = useState<number | null>(null);
    const [choiceResult, setChoiceResult] = useState<'correct' | 'wrong' | null>(null);
    const [isAnswering, setIsAnswering] = useState<boolean>(false);
    const [isEnding, setIsEnding] = useState<boolean>(false);
    const [voiceOn, setVoiceOn] = useState<boolean>(true);

    const timerRef = useRef<NodeJS.Timeout | null>(null);
    const currentWord = shuffledQueue[currentIndex] || null;

    // Sinh 4 đáp án cho từ hiện tại
    const makeChoices = useCallback((targetWord: AirplaneWordItem): ChoiceOption[] => {
        const correctText = targetWord.meanings[0];
        const distractorsPool = hsk2And3Pool
            .filter(w => w.id !== targetWord.id && w.meanings[0] !== correctText)
            .sort(() => Math.random() - 0.5);

        const chosenMeanings = new Set<string>([correctText.toLowerCase().trim()]);
        const distractors: string[] = [];

        for (const item of distractorsPool) {
            const m = item.meanings[0];
            const clean = m.toLowerCase().trim();
            if (!chosenMeanings.has(clean)) {
                chosenMeanings.add(clean);
                distractors.push(m);
                if (distractors.length >= 3) break;
            }
        }

        // Dự phòng nếu không đủ 3 từ
        const fallbacks = ['thời gian', 'chuẩn bị', 'bệnh viện', 'du lịch', 'giúp đỡ', 'cố gắng', 'thói quen', 'giải quyết'];
        for (const fb of fallbacks) {
            if (distractors.length >= 3) break;
            if (!chosenMeanings.has(fb)) {
                chosenMeanings.add(fb);
                distractors.push(fb);
            }
        }

        const options: ChoiceOption[] = [
            { id: `c_c_${targetWord.id}`, text: correctText, isCorrect: true },
            ...distractors.slice(0, 3).map((d, i) => ({ id: `c_d_${i}_${targetWord.id}`, text: d, isCorrect: false })),
        ];

        return options.sort(() => Math.random() - 0.5);
    }, [hsk2And3Pool]);

    // Khởi tạo câu hỏi đầu tiên
    useEffect(() => {
        airplaneSfx.enabled = soundEnabled;
        airplaneSfx.init();
        if (currentWord) {
            setChoices(makeChoices(currentWord));
            if (voiceOn) {
                setTimeout(() => speakChinese(currentWord.hanzi), 350);
            }
        }
        return () => {
            stopChineseSpeech();
        };
    }, []);

    // Bộ đếm thời gian đếm ngược chính xác mỗi 1 giây
    useEffect(() => {
        if (isEnding) return;

        timerRef.current = setInterval(() => {
            setTimeLeft(prev => {
                if (prev <= 1) {
                    if (timerRef.current) clearInterval(timerRef.current);
                    handleTimeOut();
                    return 0;
                }
                // Dưới 5s phát âm thanh cảnh báo tích tắc
                if (prev <= 6) {
                    airplaneSfx.playDangerTick();
                }
                return prev - 1;
            });

            // Tự động hạ nhẹ độ cao mỗi giây do trọng lực
            setAltitude(prev => Math.max(10, prev - 1.2));
            setTotalElapsed(prev => prev + 1);
        }, 1000);

        return () => {
            if (timerRef.current) clearInterval(timerRef.current);
        };
    }, [isEnding]);

    // Xử lý khi hết giờ
    const handleTimeOut = useCallback(() => {
        setIsEnding(true);
        stopChineseSpeech();
        airplaneSfx.playLanding();

        setTimeout(() => {
            onComplete({
                bonusScore,
                correctCount,
                wrongCount,
                totalRescuedSeconds: totalElapsed,
                maxAltitude: Math.round(maxAltitude),
            });
        }, 1600);
    }, [bonusScore, correctCount, wrongCount, totalElapsed, maxAltitude, onComplete]);

    // Rung phản hồi haptic
    const triggerHaptic = (ms: number | number[] = 25) => {
        if (typeof window !== 'undefined' && 'navigator' in window && navigator.vibrate) {
            try {
                navigator.vibrate(ms);
            } catch {}
        }
    };

    // Tạo popup nổi trên màn hình
    const triggerPopup = (text: string, color: string) => {
        const id = Date.now() + Math.random();
        setFloatingPopups(prev => [...prev, { id, text, color, x: 50 + (Math.random() * 20 - 10), y: 35 }]);
        setTimeout(() => {
            setFloatingPopups(prev => prev.filter(p => p.id !== id));
        }, 850);
    };

    // Chuyển sang câu hỏi tiếp theo
    const nextQuestion = () => {
        setSelectedChoiceIdx(null);
        setChoiceResult(null);
        setIsAnswering(false);

        let nextIdx = currentIndex + 1;
        if (nextIdx >= shuffledQueue.length) {
            // Nếu đã trả lời hết kho từ, xáo trộn lại một mẻ mới không dừng lại!
            const newShuffled = [...hsk2And3Pool].sort(() => Math.random() - 0.5);
            setShuffledQueue(newShuffled);
            nextIdx = 0;
            setCurrentIndex(0);
            if (newShuffled[0]) {
                setChoices(makeChoices(newShuffled[0]));
                if (voiceOn) {
                    setTimeout(() => speakChinese(newShuffled[0].hanzi), 150);
                }
            }
        } else {
            setCurrentIndex(nextIdx);
            if (shuffledQueue[nextIdx]) {
                setChoices(makeChoices(shuffledQueue[nextIdx]));
                if (voiceOn) {
                    setTimeout(() => speakChinese(shuffledQueue[nextIdx].hanzi), 150);
                }
            }
        }
    };

    // Khi người chơi bấm chọn 1 đáp án
    const handleSelect = (choice: ChoiceOption, idx: number) => {
        if (isAnswering || isEnding || !currentWord) return;

        setIsAnswering(true);
        setSelectedChoiceIdx(idx);
        airplaneSfx.playTap();

        if (choice.isCorrect) {
            // ==================== TRẢ LỜI ĐÚNG: CỘNG +5 GIÂY, BAY CAO HƠN ====================
            setChoiceResult('correct');
            airplaneSfx.playBoostRocket();
            triggerHaptic([20, 35]);

            // 1. Cộng +5 giây
            setTimeLeft(prev => prev + 5);

            // 2. Tăng độ cao
            setAltitude(prev => {
                const nextAlt = Math.min(100, prev + 12);
                setMaxAltitude(m => Math.max(m, nextAlt));
                return nextAlt;
            });

            // 3. Phụt lửa phản lực bay vút lên
            setPlaneAction('boosting');
            setTimeout(() => setPlaneAction('normal'), 650);

            // 4. Cộng điểm tăng tốc (+150đ) + Combo
            const newStreak = streak + 1;
            setStreak(newStreak);
            const comboBonus = Math.min(100, newStreak * 25);
            setBonusScore(prev => prev + 150 + comboBonus);
            setCorrectCount(prev => prev + 1);

            // 5. Hiệu ứng chữ nổi +5s
            triggerPopup('+5s! 🚀', '#10b981');

            setTimeout(() => {
                nextQuestion();
            }, 450);
        } else {
            // ==================== TRẢ LỜI SAI: TRỪ -2 GIÂY, HẠ ĐỘ CAO ====================
            setChoiceResult('wrong');
            airplaneSfx.playAltitudeDrop();
            triggerHaptic(50);

            // 1. Trừ -2 giây
            setTimeLeft(prev => {
                const after = Math.max(0, prev - 2);
                if (after <= 0) {
                    if (timerRef.current) clearInterval(timerRef.current);
                    handleTimeOut();
                }
                return after;
            });

            // 2. Hạ độ cao & rung giật
            setAltitude(prev => Math.max(5, prev - 15));
            setPlaneAction('dropping');
            setTimeout(() => setPlaneAction('normal'), 600);

            // 3. Đứt streak
            setStreak(0);
            setWrongCount(prev => prev + 1);

            // 4. Hiệu ứng chữ nổi -2s
            triggerPopup('-2s 💥', '#ef4444');

            setTimeout(() => {
                nextQuestion();
            }, 600);
        }
    };

    // Góc nghiêng & độ cao của máy bay
    // altitude 0% -> đáy (rơi), altitude 100% -> đỉnh
    const planeY = 100 - altitude; // % từ đỉnh xuống
    const planeRotate = planeAction === 'boosting' ? -18 : planeAction === 'dropping' ? 22 : 2;

    return (
        <div className="fixed inset-0 z-[300] bg-slate-950 text-white flex flex-col justify-between overflow-hidden select-none touch-manipulation">
            {/* ==================== PHẦN 1: BẦU TRỜI & ĐỒ HỌA MÁY BAY ✈️ ==================== */}
            <div className="relative flex-1 w-full overflow-hidden bg-gradient-to-b from-slate-900 via-indigo-950 to-sky-900 flex flex-col justify-between">
                {/* Các đám mây trôi tốc độ cao */}
                <div className="absolute inset-0 pointer-events-none opacity-40 overflow-hidden">
                    <div className="absolute w-[200%] h-full bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-sky-400/10 via-transparent to-transparent animate-[pulse_4s_ease-in-out_infinite]" />
                    {/* Vệt gió tốc độ */}
                    <div className="absolute top-1/4 left-0 w-32 h-[2px] bg-white/40 rounded-full animate-[ping_1.5s_cubic-bezier(0,0,0.2,1)_infinite]" />
                    <div className="absolute top-2/3 right-10 w-44 h-[2px] bg-white/30 rounded-full animate-[ping_2s_cubic-bezier(0,0,0.2,1)_infinite]" />
                </div>

                {/* Topbar khẩn cấp: Nút thoát, Nút bật/tắt đọc giọng nói, Đồng hồ đếm ngược 20s, Điểm tăng tốc */}
                <div className="relative z-10 flex items-center justify-between p-3 sm:p-4 bg-black/40 backdrop-blur-md border-b border-white/10 gap-2">
                    <div className="flex items-center gap-1.5 sm:gap-2">
                        <button
                            type="button"
                            onClick={() => {
                                stopChineseSpeech();
                                onQuit();
                            }}
                            className="px-2.5 sm:px-3 py-1.5 rounded-xl bg-white/10 hover:bg-white/20 text-xs font-bold text-gray-300 transition cursor-pointer shrink-0"
                        >
                            ✕ Dừng
                        </button>
                        <button
                            type="button"
                            onClick={() => {
                                setVoiceOn(prev => {
                                    const next = !prev;
                                    if (!next) stopChineseSpeech();
                                    else if (currentWord) speakChinese(currentWord.hanzi);
                                    return next;
                                });
                            }}
                            className={`px-2.5 py-1.5 rounded-xl text-xs font-bold transition cursor-pointer flex items-center gap-1 ${
                                voiceOn ? 'bg-amber-400/25 text-amber-300 border border-amber-400/40' : 'bg-white/10 text-gray-400'
                            }`}
                            title="Bật/Tắt tự động đọc tiếng Trung"
                        >
                            <span>{voiceOn ? '🔊' : '🔇'}</span>
                            <span className="hidden sm:inline">{voiceOn ? 'Đọc phát âm: BẬT' : 'Đọc: TẮT'}</span>
                        </button>
                    </div>

                    {/* ĐỒNG HỒ ĐẾM NGƯỢC CỰC KỲ NỔI BẬT */}
                    <div className={`flex items-center gap-2 px-3 sm:px-4 py-1.5 rounded-2xl font-black text-base sm:text-xl border shadow-lg transition-all ${
                        timeLeft <= 5
                            ? 'bg-rose-600/90 border-rose-400 text-white animate-bounce shadow-rose-600/50'
                            : 'bg-amber-500/80 border-amber-300 text-slate-950 shadow-amber-500/30'
                    }`}>
                        <span className="text-lg sm:text-2xl">⏱️</span>
                        <span className="tabular-nums font-mono tracking-wider">{timeLeft}s</span>
                        {timeLeft <= 5 && <span className="text-xs uppercase font-extrabold animate-pulse">CẤP CỨU!</span>}
                    </div>

                    {/* Điểm thưởng tăng tốc */}
                    <div className="text-right">
                        <div className="text-[10px] text-amber-300 uppercase font-black tracking-wider">Điểm Tăng Tốc</div>
                        <div className="text-lg sm:text-2xl font-black text-amber-400 tabular-nums">+{bonusScore}</div>
                    </div>
                </div>

                {/* Vùng bay của chiếc máy bay */}
                <div className="relative flex-1 w-full flex items-center justify-center">
                    {/* Thanh đo độ cao (Altitude Meter) ở cạnh trái */}
                    <div className="absolute left-3 sm:left-6 top-1/2 -translate-y-1/2 flex flex-col items-center gap-1 bg-black/50 backdrop-blur-md p-2 rounded-2xl border border-white/15 text-[10px] z-10">
                        <span className="text-sky-300 font-bold">3000m</span>
                        <div className="w-2.5 h-32 sm:h-40 bg-slate-800 rounded-full overflow-hidden flex flex-col justify-end border border-white/20 p-0.5">
                            <div
                                className={`w-full rounded-full transition-all duration-300 ${
                                    altitude > 60 ? 'bg-emerald-400' : altitude > 30 ? 'bg-amber-400' : 'bg-rose-500 animate-pulse'
                                }`}
                                style={{ height: `${altitude}%` }}
                            />
                        </div>
                        <span className="text-gray-400 font-mono font-bold">{Math.round((altitude / 100) * 3000)}m</span>
                        <span className="text-[9px] uppercase font-black text-sky-400">Độ cao</span>
                    </div>

                    {/* CHIẾC MÁY BAY ✈️ - SVG HOẠT HỌA SẮC NÉT */}
                    <div
                        className="absolute transition-all duration-300 ease-out flex items-center justify-center"
                        style={{
                            top: `${Math.max(12, Math.min(78, planeY))}%`,
                            transform: `rotate(${planeRotate}deg)`,
                        }}
                    >
                        <div className="relative">
                            {/* Ngọn lửa phản lực phụt ra khi boosting */}
                            {planeAction === 'boosting' && (
                                <div className="absolute -left-12 top-1/2 -translate-y-1/2 flex items-center animate-pulse pointer-events-none">
                                    <div className="w-14 h-4 bg-gradient-to-r from-transparent via-cyan-400 to-amber-400 rounded-full blur-[2px]" />
                                    <div className="w-8 h-2 bg-white rounded-full -ml-4" />
                                </div>
                            )}

                            {/* Vệt khói đen cảnh báo khi dropping */}
                            {planeAction === 'dropping' && (
                                <div className="absolute -left-10 top-1/2 -translate-y-1/2 flex items-center pointer-events-none">
                                    <div className="w-12 h-6 bg-slate-700/80 rounded-full blur-[3px] animate-ping" />
                                    <span className="text-xs -ml-2">💨</span>
                                </div>
                            )}

                            {/* SVG Chiếc phi cơ cứu nạn hiện đại */}
                            <svg
                                viewBox="0 0 200 80"
                                className={`w-36 sm:w-48 h-auto drop-shadow-[0_10px_20px_rgba(0,0,0,0.5)] transition-transform ${
                                    planeAction === 'dropping' ? 'animate-[shake_0.2s_ease-in-out_infinite]' : ''
                                }`}
                            >
                                <defs>
                                    <linearGradient id="planeGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                                        <stop offset="0%" stopColor="#f59e0b" />
                                        <stop offset="50%" stopColor="#fbbf24" />
                                        <stop offset="100%" stopColor="#ffffff" />
                                    </linearGradient>
                                    <linearGradient id="wingGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                                        <stop offset="0%" stopColor="#dc2626" />
                                        <stop offset="100%" stopColor="#b91c1c" />
                                    </linearGradient>
                                </defs>
                                {/* Thân máy bay */}
                                <path
                                    d="M 20 40 Q 80 25 150 32 Q 190 38 195 40 Q 190 44 150 48 Q 80 55 20 42 Z"
                                    fill="url(#planeGrad)"
                                />
                                {/* Mũi phản lực */}
                                <circle cx="194" cy="40" r="3" fill="#ef4444" />
                                {/* Đuôi máy bay */}
                                <polygon points="20,40 5,15 35,38" fill="url(#wingGrad)" />
                                {/* Cánh máy bay */}
                                <polygon points="85,42 60,68 95,44 125,42" fill="url(#wingGrad)" />
                                {/* Cánh đối diện */}
                                <polygon points="90,36 105,18 120,36" fill="#b91c1c" opacity="0.8" />
                                {/* Kính buồng lái phi công */}
                                <path d="M 155 33 Q 175 35 180 39 Q 165 38 155 37 Z" fill="#0284c7" />
                                {/* Động cơ dưới cánh */}
                                <rect x="80" y="48" width="28" height="7" rx="3" fill="#475569" />
                            </svg>
                        </div>
                    </div>

                    {/* Hiệu ứng chữ nổi bay lên (+5s! hoặc -2s) */}
                    {floatingPopups.map(p => (
                        <div
                            key={p.id}
                            className="absolute font-black text-2xl sm:text-4xl animate-[bounce_0.8s_ease-out_forwards] pointer-events-none drop-shadow-lg z-30"
                            style={{
                                left: `${p.x}%`,
                                top: `${p.y}%`,
                                color: p.color,
                            }}
                        >
                            {p.text}
                        </div>
                    ))}
                </div>

                {/* Huy hiệu Cấp độ khó: HSK 2 & 3 */}
                <div className="relative z-10 flex items-center justify-center gap-2 pb-2">
                    <span className="px-3 py-1 rounded-full text-[11px] font-black uppercase tracking-wider bg-rose-500/20 text-rose-300 border border-rose-500/40">
                        🔥 Tăng Tốc: Từ Vựng HSK 2 & 3 Ngẫu Nhiên
                    </span>
                    {streak >= 2 && (
                        <span className="px-2.5 py-0.5 rounded-full text-[10px] font-black uppercase bg-amber-400 text-slate-950 animate-pulse">
                            ⚡ Combo x{streak}
                        </span>
                    )}
                </div>
            </div>

            {/* ==================== PHẦN 2: BÀI TRẮC NGHIỆM 4 ĐÁP ÁN PHẢN XẠ NHANH ==================== */}
            <div className="w-full bg-slate-900 border-t-2 border-amber-400/40 p-3 sm:p-5 flex flex-col gap-3 max-w-2xl mx-auto shadow-2xl">
                {/* Chữ Hán to rõ ở tâm + Nút bấm nghe phát âm 🔊 */}
                {currentWord && (
                    <div className="text-center py-1 sm:py-2 bg-slate-800/80 rounded-2xl border border-white/10 shadow-inner">
                        <div className="flex items-center justify-center gap-2.5 sm:gap-3">
                            <div className="text-3xl sm:text-5xl font-black font-[family:var(--font-serif)] text-amber-300 tracking-wider">
                                {currentWord.hanzi}
                            </div>
                            <button
                                type="button"
                                onClick={() => speakChinese(currentWord.hanzi)}
                                className="p-1.5 sm:p-2.5 rounded-xl bg-amber-400/20 hover:bg-amber-400/35 text-amber-300 transition cursor-pointer touch-manipulation hover:scale-110 active:scale-95 shadow-sm text-base sm:text-xl border border-amber-400/30"
                                title="Bấm để nghe phát âm từ này"
                            >
                                🔊
                            </button>
                        </div>
                        <div className="text-xs sm:text-sm font-semibold text-slate-400 mt-1 flex items-center justify-center gap-2">
                            <span>[{currentWord.pinyin}]</span>
                            <span>·</span>
                            <span className="text-amber-400 font-bold uppercase">{currentWord.categoryLabel || 'HSK'}</span>
                        </div>
                    </div>
                )}

                {/* 4 Nút đáp án trắc nghiệm 1 chạm to lớn */}
                <div className="grid grid-cols-2 gap-2 sm:gap-3">
                    {choices.map((choice, idx) => {
                        const isSelected = selectedChoiceIdx === idx;
                        let btnStyle = 'bg-slate-800 hover:bg-slate-700 border-slate-700 text-white';

                        if (isSelected && choiceResult === 'correct') {
                            btnStyle = 'bg-emerald-600 border-emerald-400 text-white scale-[1.02] ring-2 ring-emerald-300 shadow-lg shadow-emerald-500/40';
                        } else if (isSelected && choiceResult === 'wrong') {
                            btnStyle = 'bg-rose-600 border-rose-400 text-white ring-2 ring-rose-300 shadow-lg shadow-rose-500/40 animate-[shake_0.3s_ease-in-out]';
                        } else if (isAnswering && choice.isCorrect) {
                            btnStyle = 'bg-emerald-600/70 border-emerald-400 text-white';
                        }

                        return (
                            <button
                                key={choice.id}
                                type="button"
                                disabled={isAnswering || isEnding}
                                onClick={() => handleSelect(choice, idx)}
                                className={`p-3.5 sm:p-5 rounded-2xl border-2 font-bold text-sm sm:text-lg transition-all active:scale-95 flex items-center justify-center text-center cursor-pointer touch-manipulation min-h-[58px] sm:min-h-[70px] ${btnStyle}`}
                            >
                                <span className="line-clamp-2 leading-snug">{choice.text}</span>
                            </button>
                        );
                    })}
                </div>

                {/* Chú thích luật chơi bên dưới */}
                <div className="flex items-center justify-between text-[11px] text-slate-400 px-1 pt-1 border-t border-slate-800">
                    <span className="text-emerald-400 font-bold">✓ Đúng: +5 giây ⏱️, bay cao hơn 🚀</span>
                    <span className="text-rose-400 font-bold">✗ Sai: -2 giây ⚠️, giảm độ cao 💥</span>
                </div>
            </div>

            {/* Màn hình thông báo khi hết giờ / tiếp đất an toàn */}
            {isEnding && (
                <div className="absolute inset-0 bg-black/80 backdrop-blur-lg flex flex-col items-center justify-center p-6 text-center animate-fade-in z-50">
                    <div className="text-6xl animate-bounce mb-3">🛬</div>
                    <h2 className="text-3xl sm:text-4xl font-black text-amber-400 mb-2">
                        {altitude > 40 ? 'GIẢI CỨU THÀNH CÔNG!' : 'HẠ CÁNH AN TOÀN!'}
                    </h2>
                    <p className="text-sm text-gray-300 max-w-sm mb-4">
                        Bạn đã duy trì chuyến bay trong <strong className="text-white text-base">{totalElapsed} giây</strong> và ghi được thêm <strong className="text-amber-300 text-base">+{bonusScore} điểm</strong>!
                    </p>
                    <div className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-amber-400 text-slate-950 font-black text-sm animate-pulse">
                        Đang chuyển đến Bảng Vinh Danh...
                    </div>
                </div>
            )}
        </div>
    );
}
