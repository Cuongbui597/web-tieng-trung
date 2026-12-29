"use client";

import { useState, useEffect, useRef, useCallback } from 'react';
import { SENTENCE_DATABASE, SentenceItem } from './sentenceData';
import { NEW_HSK_1_LESSONS } from './newHsk1Vocab';
import { selectBestChineseVoice, formatChineseSentenceForSpeech } from './ssmlHelper';
import { useVirtualKeyboard } from '@/hooks/useVirtualKeyboard';

interface ChunkItem {
    id: string;
    text: string;
    originalIndex: number;
}

// Bộ tạo âm thanh chuẩn Web Audio API thuần (Offline, không cần MP3 ngoài)
class SoundEffects {
    ctx: AudioContext | null = null;
    enabled: boolean = true;

    init() {
        if (!this.ctx && typeof window !== 'undefined') {
            const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
            if (AudioCtx) {
                this.ctx = new AudioCtx();
            }
        }
        if (this.ctx && this.ctx.state === 'suspended') {
            this.ctx.resume().catch(() => {});
        }
    }

    playTap() {
        if (!this.enabled) return;
        this.init();
        if (!this.ctx) return;
        const now = this.ctx.currentTime;
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.connect(gain);
        gain.connect(this.ctx.destination);

        osc.type = 'sine';
        osc.frequency.setValueAtTime(600, now);
        osc.frequency.exponentialRampToValueAtTime(800, now + 0.05);

        gain.gain.setValueAtTime(0.08, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.06);

        osc.start(now);
        osc.stop(now + 0.06);
    }

    playCorrect() {
        if (!this.enabled) return;
        this.init();
        if (!this.ctx) return;
        const now = this.ctx.currentTime;
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.connect(gain);
        gain.connect(this.ctx.destination);

        // Chime C5 -> E5 -> G5 -> C6
        osc.type = 'sine';
        osc.frequency.setValueAtTime(523.25, now);
        osc.frequency.setValueAtTime(659.25, now + 0.08);
        osc.frequency.setValueAtTime(783.99, now + 0.16);
        osc.frequency.setValueAtTime(1046.50, now + 0.24);

        gain.gain.setValueAtTime(0.2, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.5);

        osc.start(now);
        osc.stop(now + 0.5);
    }

    playWrong() {
        if (!this.enabled) return;
        this.init();
        if (!this.ctx) return;
        const now = this.ctx.currentTime;
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.connect(gain);
        gain.connect(this.ctx.destination);

        osc.type = 'sawtooth';
        osc.frequency.setValueAtTime(200, now);
        osc.frequency.setValueAtTime(140, now + 0.12);

        gain.gain.setValueAtTime(0.12, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.3);

        osc.start(now);
        osc.stop(now + 0.3);
    }

    playWin() {
        if (!this.enabled) return;
        this.init();
        if (!this.ctx) return;
        const now = this.ctx.currentTime;
        const chords = [523.25, 659.25, 783.99, 1046.50];
        chords.forEach((freq, idx) => {
            const osc = this.ctx!.createOscillator();
            const gain = this.ctx!.createGain();
            osc.connect(gain);
            gain.connect(this.ctx!.destination);
            osc.frequency.setValueAtTime(freq, now + idx * 0.1);
            gain.gain.setValueAtTime(0.18, now + idx * 0.1);
            gain.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.1 + 0.6);
            osc.start(now + idx * 0.1);
            osc.stop(now + idx * 0.1 + 0.6);
        });
    }
}

const sfx = new SoundEffects();

// Haptic feedback nhẹ cho mobile (Rung phím)
function triggerHaptic(pattern: number | number[] = 15) {
    if (typeof window !== 'undefined' && 'navigator' in window && typeof window.navigator.vibrate === 'function') {
        try {
            window.navigator.vibrate(pattern);
        } catch {}
    }
}

// Quản lý giọng đọc chuẩn tiếng Trung (zh-CN) ưu tiên Natural / Neural cao cấp
let cachedChineseVoice: SpeechSynthesisVoice | null = null;

function getChineseVoice(): SpeechSynthesisVoice | null {
    if (typeof window === 'undefined' || !window.speechSynthesis) return null;
    const voices = window.speechSynthesis.getVoices();
    return selectBestChineseVoice(voices);
}

const QUESTIONS_PER_ROUND = 10;

