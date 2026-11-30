"use client";

import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import {
    PLACEMENT_QUESTIONS,
    PLACEMENT_TIERS,
    PlacementQuestion,
    PlacementResultTier,
} from './placementTestData';
import { SITE_PHONE, AUTHOR_INFO } from '@/lib/constants';

export default function PlacementTestClient() {
    // Trạng thái thông tin thí sinh
    const [isStarted, setIsStarted] = useState(false);
    const [studentName, setStudentName] = useState('');
    const [studentPhone, setStudentPhone] = useState('');
    const [studentTarget, setStudentTarget] = useState('');
    const [formError, setFormError] = useState('');

    // Trạng thái làm bài
    const [currentIndex, setCurrentIndex] = useState(0);
    const [userAnswers, setUserAnswers] = useState<Record<number, 'A' | 'B' | 'C' | 'D'>>({});
    const [isSubmitted, setIsSubmitted] = useState(false);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [showPinyin, setShowPinyin] = useState(true);
    const [showQuestionDrawer, setShowQuestionDrawer] = useState(false);
    const [isReviewing, setIsReviewing] = useState(false);
    const [showConfirmModal, setShowConfirmModal] = useState(false);
    const [timeSpent, setTimeSpent] = useState(0);

    // Speech voice synthesis
    const [isSpeaking, setIsSpeaking] = useState(false);

    const timerRef = useRef<NodeJS.Timeout | null>(null);

    // Timer đếm thời gian làm bài khi đã bắt đầu
    useEffect(() => {
        if (isStarted && !isSubmitted) {
            timerRef.current = setInterval(() => {
                setTimeSpent(prev => prev + 1);
            }, 1000);
        } else if (timerRef.current) {
            clearInterval(timerRef.current);
        }

        return () => {
            if (timerRef.current) clearInterval(timerRef.current);
        };
    }, [isStarted, isSubmitted]);

    const formatTimer = (seconds: number) => {
        const m = Math.floor(seconds / 60);
        const s = seconds % 60;
        return `${m < 10 ? '0' : ''}${m}:${s < 10 ? '0' : ''}${s}`;
    };

    // Bắt đầu làm bài sau khi điền thông tin
    const handleStartTest = (e: React.FormEvent) => {
        e.preventDefault();
        const trimmedName = studentName.trim();
        const cleanPhone = studentPhone.replace(/[\s.-]/g, '');

        if (!trimmedName || trimmedName.length < 2) {
            setFormError('Vui lòng nhập họ và tên của bạn (tối thiểu 2 ký tự)');
            return;
        }

        if (!cleanPhone || cleanPhone.length < 9) {
            setFormError('Vui lòng nhập số điện thoại hoặc Zalo hợp lệ (tối thiểu 9 số) để nhận kết quả');
            return;
        }

        setFormError('');
        setIsStarted(true);
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    // Phát âm câu hỏi tiếng Trung
    const speakText = (text: string) => {
        if (typeof window === 'undefined' || !window.speechSynthesis) return;

        try {
            window.speechSynthesis.cancel();
            const utterance = new SpeechSynthesisUtterance(text);
            utterance.lang = 'zh-CN';
            utterance.rate = 0.85;

            utterance.onstart = () => setIsSpeaking(true);
            utterance.onend = () => setIsSpeaking(false);
            utterance.onerror = () => setIsSpeaking(false);

            window.speechSynthesis.speak(utterance);
        } catch {
            setIsSpeaking(false);
        }
    };

    const currentQuestion: PlacementQuestion = PLACEMENT_QUESTIONS[currentIndex];
    const totalQuestions = PLACEMENT_QUESTIONS.length;
    const answeredCount = Object.keys(userAnswers).length;

    // Chọn đáp án
    const handleSelectOption = (optionId: 'A' | 'B' | 'C' | 'D') => {
        if (isSubmitted && !isReviewing) return;
        setUserAnswers(prev => ({
            ...prev,
            [currentQuestion.id]: optionId,
        }));
    };

    // Chuyển câu
    const handleNext = () => {
        if (currentIndex < totalQuestions - 1) {
            setCurrentIndex(prev => prev + 1);
        } else {
            setShowConfirmModal(true);
        }
    };

    const handlePrev = () => {
        if (currentIndex > 0) {
            setCurrentIndex(prev => prev - 1);
        }
    };

    // Tính điểm
    const calculateScore = () => {
        let correctCount = 0;
        let hsk1Correct = 0;
        let hsk2Correct = 0;

        PLACEMENT_QUESTIONS.forEach(q => {
            if (userAnswers[q.id] === q.correctOption) {
                correctCount++;
                if (q.level === 'hsk-1') hsk1Correct++;
                if (q.level === 'hsk-2') hsk2Correct++;
            }
        });

        return { correctCount, hsk1Correct, hsk2Correct };
    };

    const { correctCount, hsk1Correct, hsk2Correct } = calculateScore();

    // Xác định phân hạng trình độ
    const getResultTier = (): PlacementResultTier => {
        if (correctCount <= 7) return PLACEMENT_TIERS[0];
        if (correctCount <= 14) return PLACEMENT_TIERS[1];
        return PLACEMENT_TIERS[2];
    };

    const resultTier = getResultTier();

    // Nộp bài và tự động gửi dữ liệu về máy chủ
    const handleSubmitTest = async () => {
        setShowConfirmModal(false);
        setIsSubmitting(true);

        const answersPayload = PLACEMENT_QUESTIONS.map(q => ({
            questionId: q.id,
            questionPrompt: q.questionPrompt,
            sentenceHanzi: q.sentenceHanzi || '',
            studentAnswer: userAnswers[q.id] || 'Chưa chọn',
            correctAnswer: q.correctOption,
            isCorrect: userAnswers[q.id] === q.correctOption,
            topic: q.grammarTopic,
        }));

        const submissionData = {
            id: `sub_${Date.now()}_${Math.random().toString(36).substring(2, 7)}`,
            studentName: studentName.trim(),
            studentPhone: studentPhone.trim(),
            targetNote: studentTarget.trim(),
            score: correctCount,
            totalQuestions,
            hsk1Score: hsk1Correct,
            hsk2Score: hsk2Correct,
            levelTier: resultTier.level,
            levelTitle: resultTier.title,
            timeSpentSeconds: timeSpent,
            submittedAt: new Date().toISOString(),
            status: 'new' as const,
            answers: answersPayload,
        };

        // Lưu vào localStorage trình duyệt thí sinh để không bao giờ bị mất
        try {
            if (typeof window !== 'undefined') {
                const existing = JSON.parse(localStorage.getItem('hsk_placement_submissions') || '[]');
                existing.unshift(submissionData);
                localStorage.setItem('hsk_placement_submissions', JSON.stringify(existing.slice(0, 50)));
            }
        } catch {
            // ignore
        }

        try {
            await fetch('/api/placement-test/submit', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(submissionData),
            }).catch(err => console.error('Lỗi khi gửi bài thi:', err));
        } finally {
            setIsSubmitting(false);
            setIsSubmitted(true);
            setIsReviewing(false);
            window.scrollTo({ top: 0, behavior: 'smooth' });
        }
    };

    // Làm lại bài test
    const handleRetakeTest = () => {
        setUserAnswers({});
        setCurrentIndex(0);
        setIsSubmitted(false);
        setIsReviewing(false);
        setTimeSpent(0);
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    // Đường dẫn chat Zalo soạn sẵn
    const zaloMessage = encodeURIComponent(
        `Chào cô Hồng Yên, em tên là ${studentName || 'Học viên'} (${studentPhone}). Em vừa hoàn thành bài test đầu vào tiếng Trung tại website với kết quả: ${correctCount}/20 câu (Xếp lớp: ${resultTier.level}). Cô xem bài thi và tư vấn lộ trình học phù hợp giúp em với ạ!`
    );
    const zaloDirectLink = `${AUTHOR_INFO.zaloUrl}?text=${zaloMessage}`;

    return (
        <div className="min-h-screen py-4 sm:py-8 px-3 sm:px-6 max-w-4xl mx-auto">
            {/* Header thanh điều hướng bài test */}
            <div className="flex items-center justify-between gap-3 mb-4 sm:mb-6 pb-3 border-b border-slate-200">
                <Link
                    href="/"
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold text-slate-600 hover:text-slate-900 bg-slate-100 hover:bg-slate-200 transition cursor-pointer select-none shrink-0"
                >
                    <span>←</span> Trang chủ
                </Link>

                <div className="text-center flex-1">
                    <span className="text-xs sm:text-sm font-extrabold text-slate-800 uppercase tracking-wider block">
                        Đánh Giá Năng Lực Đầu Vào Tiếng Trung
                    </span>
                    <span className="text-[11px] text-slate-500 hidden sm:inline">
                        20 câu trắc nghiệm chuẩn sư phạm (HSK 1 → 2: 15 câu dễ + 5 câu thử thách)
                    </span>
                </div>

                <div className="flex items-center gap-2">
                    {isStarted && (
                        <div className="px-2.5 py-1 rounded-xl bg-indigo-50 border border-indigo-200 text-indigo-700 text-xs font-black flex items-center gap-1">
                            <span>⏱️</span>
                            <span>{formatTimer(timeSpent)}</span>
                        </div>
                    )}
                </div>
            </div>

            {/* ========================================================
                TRƯỜNG HỢP 0: CHƯA BẮT ĐẦU - FORM ĐIỀN HỌ TÊN THÍ SINH
                ======================================================== */}
            {!isStarted && (
                <div className="max-w-xl mx-auto space-y-6 animate-fade-in">
                    <div className="card rounded-[2rem] p-6 sm:p-9 bg-white/95 backdrop-blur-xl border border-white/80 shadow-xl space-y-5">
                        <div className="text-center space-y-2">
                            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full text-xs font-black uppercase tracking-wider bg-rose-100 text-rose-800">
                                <span>📝</span> Đăng Ký Thí Sinh Dự Thi
                            </div>
                            <h1 className="text-xl sm:text-2xl font-black text-slate-900">
                                Kiểm Tra Trình Độ Tiếng Trung Đầu Vào
                            </h1>
                            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                                Vui lòng điền thông tin để hệ thống tạo hồ sơ thi, tự động ghi nhận điểm và chuyển bài làm tới giáo viên kiểm tra chi tiết.
                            </p>
                        </div>

                        {/* Tóm tắt thông tin bài thi */}
                        <div className="grid grid-cols-3 gap-2.5 p-3.5 rounded-2xl bg-slate-50 border border-slate-200/80 text-center">
                            <div>
                                <span className="text-[10px] uppercase font-bold text-slate-400 block">Số lượng</span>
                                <span className="text-sm sm:text-base font-black text-indigo-700">20 Câu</span>
                            </div>
                            <div className="border-x border-slate-200">
                                <span className="text-[10px] uppercase font-bold text-slate-400 block">Độ khó</span>
                                <span className="text-sm sm:text-base font-black text-emerald-700">HSK 1 - 2</span>
                            </div>
                            <div>
                                <span className="text-[10px] uppercase font-bold text-slate-400 block">Thời gian</span>
                                <span className="text-sm sm:text-base font-black text-amber-700">~10-15p</span>
                            </div>
                        </div>

                        {/* Form điền thông tin */}
                        <form onSubmit={handleStartTest} className="space-y-4 pt-1">
                            {formError && (
                                <div className="p-3 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-xs font-bold animate-shake">
                                    ⚠️ {formError}
                                </div>
                            )}

                            <div className="space-y-1.5">
                                <label className="text-xs font-bold text-slate-700 block">
                                    Họ và tên thí sinh <span className="text-rose-500">(*)</span>
                                </label>
                                <input
                                    type="text"
                                    required
                                    value={studentName}
                                    onChange={e => setStudentName(e.target.value)}
                                    placeholder="Ví dụ: Nguyễn Văn An"
                                    className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-white text-slate-900 text-sm placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-rose-500 transition"
                                />
                            </div>

                            <div className="space-y-1.5">
                                <label className="text-xs font-bold text-slate-700 block">
                                    Số điện thoại / Zalo <span className="text-rose-500">(*)</span>
                                </label>
                                <input
                                    type="tel"
                                    required
                                    value={studentPhone}
                                    onChange={e => setStudentPhone(e.target.value)}
                                    placeholder="Ví dụ: 0912 345 678"
                                    className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-white text-slate-900 text-sm placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-rose-500 transition"
                                />
                                <span className="text-[11px] text-slate-400 block">
                                    Giáo viên sẽ gửi kết quả bài làm chi tiết qua Zalo/SĐT này cho bạn.
                                </span>
                            </div>

                            <div className="space-y-1.5">
                                <label className="text-xs font-bold text-slate-700 block">
                                    Mục tiêu học tiếng Trung của bạn (Tùy chọn)
                                </label>
                                <input
                                    type="text"
                                    value={studentTarget}
                                    onChange={e => setStudentTarget(e.target.value)}
                                    placeholder="Ví dụ: Học giao tiếp đi làm công xưởng, luyện thi HSK 2 lấy bằng..."
                                    className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-white text-slate-900 text-sm placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-rose-500 transition"
                                />
                                <div className="flex flex-wrap gap-1.5 pt-1">
                                    {[
                                        'Người mới bắt đầu',
                                        'Giao tiếp công xưởng',
                                        'Luyện thi HSK 2',
                                        'Phát âm Pinyin chuẩn',
                                    ].map(chip => (
                                        <button
                                            key={chip}
                                            type="button"
                                            onClick={() => setStudentTarget(chip)}
                                            className="px-2.5 py-1 rounded-lg text-[11px] font-semibold bg-slate-100 hover:bg-slate-200 text-slate-600 transition cursor-pointer"
                                        >
                                            + {chip}
                                        </button>
                                    ))}
                                </div>
                            </div>

                            <button
                                type="submit"
                                className="w-full py-3.5 rounded-xl bg-rose-600 hover:bg-rose-700 text-white font-bold text-sm sm:text-base shadow-lg shadow-rose-600/25 transition cursor-pointer hover:scale-[1.01] active:scale-[0.99] flex items-center justify-center gap-2"
                            >
                                <span>🚀</span> Bắt Đầu Làm Bài Test Ngay
                            </button>
                        </form>

                        <div className="pt-2 text-center text-xs text-slate-400 border-t border-slate-100">
                            Cần hỗ trợ trực tiếp? Hotline / Zalo: <a href={`tel:${SITE_PHONE}`} className="text-rose-600 font-bold underline">{SITE_PHONE}</a>
                        </div>
                    </div>
                </div>
            )}

            {/* ========================================================
                TRƯỜNG HỢP 1: ĐÃ NỘP BÀI VÀ ĐANG XEM TRANG BÁO CÁO KẾT QUẢ
                ======================================================== */}
            {isStarted && isSubmitted && !isReviewing && (
                <div className="space-y-6 animate-fade-in">
                    {/* Hero Card Tổng Kết Điểm & Phân Hạng Trình Độ */}
                    <div className="card rounded-[1.75rem] sm:rounded-[2.5rem] p-5 sm:p-10 bg-white/95 backdrop-blur-xl border border-white/80 shadow-xl text-center space-y-4">
                        <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full text-xs font-black uppercase tracking-wider bg-emerald-100 text-emerald-800">
                            <span>✓</span> Đã Gửi Bài Thành Công Tới Giáo Viên
                        </div>

                        <div className="text-slate-800 text-sm sm:text-base font-bold">
                            Thí sinh: <span className="text-rose-600 font-black">{studentName}</span> ({studentPhone})
                        </div>

                        <div className="py-2">
                            <div className="text-5xl sm:text-7xl font-black text-rose-600 tracking-tight">
                                {correctCount} <span className="text-2xl sm:text-3xl font-extrabold text-slate-400">/ 20</span>
                            </div>
                            <p className="text-xs sm:text-sm text-slate-500 mt-1">
                                Tỷ lệ chính xác: <strong>{Math.round((correctCount / totalQuestions) * 100)}%</strong> • Hoàn thành trong <strong>{formatTimer(timeSpent)}</strong>
                            </p>
                        </div>

                        {/* Huy hiệu xếp lớp */}
                        <div className={`p-4 sm:p-6 rounded-2xl border ${resultTier.badgeColor} max-w-lg mx-auto text-left space-y-2`}>
                            <div className="flex items-center justify-between">
                                <span className="text-xs font-black uppercase tracking-wider">
                                    Xếp lớp đề xuất:
                                </span>
                                <span className="px-2.5 py-0.5 rounded-full text-xs font-black bg-white/80 shadow-2xs">
                                    {resultTier.level} ({resultTier.levelName})
                                </span>
                            </div>
                            <h3 className="text-lg sm:text-xl font-black text-slate-900">
                                {resultTier.title}
                            </h3>
                            <p className="text-xs sm:text-sm leading-relaxed text-slate-700">
                                {resultTier.description}
                            </p>
                        </div>

                        {/* Điểm số chi tiết theo 2 cấp độ HSK 1 và HSK 2 */}
                        <div className="grid grid-cols-2 gap-3 max-w-md mx-auto pt-2">
                            <div className="p-3.5 rounded-xl bg-emerald-50 border border-emerald-200 text-center">
                                <span className="text-[10px] sm:text-xs font-bold uppercase text-emerald-800 block">HSK 1 (Khởi Động)</span>
                                <span className="text-xl sm:text-3xl font-black text-emerald-700">{hsk1Correct}/15</span>
                            </div>
                            <div className="p-3.5 rounded-xl bg-amber-50 border border-amber-200 text-center">
                                <span className="text-[10px] sm:text-xs font-bold uppercase text-amber-800 block">HSK 2 (Thử Thách)</span>
                                <span className="text-xl sm:text-3xl font-black text-amber-700">{hsk2Correct}/5</span>
                            </div>
                        </div>

                        {/* Điểm mạnh & Điểm cần cải thiện */}
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-left max-w-2xl mx-auto pt-2 text-xs sm:text-sm">
                            <div className="p-3.5 sm:p-4 rounded-xl bg-slate-50 border border-slate-200">
                                <span className="font-extrabold text-emerald-700 flex items-center gap-1.5 mb-1.5">
                                    <span>✓</span> Điểm mạnh của bạn:
                                </span>
                                <ul className="list-disc list-inside space-y-1 text-slate-600 text-xs">
                                    {resultTier.strengths.map((s, idx) => (
                                        <li key={idx}>{s}</li>
                                    ))}
                                </ul>
                            </div>
                            <div className="p-3.5 sm:p-4 rounded-xl bg-slate-50 border border-slate-200">
                                <span className="font-extrabold text-amber-700 flex items-center gap-1.5 mb-1.5">
                                    <span>⚡</span> Trọng tâm cần bồi dưỡng:
                                </span>
                                <ul className="list-disc list-inside space-y-1 text-slate-600 text-xs">
                                    {resultTier.improvements.map((imp, idx) => (
                                        <li key={idx}>{imp}</li>
                                    ))}
                                </ul>
                            </div>
                        </div>

                        {/* Nút hành động chính: Zalo 1 chạm gửi kết quả cho Giáo viên */}
                        <div className="p-4 sm:p-6 rounded-2xl bg-gradient-to-r from-blue-50 to-indigo-50 border-2 border-blue-200 max-w-2xl mx-auto text-center space-y-3">
                            <div>
                                <span className="px-2.5 py-0.5 rounded-full text-[10px] font-black uppercase bg-blue-600 text-white shadow-2xs">
                                    Nhận Tư Vấn Xếp Lớp Ngay
                                </span>
                                <h4 className="text-base sm:text-lg font-black text-slate-900 mt-1">
                                    Gửi Kết Quả Cho Giáo Viên Qua Zalo
                                </h4>
                                <p className="text-xs text-slate-600">
                                    Giáo viên chuyên môn sẽ mở bài làm {correctCount}/20 câu của bạn và phân tích trực tiếp, tư vấn giáo trình phù hợp.
                                </p>
                            </div>
                            <a
                                href={zaloDirectLink}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-[#0068FF] hover:bg-[#0054cc] text-white font-bold text-sm shadow-md hover:scale-105 active:scale-95 transition"
                            >
                                <span>💬</span> Nhắn Zalo Nhận Nhận Xét Chi Tiết
                            </a>
                        </div>

                        {/* Nút hành động phụ */}
                        <div className="flex flex-wrap items-center justify-center gap-3 pt-3">
                            <button
                                type="button"
                                onClick={() => {
                                    setIsReviewing(true);
                                    setCurrentIndex(0);
                                    window.scrollTo({ top: 0, behavior: 'smooth' });
                                }}
                                className="px-4 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs sm:text-sm font-bold shadow-sm transition cursor-pointer flex items-center gap-1.5"
                            >
                                <span>🔍</span> Xem Lời Giải Chi Tiết Cả 20 Câu
                            </button>
                            <button
                                type="button"
                                onClick={handleRetakeTest}
                                className="px-4 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs sm:text-sm font-bold transition cursor-pointer flex items-center gap-1.5"
                            >
                                <span>🔄</span> Làm Lại Bài Test
                            </button>
                        </div>
                    </div>
                </div>
            )}

            {/* ========================================================
                TRƯỜNG HỢP 2: ĐANG LÀM BÀI TEST HOẶC ĐANG Ở CHẾ ĐỘ XEM LẠI LỜI GIẢI
                ======================================================== */}
            {isStarted && (!isSubmitted || isReviewing) && (
                <div className="space-y-4">
                    {/* Thanh tiến độ 20 câu & Cấp độ độ khó & Tên thí sinh */}
                    <div className="card p-3 sm:p-4 rounded-2xl bg-white/95 backdrop-blur-md border border-white/80 shadow-sm space-y-2.5">
                        <div className="flex items-center justify-between gap-2">
                            <div className="flex items-center gap-2">
                                <span className={`px-2.5 py-0.5 rounded-full text-[11px] sm:text-xs font-black border ${currentQuestion.levelBadgeColor}`}>
                                    {currentQuestion.levelLabel}
                                </span>
                                <span className="text-[11px] sm:text-xs text-slate-600 font-bold hidden sm:inline">
                                    👤 Thí sinh: <strong className="text-slate-900">{studentName}</strong>
                                </span>
                            </div>

                            <div className="flex items-center gap-1.5 sm:gap-2">
                                <button
                                    type="button"
                                    onClick={() => setShowPinyin(prev => !prev)}
                                    className={`px-2 py-1 rounded-lg text-[11px] font-bold border transition cursor-pointer ${
                                        showPinyin
                                            ? 'bg-rose-50 text-rose-700 border-rose-200'
                                            : 'bg-slate-100 text-slate-500 border-slate-200'
                                    }`}
                                    title="Bật/Tắt phiên âm Pinyin"
                                >
                                    Pinyin: {showPinyin ? 'BẬT' : 'TẮT'}
                                </button>

                                <button
                                    type="button"
                                    onClick={() => setShowQuestionDrawer(true)}
                                    className="px-2.5 py-1 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 text-[11px] font-bold border border-slate-200 transition cursor-pointer"
                                >
                                    Câu: #{currentIndex + 1}/{totalQuestions}
                                </button>
                            </div>
                        </div>

                        {/* Vạch tiến độ Gradient 20 câu */}
                        <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden flex">
                            <div
                                className="h-full bg-gradient-to-r from-emerald-500 via-emerald-400 to-amber-500 transition-all duration-300"
                                style={{ width: `${((currentIndex + 1) / totalQuestions) * 100}%` }}
                            />
                        </div>
                    </div>

                    {/* Banner thông báo chế độ xem lại */}
                    {isReviewing && (
                        <div className="p-3 rounded-xl bg-indigo-50 border border-indigo-200 flex items-center justify-between gap-2 text-xs text-indigo-900 font-bold">
                            <span>🔍 Bạn đang ở chế độ xem lại đáp án và lời giải chi tiết.</span>
                            <button
                                type="button"
                                onClick={() => setIsReviewing(false)}
                                className="px-3 py-1 rounded-lg bg-indigo-600 text-white font-bold hover:bg-indigo-700 transition"
                            >
                                Về Bảng Điểm
                            </button>
                        </div>
                    )}

                    {/* Thẻ câu hỏi trung tâm */}
                    <div className="card p-4 sm:p-7 rounded-[1.5rem] sm:rounded-[2rem] bg-white/95 backdrop-blur-xl border border-white/80 shadow-md space-y-4">
                        {/* Tiêu đề câu hỏi */}
                        <div className="space-y-3">
                            <div className="flex items-center justify-between">
                                <span className="text-xs font-extrabold text-slate-400 uppercase tracking-wider">
                                    Câu hỏi {currentIndex + 1} / {totalQuestions}
                                </span>
                                {currentQuestion.sentenceHanzi && (
                                    <button
                                        type="button"
                                        onClick={() => speakText(currentQuestion.sentenceHanzi || '')}
                                        className={`px-2.5 py-1 rounded-full text-xs font-bold border transition flex items-center gap-1 ${
                                            isSpeaking
                                                ? 'bg-rose-600 text-white border-rose-600 animate-pulse'
                                                : 'bg-slate-100 hover:bg-slate-200 text-slate-700 border-slate-200'
                                        }`}
                                        title="Nghe phát âm chuẩn tiếng Trung"
                                    >
                                        <span>🔊</span> {isSpeaking ? 'Đang đọc...' : 'Nghe phát âm'}
                                    </button>
                                )}
                            </div>

                            {/* Câu hỏi bằng Tiếng Việt to rõ ràng */}
                            <h2 className="text-lg sm:text-xl md:text-2xl font-extrabold text-slate-900 leading-snug">
                                {currentQuestion.questionPrompt}
                            </h2>

                            {/* Mẫu câu chữ Hán và Pinyin (nếu có) */}
                            {currentQuestion.sentenceHanzi && (
                                <div className="p-3.5 sm:p-5 rounded-2xl bg-indigo-50/70 border border-indigo-100/90 text-slate-900 space-y-1.5 my-2">
                                    <div className="text-2xl sm:text-3xl font-extrabold text-indigo-950 font-[family:var(--font-serif)] tracking-wide">
                                        {currentQuestion.sentenceHanzi}
                                    </div>
                                    {showPinyin && currentQuestion.sentencePinyin && (
                                        <div className="text-xs sm:text-sm text-indigo-700 font-mono">
                                            [{currentQuestion.sentencePinyin}]
                                        </div>
                                    )}
                                </div>
                            )}
                        </div>

                        {/* 4 Thẻ đáp án A, B, C, D */}
                        <div className="space-y-2.5 pt-2">
                            <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block">
                                Chọn 1 trong 4 đáp án đúng nhất:
                            </span>

                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 sm:gap-3">
                                {currentQuestion.options.map(option => {
                                    const isSelected = userAnswers[currentQuestion.id] === option.id;
                                    const isCorrect = option.id === currentQuestion.correctOption;

                                    let cardStyle = 'bg-white hover:bg-slate-50/80 border-slate-200 text-slate-800';

                                    if (isReviewing) {
                                        if (isCorrect) {
                                            cardStyle = 'bg-emerald-50 border-emerald-500 text-emerald-900 ring-2 ring-emerald-300';
                                        } else if (isSelected && !isCorrect) {
                                            cardStyle = 'bg-rose-50 border-rose-500 text-rose-900 ring-2 ring-rose-300';
                                        }
                                    } else if (isSelected) {
                                        cardStyle = 'bg-indigo-50 border-indigo-600 text-indigo-950 ring-2 ring-indigo-400 shadow-sm';
                                    }

                                    return (
                                        <button
                                            key={option.id}
                                            type="button"
                                            disabled={isReviewing}
                                            onClick={() => handleSelectOption(option.id)}
                                            className={`p-3 sm:p-4 rounded-xl sm:rounded-2xl border-2 transition-all text-left flex items-start gap-3 cursor-pointer touch-manipulation select-none active:scale-98 ${cardStyle}`}
                                        >
                                            {/* Huy hiệu chữ cái A, B, C, D */}
                                            <span className={`w-7 h-7 rounded-lg text-xs font-black flex items-center justify-center shrink-0 mt-0.5 ${
                                                isReviewing && isCorrect
                                                    ? 'bg-emerald-600 text-white'
                                                    : isReviewing && isSelected && !isCorrect
                                                    ? 'bg-rose-600 text-white'
                                                    : isSelected
                                                    ? 'bg-indigo-600 text-white'
                                                    : 'bg-slate-100 text-slate-600'
                                            }`}>
                                                {option.id}
                                            </span>

                                            <div className="flex-1 min-w-0">
                                                <div className={`leading-snug ${
                                                    option.pinyin
                                                        ? 'text-base sm:text-lg font-bold font-[family:var(--font-serif)] text-slate-900'
                                                        : 'text-sm sm:text-base font-semibold text-slate-800'
                                                }`}>
                                                    {option.text}
                                                </div>
                                                {showPinyin && option.pinyin && (
                                                    <div className="text-[11px] sm:text-xs text-indigo-700 font-mono mt-0.5">
                                                        [{option.pinyin}]
                                                    </div>
                                                )}
                                                {isReviewing && option.subtext && (
                                                    <div className="text-xs text-slate-600 mt-1 pt-1 border-t border-slate-100 leading-snug font-medium">
                                                        Nghĩa: {option.subtext}
                                                    </div>
                                                )}
                                            </div>

                                            {/* Icon trạng thái khi review */}
                                            {isReviewing && isCorrect && (
                                                <span className="text-emerald-600 font-black text-lg shrink-0">✓</span>
                                            )}
                                            {isReviewing && isSelected && !isCorrect && (
                                                <span className="text-rose-600 font-black text-lg shrink-0">✕</span>
                                            )}
                                        </button>
                                    );
                                })}
                            </div>
                        </div>

                        {/* Khối giải thích đáp án khi đang ở chế độ xem lại */}
                        {isReviewing && (
                            <div className="p-3.5 sm:p-5 rounded-2xl bg-amber-50/90 border border-amber-200 text-amber-950 space-y-1.5 animate-fade-in text-xs sm:text-sm">
                                <div className="flex items-center gap-1.5 font-black text-amber-900">
                                    <span>💡</span> Lời giải & Kiến thức trọng tâm:
                                </div>
                                <p className="leading-relaxed">
                                    {currentQuestion.explanation}
                                </p>
                            </div>
                        )}
                    </div>

                    {/* Thanh điều khiển chuyển câu & Nộp bài */}
                    <div className="flex items-center justify-between gap-2 pt-2">
                        <button
                            type="button"
                            disabled={currentIndex === 0}
                            onClick={handlePrev}
                            className="px-4 py-2.5 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 text-xs sm:text-sm font-bold disabled:opacity-30 cursor-pointer transition active:scale-95"
                        >
                            ← Câu trước
                        </button>

                        <div className="flex items-center gap-2">
                            {/* Nút danh sách câu */}
                            <button
                                type="button"
                                onClick={() => setShowQuestionDrawer(true)}
                                className="px-3 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold transition cursor-pointer"
                            >
                                📋 {answeredCount}/20 câu
                            </button>

                            {/* Nút nộp bài trực tiếp nếu đang làm */}
                            {!isSubmitted && (
                                <button
                                    type="button"
                                    onClick={() => setShowConfirmModal(true)}
                                    className="px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs sm:text-sm font-bold shadow-sm transition cursor-pointer active:scale-95"
                                >
                                    Nộp Bài
                                </button>
                            )}
                        </div>

                        {currentIndex < totalQuestions - 1 ? (
                            <button
                                type="button"
                                onClick={handleNext}
                                className="px-4 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs sm:text-sm font-bold shadow-sm cursor-pointer transition active:scale-95"
                            >
                                Câu tiếp →
                            </button>
                        ) : (
                            <button
                                type="button"
                                onClick={() => (isReviewing ? setIsReviewing(false) : setShowConfirmModal(true))}
                                className="px-5 py-2.5 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-xs sm:text-sm font-bold shadow-md cursor-pointer transition active:scale-95"
                            >
                                {isReviewing ? 'Hoàn Tất Xem Lại' : 'Hoàn Thành & Nộp Bài ✓'}
                            </button>
                        )}
                    </div>
                </div>
            )}

            {/* ========================================================
                MODAL XÁC NHẬN NỘP BÀI KHI CHƯA LÀM HẾT CÂU
                ======================================================== */}
            {showConfirmModal && (
                <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-center justify-center p-4 animate-fade-in">
                    <div className="card rounded-2xl p-5 sm:p-7 max-w-md w-full bg-white shadow-2xl text-center space-y-4">
                        <div className="text-4xl sm:text-5xl">📝</div>
                        <h3 className="text-lg sm:text-xl font-black text-slate-900">
                            Xác Nhận Nộp Bài Đánh Giá?
                        </h3>
                        <p className="text-xs sm:text-sm text-slate-600">
                            Thí sinh <strong>{studentName}</strong> đã hoàn thành <strong>{answeredCount} / {totalQuestions}</strong> câu hỏi.
                            {answeredCount < totalQuestions && (
                                <span className="text-amber-600 font-bold block mt-1">
                                    ⚠️ Vẫn còn {totalQuestions - answeredCount} câu chưa chọn đáp án!
                                </span>
                            )}
                        </p>
                        <p className="text-[11px] text-slate-400">
                            Khi nộp bài, hệ thống sẽ tự động gửi kết quả đến Giáo viên để lưu trữ hồ sơ học tập.
                        </p>
                        <div className="flex items-center justify-center gap-3 pt-2">
                            <button
                                type="button"
                                onClick={() => setShowConfirmModal(false)}
                                className="px-4 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs sm:text-sm font-bold transition cursor-pointer"
                            >
                                Tiếp tục làm bài
                            </button>
                            <button
                                type="button"
                                disabled={isSubmitting}
                                onClick={handleSubmitTest}
                                className="px-5 py-2.5 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-xs sm:text-sm font-bold shadow-md transition cursor-pointer disabled:opacity-50"
                            >
                                {isSubmitting ? 'Đang nộp...' : 'Đồng ý nộp bài'}
                            </button>
                        </div>
                    </div>
                </div>
            )}

            {/* ========================================================
                DRAWER / LƯỚI DANH SÁCH 20 CÂU ĐỂ NHẢY CÂU NHANH
                ======================================================== */}
            {showQuestionDrawer && (
                <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-center justify-center p-4 animate-fade-in">
                    <div className="card rounded-2xl p-5 sm:p-7 max-w-lg w-full bg-white shadow-2xl space-y-4">
                        <div className="flex items-center justify-between">
                            <h3 className="text-base sm:text-lg font-black text-slate-900">
                                Danh Sách 20 Câu Hỏi
                            </h3>
                            <button
                                type="button"
                                onClick={() => setShowQuestionDrawer(false)}
                                className="w-8 h-8 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 font-black text-sm flex items-center justify-center cursor-pointer"
                            >
                                ✕
                            </button>
                        </div>

                        {/* Chú thích màu */}
                        <div className="flex flex-wrap gap-2 text-[10px] text-slate-500 pb-1">
                            <span className="flex items-center gap-1">
                                <span className="w-3 h-3 rounded-full bg-emerald-500 inline-block" /> Câu 1-15: HSK 1 (Dễ)
                            </span>
                            <span className="flex items-center gap-1">
                                <span className="w-3 h-3 rounded-full bg-amber-500 inline-block" /> Câu 16-20: HSK 2 (Thử Thách)
                            </span>
                        </div>

                        {/* Lưới 20 nút câu */}
                        <div className="grid grid-cols-5 gap-2 sm:gap-2.5">
                            {PLACEMENT_QUESTIONS.map((q, idx) => {
                                const isAnswered = !!userAnswers[q.id];
                                const isCurrent = idx === currentIndex;
                                const isCorrect = userAnswers[q.id] === q.correctOption;

                                let btnStyle = 'bg-slate-100 text-slate-700 border-slate-200 hover:bg-slate-200';

                                if (isReviewing) {
                                    btnStyle = isCorrect
                                        ? 'bg-emerald-500 text-white border-emerald-600'
                                        : 'bg-rose-500 text-white border-rose-600';
                                } else if (isCurrent) {
                                    btnStyle = 'bg-indigo-600 text-white border-indigo-700 ring-2 ring-indigo-400';
                                } else if (isAnswered) {
                                    btnStyle = 'bg-indigo-100 text-indigo-900 border-indigo-300 font-extrabold';
                                }

                                return (
                                    <button
                                        key={q.id}
                                        type="button"
                                        onClick={() => {
                                            setCurrentIndex(idx);
                                            setShowQuestionDrawer(false);
                                        }}
                                        className={`p-2.5 rounded-xl border text-xs sm:text-sm font-bold transition cursor-pointer flex flex-col items-center justify-center ${btnStyle}`}
                                    >
                                        <span>#{idx + 1}</span>
                                        <span className="text-[9px] opacity-75">
                                            {isReviewing ? (isCorrect ? '✓' : '✕') : isAnswered ? 'Đã làm' : 'Chưa'}
                                        </span>
                                    </button>
                                );
                            })}
                        </div>

                        <div className="pt-2 text-center">
                            <button
                                type="button"
                                onClick={() => setShowQuestionDrawer(false)}
                                className="w-full py-2.5 rounded-xl bg-slate-900 text-white text-xs font-bold hover:bg-slate-800 transition"
                            >
                                Đóng
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
