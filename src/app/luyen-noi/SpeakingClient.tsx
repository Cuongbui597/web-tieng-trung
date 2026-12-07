"use client";

import { useState, useEffect, useRef, useCallback } from 'react';
import Link from 'next/link';
import {
    SPEAKING_SENTENCES,
    SPEAKING_TOPICS,
    SpeakingSentence,
    SpeakingTopic,
} from './speakingData';
import {
    selectBestChineseVoice,
    formatChineseSentenceForSpeech,
} from '../tro-choi/ssmlHelper';

type ScreenMode = 'setup' | 'practice' | 'summary';
type PracticePhase = 'listening' | 'countdown' | 'speaking' | 'scoring' | 'reviewing';
type PostSpeakBehavior = 'compare' | 'auto_next';
type PlayingAudioState = 'machine' | 'user' | 'compare_machine' | 'compare_user' | null;

interface RecordingItem {
    url: string;
    durationMs: number;
    createdAt: number;
}

interface PronunciationResult {
    score: number;
    transcript: string;
    error?: string;
}

function normalizeChineseText(text: string): string {
    return text.replace(/[\s，。？！、；：“”‘’（）《》,.?!'"()\-]/g, '').trim();
}

function computeChinesePronunciationScore(target: string, spoken: string, confidence: number): number {
    const a = normalizeChineseText(target);
    const b = normalizeChineseText(spoken);
    if (!a || !b) return 0;

    // Tính khoảng cách Levenshtein ở mức ký tự Hán tự
    const dp: number[][] = Array.from({ length: a.length + 1 }, () => Array(b.length + 1).fill(0));
    for (let i = 0; i <= a.length; i++) dp[i][0] = i;
    for (let j = 0; j <= b.length; j++) dp[0][j] = j;
    for (let i = 1; i <= a.length; i++) {
        for (let j = 1; j <= b.length; j++) {
            const cost = a[i - 1] === b[j - 1] ? 0 : 1;
            dp[i][j] = Math.min(dp[i - 1][j] + 1, dp[i][j - 1] + 1, dp[i - 1][j - 1] + cost);
        }
    }
    const maxLen = Math.max(a.length, b.length);
    const textSimilarity = Math.max(0, 1 - dp[a.length][b.length] / maxLen);
    const conf = confidence > 0 && confidence <= 1 ? confidence : 0.85;
    const blended = textSimilarity * 0.85 + conf * 0.15;
    return Math.min(100, Math.max(0, Math.round(blended * 100)));
}

class SpeakingSfx {
    ctx: AudioContext | null = null;
    enabled = true;

    init() {
        if (!this.ctx && typeof window !== 'undefined') {
            const AudioCtx =
                window.AudioContext ||
                (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
            if (AudioCtx) {
                this.ctx = new AudioCtx();
            }
        }
        if (this.ctx && this.ctx.state === 'suspended') {
            this.ctx.resume().catch(() => {});
        }
    }

    playTick(secondLeft: number) {
        if (!this.enabled) return;
        this.init();
        if (!this.ctx) return;
        try {
            const now = this.ctx.currentTime;
            const osc = this.ctx.createOscillator();
            const gain = this.ctx.createGain();
            osc.connect(gain);
            gain.connect(this.ctx.destination);
            osc.type = 'sine';
            const freq = secondLeft === 1 ? 660 : 520;
            osc.frequency.setValueAtTime(freq, now);
            gain.gain.setValueAtTime(0.08, now);
            gain.gain.exponentialRampToValueAtTime(0.001, now + 0.08);
            osc.start(now);
            osc.stop(now + 0.08);
        } catch {}
    }

    playStartSpeak() {
        if (!this.enabled) return;
        this.init();
        if (!this.ctx) return;
        try {
            const now = this.ctx.currentTime;
            const osc = this.ctx.createOscillator();
            const gain = this.ctx.createGain();
            osc.connect(gain);
            gain.connect(this.ctx.destination);
            osc.type = 'sine';
            osc.frequency.setValueAtTime(784, now);
            osc.frequency.setValueAtTime(1046.5, now + 0.07);
            gain.gain.setValueAtTime(0.14, now);
            gain.gain.exponentialRampToValueAtTime(0.001, now + 0.25);
            osc.start(now);
            osc.stop(now + 0.25);
        } catch {}
    }

    playEndSpeak() {
        if (!this.enabled) return;
        this.init();
        if (!this.ctx) return;
        try {
            const now = this.ctx.currentTime;
            const osc = this.ctx.createOscillator();
            const gain = this.ctx.createGain();
            osc.connect(gain);
            gain.connect(this.ctx.destination);
            osc.type = 'triangle';
            osc.frequency.setValueAtTime(523.25, now);
            osc.frequency.setValueAtTime(659.25, now + 0.08);
            gain.gain.setValueAtTime(0.1, now);
            gain.gain.exponentialRampToValueAtTime(0.001, now + 0.22);
            osc.start(now);
            osc.stop(now + 0.22);
        } catch {}
    }

    playComplete() {
        if (!this.enabled) return;
        this.init();
        if (!this.ctx) return;
        const now = this.ctx.currentTime;
        [523.25, 659.25, 783.99, 1046.5].forEach((freq, i) => {
            if (!this.ctx) return;
            try {
                const osc = this.ctx.createOscillator();
                const gain = this.ctx.createGain();
                osc.connect(gain);
                gain.connect(this.ctx.destination);
                osc.type = 'sine';
                osc.frequency.setValueAtTime(freq, now + i * 0.09);
                gain.gain.setValueAtTime(0.15, now + i * 0.09);
                gain.gain.exponentialRampToValueAtTime(0.001, now + i * 0.09 + 0.35);
                osc.start(now + i * 0.09);
                osc.stop(now + i * 0.09 + 0.35);
            } catch {}
        });
    }
}

const sfx = new SpeakingSfx();

function getSupportedAudioMimeType(): string | undefined {
    if (typeof window === 'undefined' || typeof MediaRecorder === 'undefined') return undefined;
    if (typeof MediaRecorder.isTypeSupported !== 'function') return undefined;
    const types = [
        'audio/webm;codecs=opus',
        'audio/webm',
        'audio/mp4',
        'audio/ogg;codecs=opus',
        'audio/ogg',
    ];
    return types.find(t => MediaRecorder.isTypeSupported(t));
}

function speakChinesePromise(
    text: string,
    rate: number,
    isCancelled: () => boolean
): Promise<void> {
    return new Promise(resolve => {
        if (typeof window === 'undefined' || !window.speechSynthesis || isCancelled()) {
            resolve();
            return;
        }

        let settled = false;
        let fallbackTimer: ReturnType<typeof setTimeout> | null = null;

        const finish = () => {
            if (settled) return;
            settled = true;
            if (fallbackTimer) clearTimeout(fallbackTimer);
            resolve();
        };

        try {
            window.speechSynthesis.cancel();
            if (window.speechSynthesis.paused) {
                window.speechSynthesis.resume();
            }

            const cleanText = formatChineseSentenceForSpeech(text);
            const utterance = new SpeechSynthesisUtterance(cleanText);
            utterance.lang = 'zh-CN';
            utterance.rate = rate;
            utterance.pitch = 1.0;

            const voices = window.speechSynthesis.getVoices();
            const bestVoice = selectBestChineseVoice(voices);
            if (bestVoice) {
                utterance.voice = bestVoice;
            }

            utterance.onend = () => finish();
            utterance.onerror = () => finish();

            // Dự phòng an toàn cho iOS/mobile nếu onend không được kích hoạt
            const estimatedMs = Math.max(2200, Math.round((cleanText.length * 380) / Math.max(rate, 0.5)));
            fallbackTimer = setTimeout(() => {
                finish();
            }, estimatedMs);

            setTimeout(() => {
                if (isCancelled()) {
                    finish();
                    return;
                }
                window.speechSynthesis.speak(utterance);
            }, 40);
        } catch {
            finish();
        }
    });
}

export default function SpeakingClient() {
    // Cài đặt phiên luyện nói
    const [screen, setScreen] = useState<ScreenMode>('setup');
    const [selectedTopic, setSelectedTopic] = useState<SpeakingTopic>('all');
    const [speechRate, setSpeechRate] = useState<number>(0.85);
    const [showPinyin, setShowPinyin] = useState<boolean>(true);
    const [showVietnamese, setShowVietnamese] = useState<boolean>(true);
    const [soundOn, setSoundOn] = useState<boolean>(true);
    const [micEnabled, setMicEnabled] = useState<boolean>(true);
    const [postSpeakBehavior, setPostSpeakBehavior] = useState<PostSpeakBehavior>('compare');

    // Trạng thái Mic & Ghi âm
    const [micStatus, setMicStatus] = useState<'idle' | 'ready' | 'denied' | 'unsupported'>('idle');
    const [micErrorMsg, setMicErrorMsg] = useState<string | null>(null);
    const [recordings, setRecordings] = useState<Record<string, RecordingItem>>({});
    const recordingsRef = useRef<Record<string, RecordingItem>>({});
    const mediaStreamRef = useRef<MediaStream | null>(null);
    const mediaRecorderRef = useRef<MediaRecorder | null>(null);
    const recordedChunksRef = useRef<Blob[]>([]);
    const recordingStartTimeRef = useRef<number>(0);
    const discardRecordingRef = useRef<boolean>(false);

    // Trạng thái bài luyện tập hiện tại
    const [practiceList, setPracticeList] = useState<SpeakingSentence[]>(SPEAKING_SENTENCES);
    const [currentIdx, setCurrentIdx] = useState<number>(0);
    const [phase, setPhase] = useState<PracticePhase>('listening');
    const [countdownLeft, setCountdownLeft] = useState<number>(3);
    const [speakTimeLeft, setSpeakTimeLeft] = useState<number>(10);
    const [completedIds, setCompletedIds] = useState<Set<string>>(new Set());
    const [flaggedIds, setFlaggedIds] = useState<Set<string>>(new Set());
    const [totalPracticeSeconds, setTotalPracticeSeconds] = useState<number>(0);

    // Trạng thái phát audio đối chiếu 2 giọng
    const [playingAudio, setPlayingAudio] = useState<PlayingAudioState>(null);
    const [playingItemId, setPlayingItemId] = useState<string | null>(null);
    const audioPlayerRef = useRef<HTMLAudioElement | null>(null);

    // Trạng thái kiểm tra độ chuẩn phát âm (%)
    const [isCheckingPronunciation, setIsCheckingPronunciation] = useState<boolean>(false);
    const [pronunciationResults, setPronunciationResults] = useState<Record<string, PronunciationResult>>({});
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const bgRecognitionRef = useRef<any>(null);

    const startBackgroundRecognition = useCallback((sentence: SpeakingSentence) => {
        if (typeof window === 'undefined') return;
        const SpeechRecognitionCtor =
            (window as unknown as { SpeechRecognition?: new () => unknown }).SpeechRecognition ||
            (window as unknown as { webkitSpeechRecognition?: new () => unknown }).webkitSpeechRecognition;
        if (!SpeechRecognitionCtor) return;

        try {
            if (bgRecognitionRef.current) {
                try { bgRecognitionRef.current.abort(); } catch {}
            }
            // eslint-disable-next-line @typescript-eslint/no-explicit-any
            const recognition = new (SpeechRecognitionCtor as any)();
            recognition.lang = 'zh-CN';
            recognition.interimResults = false;
            recognition.maxAlternatives = 1;

            // eslint-disable-next-line @typescript-eslint/no-explicit-any
            recognition.onresult = (event: any) => {
                const res = event?.results?.[0]?.[0];
                const transcript = String(res?.transcript || '').trim();
                const confidence = Number(res?.confidence ?? 0.85);
                const score = computeChinesePronunciationScore(sentence.hanzi, transcript, confidence);
                setPronunciationResults(prev => ({
                    ...prev,
                    [sentence.id]: { score, transcript },
                }));
            };

            recognition.onerror = () => {
                // Nếu không bắt được giọng thì giữ nguyên hoặc không ghi đè kết quả cũ
            };

            bgRecognitionRef.current = recognition;
            recognition.start();
        } catch {}
    }, []);

    const stopBackgroundRecognition = useCallback(() => {
        if (bgRecognitionRef.current) {
            try { bgRecognitionRef.current.stop(); } catch {}
        }
    }, []);

    // Token kiểm soát bất đồng bộ
    const runIdRef = useRef<number>(0);
    const compareRunIdRef = useRef<number>(0);
    const timersRef = useRef<Array<ReturnType<typeof setTimeout> | ReturnType<typeof setInterval>>>([]);
    const practiceTimerRef = useRef<ReturnType<typeof setInterval> | null>(null);

    const currentSentence = practiceList[currentIdx] || null;

    // Chấm điểm độ chuẩn phát âm (%) qua Web Speech API (zh-CN)
    const handleCheckPronunciation = useCallback((sentence: SpeakingSentence) => {
        if (typeof window === 'undefined' || isCheckingPronunciation) return;
        const SpeechRecognitionCtor =
            (window as unknown as { SpeechRecognition?: new () => unknown }).SpeechRecognition ||
            (window as unknown as { webkitSpeechRecognition?: new () => unknown }).webkitSpeechRecognition;

        if (!SpeechRecognitionCtor) {
            setPronunciationResults(prev => ({
                ...prev,
                [sentence.id]: {
                    score: 0,
                    transcript: '',
                    error: 'Trình duyệt chưa hỗ trợ nhận diện giọng nói. Hãy dùng Chrome, Edge hoặc Safari.',
                },
            }));
            return;
        }

        try {
            stopAllAudioPlayback();
            setIsCheckingPronunciation(true);
            // eslint-disable-next-line @typescript-eslint/no-explicit-any
            const recognition = new (SpeechRecognitionCtor as any)();
            recognition.lang = 'zh-CN';
            recognition.interimResults = false;
            recognition.maxAlternatives = 1;

            // eslint-disable-next-line @typescript-eslint/no-explicit-any
            recognition.onresult = (event: any) => {
                const res = event?.results?.[0]?.[0];
                const transcript = String(res?.transcript || '').trim();
                const confidence = Number(res?.confidence ?? 0.85);
                const score = computeChinesePronunciationScore(sentence.hanzi, transcript, confidence);
                setPronunciationResults(prev => ({
                    ...prev,
                    [sentence.id]: { score, transcript },
                }));
                setIsCheckingPronunciation(false);
            };

            recognition.onerror = () => {
                setPronunciationResults(prev => ({
                    ...prev,
                    [sentence.id]: {
                        score: 0,
                        transcript: '',
                        error: 'Không nghe rõ giọng nói hoặc micro bị chặn. Hãy thử nói lại gần mic hơn.',
                    },
                }));
                setIsCheckingPronunciation(false);
            };

            recognition.onend = () => {
                setIsCheckingPronunciation(false);
            };

            recognition.start();
        } catch {
            setIsCheckingPronunciation(false);
        }
    }, [isCheckingPronunciation]);

    // Dọn dẹp tất cả timer của pha Shadowing
    const clearAllPhaseTimers = useCallback(() => {
        timersRef.current.forEach(t => {
            clearTimeout(t);
            clearInterval(t);
        });
        timersRef.current = [];
    }, []);

    // Dừng mọi âm thanh đang phát (TTS + Audio ghi âm)
    const stopAllAudioPlayback = useCallback(() => {
        compareRunIdRef.current += 1;
        if (typeof window !== 'undefined' && window.speechSynthesis) {
            try {
                window.speechSynthesis.cancel();
            } catch {}
        }
        if (audioPlayerRef.current) {
            try {
                audioPlayerRef.current.pause();
                audioPlayerRef.current.currentTime = 0;
            } catch {}
            audioPlayerRef.current = null;
        }
        setPlayingAudio(null);
        setPlayingItemId(null);
    }, []);

    // Dừng ghi âm hiện tại (tùy chọn hủy bỏ bản thu nếu bấm thoát/chuyển câu đột ngột)
    const stopRecordingSafely = useCallback((discard = false) => {
        const rec = mediaRecorderRef.current;
        if (rec && rec.state !== 'inactive') {
            discardRecordingRef.current = discard;
            try {
                rec.stop();
            } catch {}
        }
        mediaRecorderRef.current = null;
    }, []);

    // Hủy hoàn toàn phiên làm việc Micro khi rời trang
    const releaseMicStream = useCallback(() => {
        stopRecordingSafely(true);
        if (mediaStreamRef.current) {
            mediaStreamRef.current.getTracks().forEach(track => track.stop());
            mediaStreamRef.current = null;
        }
    }, [stopRecordingSafely]);

    // Dọn dẹp bộ nhớ khi unmount
    useEffect(() => {
        return () => {
            runIdRef.current += 1;
            clearAllPhaseTimers();
            stopAllAudioPlayback();
            releaseMicStream();
            if (practiceTimerRef.current) clearInterval(practiceTimerRef.current);
            Object.values(recordingsRef.current).forEach(item => {
                try {
                    URL.revokeObjectURL(item.url);
                } catch {}
            });
        };
    }, [clearAllPhaseTimers, stopAllAudioPlayback, releaseMicStream]);

    // Bộ đếm tổng thời gian luyện tập khi đang trong màn hình Practice
    useEffect(() => {
        if (screen === 'practice') {
            practiceTimerRef.current = setInterval(() => {
                setTotalPracticeSeconds(prev => prev + 1);
            }, 1000);
        } else {
            if (practiceTimerRef.current) clearInterval(practiceTimerRef.current);
        }
        return () => {
            if (practiceTimerRef.current) clearInterval(practiceTimerRef.current);
        };
    }, [screen]);

    // Xin quyền truy cập Micro an toàn
    const ensureMicrophoneAccess = useCallback(async (): Promise<boolean> => {
        if (typeof window === 'undefined' || !navigator?.mediaDevices?.getUserMedia) {
            setMicStatus('unsupported');
            setMicErrorMsg('Trình duyệt này chưa hỗ trợ ghi âm Micro. Bạn vẫn có thể luyện nghe và nhẩm theo bình thường.');
            return false;
        }

        if (mediaStreamRef.current && mediaStreamRef.current.active) {
            setMicStatus('ready');
            setMicErrorMsg(null);
            return true;
        }

        try {
            const stream = await navigator.mediaDevices.getUserMedia({
                audio: {
                    echoCancellation: true,
                    noiseSuppression: true,
                    autoGainControl: true,
                },
            });
            mediaStreamRef.current = stream;
            setMicStatus('ready');
            setMicErrorMsg(null);
            return true;
        } catch {
            setMicStatus('denied');
            setMicErrorMsg('Chưa cấp quyền Micro — Chế độ Shadowing vẫn chạy mượt, nhưng sẽ tạm ẩn nút nghe lại giọng bạn.');
            return false;
        }
    }, []);

    // Bắt đầu ghi âm cho câu hiện tại
    const startRecordingForSentence = useCallback((sentenceId: string) => {
        const stream = mediaStreamRef.current;
        if (!stream || !stream.active || typeof MediaRecorder === 'undefined') return;

        stopRecordingSafely(true);
        recordedChunksRef.current = [];
        discardRecordingRef.current = false;
        recordingStartTimeRef.current = Date.now();

        try {
            const mimeType = getSupportedAudioMimeType();
            const recorder = mimeType
                ? new MediaRecorder(stream, { mimeType })
                : new MediaRecorder(stream);

            recorder.ondataavailable = (e: BlobEvent) => {
                if (e.data && e.data.size > 0) {
                    recordedChunksRef.current.push(e.data);
                }
            };

            recorder.onstop = () => {
                if (discardRecordingRef.current) {
                    recordedChunksRef.current = [];
                    return;
                }
                if (recordedChunksRef.current.length === 0) return;

                const blob = new Blob(recordedChunksRef.current, {
                    type: recorder.mimeType || 'audio/webm',
                });
                const durationMs = Math.max(500, Date.now() - recordingStartTimeRef.current);
                const newUrl = URL.createObjectURL(blob);

                setRecordings(prev => {
                    const old = prev[sentenceId];
                    if (old?.url) {
                        try {
                            URL.revokeObjectURL(old.url);
                        } catch {}
                    }
                    const next = {
                        ...prev,
                        [sentenceId]: {
                            url: newUrl,
                            durationMs,
                            createdAt: Date.now(),
                        },
                    };
                    recordingsRef.current = next;
                    return next;
                });
            };

            mediaRecorderRef.current = recorder;
            recorder.start(150);
        } catch {
            // Bỏ qua nếu thiết bị chặn start recorder
        }
    }, [stopRecordingSafely]);

    // Chạy chu trình Shadowing đầy đủ bắt đầu từ vị trí `startIdx`
    const runShadowingCycle = useCallback(
        async (
            list: SpeakingSentence[],
            startIdx: number,
            rate: number,
            shouldRecord: boolean,
            behavior: PostSpeakBehavior
        ) => {
            runIdRef.current += 1;
            const myRunId = runIdRef.current;

            for (let idx = startIdx; idx < list.length; idx++) {
                const sentence = list[idx];
                if (!sentence || runIdRef.current !== myRunId) return;

                clearAllPhaseTimers();
                stopAllAudioPlayback();
                stopRecordingSafely(true);

                setCurrentIdx(idx);
                setPhase('listening');
                setCountdownLeft(3);
                setSpeakTimeLeft(sentence.speakSeconds);

                // PHA 1: Máy đọc mẫu
                await speakChinesePromise(sentence.hanzi, rate, () => runIdRef.current !== myRunId);
                if (runIdRef.current !== myRunId) return;

                // Nghỉ nhẹ 250ms sau khi máy đọc xong trước khi bật đếm ngược 3 giây
                await new Promise<void>(res => {
                    const t = setTimeout(res, 250);
                    timersRef.current.push(t);
                });
                if (runIdRef.current !== myRunId) return;

                // PHA 2: Đếm ngược 3 giây (3 -> 2 -> 1)
                setPhase('countdown');
                for (let sec = 3; sec >= 1; sec--) {
                    if (runIdRef.current !== myRunId) return;
                    setCountdownLeft(sec);
                    sfx.playTick(sec);
                    await new Promise<void>(res => {
                        const t = setTimeout(res, 1000);
                        timersRef.current.push(t);
                    });
                }
                if (runIdRef.current !== myRunId) return;

                // PHA 3: Đến lượt học viên nói lại (Shadowing) + Thu âm nếu bật Mic
                setPhase('speaking');
                sfx.playStartSpeak();
                if (shouldRecord && mediaStreamRef.current?.active) {
                    startRecordingForSentence(sentence.id);
                    startBackgroundRecognition(sentence);
                }

                const totalSpeakSecs = sentence.speakSeconds;
                for (let s = totalSpeakSecs; s >= 1; s--) {
                    if (runIdRef.current !== myRunId) return;
                    setSpeakTimeLeft(s);
                    await new Promise<void>(res => {
                        const t = setTimeout(res, 1000);
                        timersRef.current.push(t);
                    });
                }
                if (runIdRef.current !== myRunId) return;

                // Kết thúc lượt nói -> Lưu bản thu âm
                setSpeakTimeLeft(0);
                stopRecordingSafely(false);
                sfx.playEndSpeak();
                setCompletedIds(prev => {
                    const next = new Set(prev);
                    next.add(sentence.id);
                    return next;
                });

                // Đợi 250ms để MediaRecorder onstop đóng gói xong Blob audio
                await new Promise<void>(res => {
                    const t = setTimeout(res, 250);
                    timersRef.current.push(t);
                });
                if (runIdRef.current !== myRunId) return;

                if (behavior === 'auto_next') {
                    if (idx + 1 < list.length) {
                        await new Promise<void>(res => {
                            const t = setTimeout(res, 450);
                            timersRef.current.push(t);
                        });
                        if (runIdRef.current !== myRunId) return;
                    } else {
                        sfx.playComplete();
                        setScreen('summary');
                        return;
                    }
                } else {
                    // Tính điểm phát âm trên màn hình rồi mới hiện giao diện so sánh
                    stopBackgroundRecognition();
                    setPhase('scoring');
                    await new Promise<void>(resolve => {
                        const t = setTimeout(() => resolve(), 750);
                        timersRef.current.push(t);
                    });
                    if (runIdRef.current !== myRunId) return;
                    setPhase('reviewing');
                    return;
                }
            }
        },
        [
            clearAllPhaseTimers,
            stopAllAudioPlayback,
            stopRecordingSafely,
            startRecordingForSentence,
        ]
    );

    // Người học bấm nút "Tôi đã nói xong" sớm hơn đồng hồ đếm
    const handleFinishSpeakingEarly = () => {
        if (!currentSentence || phase !== 'speaking') return;
        runIdRef.current += 1;
        const myRunId = runIdRef.current;
        clearAllPhaseTimers();
        stopRecordingSafely(false);
        stopBackgroundRecognition();
        sfx.playEndSpeak();
        setCompletedIds(prev => {
            const next = new Set(prev);
            next.add(currentSentence.id);
            return next;
        });

        if (postSpeakBehavior !== 'auto_next') {
            setPhase('scoring');
        }

        const t = setTimeout(() => {
            if (runIdRef.current !== myRunId) return;
            if (postSpeakBehavior === 'auto_next') {
                if (currentIdx + 1 < practiceList.length) {
                    runShadowingCycle(
                        practiceList,
                        currentIdx + 1,
                        speechRate,
                        micEnabled && micStatus === 'ready',
                        postSpeakBehavior
                    );
                } else {
                    sfx.playComplete();
                    setScreen('summary');
                }
            } else {
                setPhase('reviewing');
            }
        }, postSpeakBehavior === 'auto_next' ? 250 : 750);
        timersRef.current.push(t);
    };

    // Bắt đầu phiên luyện nói từ màn hình Setup
    const handleStartPractice = async (customList?: SpeakingSentence[]) => {
        sfx.init();
        const filtered =
            customList ||
            (selectedTopic === 'all'
                ? SPEAKING_SENTENCES
                : SPEAKING_SENTENCES.filter(s => s.topic === selectedTopic));

        let micReady = false;
        if (micEnabled) {
            micReady = await ensureMicrophoneAccess();
        } else {
            releaseMicStream();
        }

        setPracticeList(filtered);
        setTotalPracticeSeconds(0);
        setCompletedIds(new Set());
        setScreen('practice');

        runShadowingCycle(filtered, 0, speechRate, micEnabled && micReady, postSpeakBehavior);
    };

    // Phát giọng máy (TTS) cho 1 câu bất kỳ
    const playMachineVoice = async (sentence: SpeakingSentence) => {
        if (playingAudio === 'machine' && playingItemId === sentence.id) {
            stopAllAudioPlayback();
            return;
        }
        stopAllAudioPlayback();
        compareRunIdRef.current += 1;
        const myCompareId = compareRunIdRef.current;

        setPlayingAudio('machine');
        setPlayingItemId(sentence.id);
        await speakChinesePromise(
            sentence.hanzi,
            speechRate,
            () => compareRunIdRef.current !== myCompareId
        );
        if (compareRunIdRef.current === myCompareId) {
            setPlayingAudio(null);
            setPlayingItemId(null);
        }
    };

    // Phát bản thu âm giọng của bạn cho 1 câu bất kỳ
    const playUserVoicePromise = (
        url: string,
        isCancelled: () => boolean
    ): Promise<void> => {
        return new Promise(resolve => {
            if (isCancelled()) {
                resolve();
                return;
            }
            const audio = new Audio(url);
            audioPlayerRef.current = audio;
            const finish = () => {
                if (audioPlayerRef.current === audio) {
                    audioPlayerRef.current = null;
                }
                resolve();
            };
            audio.onended = finish;
            audio.onerror = finish;
            audio.play().catch(finish);
        });
    };

    const playUserVoice = async (sentenceId: string) => {
        const rec = recordings[sentenceId];
        if (!rec) return;
        if (playingAudio === 'user' && playingItemId === sentenceId) {
            stopAllAudioPlayback();
            return;
        }
        stopAllAudioPlayback();
        compareRunIdRef.current += 1;
        const myCompareId = compareRunIdRef.current;

        setPlayingAudio('user');
        setPlayingItemId(sentenceId);
        await playUserVoicePromise(rec.url, () => compareRunIdRef.current !== myCompareId);
        if (compareRunIdRef.current === myCompareId) {
            setPlayingAudio(null);
            setPlayingItemId(null);
        }
    };

    // Phát nối tiếp 2 giọng: Giọng máy (Chuẩn) -> Nghỉ 450ms -> Giọng của bạn (Đối chiếu)
    const playCompareSequence = async (sentence: SpeakingSentence) => {
        const rec = recordings[sentence.id];
        if (!rec) {
            await playMachineVoice(sentence);
            return;
        }
        if (
            (playingAudio === 'compare_machine' || playingAudio === 'compare_user') &&
            playingItemId === sentence.id
        ) {
            stopAllAudioPlayback();
            return;
        }
        stopAllAudioPlayback();
        compareRunIdRef.current += 1;
        const myCompareId = compareRunIdRef.current;

        // 1. Phát giọng máy
        setPlayingAudio('compare_machine');
        setPlayingItemId(sentence.id);
        await speakChinesePromise(
            sentence.hanzi,
            speechRate,
            () => compareRunIdRef.current !== myCompareId
        );
        if (compareRunIdRef.current !== myCompareId) return;

        // 2. Nghỉ 450ms để tai chuyển nhịp so sánh
        await new Promise(res => setTimeout(res, 450));
        if (compareRunIdRef.current !== myCompareId) return;

        // 3. Phát giọng của bạn
        setPlayingAudio('compare_user');
        await playUserVoicePromise(rec.url, () => compareRunIdRef.current !== myCompareId);
        if (compareRunIdRef.current === myCompareId) {
            setPlayingAudio(null);
            setPlayingItemId(null);
        }
    };

    // Lặp lại chu trình Shadowing cho câu hiện tại
    const handleReplayCurrent = async () => {
        if (!currentSentence) return;
        let micReady = micStatus === 'ready';
        if (micEnabled && !micReady) {
            micReady = await ensureMicrophoneAccess();
        }
        runShadowingCycle(
            practiceList,
            currentIdx,
            speechRate,
            micEnabled && micReady,
            postSpeakBehavior
        );
    };

    // Chuyển câu tiếp theo hoặc sang Tổng kết
    const handleGoToIndex = (nextIndex: number) => {
        if (nextIndex >= practiceList.length) {
            runIdRef.current += 1;
            clearAllPhaseTimers();
            stopAllAudioPlayback();
            stopRecordingSafely(true);
            sfx.playComplete();
            setScreen('summary');
            return;
        }
        if (nextIndex < 0) return;

        runShadowingCycle(
            practiceList,
            nextIndex,
            speechRate,
            micEnabled && micStatus === 'ready',
            postSpeakBehavior
        );
    };

    const toggleFlagSentence = (sentenceId: string) => {
        setFlaggedIds(prev => {
            const next = new Set(prev);
            if (next.has(sentenceId)) {
                next.delete(sentenceId);
            } else {
                next.add(sentenceId);
            }
            return next;
        });
    };

    const toggleSound = () => {
        setSoundOn(prev => {
            sfx.enabled = !prev;
            return !prev;
        });
    };

    const handleExitToSetup = () => {
        runIdRef.current += 1;
        clearAllPhaseTimers();
        stopAllAudioPlayback();
        stopRecordingSafely(true);
        setScreen('setup');
    };

    const formatDuration = (secs: number) => {
        const m = Math.floor(secs / 60);
        const s = secs % 60;
        return m > 0 ? `${m}p ${s}s` : `${s}s`;
    };

    // ==================== MÀN HÌNH 1: CÀI ĐẶT & CHỌN CHỦ ĐỀ ====================
    if (screen === 'setup') {
        const filteredCount =
            selectedTopic === 'all'
                ? SPEAKING_SENTENCES.length
                : SPEAKING_SENTENCES.filter(s => s.topic === selectedTopic).length;

        return (
            <div className="min-h-dvh flex flex-col bg-gradient-to-b from-amber-50/70 via-white to-slate-50 text-slate-900 touch-manipulation">
                {/* Topbar */}
                <header
                    className="sticky top-0 z-30 bg-white/95 border-b border-slate-200/80 px-3 sm:px-6 py-2"
                    style={{ paddingTop: 'max(env(safe-area-inset-top, 0px), 8px)' }}
                >
                    <div className="max-w-4xl mx-auto flex items-center justify-between gap-2">
                        <Link
                            href="/"
                            className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl text-xs font-bold text-slate-600 hover:text-slate-900 bg-slate-100 hover:bg-slate-200 transition whitespace-nowrap"
                        >
                            <span>←</span>
                            <span className="hidden xs:inline sm:inline">Trang chủ</span>
                        </Link>
                        <div className="flex items-center gap-1.5 min-w-0">
                            <span className="text-base sm:text-lg shrink-0">🎙️</span>
                            <span className="font-extrabold text-sm sm:text-base text-slate-800 truncate">
                                Luyện Nói Shadowing
                            </span>
                        </div>
                        <button
                            type="button"
                            onClick={toggleSound}
                            className="px-2.5 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-xs font-bold text-slate-600 transition cursor-pointer whitespace-nowrap"
                            title="Bật/tắt âm hiệu ứng đếm ngược"
                        >
                            {soundOn ? '🔔 Bật' : '🔕 Tắt'}
                        </button>
                    </div>
                </header>

                <main className="flex-1 max-w-3xl w-full mx-auto px-3 sm:px-5 pt-3.5 pb-4 sm:py-8 space-y-3.5 sm:space-y-5">
                    {/* Hero giới thiệu ngắn gọn */}
                    <section className="text-center space-y-1.5 sm:space-y-2">
                        <div className="inline-flex items-center gap-1 px-2.5 py-0.5 sm:px-3 sm:py-1 rounded-full bg-rose-100/80 text-rose-700 text-[11px] sm:text-xs font-extrabold border border-rose-200">
                            <span>🗣️</span> Luyện Phát Âm &amp; Phản Xạ Nói Độc Lập
                        </div>
                        <h1 className="text-xl sm:text-3xl font-black text-slate-900 tracking-tight">
                            Luyện Nói Tiếng Trung <span className="text-rose-600">Shadowing</span>
                        </h1>
                        <p className="text-xs sm:text-sm text-slate-600 max-w-xl mx-auto leading-relaxed px-1">
                            Nghe giọng chuẩn, có <strong>3 giây đếm ngược</strong> rồi nói lại theo mẫu.
                            Ghi âm giọng bạn để <strong>nghe đối chiếu trực tiếp với giọng máy</strong>.
                        </p>
                    </section>

                    {/* Quy trình 3 bước */}
                    <section className="grid grid-cols-3 gap-1.5 sm:gap-3">
                        <div className="bg-white rounded-2xl p-2 sm:p-3 border border-slate-200/80 shadow-xs text-center space-y-0.5 sm:space-y-1">
                            <div className="text-lg sm:text-2xl">🔊</div>
                            <div className="text-[11px] sm:text-sm font-extrabold text-slate-800 leading-tight">1. Máy đọc</div>
                            <div className="text-[10px] sm:text-[11px] text-slate-500 leading-tight">Hán, Pinyin &amp; Việt</div>
                        </div>
                        <div className="bg-white rounded-2xl p-2 sm:p-3 border border-slate-200/80 shadow-xs text-center space-y-0.5 sm:space-y-1">
                            <div className="text-lg sm:text-2xl">⏱️</div>
                            <div className="text-[11px] sm:text-sm font-extrabold text-slate-800 leading-tight">2. Đếm 3 giây</div>
                            <div className="text-[10px] sm:text-[11px] text-slate-500 leading-tight">Lấy hơi nói lại</div>
                        </div>
                        <div className="bg-white rounded-2xl p-2 sm:p-3 border border-slate-200/80 shadow-xs text-center space-y-0.5 sm:space-y-1">
                            <div className="text-lg sm:text-2xl">🎧</div>
                            <div className="text-[11px] sm:text-sm font-extrabold text-slate-800 leading-tight">3. So sánh</div>
                            <div className="text-[10px] sm:text-[11px] text-slate-500 leading-tight">Đối chiếu 2 giọng</div>
                        </div>
                    </section>

                    {/* Chọn chủ đề */}
                    <section className="bg-white rounded-2xl sm:rounded-3xl p-3.5 sm:p-5 border border-slate-200/80 shadow-sm space-y-2.5 sm:space-y-3">
                        <div className="flex items-center justify-between gap-2">
                            <h2 className="text-xs sm:text-sm font-black uppercase tracking-wider text-slate-700">
                                Chọn chủ đề luyện nói
                            </h2>
                            <span className="text-[11px] sm:text-xs font-bold text-rose-600 bg-rose-50 px-2.5 py-0.5 rounded-full whitespace-nowrap">
                                {filteredCount} câu thông dụng
                            </span>
                        </div>
                        <div className="grid grid-cols-2 sm:grid-cols-3 gap-1.5 sm:gap-2">
                            {SPEAKING_TOPICS.map(t => {
                                const isActive = selectedTopic === t.id;
                                return (
                                    <button
                                        key={t.id}
                                        type="button"
                                        onClick={() => setSelectedTopic(t.id)}
                                        className={`px-2.5 py-2 sm:px-3 sm:py-2.5 rounded-xl border-2 text-left transition-all cursor-pointer flex items-center gap-1.5 sm:gap-2 min-h-[44px] active:scale-[0.98] ${
                                            isActive
                                                ? 'bg-rose-50 border-rose-500 text-rose-800 shadow-xs font-extrabold'
                                                : 'bg-slate-50/70 border-slate-200 text-slate-700 hover:bg-white font-semibold'
                                        }`}
                                    >
                                        <span className="text-sm sm:text-base shrink-0">{t.icon}</span>
                                        <span className="text-[11px] sm:text-sm leading-tight">{t.label}</span>
                                    </button>
                                );
                            })}
                        </div>
                    </section>

                    {/* Tùy chọn Ghi âm & Tốc độ */}
                    <section className="bg-white rounded-2xl sm:rounded-3xl p-3.5 sm:p-5 border border-slate-200/80 shadow-sm space-y-3.5 sm:space-y-4">
                        {/* Bật/Tắt Micro ghi âm đối chiếu */}
                        <div className="flex items-center justify-between gap-2.5 pb-3 border-b border-slate-100">
                            <div className="space-y-0.5 min-w-0">
                                <div className="text-xs sm:text-sm font-extrabold text-slate-800 flex flex-wrap items-center gap-1.5">
                                    <span>🎙️ Ghi âm để nghe so sánh</span>
                                    <span className="text-[10px] bg-emerald-100 text-emerald-700 px-2 py-0.5 rounded-full font-bold">
                                        Khuyên dùng
                                    </span>
                                </div>
                                <p className="text-[11px] sm:text-xs text-slate-500 leading-snug">
                                    Thu âm lượt bạn nói để phát đối chiếu với giọng mẫu.
                                </p>
                            </div>
                            <button
                                type="button"
                                onClick={() => setMicEnabled(prev => !prev)}
                                className={`shrink-0 px-3 py-2 rounded-xl text-xs font-extrabold border-2 transition cursor-pointer whitespace-nowrap active:scale-95 ${
                                    micEnabled
                                        ? 'bg-emerald-500 border-emerald-500 text-white shadow-xs'
                                        : 'bg-slate-100 border-slate-200 text-slate-600'
                                }`}
                            >
                                {micEnabled ? 'ĐANG BẬT' : 'ĐANG TẮT'}
                            </button>
                        </div>

                        {/* Tốc độ giọng đọc của máy */}
                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 border-b border-slate-100">
                            <div className="text-xs sm:text-sm font-extrabold text-slate-800">
                                ⚡ Tốc độ giọng mẫu của máy:
                            </div>
                            <div className="grid grid-cols-3 sm:inline-flex rounded-xl bg-slate-100 p-1 gap-1 w-full sm:w-auto">
                                {[
                                    { value: 0.72, label: '0.7x Chậm' },
                                    { value: 0.85, label: '0.85x Chuẩn' },
                                    { value: 1.0, label: '1.0x Nhanh' },
                                ].map(opt => (
                                    <button
                                        key={opt.value}
                                        type="button"
                                        onClick={() => setSpeechRate(opt.value)}
                                        className={`px-2 sm:px-2.5 py-2 sm:py-1.5 rounded-lg text-[11px] sm:text-xs font-bold transition cursor-pointer text-center whitespace-nowrap ${
                                            speechRate === opt.value
                                                ? 'bg-white text-rose-600 shadow-xs font-extrabold'
                                                : 'text-slate-600 hover:text-slate-900'
                                        }`}
                                    >
                                        {opt.label}
                                    </button>
                                ))}
                            </div>
                        </div>

                        {/* Chế độ sau khi nói xong 1 câu */}
                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                            <div className="space-y-0.5">
                                <div className="text-xs sm:text-sm font-extrabold text-slate-800">
                                    🔁 Sau khi bạn nói xong mỗi câu:
                                </div>
                                <div className="text-[11px] text-slate-500">
                                    Dừng để nghe đối chiếu ngay hoặc chạy liên tiếp {filteredCount} câu.
                                </div>
                            </div>
                            <div className="grid grid-cols-2 sm:inline-flex rounded-xl bg-slate-100 p-1 gap-1 w-full sm:w-auto shrink-0">
                                <button
                                    type="button"
                                    onClick={() => setPostSpeakBehavior('compare')}
                                    className={`px-2.5 py-2 sm:py-1.5 rounded-lg text-[11px] sm:text-xs font-bold transition cursor-pointer text-center whitespace-nowrap ${
                                        postSpeakBehavior === 'compare'
                                            ? 'bg-white text-rose-600 shadow-xs font-extrabold'
                                            : 'text-slate-600 hover:text-slate-900'
                                    }`}
                                >
                                    🎧 Dừng so sánh
                                </button>
                                <button
                                    type="button"
                                    onClick={() => setPostSpeakBehavior('auto_next')}
                                    className={`px-2.5 py-2 sm:py-1.5 rounded-lg text-[11px] sm:text-xs font-bold transition cursor-pointer text-center whitespace-nowrap ${
                                        postSpeakBehavior === 'auto_next'
                                            ? 'bg-white text-rose-600 shadow-xs font-extrabold'
                                            : 'text-slate-600 hover:text-slate-900'
                                    }`}
                                >
                                    ⚡ Chạy liên hoàn
                                </button>
                            </div>
                        </div>
                    </section>
                </main>

                {/* Sticky CTA ở đáy màn hình trên Mobile để bấm là chạy ngay */}
                <div
                    className="sticky bottom-0 z-20 bg-white/95 border-t border-slate-200/80 px-3 pt-2.5 sm:static sm:bg-transparent sm:border-0 sm:max-w-3xl sm:w-full sm:mx-auto sm:px-5 sm:pb-8"
                    style={{ paddingBottom: 'max(env(safe-area-inset-bottom, 0px), 12px)' }}
                >
                    <button
                        type="button"
                        onClick={() => handleStartPractice()}
                        className="w-full py-3.5 sm:py-4 rounded-2xl bg-gradient-to-r from-rose-600 to-amber-500 text-white font-black text-sm sm:text-lg shadow-lg shadow-rose-500/25 hover:brightness-105 active:scale-[0.99] transition cursor-pointer flex items-center justify-center gap-2"
                    >
                        <span>🎙️</span>
                        <span>Bắt đầu luyện nói ({filteredCount} câu)</span>
                    </button>
                </div>
            </div>
        );
    }

    // ==================== MÀN HÌNH 2: ĐANG LUYỆN NÓI SHADOWING ====================
    if (screen === 'practice' && currentSentence) {
        const currentRec = recordings[currentSentence.id];
        const isFlagged = flaggedIds.has(currentSentence.id);
        const speakProgressPct =
            currentSentence.speakSeconds > 0
                ? Math.round(((currentSentence.speakSeconds - speakTimeLeft) / currentSentence.speakSeconds) * 100)
                : 100;

        return (
            <div
                className="fixed inset-0 z-[200] bg-slate-50 flex flex-col justify-between px-2.5 sm:p-5 overflow-y-auto overscroll-none touch-manipulation"
                style={{
                    paddingTop: 'max(env(safe-area-inset-top, 0px), 10px)',
                    paddingBottom: 'max(env(safe-area-inset-bottom, 0px), 10px)',
                }}
            >
                <div className="max-w-2xl w-full mx-auto flex-1 flex flex-col justify-between gap-2 min-h-0">
                    {/* Topbar điều khiển */}
                    <div className="flex items-center justify-between gap-1.5 p-2 sm:p-3 bg-white rounded-2xl border border-slate-200/80 shadow-xs shrink-0">
                        <button
                            type="button"
                            onClick={handleExitToSetup}
                            className="px-2.5 py-1.5 rounded-xl text-xs font-bold text-slate-600 hover:text-rose-600 bg-slate-100 hover:bg-slate-200 transition cursor-pointer whitespace-nowrap"
                        >
                            ✕ Thoát
                        </button>

                        <div className="flex items-center gap-1.5 min-w-0">
                            <span className="text-xs sm:text-sm font-black text-slate-800 bg-slate-100 px-2.5 py-1 rounded-xl whitespace-nowrap">
                                <span className="sm:hidden">{currentIdx + 1}/{practiceList.length}</span>
                                <span className="hidden sm:inline">Câu {currentIdx + 1} / {practiceList.length}</span>
                            </span>
                            <span className="hidden sm:inline-block text-xs font-bold text-rose-600 bg-rose-50 px-2.5 py-1 rounded-xl border border-rose-100 truncate">
                                {currentSentence.topicLabel}
                            </span>
                        </div>

                        <div className="flex items-center gap-1">
                            <button
                                type="button"
                                onClick={toggleSound}
                                className="w-8 h-8 rounded-xl bg-slate-100 hover:bg-slate-200 text-xs flex items-center justify-center cursor-pointer shrink-0"
                                title={soundOn ? 'Tắt âm báo' : 'Bật âm báo'}
                            >
                                {soundOn ? '🔔' : '🔕'}
                            </button>
                            <button
                                type="button"
                                onClick={() => setPostSpeakBehavior(p => (p === 'compare' ? 'auto_next' : 'compare'))}
                                className="px-2 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-[11px] font-bold text-slate-700 cursor-pointer whitespace-nowrap"
                                title="Đổi chế độ sau khi nói"
                            >
                                <span className="sm:hidden">{postSpeakBehavior === 'compare' ? '🎧 So sánh' : '⚡ Tự qua'}</span>
                                <span className="hidden sm:inline">{postSpeakBehavior === 'compare' ? '🎧 Dừng so sánh' : '⚡ Tự chuyển'}</span>
                            </button>
                        </div>
                    </div>

                    {/* Thanh tiến độ từng câu */}
                    <div className="flex items-center gap-1 px-0.5 shrink-0">
                        {practiceList.map((item, idx) => {
                            const isDone = completedIds.has(item.id);
                            const hasRec = Boolean(recordings[item.id]);
                            return (
                                <button
                                    key={item.id}
                                    type="button"
                                    onClick={() => handleGoToIndex(idx)}
                                    title={`Câu ${idx + 1}: ${item.hanzi}`}
                                    className={`flex-1 h-1.5 sm:h-2 rounded-full transition-all cursor-pointer ${
                                        idx === currentIdx
                                            ? 'bg-rose-500 ring-2 ring-rose-300 scale-y-125'
                                            : hasRec
                                            ? 'bg-emerald-500'
                                            : isDone
                                            ? 'bg-amber-400'
                                            : 'bg-slate-200'
                                    }`}
                                />
                            );
                        })}
                    </div>

                    {/* Cảnh báo nhẹ nếu Mic bị từ chối */}
                    {micErrorMsg && (
                        <div className="px-3 py-1.5 rounded-xl bg-amber-50 border border-amber-200 text-[11px] font-semibold text-amber-800 text-center">
                            ⚠️ {micErrorMsg}
                        </div>
                    )}

                    {/* Thẻ trung tâm hiển thị Chữ Trung + Pinyin + Nghĩa Việt + Pha hiện tại */}
                    <div className="flex-1 bg-white rounded-2xl sm:rounded-3xl border border-slate-200/90 shadow-md p-3.5 sm:p-7 flex flex-col items-center justify-between text-center relative overflow-hidden min-h-[260px] sm:min-h-[320px]">
                        {/* Header nhỏ trong thẻ */}
                        <div className="w-full flex items-center justify-between gap-2">
                            <span className="text-[10px] sm:text-[11px] font-bold px-2 sm:px-2.5 py-0.5 sm:py-1 rounded-full bg-slate-100 text-slate-600 truncate">
                                {currentSentence.topicLabel}
                            </span>
                            <button
                                type="button"
                                onClick={() => toggleFlagSentence(currentSentence.id)}
                                className={`text-[11px] sm:text-xs font-bold px-2 sm:px-2.5 py-0.5 sm:py-1 rounded-full border transition cursor-pointer whitespace-nowrap shrink-0 ${
                                    isFlagged
                                        ? 'bg-amber-100 border-amber-300 text-amber-800'
                                        : 'bg-white border-slate-200 text-slate-500 hover:text-amber-700'
                                }`}
                            >
                                {isFlagged ? '⭐ Cần luyện' : '☆ Đánh dấu'}
                            </button>
                        </div>

                        {/* Nội dung câu: Chữ Trung, Pinyin, Nghĩa Việt */}
                        <div className="my-auto py-2 sm:py-3 space-y-2 sm:space-y-3 w-full">
                            <div className="text-[26px] sm:text-4xl font-extrabold text-slate-900 leading-snug tracking-wide px-1 break-words">
                                {currentSentence.hanzi}
                            </div>

                            {showPinyin && (
                                <div className="text-sm sm:text-lg font-semibold text-rose-600 tracking-wide px-1">
                                    {currentSentence.pinyin}
                                </div>
                            )}

                            {showVietnamese && (
                                <div className="text-xs sm:text-base font-medium text-slate-600 bg-slate-50 inline-block px-3 py-1 sm:px-3.5 sm:py-1.5 rounded-xl border border-slate-100 max-w-full">
                                    &ldquo;{currentSentence.vietnamese}&rdquo;
                                </div>
                            )}

                            {currentSentence.tip && (
                                <div className="text-[11px] sm:text-xs text-amber-800 bg-amber-50/80 px-2.5 py-1 sm:px-3 sm:py-1.5 rounded-xl border border-amber-100 max-w-lg mx-auto leading-snug">
                                    💡 {currentSentence.tip}
                                </div>
                            )}
                        </div>

                        {/* Khu vực Trạng thái 4 Pha Shadowing */}
                        <div className="w-full pt-2.5 sm:pt-3 border-t border-slate-100">
                            {phase === 'listening' && (
                                <div className="py-2.5 sm:py-3 px-3 sm:px-4 rounded-2xl bg-sky-50 border border-sky-200 flex flex-col items-center gap-1 animate-fade-in">
                                    <div className="flex items-center gap-1.5 text-sky-700 font-black text-xs sm:text-base">
                                        <span className="inline-block animate-bounce text-base sm:text-lg">🔊</span>
                                        <span>Máy đang đọc mẫu... Hãy lắng nghe kỹ!</span>
                                    </div>
                                    <div className="text-[11px] font-semibold text-sky-600">
                                        Đọc xong sẽ đếm ngược 3 giây để bạn nói lại
                                    </div>
                                </div>
                            )}

                            {phase === 'countdown' && (
                                <div className="py-2 sm:py-2.5 px-3 sm:px-4 rounded-2xl bg-amber-50 border-2 border-amber-300 flex items-center justify-center gap-3 sm:gap-4 animate-fade-in">
                                    <div className="w-11 h-11 sm:w-14 sm:h-14 rounded-full bg-amber-500 text-white font-black text-2xl sm:text-3xl flex items-center justify-center shadow-md animate-pulse shrink-0">
                                        {countdownLeft}
                                    </div>
                                    <div className="text-left">
                                        <div className="text-amber-900 font-black text-xs sm:text-base">
                                            Chuẩn bị nói lại (Shadowing)...
                                        </div>
                                        <div className="text-[11px] sm:text-xs font-semibold text-amber-700">
                                            Hít hơi và nhẩm sẵn câu trong đầu!
                                        </div>
                                    </div>
                                </div>
                            )}

                            {phase === 'speaking' && (
                                <div className="py-2.5 sm:py-3 px-3 sm:px-4 rounded-2xl bg-rose-50 border-2 border-rose-400 space-y-2 animate-fade-in">
                                    <div className="flex items-center justify-between gap-2">
                                        <div className="flex items-center gap-2 text-rose-700 font-black text-xs sm:text-base text-left">
                                            <span className="w-2.5 h-2.5 rounded-full bg-rose-600 animate-ping shrink-0" />
                                            <span>
                                                {micEnabled && micStatus === 'ready'
                                                    ? '🎙️ Đang ghi âm... Hãy nói lại ngay!'
                                                    : '🗣️ Đến lượt bạn nói lại câu này!'}
                                            </span>
                                        </div>
                                        <span className="text-xs font-black bg-rose-600 text-white px-2.5 py-0.5 rounded-full shrink-0">
                                            {speakTimeLeft}s
                                        </span>
                                    </div>

                                    {/* Thanh thời lượng nói */}
                                    <div className="w-full h-2 bg-rose-200 rounded-full overflow-hidden">
                                        <div
                                            className="h-full bg-rose-600 transition-all duration-700"
                                            style={{ width: `${Math.min(100, Math.max(8, speakProgressPct))}%` }}
                                        />
                                    </div>

                                    <div className="flex justify-center">
                                        <button
                                            type="button"
                                            onClick={handleFinishSpeakingEarly}
                                            className="px-4 py-1.5 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-xs font-extrabold shadow-xs cursor-pointer active:scale-95 transition"
                                        >
                                            ✓ Tôi đã nói xong
                                        </button>
                                    </div>
                                </div>
                            )}

                            {phase === 'scoring' && (
                                <div className="p-4 sm:p-6 rounded-2xl bg-amber-50/90 border border-amber-200 text-center space-y-2 animate-fade-in">
                                    <div className="text-2xl sm:text-3xl animate-bounce">🎯</div>
                                    <p className="text-xs sm:text-sm font-extrabold text-amber-900">
                                        Đang tính điểm độ chuẩn phát âm...
                                    </p>
                                    <p className="text-[11px] text-amber-700">
                                        Vui lòng chờ trong giây lát
                                    </p>
                                </div>
                            )}

                            {phase === 'reviewing' && (
                                <div className="p-2.5 sm:p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-2 sm:space-y-3 animate-fade-in">
                                    <div className="flex items-center justify-between gap-2">
                                        <span className="text-[11px] sm:text-xs font-black uppercase tracking-wider text-slate-700">
                                            🎧 So sánh 2 giọng đọc
                                        </span>
                                        {currentRec ? (
                                            <span className="text-[10px] sm:text-[11px] font-bold text-emerald-700 bg-emerald-100 px-2 py-0.5 rounded-full whitespace-nowrap">
                                                ✓ Đã lưu giọng bạn
                                            </span>
                                        ) : (
                                            <span className="text-[10px] sm:text-[11px] font-semibold text-slate-500">
                                                Chưa có bản thu
                                            </span>
                                        )}
                                    </div>

                                    {/* 3 nút so sánh tối ưu lưới cho Mobile (2 cột trên + 1 cột rộng dưới) */}
                                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-1.5 sm:gap-2">
                                        <button
                                            type="button"
                                            onClick={() => playMachineVoice(currentSentence)}
                                            className={`min-h-[42px] px-2.5 py-2 rounded-xl border-2 text-xs font-extrabold transition cursor-pointer flex items-center justify-center gap-1 active:scale-95 ${
                                                playingAudio === 'machine' || playingAudio === 'compare_machine'
                                                    ? 'bg-sky-600 border-sky-600 text-white shadow-md animate-pulse'
                                                    : 'bg-white border-sky-200 text-sky-700 hover:bg-sky-50'
                                            }`}
                                        >
                                            <span>🔊</span>
                                            <span>
                                                {playingAudio === 'machine' || playingAudio === 'compare_machine'
                                                    ? 'Đang phát...'
                                                    : 'Giọng Máy'}
                                            </span>
                                        </button>

                                        <button
                                            type="button"
                                            disabled={!currentRec}
                                            onClick={() => playUserVoice(currentSentence.id)}
                                            className={`min-h-[42px] px-2.5 py-2 rounded-xl border-2 text-xs font-extrabold transition flex items-center justify-center gap-1 active:scale-95 ${
                                                !currentRec
                                                    ? 'bg-slate-100 border-slate-200 text-slate-400 cursor-not-allowed'
                                                    : playingAudio === 'user' || playingAudio === 'compare_user'
                                                    ? 'bg-emerald-600 border-emerald-600 text-white shadow-md animate-pulse cursor-pointer'
                                                    : 'bg-white border-emerald-200 text-emerald-700 hover:bg-emerald-50 cursor-pointer'
                                            }`}
                                        >
                                            <span>🎙️</span>
                                            <span>
                                                {playingAudio === 'user' || playingAudio === 'compare_user'
                                                    ? 'Đang phát...'
                                                    : 'Giọng Bạn'}
                                            </span>
                                        </button>

                                        <button
                                            type="button"
                                            disabled={!currentRec}
                                            onClick={() => playCompareSequence(currentSentence)}
                                            className={`col-span-2 sm:col-span-1 min-h-[42px] px-2.5 py-2 rounded-xl border-2 text-xs font-extrabold transition flex items-center justify-center gap-1.5 active:scale-95 ${
                                                !currentRec
                                                    ? 'bg-slate-100 border-slate-200 text-slate-400 cursor-not-allowed'
                                                    : playingAudio === 'compare_machine' || playingAudio === 'compare_user'
                                                    ? 'bg-purple-600 border-purple-600 text-white shadow-md cursor-pointer'
                                                    : 'bg-purple-50 border-purple-300 text-purple-800 hover:bg-purple-100 cursor-pointer'
                                            }`}
                                        >
                                            <span>🔁</span>
                                            <span>
                                                {playingAudio === 'compare_machine'
                                                    ? '1/2 Giọng máy...'
                                                    : playingAudio === 'compare_user'
                                                    ? '2/2 Giọng bạn...'
                                                    : 'So sánh (Máy → Bạn)'}
                                            </span>
                                        </button>
                                    </div>

                                    {/* Kiểm tra độ chuẩn phát âm (%) */}
                                    <div className="pt-2 border-t border-slate-200/80 space-y-2">
                                        <button
                                            type="button"
                                            disabled={isCheckingPronunciation}
                                            onClick={() => handleCheckPronunciation(currentSentence)}
                                            className={`w-full min-h-[40px] px-3 py-2 rounded-xl border-2 text-xs font-extrabold transition flex items-center justify-center gap-1.5 ${
                                                isCheckingPronunciation
                                                    ? 'bg-rose-600 border-rose-600 text-white animate-pulse cursor-wait'
                                                    : 'bg-white border-amber-300 text-amber-800 hover:bg-amber-50 cursor-pointer'
                                            }`}
                                        >
                                            <span>🎯</span>
                                            <span>
                                                {isCheckingPronunciation
                                                    ? 'Đang nghe giọng bạn (hãy đọc câu mẫu)...'
                                                    : 'Kiểm tra độ chuẩn phát âm (%)'}
                                            </span>
                                        </button>

                                        {pronunciationResults[currentSentence.id] && (
                                            <div className="p-2.5 sm:p-3.5 rounded-xl bg-white border border-slate-200 text-xs sm:text-sm space-y-2 shadow-xs">
                                                {pronunciationResults[currentSentence.id].error ? (
                                                    <p className="text-rose-600 font-medium leading-relaxed">
                                                        ⚠️ {pronunciationResults[currentSentence.id].error}
                                                    </p>
                                                ) : (
                                                    <>
                                                        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1.5 sm:gap-3">
                                                            <span className="text-slate-600 break-words">
                                                                AI nghe được:{' '}
                                                                <strong className="text-slate-900">
                                                                    {pronunciationResults[currentSentence.id].transcript || '(trống)'}
                                                                </strong>
                                                            </span>
                                                            <span
                                                                className={`self-start sm:self-auto shrink-0 font-black px-2.5 py-0.5 rounded-full text-[11px] sm:text-xs ${
                                                                    pronunciationResults[currentSentence.id].score >= 85
                                                                        ? 'bg-emerald-100 text-emerald-700'
                                                                        : pronunciationResults[currentSentence.id].score >= 60
                                                                        ? 'bg-amber-100 text-amber-800'
                                                                        : 'bg-rose-100 text-rose-700'
                                                                }`}
                                                            >
                                                                {pronunciationResults[currentSentence.id].score}%{' '}
                                                                {pronunciationResults[currentSentence.id].score >= 85
                                                                    ? 'Xuất sắc 🌟'
                                                                    : pronunciationResults[currentSentence.id].score >= 60
                                                                    ? 'Khá tốt 👍'
                                                                    : 'Luyện thêm 💪'}
                                                            </span>
                                                        </div>
                                                        <div className="w-full h-2 sm:h-2.5 bg-slate-100 rounded-full overflow-hidden">
                                                            <div
                                                                className={`h-full rounded-full transition-all duration-500 ${
                                                                    pronunciationResults[currentSentence.id].score >= 85
                                                                        ? 'bg-emerald-500'
                                                                        : pronunciationResults[currentSentence.id].score >= 60
                                                                        ? 'bg-amber-500'
                                                                        : 'bg-rose-500'
                                                                }`}
                                                                style={{ width: `${pronunciationResults[currentSentence.id].score}%` }}
                                                            />
                                                        </div>
                                                    </>
                                                )}
                                            </div>
                                        )}
                                    </div>

                                    {/* Nút Thu lại hoặc Sang câu tiếp */}
                                    <div className="grid grid-cols-2 sm:flex sm:items-center sm:justify-between gap-2 pt-0.5">
                                        <button
                                            type="button"
                                            onClick={handleReplayCurrent}
                                            className="px-3 py-2.5 sm:py-2 rounded-xl bg-white border border-slate-300 text-slate-700 hover:bg-slate-100 text-xs font-extrabold cursor-pointer flex items-center justify-center gap-1 active:scale-95"
                                        >
                                            <span>🔄</span>
                                            <span>Thu lại câu này</span>
                                        </button>

                                        <button
                                            type="button"
                                            onClick={() => handleGoToIndex(currentIdx + 1)}
                                            className="px-3 sm:px-4 py-2.5 sm:py-2 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-xs sm:text-sm font-black shadow-sm cursor-pointer flex items-center justify-center gap-1 active:scale-95"
                                        >
                                            <span>
                                                {currentIdx + 1 >= practiceList.length ? 'Xem tổng kết' : 'Câu tiếp theo'}
                                            </span>
                                            <span>→</span>
                                        </button>
                                    </div>
                                </div>
                            )}
                        </div>
                    </div>

                    {/* Thanh điều khiển phụ bên dưới thẻ - Bố cục 2 hàng gọn trên mobile, 1 hàng trên desktop */}
                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1.5 sm:gap-2 px-0.5 py-0.5 text-[11px] sm:text-xs shrink-0">
                        <div className="grid grid-cols-3 sm:flex sm:items-center gap-1.5">
                            <button
                                type="button"
                                onClick={() => setShowPinyin(p => !p)}
                                className="min-h-[36px] px-2 sm:px-2.5 py-1.5 rounded-xl bg-white border border-slate-200 font-bold text-slate-700 hover:bg-slate-100 cursor-pointer active:scale-95 whitespace-nowrap"
                            >
                                Pinyin: {showPinyin ? 'BẬT' : 'TẮT'}
                            </button>
                            <button
                                type="button"
                                onClick={() => setShowVietnamese(p => !p)}
                                className="min-h-[36px] px-2 sm:px-2.5 py-1.5 rounded-xl bg-white border border-slate-200 font-bold text-slate-700 hover:bg-slate-100 cursor-pointer active:scale-95 whitespace-nowrap"
                            >
                                Nghĩa: {showVietnamese ? 'BẬT' : 'TẮT'}
                            </button>
                            <button
                                type="button"
                                onClick={() =>
                                    setSpeechRate(r => (r === 0.72 ? 0.85 : r === 0.85 ? 1.0 : 0.72))
                                }
                                className="min-h-[36px] px-2 sm:px-2.5 py-1.5 rounded-xl bg-white border border-slate-200 font-bold text-slate-700 hover:bg-slate-100 cursor-pointer active:scale-95 whitespace-nowrap"
                                title="Thay đổi tốc độ máy đọc"
                            >
                                ⚡ {speechRate}x
                            </button>
                        </div>

                        <div className="grid grid-cols-3 sm:flex sm:items-center gap-1.5">
                            <button
                                type="button"
                                disabled={currentIdx === 0}
                                onClick={() => handleGoToIndex(currentIdx - 1)}
                                className="min-h-[38px] sm:min-h-[36px] px-2 sm:px-2.5 py-1.5 rounded-xl bg-white border border-slate-200 font-bold text-slate-600 disabled:opacity-40 cursor-pointer active:scale-95 whitespace-nowrap"
                            >
                                ← Trước
                            </button>
                            <button
                                type="button"
                                onClick={handleReplayCurrent}
                                className="min-h-[38px] sm:min-h-[36px] px-2 sm:px-2.5 py-1.5 rounded-xl bg-amber-100 border border-amber-200 font-bold text-amber-800 cursor-pointer active:scale-95 whitespace-nowrap"
                            >
                                🔄 Đọc lại
                            </button>
                            <button
                                type="button"
                                onClick={() => handleGoToIndex(currentIdx + 1)}
                                className="min-h-[38px] sm:min-h-[36px] px-2 sm:px-2.5 py-1.5 rounded-xl bg-white border border-slate-200 font-bold text-rose-600 cursor-pointer active:scale-95 whitespace-nowrap"
                            >
                                {currentIdx + 1 >= practiceList.length ? 'Kết thúc →' : 'Qua câu →'}
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        );
    }

    // ==================== MÀN HÌNH 3: TỔNG KẾT & BẢNG SO SÁNH TOÀN BỘ 20 CÂU ====================
    const recordedCount = practiceList.filter(s => Boolean(recordings[s.id])).length;
    const flaggedSentences = practiceList.filter(s => flaggedIds.has(s.id));

    return (
        <div
            className="min-h-dvh bg-slate-50 text-slate-900 py-5 px-3 sm:px-5 touch-manipulation"
            style={{
                paddingTop: 'max(env(safe-area-inset-top, 0px), 16px)',
                paddingBottom: 'max(env(safe-area-inset-bottom, 0px), 24px)',
            }}
        >
            <div className="max-w-3xl mx-auto space-y-5">
                {/* Card chúc mừng */}
                <section className="bg-white rounded-3xl p-5 sm:p-7 border border-slate-200 shadow-md text-center space-y-3">
                    <div className="text-4xl sm:text-5xl">🎉</div>
                    <h1 className="text-xl sm:text-2xl font-black text-slate-900">
                        Hoàn Thành Phiên Luyện Nói Shadowing!
                    </h1>
                    <p className="text-xs sm:text-sm text-slate-600">
                        Bạn có thể nghe đối chiếu lại toàn bộ giọng đọc của máy và giọng thu âm của bạn ngay bên dưới.
                    </p>

                    <div className="grid grid-cols-3 gap-2 sm:gap-3 pt-2 max-w-lg mx-auto">
                        <div className="bg-slate-50 rounded-2xl p-3 border border-slate-200/70">
                            <div className="text-lg sm:text-2xl font-black text-rose-600">
                                {completedIds.size}/{practiceList.length}
                            </div>
                            <div className="text-[11px] font-bold text-slate-500">Câu đã luyện</div>
                        </div>
                        <div className="bg-slate-50 rounded-2xl p-3 border border-slate-200/70">
                            <div className="text-lg sm:text-2xl font-black text-emerald-600">
                                {recordedCount}
                            </div>
                            <div className="text-[11px] font-bold text-slate-500">Bản thu giọng</div>
                        </div>
                        <div className="bg-slate-50 rounded-2xl p-3 border border-slate-200/70">
                            <div className="text-lg sm:text-2xl font-black text-sky-600">
                                {formatDuration(totalPracticeSeconds)}
                            </div>
                            <div className="text-[11px] font-bold text-slate-500">Thời gian</div>
                        </div>
                    </div>

                    <div className="flex flex-wrap items-center justify-center gap-2 pt-2">
                        <button
                            type="button"
                            onClick={() => handleStartPractice(practiceList)}
                            className="px-4 py-2.5 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-xs sm:text-sm font-extrabold shadow-sm cursor-pointer"
                        >
                            🔄 Luyện lại bộ này
                        </button>
                        {flaggedSentences.length > 0 && (
                            <button
                                type="button"
                                onClick={() => handleStartPractice(flaggedSentences)}
                                className="px-4 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-600 text-white text-xs sm:text-sm font-extrabold shadow-sm cursor-pointer"
                            >
                                ⭐ Luyện lại {flaggedSentences.length} câu khó
                            </button>
                        )}
                        <button
                            type="button"
                            onClick={() => setScreen('setup')}
                            className="px-4 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs sm:text-sm font-bold cursor-pointer"
                        >
                            ← Chọn chủ đề khác
                        </button>
                    </div>
                </section>

                {/* Danh sách đối chiếu từng câu */}
                <section className="space-y-2.5">
                    <h2 className="text-sm font-black uppercase tracking-wider text-slate-700 px-1">
                        🎧 Bảng đối chiếu 2 giọng đọc ({practiceList.length} câu)
                    </h2>

                    {practiceList.map((item, idx) => {
                        const hasRec = Boolean(recordings[item.id]);
                        return (
                            <div
                                key={item.id}
                                className="bg-white rounded-2xl p-3.5 sm:p-4 border border-slate-200/80 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                            >
                                <div className="space-y-1 flex-1">
                                    <div className="flex items-center gap-2">
                                        <span className="text-[11px] font-black bg-slate-100 text-slate-600 px-2 py-0.5 rounded-md">
                                            #{idx + 1}
                                        </span>
                                        <span className="text-[11px] font-bold text-rose-600">
                                            {item.topicLabel}
                                        </span>
                                        {flaggedIds.has(item.id) && (
                                            <span className="text-[10px] font-bold bg-amber-100 text-amber-800 px-1.5 py-0.5 rounded">
                                                ⭐ Cần luyện thêm
                                            </span>
                                        )}
                                    </div>
                                    <div className="text-base sm:text-lg font-extrabold text-slate-900">
                                        {item.hanzi}
                                    </div>
                                    <div className="text-xs font-semibold text-rose-600">{item.pinyin}</div>
                                    <div className="text-xs text-slate-500">{item.vietnamese}</div>
                                </div>

                                <div className={hasRec ? "grid grid-cols-3 sm:flex sm:flex-col gap-1.5 w-full sm:w-auto shrink-0" : "flex gap-1.5 shrink-0"}>
                                    <button
                                        type="button"
                                        onClick={() => playMachineVoice(item)}
                                        className={`px-2 sm:px-3 py-2 sm:py-1.5 rounded-xl border text-[11px] sm:text-xs font-bold cursor-pointer transition text-center whitespace-nowrap ${
                                            playingItemId === item.id &&
                                            (playingAudio === 'machine' || playingAudio === 'compare_machine')
                                                ? 'bg-sky-600 border-sky-600 text-white animate-pulse'
                                                : 'bg-sky-50 hover:bg-sky-100 border-sky-200 text-sky-700'
                                        }`}
                                    >
                                        🔊 <span className="sm:hidden">Máy</span><span className="hidden sm:inline">Giọng máy</span>
                                    </button>
                                    {hasRec && (
                                        <>
                                            <button
                                                type="button"
                                                onClick={() => playUserVoice(item.id)}
                                                className={`px-2 sm:px-3 py-2 sm:py-1.5 rounded-xl border text-[11px] sm:text-xs font-bold cursor-pointer transition text-center whitespace-nowrap ${
                                                    playingItemId === item.id &&
                                                    (playingAudio === 'user' || playingAudio === 'compare_user')
                                                        ? 'bg-emerald-600 border-emerald-600 text-white animate-pulse'
                                                        : 'bg-emerald-50 hover:bg-emerald-100 border-emerald-200 text-emerald-700'
                                                }`}
                                            >
                                                🎙️ <span className="sm:hidden">Bạn</span><span className="hidden sm:inline">Giọng bạn</span>
                                            </button>
                                            <button
                                                type="button"
                                                onClick={() => playCompareSequence(item)}
                                                className={`px-2 sm:px-3 py-2 sm:py-1.5 rounded-xl border text-[11px] sm:text-xs font-extrabold cursor-pointer transition text-center whitespace-nowrap ${
                                                    playingItemId === item.id &&
                                                    (playingAudio === 'compare_machine' || playingAudio === 'compare_user')
                                                        ? 'bg-purple-600 border-purple-600 text-white shadow-sm'
                                                        : 'bg-purple-50 hover:bg-purple-100 border-purple-200 text-purple-800'
                                                }`}
                                            >
                                                🔁 <span className="sm:hidden">So sánh</span><span className="hidden sm:inline">Máy → Bạn</span>
                                            </button>
                                        </>
                                    )}
                                </div>
                            </div>
                        );
                    })}
                </section>
            </div>
        </div>
    );
}