export default function SentenceGame() {
    const { isFullscreen, toggleFullscreen } = useVirtualKeyboard();
    const [selectedLesson, setSelectedLesson] = useState<'all' | 'buoi-1' | 'buoi-2' | 'buoi-3' | 'buoi-4' | 'new-hsk-1'>('all');
    const [selectedSubLesson, setSelectedSubLesson] = useState<string | null>(null);
    const [showNewHsk1Picker, setShowNewHsk1Picker] = useState<boolean>(false);
    const [gameState, setGameState] = useState<'idle' | 'playing' | 'gameover'>('idle');
    const [roundSentences, setRoundSentences] = useState<SentenceItem[]>([]);
    const [currentIndex, setCurrentIndex] = useState(0);

    // Trạng thái các khối từ
    const [availableChunks, setAvailableChunks] = useState<ChunkItem[]>([]);
    const [selectedChunks, setSelectedChunks] = useState<ChunkItem[]>([]);

    // Tùy chọn học tập & Âm thanh
    const [showPinyin, setShowPinyin] = useState(false); // Mặc định ẨN Pinyin cả câu lúc làm bài (Audio Only, không mách nước đáp án)
    const [showHint, setShowHint] = useState(false);
    const [soundOn, setSoundOn] = useState(true);
    const [voiceSpeed, setVoiceSpeed] = useState<number>(0.70); // Tốc độ mặc định 0.70x: rất chậm rãi, chuẩn âm điệu
    const [isSpeaking, setIsSpeaking] = useState(false);
    const [speechMode, setSpeechMode] = useState<'ssml-chunks' | 'flow'>('ssml-chunks'); // Chế độ SSML ngắt nhịp theo khối từ hoặc Flow cả câu
    const [activeSpeakingChunkIndex, setActiveSpeakingChunkIndex] = useState<number | null>(null);
    const speechTimeoutRef = useRef<NodeJS.Timeout | null>(null);

    // Phản hồi đáp án & Chuyển câu
    const [isChecking, setIsChecking] = useState(false);
    const [isCorrect, setIsCorrect] = useState<boolean | null>(null);
    const [shake, setShake] = useState(false);
    const [isLoadingNext, setIsLoadingNext] = useState(false);

    // Điểm số & Combo
    const [score, setScore] = useState(0);
    const [streak, setStreak] = useState(0);
    const [bestScore, setBestScore] = useState<number>(() => {
        if (typeof window === 'undefined') return 0;
        try {
            const saved = localStorage.getItem('sentence_builder_highscore');
            return saved ? parseInt(saved, 10) : 0;
        } catch {
            return 0;
        }
    });

    // Lịch sử lượt chơi
    const [history, setHistory] = useState<Array<{
        sentence: SentenceItem;
        correct: boolean;
        userAnswer: string;
    }>>([]);

    // Hiệu ứng pháo hoa confetti
    const [particles, setParticles] = useState<Array<{ id: number; x: number; y: number; color: string; size: number }>>([]);

    const currentSentence = roundSentences[currentIndex] || null;

    // Khởi tạo giọng đọc chuẩn
    useEffect(() => {
        if (typeof window !== 'undefined' && window.speechSynthesis) {
            cachedChineseVoice = getChineseVoice();
            window.speechSynthesis.onvoiceschanged = () => {
                cachedChineseVoice = getChineseVoice();
            };
        }

        return () => {
            if (typeof window !== 'undefined' && window.speechSynthesis) {
                window.speechSynthesis.cancel();
            }
        };
    }, []);

    // Dừng phát âm an toàn và dọn dẹp timer ngắt nhịp
    const stopSpeech = useCallback(() => {
        if (speechTimeoutRef.current) {
            clearTimeout(speechTimeoutRef.current);
            speechTimeoutRef.current = null;
        }
        if (typeof window !== 'undefined' && window.speechSynthesis) {
            window.speechSynthesis.cancel();
        }
        setIsSpeaking(false);
        setActiveSpeakingChunkIndex(null);
    }, []);

    // Phát âm tức thì một khối từ riêng lẻ khi chạm vào
    const speakSingleChunk = useCallback((chunkText: string) => {
        if (typeof window === 'undefined' || !window.speechSynthesis) return;
        try {
            window.speechSynthesis.cancel();
            const clean = chunkText.replace(/[。？！，、]/g, '').trim();
            if (!clean) return;

            const utterance = new SpeechSynthesisUtterance(clean);
            utterance.lang = 'zh-CN';
            utterance.rate = voiceSpeed;
            utterance.pitch = 1.0;
            const voice = cachedChineseVoice || getChineseVoice();
            if (voice) utterance.voice = voice;

            setTimeout(() => {
                if (typeof window !== 'undefined' && window.speechSynthesis) {
                    if (window.speechSynthesis.paused) {
                        window.speechSynthesis.resume();
                    }
                    window.speechSynthesis.speak(utterance);
                }
            }, 20);
        } catch {}
    }, [voiceSpeed]);

    // Phát âm câu tiếng Trung với hỗ trợ thẻ SSML Chunks Break hoặc Flow liền mạch
    // Mặc định enableHighlight = false (Audio Only - không mách nước đáp án lúc đầu)
    const speakSentence = useCallback((
        target: SentenceItem | string,
        rate: number = voiceSpeed,
        onComplete?: () => void,
        forceMode?: 'ssml-chunks' | 'flow',
        enableHighlight: boolean = false
    ) => {
        if (typeof window === 'undefined' || !window.speechSynthesis) {
            onComplete?.();
            return;
        }

        stopSpeech();

        let chunks: string[] = [];
        let fullText = '';

        if (typeof target === 'string') {
            fullText = target;
            if (currentSentence && (currentSentence.fullHanzi === target || currentSentence.id === target)) {
                chunks = currentSentence.chunks;
            }
        } else {
            fullText = target.fullHanzi;
            chunks = target.chunks;
        }

        const mode = forceMode || speechMode;
        const voice = cachedChineseVoice || getChineseVoice();

        setIsSpeaking(true);

        if (mode === 'ssml-chunks' && chunks.length > 0) {
            // Chế độ SSML: Đọc từng khối từ kèm khoảng nghỉ 220ms ngắt nhịp tự nhiên
            let currentChunkIdx = 0;

            const speakNextChunk = () => {
                if (currentChunkIdx >= chunks.length) {
                    setIsSpeaking(false);
                    setActiveSpeakingChunkIndex(null);
                    onComplete?.();
                    return;
                }

                const chunkText = chunks[currentChunkIdx];
                // Chỉ highlight khi được phép rõ ràng (ví dụ: sau khi đã trả lời đúng để tổng kết)
                if (enableHighlight) {
                    setActiveSpeakingChunkIndex(currentChunkIdx);
                } else {
                    setActiveSpeakingChunkIndex(null);
                }

                const utterance = new SpeechSynthesisUtterance(chunkText);
                utterance.lang = 'zh-CN';
                utterance.rate = rate;
                utterance.pitch = 1.0;
                if (voice) utterance.voice = voice;

                utterance.onend = () => {
                    currentChunkIdx++;
                    if (currentChunkIdx < chunks.length) {
                        // Khoảng ngắt nghỉ SSML Break giữa các cụm từ (220ms)
                        speechTimeoutRef.current = setTimeout(() => {
                            speakNextChunk();
                        }, 220);
                    } else {
                        setIsSpeaking(false);
                        setActiveSpeakingChunkIndex(null);
                        onComplete?.();
                    }
                };

                utterance.onerror = (e) => {
                    if (e.error !== 'canceled' && e.error !== 'interrupted') {
                        currentChunkIdx++;
                        speakNextChunk();
                    } else {
                        setIsSpeaking(false);
                        setActiveSpeakingChunkIndex(null);
                    }
                };

                setTimeout(() => {
                    if (typeof window !== 'undefined' && window.speechSynthesis) {
                        if (window.speechSynthesis.paused) {
                            window.speechSynthesis.resume();
                        }
                        window.speechSynthesis.speak(utterance);
                    }
                }, 30);
            };

            speakNextChunk();
        } else {
            // Chế độ Flow: Giữ nguyên toàn bộ dấu câu tiếng Trung để máy tự động hạ giọng và luyến láy
            const clean = formatChineseSentenceForSpeech(fullText);
            const utterance = new SpeechSynthesisUtterance(clean);
            utterance.lang = 'zh-CN';
            utterance.rate = rate;
            utterance.pitch = 1.0;
            if (voice) utterance.voice = voice;

            utterance.onend = () => {
                setIsSpeaking(false);
                setActiveSpeakingChunkIndex(null);
                onComplete?.();
            };

            utterance.onerror = (e) => {
                setIsSpeaking(false);
                setActiveSpeakingChunkIndex(null);
                if (e.error !== 'canceled' && e.error !== 'interrupted') {
                    onComplete?.();
                }
            };

            setTimeout(() => {
                if (typeof window !== 'undefined' && window.speechSynthesis) {
                    if (window.speechSynthesis.paused) {
                        window.speechSynthesis.resume();
                    }
                    window.speechSynthesis.speak(utterance);
                }
            }, 30);
        }
    }, [voiceSpeed, speechMode, currentSentence, stopSpeech]);

    // Xáo trộn mảng
    const shuffleArray = <T,>(arr: T[]): T[] => {
        const copy = [...arr];
        for (let i = copy.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [copy[i], copy[j]] = [copy[j], copy[i]];
        }
        return copy;
    };

    // Khởi tạo câu hỏi hiện tại
    const loadSentenceChunks = useCallback((sentence: SentenceItem) => {
        const items: ChunkItem[] = sentence.chunks.map((txt, idx) => ({
            id: `chunk_${idx}_${txt}`,
            text: txt,
            originalIndex: idx,
        }));
        setAvailableChunks(shuffleArray(items));
        setSelectedChunks([]);
        setIsCorrect(null);
        setShowHint(false);
        setShowPinyin(false);
        setShake(false);
    }, []);

    // Bắt đầu ván chơi mới
    const startGame = (
        lessonFilter: 'all' | 'buoi-1' | 'buoi-2' | 'buoi-3' | 'buoi-4' | 'new-hsk-1' = selectedLesson,
        subLessonFilter: string | null = null
    ) => {
        stopSpeech();
        sfx.init();
        setSelectedLesson(lessonFilter);
        setSelectedSubLesson(subLessonFilter);

        let pool = SENTENCE_DATABASE;
        if (lessonFilter !== 'all') {
            pool = pool.filter(s => s.lesson === lessonFilter);
            if (subLessonFilter) {
                pool = pool.filter(s => s.subLesson === subLessonFilter);
            }
        }

        const shuffled = shuffleArray(pool).slice(0, QUESTIONS_PER_ROUND);
        setRoundSentences(shuffled);
        setCurrentIndex(0);
        setScore(0);
        setStreak(0);
        setHistory([]);
        setGameState('playing');

        if (shuffled[0]) {
            loadSentenceChunks(shuffled[0]);
            // Thì 1: Tự động phát âm câu mẫu khi bắt đầu câu mới (câu 1)
            setTimeout(() => {
                speakSentence(shuffled[0], 0.70);
            }, 350);
        }
    };

    // Chọn một khối từ từ kho xáo trộn đưa lên khung ghép câu
    const handlePickChunk = (chunk: ChunkItem) => {
        if (isChecking || isCorrect) return;
        triggerHaptic(12);
        sfx.playTap();
        if (soundOn) {
            speakSingleChunk(chunk.text);
        }
        setAvailableChunks(prev => prev.filter(c => c.id !== chunk.id));
        setSelectedChunks(prev => [...prev, chunk]);
    };

    // Trả một khối từ từ khung ghép câu về lại kho xáo trộn
    const handleRemoveChunk = (chunk: ChunkItem) => {
        if (isChecking || isCorrect) return;
        triggerHaptic(10);
        sfx.playTap();
        setSelectedChunks(prev => prev.filter(c => c.id !== chunk.id));
        setAvailableChunks(prev => [...prev, chunk]);
        setIsCorrect(null);
    };

    // Hiệu ứng pháo hoa khi đúng
    const triggerConfetti = () => {
        const newParticles = [];
        const colors = ['#e11d48', '#f59e0b', '#10b981', '#3b82f6', '#8b5cf6', '#ec4899'];
        for (let i = 0; i < 32; i++) {
            const angle = Math.random() * Math.PI * 2;
            const distance = 80 + Math.random() * 140;
            newParticles.push({
                id: i,
                x: Math.cos(angle) * distance,
                y: Math.sin(angle) * distance,
                color: colors[Math.floor(Math.random() * colors.length)],
                size: 6 + Math.random() * 10,
            });
        }
        setParticles(newParticles);
        setTimeout(() => setParticles([]), 700);
    };

    // Kiểm tra câu ghép
    const checkAnswer = () => {
        if (!currentSentence || selectedChunks.length === 0 || isChecking) return;
        setIsChecking(true);

        const currentAnswerHanzi = selectedChunks.map(c => c.text).join('').replace(/[。？！，、]/g, '');
        const targetCleanHanzi = currentSentence.fullHanzi.replace(/[。？！，、]/g, '');

        const correct = currentAnswerHanzi === targetCleanHanzi;

        if (correct) {
            // Đúng!
            setIsCorrect(true);
            triggerHaptic([25, 40, 30]);
            sfx.playCorrect();
            triggerConfetti();

            const multiplier = streak >= 3 ? 2 : 1;
            const points = 20 * multiplier;
            setScore(prev => prev + points);
            setStreak(prev => prev + 1);

            // Ghi lịch sử
            setHistory(prev => [
                ...prev,
                {
                    sentence: currentSentence,
                    correct: true,
                    userAnswer: selectedChunks.map(c => c.text).join(' '),
                },
            ]);

            // Thì 2: Sau khi trả lời ĐÚNG -> Mới đọc lại câu và highlight kết quả trên khung ghép
            speakSentence(currentSentence, voiceSpeed, () => {
                setTimeout(() => {
                    moveToNextSentence();
                }, 500);
            }, undefined, true);
        } else {
            // Sai!
            setIsCorrect(false);
            triggerHaptic(50);
            sfx.playWrong();
            setShake(true);
            setStreak(0);
            setTimeout(() => setShake(false), 500);

            // Ghi lịch sử sai
            setHistory(prev => [
                ...prev,
                {
                    sentence: currentSentence,
                    correct: false,
                    userAnswer: selectedChunks.map(c => c.text).join(' '),
                },
            ]);

            setIsChecking(false);
        }
    };

    // Chuyển sang câu tiếp theo hoặc kết thúc
    const moveToNextSentence = () => {
        stopSpeech();
        setIsChecking(false);
        setIsCorrect(null);

        const nextIdx = currentIndex + 1;
        if (nextIdx >= roundSentences.length) {
            // Kết thúc lượt chơi
            sfx.playWin();
            setGameState('gameover');
            setScore(currentScore => {
                setBestScore(prevBest => {
                    if (currentScore > prevBest) {
                        localStorage.setItem('sentence_builder_highscore', currentScore.toString());
                        return currentScore;
                    }
                    return prevBest;
                });
                return currentScore;
            });
        } else {
            setCurrentIndex(nextIdx);
            const nextSentence = roundSentences[nextIdx];
            loadSentenceChunks(nextSentence);
            // Thì 1: Tự động phát âm câu mẫu khi bắt đầu câu mới (từ câu 2 trở đi)
            setTimeout(() => {
                speakSentence(nextSentence, voiceSpeed);
            }, 350);
        }
    };

    // Đổi sang câu khác ngay lập tức, ngắt âm thanh cũ, không đọc lại
    const handleSkip = () => {
        if (!currentSentence || isChecking || isLoadingNext) return;

        // Dừng ngay mọi âm thanh đang phát
        stopSpeech();
        sfx.playTap();
        setStreak(0);
        setIsLoadingNext(true);

        // Ghi lại lịch sử câu cũ đã đổi
        setHistory(prev => [
            ...prev,
            {
                sentence: currentSentence,
                correct: false,
                userAnswer: 'Đã đổi sang câu khác',
            },
        ]);

        // Chuyển sang câu mới sau hiệu ứng tải nhẹ (250ms)
        setTimeout(() => {
            setIsLoadingNext(false);
            moveToNextSentence();
        }, 250);
    };

    // Bật/tắt âm thanh
    const toggleSound = () => {
        setSoundOn(prev => {
            sfx.enabled = !prev;
            return !prev;
        });
    };

    const grammarTagLabels: Record<string, { label: string; color: string }> = {
        'cau-chu-ba': { label: 'Câu Chữ 把', color: 'bg-rose-100 text-rose-800 border-rose-300' },
        'luong-tu': { label: 'Lượng Từ Chuẩn', color: 'bg-amber-100 text-amber-800 border-amber-300' },
        'vi-tri': { label: 'Cấu Trúc Vị Trí', color: 'bg-blue-100 text-blue-800 border-blue-300' },
        'bo-ngu': { label: 'Bổ Ngữ Kết Quả', color: 'bg-emerald-100 text-emerald-800 border-emerald-300' },
        'giao-tiep': { label: 'Giao Tiếp Thực Tế', color: 'bg-purple-100 text-purple-800 border-purple-300' },
    };

    // ==================== MÀN HÌNH CHƠI: TÁCH RIÊNG RA KHỎI CÂY DOM CHÍNH (Z-[200] ĐỘC LẬP) ====================
    if (gameState === 'playing' && currentSentence) {
        return (
            <div
                className="fixed inset-0 z-[200] bg-slate-50 flex flex-col justify-between overflow-y-auto sm:overflow-hidden p-2 sm:p-5 transition-all"
                style={{
                    paddingTop: 'max(env(safe-area-inset-top, 0px), 14px)',
                    paddingBottom: 'max(env(safe-area-inset-bottom, 0px), 14px)',
                }}
            >
                        <div className="max-w-3xl w-full mx-auto flex-1 flex flex-col justify-between h-full">
                            {/* Thanh Topbar: Tiến trình, Combo, Âm thanh, Toàn màn hình - Tinh gọn */}
                            <div className="flex items-center justify-between p-2 sm:p-3.5 bg-white/80 backdrop-blur-md rounded-xl sm:rounded-2xl border border-white/60 shadow-2xs mb-2 sm:mb-4 shrink-0">
                                <div className="flex items-center gap-1.5 sm:gap-2">
                                    <button
                                        type="button"
                                        onClick={() => {
                                            triggerHaptic(10);
                                            stopSpeech();
                                            setGameState('idle');
                                        }}
                                        className="px-2 py-1 rounded-lg text-xs font-bold text-slate-500 hover:text-rose-600 bg-black/5 hover:bg-black/10 transition cursor-pointer touch-manipulation inline-flex items-center gap-1"
                                        title="Thoát ván chơi về màn hình chọn"
                                    >
                                        ✕ Thoát
                                    </button>

                                    <button
                                        type="button"
                                        onClick={toggleFullscreen}
                                        title={isFullscreen ? 'Thu nhỏ cửa sổ' : 'Bật toàn màn hình'}
                                        className="w-7 h-7 sm:w-8 sm:h-8 rounded-lg bg-white/70 border border-slate-200 flex items-center justify-center text-xs text-slate-600 hover:bg-white transition cursor-pointer hidden sm:flex"
                                    >
                                        {isFullscreen ? '⤓' : '⛶'}
                                    </button>
                                </div>

                                <div className="flex items-center gap-1.5 sm:gap-2">
                                    <span className="text-xs font-extrabold text-slate-700 whitespace-nowrap">
                                        {currentIndex + 1}/{roundSentences.length}
                                    </span>
                                    <div className="w-16 sm:w-36 h-2 bg-slate-200 rounded-full overflow-hidden">
                                        <div
                                            className="h-full bg-gradient-to-r from-rose-500 to-amber-500 transition-all duration-300"
                                            style={{ width: `${((currentIndex + 1) / roundSentences.length) * 100}%` }}
                                        />
                                    </div>
                                </div>

                                <div className="flex items-center gap-1.5 sm:gap-2">
                                    {streak >= 2 && (
                                        <span className="text-[10px] sm:text-xs font-black px-1.5 py-0.5 rounded-full bg-amber-100 text-amber-800 animate-pulse whitespace-nowrap">
                                            🔥x{streak}
                                        </span>
                                    )}
                                    <span className="text-xs sm:text-sm font-black text-rose-600 whitespace-nowrap">
                                        {score} đ
                                    </span>
                                    <button
                                        type="button"
                                        onClick={() => {
                                            triggerHaptic(10);
                                            toggleSound();
                                        }}
                                        className="w-7 h-7 sm:w-8 sm:h-8 rounded-lg bg-white/70 border border-slate-200 flex items-center justify-center text-xs text-slate-600 hover:bg-white transition cursor-pointer touch-manipulation"
                                        title="Bật/Tắt âm thanh"
                                    >
                                        {soundOn ? '🔊' : '🔇'}
                                    </button>
                                </div>
                            </div>

                            {/* Thẻ câu hỏi trung tâm */}
                            <div className={`card p-3 sm:p-6 rounded-[1.25rem] sm:rounded-[2rem] bg-white/95 backdrop-blur-xl border border-white/70 shadow-lg relative transition-all overflow-hidden my-auto flex flex-col justify-between ${
                                shake ? 'animate-shake border-rose-300' : ''
                            } ${isCorrect === true ? 'border-emerald-400 bg-emerald-50/40' : ''}`}>

                            {/* Lớp phủ Đang tải khi đổi câu khác */}
                            {isLoadingNext && (
                                <div className="absolute inset-0 bg-white/92 backdrop-blur-sm z-30 flex flex-col items-center justify-center gap-2 animate-fade-in">
                                    <div className="w-7 h-7 border-3 border-rose-500 border-t-transparent rounded-full animate-spin" />
                                    <span className="text-xs font-bold text-slate-700">Đang tải câu mới...</span>
                                </div>
                            )}

                            {/* Badge ngữ pháp & Nút công cụ âm thanh */}
                            <div className="flex items-center justify-between gap-1.5 mb-2 sm:mb-3">
                                <div className="flex items-center gap-1.5 min-w-0">
                                    <span className={`text-[10px] sm:text-xs font-black uppercase px-2 py-0.5 rounded-md border shrink-0 ${
                                        grammarTagLabels[currentSentence.grammarTag]?.color || 'bg-slate-100 text-slate-700'
                                    }`}>
                                        {grammarTagLabels[currentSentence.grammarTag]?.label || 'Ngữ Pháp'}
                                    </span>
                                    <span className="text-[11px] sm:text-xs font-bold text-slate-500 truncate">
                                        Từ khóa: <strong className="text-slate-900">{currentSentence.targetWord}</strong>
                                    </span>
                                </div>

                                <div className="flex items-center gap-1 sm:gap-2 shrink-0">
                                    {/* Nút chọn tốc độ phát âm: 1 chạm trên mobile, 3 nút trên tablet/desktop */}
                                    <button
                                        type="button"
                                        onClick={() => {
                                            triggerHaptic(10);
                                            setVoiceSpeed(prev => prev === 0.70 ? 0.85 : prev === 0.85 ? 0.65 : 0.70);
                                        }}
                                        className="sm:hidden px-2 py-1 rounded-lg bg-slate-100 border border-slate-200 text-[11px] font-bold text-slate-700 cursor-pointer touch-manipulation active:scale-95 select-none"
                                        title="Chạm để đổi tốc độ đọc"
                                    >
                                        {voiceSpeed === 0.65 ? '🐢 0.65x' : voiceSpeed === 0.70 ? '🔉 0.70x' : '⚡ 0.85x'}
                                    </button>

                                    <div className="hidden sm:inline-flex items-center bg-slate-100/90 rounded-xl p-0.5 border border-slate-200 text-[11px] font-bold">
                                        <button
                                            type="button"
                                            onClick={() => setVoiceSpeed(0.65)}
                                            className={`px-2 py-0.5 rounded-lg transition cursor-pointer ${
                                                voiceSpeed === 0.65
                                                    ? 'bg-white text-rose-600 shadow-2xs font-extrabold'
                                                    : 'text-slate-500 hover:text-slate-800'
                                            }`}
                                            title="Tốc độ rất chậm (0.65x) - Nghe chi tiết từng âm tiết"
                                        >
                                            🐢 0.65x
                                        </button>
                                        <button
                                            type="button"
                                            onClick={() => setVoiceSpeed(0.70)}
                                            className={`px-2 py-0.5 rounded-lg transition cursor-pointer ${
                                                voiceSpeed === 0.70
                                                    ? 'bg-white text-rose-600 shadow-2xs font-extrabold'
                                                    : 'text-slate-500 hover:text-slate-800'
                                            }`}
                                            title="Tốc độ chuẩn chậm vừa phải (0.70x) - Khuyến nghị"
                                        >
                                            🔉 0.70x
                                        </button>
                                        <button
                                            type="button"
                                            onClick={() => setVoiceSpeed(0.85)}
                                            className={`px-2 py-0.5 rounded-lg transition cursor-pointer ${
                                                voiceSpeed === 0.85
                                                    ? 'bg-white text-rose-600 shadow-2xs font-extrabold'
                                                    : 'text-slate-500 hover:text-slate-800'
                                            }`}
                                            title="Tốc độ đàm thoại tự nhiên (0.85x)"
                                        >
                                            ⚡ 0.85x
                                        </button>
                                    </div>

                                    {/* Nút bật/tắt Pinyin */}
                                    <button
                                        type="button"
                                        onClick={() => {
                                            triggerHaptic(10);
                                            setShowPinyin(prev => !prev);
                                        }}
                                        className={`px-2 py-1 rounded-lg text-[11px] sm:text-xs font-bold transition cursor-pointer border touch-manipulation active:scale-95 select-none ${
                                            showPinyin
                                                ? 'bg-rose-50 text-rose-700 border-rose-200'
                                                : 'bg-slate-100 text-slate-500 border-slate-200'
                                        }`}
                                    >
                                        Py {showPinyin ? '✓' : '✗'}
                                    </button>

                                    {/* Nút chuyển đổi chế độ phát âm SSML (Ngắt cụm / Cả câu) */}
                                    <button
                                        type="button"
                                        onClick={() => {
                                            triggerHaptic(10);
                                            setSpeechMode(prev => prev === 'ssml-chunks' ? 'flow' : 'ssml-chunks');
                                        }}
                                        className={`px-2 py-1 rounded-lg text-[11px] sm:text-xs font-bold transition cursor-pointer border touch-manipulation active:scale-95 select-none ${
                                            speechMode === 'ssml-chunks'
                                                ? 'bg-indigo-50 text-indigo-700 border-indigo-200 shadow-2xs'
                                                : 'bg-slate-100 text-slate-600 border-slate-200'
                                        }`}
                                        title={speechMode === 'ssml-chunks' ? 'Chế độ SSML: Ngắt nghỉ 220ms rõ ràng giữa các khối từ' : 'Chế độ Flow: Đọc liền mạch cả câu'}
                                    >
                                        <span>{speechMode === 'ssml-chunks' ? '🎧 Ngắt cụm' : '🗣️ Cả câu'}</span>
                                    </button>

                                    {/* Nút phát âm có hiệu ứng sóng âm khi đang nói */}
                                    <button
                                        type="button"
                                        onClick={() => {
                                            triggerHaptic(10);
                                            if (isSpeaking) {
                                                stopSpeech();
                                            } else {
                                                speakSentence(currentSentence, voiceSpeed);
                                            }
                                        }}
                                        className={`px-2.5 py-1 rounded-xl transition cursor-pointer text-[11px] sm:text-xs font-bold flex items-center gap-1 shadow-2xs touch-manipulation active:scale-95 select-none ${
                                            isSpeaking
                                                ? 'bg-rose-600 text-white animate-pulse ring-2 ring-rose-400'
                                                : 'bg-slate-100 hover:bg-slate-200 text-slate-700'
                                        }`}
                                        title={isSpeaking ? 'Đang đọc... Bấm để dừng' : 'Bấm để nghe phát âm'}
                                    >
                                        <span>{isSpeaking ? '⏹' : '🔊'}</span>
                                        <span className="hidden sm:inline">{isSpeaking ? 'Đang đọc...' : 'Nghe câu'}</span>
                                    </button>
                                </div>
                            </div>

                            {/* Câu tiếng Việt yêu cầu dịch */}
                            <div className="text-center py-1.5 sm:py-3">
                                <p className="text-[10px] sm:text-xs font-bold uppercase tracking-wider text-slate-400 mb-0.5">
                                    Nghĩa tiếng Việt cần ghép:
                                </p>
                                <h2 className="text-base sm:text-2xl md:text-3xl font-extrabold text-slate-900 leading-snug">
                                    &ldquo;{currentSentence.vietnamese}&rdquo;
                                </h2>
                                {(showPinyin || isCorrect === true) && (
                                    <p className="text-xs sm:text-sm font-mono text-rose-600 font-bold mt-1">
                                        {currentSentence.fullPinyin}
                                    </p>
                                )}
                            </div>

                            {/* VÙNG GHÉP CÂU (DROP ZONE / SELECTED CHUNKS) */}
                            <div className="mt-2.5 sm:mt-4 p-2.5 sm:p-4 min-h-[76px] sm:min-h-[105px] rounded-xl sm:rounded-2xl border-2 border-dashed border-indigo-200 bg-indigo-50/40 flex flex-wrap items-center justify-center gap-1.5 sm:gap-2.5">
                                {selectedChunks.length === 0 ? (
                                    <span className="text-[11px] sm:text-sm font-semibold text-indigo-400 select-none text-center px-2">
                                        👇 Chạm vào các khối từ bên dưới để ghép vào đây
                                    </span>
                                ) : (
                                    selectedChunks.map(chunk => {
                                        const isSpeakingThis = isCorrect === true && activeSpeakingChunkIndex === chunk.originalIndex;
                                        return (
                                            <button
                                                key={chunk.id}
                                                type="button"
                                                onClick={() => handleRemoveChunk(chunk)}
                                                className={`px-3 py-2 sm:px-4 sm:py-2.5 rounded-xl sm:rounded-2xl font-extrabold text-sm sm:text-base md:text-lg shadow-sm active:scale-95 transition cursor-pointer select-none touch-manipulation min-h-[42px] flex items-center justify-center ${
                                                    isSpeakingThis
                                                        ? 'bg-amber-400 text-amber-950 ring-4 ring-amber-200 scale-105 animate-pulse'
                                                        : 'bg-indigo-600 text-white hover:bg-indigo-700'
                                                }`}
                                                title="Bấm để gỡ khối từ này"
                                            >
                                                {chunk.text}
                                            </button>
                                        );
                                    })
                                )}
                            </div>

                            {/* VÙNG KHO TỪ ĐANG XÁO TRỘN (WORD BANK) */}
                            <div className="mt-3 sm:mt-5 pt-2.5 sm:pt-4 border-t border-slate-100 flex flex-wrap items-center justify-center gap-1.5 sm:gap-2.5 min-h-[68px] sm:min-h-[80px]">
                                {availableChunks.map(chunk => {
                                    return (
                                        <button
                                            key={chunk.id}
                                            type="button"
                                            onClick={() => handlePickChunk(chunk)}
                                            className="px-3 py-2 sm:px-4 sm:py-2.5 rounded-xl sm:rounded-2xl font-extrabold text-sm sm:text-base md:text-lg shadow-2xs hover:shadow-sm active:scale-95 transition cursor-pointer select-none touch-manipulation min-h-[42px] flex items-center justify-center border-2 bg-white border-slate-200 hover:border-indigo-500 text-slate-800"
                                        >
                                            {chunk.text}
                                        </button>
                                    );
                                })}
                            </div>

                            {/* Giải thích ngữ pháp khi trả lời */}
                            {showHint && (
                                <div className="mt-2.5 sm:mt-4 p-2.5 sm:p-3.5 bg-amber-50 border border-amber-200 rounded-xl sm:rounded-2xl text-xs sm:text-sm text-amber-900 font-medium">
                                    💡 <strong>Mẹo ngữ pháp:</strong> {currentSentence.grammarNote}
                                </div>
                            )}

                            {isCorrect === true && (
                                <div className="mt-2.5 sm:mt-4 p-2.5 sm:p-3.5 bg-emerald-100 border border-emerald-300 text-emerald-900 rounded-xl sm:rounded-2xl text-xs sm:text-sm font-bold flex items-center justify-between animate-fade-in">
                                    <span>🎉 Chính xác! Bạn ghép câu rất chuẩn xác!</span>
                                    <span className="text-sm sm:text-base font-black">+{streak >= 3 ? 40 : 20} đ</span>
                                </div>
                            )}

                            {isCorrect === false && (
                                <div className="mt-2.5 sm:mt-4 p-2.5 sm:p-3.5 bg-rose-50 border border-rose-300 text-rose-900 rounded-xl sm:rounded-2xl text-xs sm:text-sm font-medium animate-shake">
                                    <div className="font-bold">⚠️ Thứ tự câu chưa chính xác. Hãy thử lại hoặc xem mẹo!</div>
                                    <div className="text-xs text-rose-700 mt-1 font-mono">
                                        💡 {currentSentence.grammarNote}
                                    </div>
                                </div>
                            )}

                            {/* Nút thao tác dưới cùng - Chuẩn ngón tay cái trên Mobile */}
                            <div className="mt-4 sm:mt-6 pt-3 border-t border-slate-100 space-y-2.5">
                                {/* Hàng nút phụ: Mẹo, Làm lại, Đổi câu */}
                                <div className="flex items-center justify-between gap-1.5">
                                    <div className="flex items-center gap-1.5">
                                        <button
                                            type="button"
                                            onClick={() => {
                                                triggerHaptic(10);
                                                setShowHint(prev => !prev);
                                            }}
                                            className="px-2.5 py-1.5 rounded-xl text-[11px] sm:text-xs font-bold text-amber-700 bg-amber-50 hover:bg-amber-100 border border-amber-200 transition cursor-pointer touch-manipulation active:scale-95 flex items-center gap-1 select-none"
                                        >
                                            <span>💡</span>
                                            <span>{showHint ? 'Ẩn mẹo' : 'Mẹo'}</span>
                                        </button>
                                        {selectedChunks.length > 0 && !isChecking && (
                                            <button
                                                type="button"
                                                onClick={() => {
                                                    triggerHaptic(15);
                                                    sfx.playTap();
                                                    setAvailableChunks(prev => [...prev, ...selectedChunks]);
                                                    setSelectedChunks([]);
                                                    setIsCorrect(null);
                                                }}
                                                className="px-2.5 py-1.5 rounded-xl text-[11px] sm:text-xs font-bold text-rose-600 hover:bg-rose-50 border border-rose-200 transition cursor-pointer touch-manipulation active:scale-95 flex items-center gap-1 select-none"
                                                title="Gỡ toàn bộ khối từ đã chọn về kho từ"
                                            >
                                                <span>↺</span>
                                                <span>Làm lại</span>
                                            </button>
                                        )}
                                    </div>

                                    <button
                                        type="button"
                                        disabled={isLoadingNext || isChecking}
                                        onClick={() => {
                                            triggerHaptic(15);
                                            handleSkip();
                                        }}
                                        className="px-2.5 py-1.5 rounded-xl text-[11px] sm:text-xs font-bold text-slate-600 hover:text-slate-900 bg-slate-100 hover:bg-slate-200 border border-slate-200 transition cursor-pointer touch-manipulation active:scale-95 flex items-center gap-1 ml-auto select-none"
                                        title="Chuyển ngay sang câu khác"
                                    >
                                        <span>⏭</span>
                                        <span>{isLoadingNext ? 'Đang tải...' : 'Đổi câu'}</span>
                                    </button>
                                </div>

                                {/* Nút chính Kiểm Tra Đáp Án: To rõ, dễ bấm ngón cái */}
                                <button
                                    type="button"
                                    disabled={selectedChunks.length === 0 || isChecking}
                                    onClick={() => {
                                        triggerHaptic(20);
                                        checkAnswer();
                                    }}
                                    className={`w-full py-3 sm:py-3.5 rounded-xl sm:rounded-2xl font-black text-sm sm:text-base shadow-md transition-all cursor-pointer select-none touch-manipulation flex items-center justify-center gap-2 ${
                                        selectedChunks.length > 0 && !isChecking
                                            ? 'bg-gradient-to-r from-rose-600 to-rose-700 hover:from-rose-700 hover:to-rose-800 text-white shadow-rose-200 active:scale-98'
                                            : 'bg-slate-200 text-slate-400 cursor-not-allowed shadow-none'
                                    }`}
                                >
                                    <span>Kiểm tra đáp án</span>
                                    <span>→</span>
                                </button>
                            </div>
                        </div>
                        </div>
                    </div>
        );
    }



    return (
        <div className="min-h-screen py-3 sm:py-6 px-2.5 sm:px-4 relative overflow-hidden">
            <div className="container-app max-w-3xl mx-auto relative z-10">

                {/* ==================== MÀN HÌNH CHỌN BÀI (IDLE) ==================== */}
                {gameState === 'idle' && (
                    <div className="card rounded-[1.5rem] sm:rounded-[2.5rem] p-4 sm:p-10 bg-white/60 backdrop-blur-xl border border-white/50 shadow-xl text-center space-y-4 sm:space-y-6">
                        <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full text-xs font-black uppercase tracking-wider bg-rose-100 text-rose-700 shadow-2xs">
                            <span>🧩</span> Trò Chơi Mới: Bậc Thầy Ghép Câu
                        </div>

                        <div className="text-5xl sm:text-6xl animate-bounce">
                            🏗️
                        </div>

                        <div>
                            <h1 className="text-2xl sm:text-5xl font-black text-slate-900 tracking-tight">
                                Bậc Thầy <span className="text-gradient-accent">Ghép Câu</span>
                            </h1>
                            <p className="text-xs sm:text-sm text-slate-600 max-w-lg mx-auto mt-1.5 font-medium px-2">
                                Sắp xếp các khối từ vựng thành câu giao tiếp hoàn chỉnh. Làm chủ câu chữ 把, lượng từ và bổ ngữ thực tế của <strong>Buổi 1, 2, 3 & 4</strong>!
                            </p>
                        </div>

                        {/* Danh sách chủ đề */}
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5 sm:gap-3.5 pt-1 text-left">
                            <button
                                type="button"
                                onClick={() => { triggerHaptic(15); startGame('buoi-1'); }}
                                className="p-3.5 sm:p-5 rounded-xl sm:rounded-2xl border-2 border-indigo-200 bg-white/90 hover:border-indigo-500 hover:shadow-lg transition-all cursor-pointer group flex flex-col justify-between touch-manipulation active:scale-98 select-none"
                            >
                                <div>
                                    <span className="text-2xl sm:text-3xl">🪑</span>
                                    <div className="font-black text-slate-900 text-sm sm:text-base mt-1.5 group-hover:text-indigo-600 transition">
                                        Buổi 1: Phòng Ở & Bàn Làm Việc
                                    </div>
                                    <p className="text-xs text-slate-500 mt-1 line-clamp-2">
                                        16 đồ vật phòng ở, lau dọn bàn ghế, chìa khóa, câu chữ 把, vị trí xưởng may...
                                    </p>
                                </div>
                                <div className="mt-3 sm:mt-4 flex items-center justify-between text-xs font-bold text-indigo-700">
                                    <span>48 câu mẫu</span>
                                    <span>Bắt đầu →</span>
                                </div>
                            </button>

                            <button
                                type="button"
                                onClick={() => { triggerHaptic(15); startGame('buoi-2'); }}
                                className="p-3.5 sm:p-5 rounded-xl sm:rounded-2xl border-2 border-emerald-200 bg-white/90 hover:border-emerald-500 hover:shadow-lg transition-all cursor-pointer group flex flex-col justify-between touch-manipulation active:scale-98 select-none"
                            >
                                <div>
                                    <span className="text-2xl sm:text-3xl">🛏️</span>
                                    <div className="font-black text-slate-900 text-sm sm:text-base mt-1.5 group-hover:text-emerald-600 transition">
                                        Buổi 2: Ký Túc Xá & Vệ Sinh
                                    </div>
                                    <p className="text-xs text-slate-500 mt-1 line-clamp-2">
                                        Giường chiếu, máy giặt, máy sấy, kem đánh răng, rút sạc, kéo bấm chỉ...
                                    </p>
                                </div>
                                <div className="mt-3 sm:mt-4 flex items-center justify-between text-xs font-bold text-emerald-700">
                                    <span>48 câu mẫu</span>
                                    <span>Bắt đầu →</span>
                                </div>
                            </button>

                            <button
                                type="button"
                                onClick={() => { triggerHaptic(15); startGame('buoi-3'); }}
                                className="p-3.5 sm:p-5 rounded-xl sm:rounded-2xl border-2 border-amber-200 bg-white/90 hover:border-amber-500 hover:shadow-lg transition-all cursor-pointer group flex flex-col justify-between touch-manipulation active:scale-98 select-none"
                            >
                                <div>
                                    <span className="text-2xl sm:text-3xl">🍳</span>
                                    <div className="font-black text-slate-900 text-sm sm:text-base mt-1.5 group-hover:text-amber-600 transition">
                                        Buổi 3: Bếp Núc & Thời Gian
                                    </div>
                                    <p className="text-xs text-slate-500 mt-1 line-clamp-2">
                                        Bát đũa thìa đĩa, lò vi sóng, nồi cơm điện, thứ trong tuần, buổi trong ngày, chỉ may...
                                    </p>
                                </div>
                                <div className="mt-3 sm:mt-4 flex items-center justify-between text-xs font-bold text-amber-700">
                                    <span>48 câu mẫu</span>
                                    <span>Bắt đầu →</span>
                                </div>
                            </button>

                            <button
                                type="button"
                                onClick={() => { triggerHaptic(15); startGame('buoi-4'); }}
                                className="p-3.5 sm:p-5 rounded-xl sm:rounded-2xl border-2 border-rose-200 bg-white/90 hover:border-rose-500 hover:shadow-lg transition-all cursor-pointer group flex flex-col justify-between touch-manipulation active:scale-98 select-none"
                            >
                                <div>
                                    <span className="text-2xl sm:text-3xl">👕</span>
                                    <div className="font-black text-slate-900 text-sm sm:text-base mt-1.5 group-hover:text-rose-600 transition">
                                        Buổi 4: Trang Phục & Ngày Tháng
                                    </div>
                                    <p className="text-xs text-slate-500 mt-1 line-clamp-2">
                                        Quần áo, váy, sơ mi, giày tất, mũ kính, đồng hồ, thử đồ vừa vặn, ngày sinh, cỡ size...
                                    </p>
                                </div>
                                <div className="mt-3 sm:mt-4 flex items-center justify-between text-xs font-bold text-rose-700">
                                    <span>48 câu mẫu</span>
                                    <span>Bắt đầu →</span>
                                </div>
                            </button>

                            <button
                                type="button"
                                onClick={() => { triggerHaptic(15); setShowNewHsk1Picker(prev => !prev); }}
                                className={`p-3.5 sm:p-5 rounded-xl sm:rounded-2xl border-2 transition-all cursor-pointer group flex flex-col justify-between touch-manipulation active:scale-98 select-none relative ${
                                    showNewHsk1Picker
                                        ? 'border-red-500 bg-red-50/90 shadow-lg ring-2 ring-red-300'
                                        : 'border-red-300 bg-gradient-to-br from-red-50/80 via-white to-amber-50/80 hover:border-red-500 hover:shadow-lg'
                                }`}
                            >
                                <span className="absolute -top-2 right-2 px-2 py-0.5 rounded-full text-[9px] font-black uppercase bg-red-600 text-white shadow-xs">
                                    Mới ✨
                                </span>
                                <div>
                                    <span className="text-2xl sm:text-3xl">📕</span>
                                    <div className="font-black text-slate-900 text-sm sm:text-base mt-1.5 group-hover:text-red-600 transition">
                                        New HSK Course 1 (Bài 1–15)
                                    </div>
                                    <p className="text-xs text-slate-500 mt-1 line-clamp-2">
                                        Trọn bộ 15 bài chuẩn New HSK 1: Chào hỏi, tên, quốc tịch, gia đình, giờ giấc, mua sắm, thời tiết, sân bay...
                                    </p>
                                </div>
                                <div className="mt-3 sm:mt-4 flex items-center justify-between text-xs font-bold text-red-700">
                                    <span>90 câu (15 Bài)</span>
                                    <span>{showNewHsk1Picker ? '▲ Đóng bài' : 'Chọn bài ▾'}</span>
                                </div>
                            </button>

                            <button
                                type="button"
                                onClick={() => { triggerHaptic(15); startGame('all'); }}
                                className="p-3.5 sm:p-5 rounded-xl sm:rounded-2xl border-2 border-purple-300 bg-gradient-to-br from-purple-50 via-pink-50 to-orange-50 hover:border-purple-500 hover:shadow-lg transition-all cursor-pointer group flex flex-col justify-between touch-manipulation active:scale-98 select-none"
                            >
                                <div>
                                    <span className="text-2xl sm:text-3xl">🌟</span>
                                    <div className="font-black text-slate-900 text-sm sm:text-base mt-1.5 group-hover:text-purple-600 transition">
                                        Thử Thách Tổng Hợp
                                    </div>
                                    <p className="text-xs text-slate-500 mt-1 line-clamp-2">
                                        Trộn ngẫu nhiên toàn bộ câu giao tiếp Buổi 1–4 và New HSK Course 1 để thử thách phản xạ cao nhất!
                                    </p>
                                </div>
                                <div className="mt-3 sm:mt-4 flex items-center justify-between text-xs font-bold text-purple-700">
                                    <span>{SENTENCE_DATABASE.length} câu thực chiến</span>
                                    <span>Bắt đầu →</span>
                                </div>
                            </button>
                        </div>

                        {showNewHsk1Picker && (
                            <div className="p-3.5 sm:p-5 rounded-2xl bg-gradient-to-br from-red-50/90 via-white to-amber-50/80 border-2 border-red-200 shadow-md text-left space-y-3 animate-fade-in">
                                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-2 border-b border-red-100">
                                    <div>
                                        <span className="text-[10px] font-black uppercase text-red-700 tracking-wider">📕 New HSK Course 1</span>
                                        <h3 className="text-xs sm:text-sm font-extrabold text-slate-900">
                                            Chọn bài muốn ghép câu (hoặc chơi ngẫu nhiên cả 15 bài)
                                        </h3>
                                    </div>
                                    <button
                                        type="button"
                                        onClick={() => { triggerHaptic(15); startGame('new-hsk-1', null); }}
                                        className="px-3 py-1.5 rounded-xl bg-red-600 hover:bg-red-700 text-white text-xs font-bold shadow-xs active:scale-95 transition cursor-pointer self-start sm:self-auto"
                                    >
                                        🌟 Chơi ngẫu nhiên cả 15 bài (10 câu)
                                    </button>
                                </div>
                                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-2">
                                    {NEW_HSK_1_LESSONS.map(lesson => (
                                        <button
                                            key={lesson.id}
                                            type="button"
                                            onClick={() => { triggerHaptic(15); startGame('new-hsk-1', lesson.id); }}
                                            className="p-2.5 rounded-xl bg-white hover:bg-red-50 border border-red-100 hover:border-red-400 text-left transition active:scale-95 cursor-pointer flex flex-col justify-between"
                                        >
                                            <div className="flex items-center gap-1">
                                                <span className="text-sm">{lesson.icon}</span>
                                                <span className="text-[11px] font-black text-red-700">Bài {lesson.number}</span>
                                            </div>
                                            <div className="text-[11px] font-bold text-slate-800 mt-1 line-clamp-2 leading-snug">
                                                {lesson.title}
                                            </div>
                                            <div className="text-[10px] text-slate-500 mt-1.5 flex items-center justify-between">
                                                <span>6 câu</span>
                                                <span className="text-red-600 font-bold">▶</span>
                                            </div>
                                        </button>
                                    ))}
                                </div>
                            </div>
                        )}

                        {bestScore > 0 && (
                            <div className="pt-1 text-xs font-bold text-slate-500">
                                🏆 Điểm kỷ lục của bạn: <span className="text-rose-600 font-black">{bestScore} điểm</span>
                            </div>
                        )}
                    </div>
                )}

                {/* ==================== MÀN HÌNH TỔNG KẾT (GAMEOVER) ==================== */}
                {gameState === 'gameover' && (
                    <div className="card rounded-[1.5rem] sm:rounded-[2.5rem] p-5 sm:p-12 bg-white/70 backdrop-blur-xl border border-white/60 shadow-2xl text-center space-y-4 sm:space-y-6 animate-fade-in">
                        <div className="text-5xl sm:text-6xl animate-bounce">
                            🏆
                        </div>

                        <div>
                            <h2 className="text-2xl sm:text-4xl font-black text-slate-900">
                                Hoàn Thành Vòng Ghép Câu!
                            </h2>
                            <p className="text-xs sm:text-sm text-slate-500 mt-1">
                                Bạn vừa hoàn thành {roundSentences.length} câu giao tiếp thực tế của {selectedLesson === 'buoi-1' ? 'Buổi 1' : selectedLesson === 'buoi-2' ? 'Buổi 2' : selectedLesson === 'buoi-3' ? 'Buổi 3' : selectedLesson === 'buoi-4' ? 'Buổi 4' : selectedLesson === 'new-hsk-1' ? (selectedSubLesson ? `New HSK 1 – Bài ${selectedSubLesson.replace('nhsk1_', '')}` : 'New HSK 1 (Bài 1–15)') : 'Tổng Hợp'}.
                            </p>
                        </div>

                        <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5 sm:gap-3 max-w-md mx-auto">
                            <div className="p-3 sm:p-4 rounded-xl sm:rounded-2xl bg-rose-50 border border-rose-200">
                                <span className="text-[11px] sm:text-xs font-bold uppercase text-rose-600">Tổng điểm</span>
                                <div className="text-2xl sm:text-3xl font-black text-rose-700 mt-0.5">{score}</div>
                            </div>
                            <div className="p-3 sm:p-4 rounded-xl sm:rounded-2xl bg-emerald-50 border border-emerald-200">
                                <span className="text-[11px] sm:text-xs font-bold uppercase text-emerald-600">Trả lời đúng</span>
                                <div className="text-2xl sm:text-3xl font-black text-emerald-700 mt-0.5">
                                    {history.filter(h => h.correct).length} / {history.length}
                                </div>
                            </div>
                            <div className="col-span-2 sm:col-span-1 p-3 sm:p-4 rounded-xl sm:rounded-2xl bg-indigo-50 border border-indigo-200">
                                <span className="text-[11px] sm:text-xs font-bold uppercase text-indigo-600">Tỷ lệ chính xác</span>
                                <div className="text-2xl sm:text-3xl font-black text-indigo-700 mt-0.5">
                                    {Math.round((history.filter(h => h.correct).length / (history.length || 1)) * 100)}%
                                </div>
                            </div>
                        </div>

                        {/* Xem lại các câu đã làm */}
                        <div className="text-left max-h-56 sm:max-h-60 overflow-y-auto space-y-2 p-3 sm:p-4 rounded-xl sm:rounded-2xl bg-slate-50 border border-slate-200 text-xs">
                            <div className="font-bold text-slate-700 mb-1 uppercase tracking-wider">
                                Danh sách câu trong lượt chơi:
                            </div>
                            {history.map((h, i) => (
                                <div key={i} className="flex items-start justify-between gap-2 py-1.5 border-b border-slate-200/60 last:border-none">
                                    <div className="flex items-start gap-2 min-w-0">
                                        <span className="shrink-0">{h.correct ? '✅' : '❌'}</span>
                                        <div className="flex-1 min-w-0">
                                            <div className="font-bold text-slate-900 truncate">{h.sentence.fullHanzi}</div>
                                            <div className="text-[11px] text-slate-500 truncate">{h.sentence.vietnamese}</div>
                                        </div>
                                    </div>
                                    <button
                                        type="button"
                                        onClick={() => {
                                            triggerHaptic(10);
                                            speakSentence(h.sentence, voiceSpeed);
                                        }}
                                        className="p-1 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-600 transition cursor-pointer text-xs shrink-0 touch-manipulation"
                                        title="Nghe phát âm câu này"
                                    >
                                        🔊
                                    </button>
                                </div>
                            ))}
                        </div>

                        <div className="flex flex-col sm:flex-row items-center justify-center gap-2.5 sm:gap-3 pt-2">
                            <button
                                type="button"
                                onClick={() => {
                                    triggerHaptic(15);
                                    startGame(selectedLesson, selectedSubLesson);
                                }}
                                className="w-full sm:w-auto px-6 py-3 rounded-xl sm:rounded-2xl bg-rose-600 hover:bg-rose-700 text-white font-extrabold text-sm shadow-md hover:scale-105 active:scale-95 transition cursor-pointer touch-manipulation select-none"
                            >
                                🔄 Chơi lại bài này
                            </button>
                            <button
                                type="button"
                                onClick={() => {
                                    triggerHaptic(10);
                                    setGameState('idle');
                                }}
                                className="w-full sm:w-auto px-6 py-3 rounded-xl sm:rounded-2xl bg-white hover:bg-slate-100 text-slate-700 border border-slate-300 font-extrabold text-sm shadow-2xs transition cursor-pointer touch-manipulation select-none"
                            >
                                📋 Chọn bài học khác
                            </button>
                        </div>
                    </div>
                )}
            </div>

            {/* Pháo hoa Confetti */}
            {particles.length > 0 && (
                <div className="fixed inset-0 pointer-events-none z-50 flex items-center justify-center">
                    {particles.map(p => (
                        <div
                            key={p.id}
                            className="absolute rounded-full animate-ping"
                            style={{
                                width: `${p.size}px`,
                                height: `${p.size}px`,
                                backgroundColor: p.color,
                                transform: `translate(${p.x}px, ${p.y}px)`,
                                transition: 'all 0.6s cubic-bezier(0.25, 1, 0.5, 1)',
                            }}
                        />
                    ))}
                </div>
            )}
        </div>
    );
}
