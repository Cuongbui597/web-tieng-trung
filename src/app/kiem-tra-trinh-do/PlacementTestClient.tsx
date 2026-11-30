"use client";

import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import {
    PLACEMENT_QUESTIONS,
    PLACEMENT_TIERS,
    PlacementQuestion,
    PlacementResultTier,
} from './placementTestData';
import { SITE_PHONE } from '@/lib/constants';

export default function PlacementTestClient() {
    const [currentIndex, setCurrentIndex] = useState(0);
    const [userAnswers, setUserAnswers] = useState<Record<number, 'A' | 'B' | 'C' | 'D'>>({});
    const [isSubmitted, setIsSubmitted] = useState(false);
    const [showPinyin, setShowPinyin] = useState(true);
    const [showQuestionDrawer, setShowQuestionDrawer] = useState(false);
    const [isReviewing, setIsReviewing] = useState(false);
    const [showConfirmModal, setShowConfirmModal] = useState(false);
    const [timeSpent, setTimeSpent] = useState(0);

    // Lead capture form state
    const [leadName, setLeadName] = useState('');
    const [leadPhone, setLeadPhone] = useState('');
    const [leadNote, setLeadNote] = useState('');
    const [isSubmittingLead, setIsSubmittingLead] = useState(false);
    const [leadSubmitted, setLeadSubmitted] = useState(false);

    // Speech voice synthesis
    const [isSpeaking, setIsSpeaking] = useState(false);

    const timerRef = useRef<NodeJS.Timeout | null>(null);

    // Timer đếm thời gian làm bài
    useEffect(() => {
        if (!isSubmitted) {
            timerRef.current = setInterval(() => {
                setTimeSpent(prev => prev + 1);
            }, 1000);
        } else if (timerRef.current) {
            clearInterval(timerRef.current);
        }

        return () => {
            if (timerRef.current) clearInterval(timerRef.current);
        };
    }, [isSubmitted]);

    const formatTimer = (seconds: number) => {
        const m = Math.floor(seconds / 60);
        const s = seconds % 60;
        return `${m < 10 ? '0' : ''}${m}:${s < 10 ? '0' : ''}${s}`;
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

    // Nộp bài
    const handleSubmitTest = () => {
        setShowConfirmModal(false);
        setIsSubmitted(true);
        setIsReviewing(false);
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    // Làm lại bài test
    const handleRetakeTest = () => {
        setUserAnswers({});
        setCurrentIndex(0);
        setIsSubmitted(false);
        setIsReviewing(false);
        setTimeSpent(0);
        setLeadSubmitted(false);
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    // Tính điểm
    const calculateScore = () => {
        let correctCount = 0;
        let hsk1Correct = 0;
        let hsk2Correct = 0;
        let hsk3Correct = 0;

        PLACEMENT_QUESTIONS.forEach(q => {
            if (userAnswers[q.id] === q.correctOption) {
                correctCount++;
                if (q.level === 'hsk-1') hsk1Correct++;
                if (q.level === 'hsk-2') hsk2Correct++;
                if (q.level === 'hsk-3') hsk3Correct++;
            }
        });

        return { correctCount, hsk1Correct, hsk2Correct, hsk3Correct };
    };

    const { correctCount, hsk1Correct, hsk2Correct, hsk3Correct } = calculateScore();

    // Xác định phân hạng trình độ
    const getResultTier = (): PlacementResultTier => {
        if (correctCount <= 7) return PLACEMENT_TIERS[0];
        if (correctCount <= 14) return PLACEMENT_TIERS[1];
        return PLACEMENT_TIERS[2];
    };

    const resultTier = getResultTier();

    // Xử lý gửi thông tin nhận tư vấn lộ trình
    const handleSubmitLead = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!leadPhone.trim()) return;

        setIsSubmittingLead(true);
        try {
            // Gửi dữ liệu tới API contact nếu có
            await fetch('/api/contact', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    name: leadName || 'Học viên Test Đầu Vào',
                    phone: leadPhone,
                    message: `[KẾT QUẢ TEST ĐẦU VÀO]: ${correctCount}/20 câu. Trình độ xếp loại: ${resultTier.level} (${resultTier.levelName}). Ghi chú: ${leadNote}`,
                    type: 'placement_test',
                }),
            }).catch(() => null);

            setLeadSubmitted(true);
        } catch {
            setLeadSubmitted(true);
        } finally {
            setIsSubmittingLead(false);
        }
    };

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
                        20 câu trắc nghiệm chuẩn sư phạm (HSK 1 → 3)
                    </span>
                </div>

                <div className="flex items-center gap-2">
                    <div className="px-2.5 py-1 rounded-xl bg-indigo-50 border border-indigo-200 text-indigo-700 text-xs font-black flex items-center gap-1">
                        <span>⏱️</span>
                        <span>{formatTimer(timeSpent)}</span>
                    </div>
                </div>
            </div>

            {/* ========================================================
                TRƯỜNG HỢP 1: ĐÃ NỘP BÀI VÀ ĐANG XEM TRANG BÁO CÁO KẾT QUẢ
                ======================================================== */}
            {isSubmitted && !isReviewing && (
                <div className="space-y-6 animate-fade-in">
                    {/* Hero Card Tổng Kết Điểm & Phân Hạng Trình Độ */}
                    <div className="card rounded-[1.75rem] sm:rounded-[2.5rem] p-5 sm:p-10 bg-white/95 backdrop-blur-xl border border-white/80 shadow-xl text-center space-y-4">
                        <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full text-xs font-black uppercase tracking-wider bg-indigo-100 text-indigo-800">
                            <span>🏆</span> Báo Cáo Đánh Giá Trình Độ Đầu Vào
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

                        {/* Điểm số chi tiết theo 3 cấp độ */}
                        <div className="grid grid-cols-3 gap-2 sm:gap-4 max-w-lg mx-auto pt-2">
                            <div className="p-2.5 sm:p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-center">
                                <span className="text-[10px] sm:text-xs font-bold uppercase text-emerald-800 block">HSK 1 (Dễ)</span>
                                <span className="text-lg sm:text-2xl font-black text-emerald-700">{hsk1Correct}/7</span>
                            </div>
                            <div className="p-2.5 sm:p-3 rounded-xl bg-amber-50 border border-amber-200 text-center">
                                <span className="text-[10px] sm:text-xs font-bold uppercase text-amber-800 block">HSK 2 (Vận Dụng)</span>
                                <span className="text-lg sm:text-2xl font-black text-amber-700">{hsk2Correct}/7</span>
                            </div>
                            <div className="p-2.5 sm:p-3 rounded-xl bg-purple-50 border border-purple-200 text-center">
                                <span className="text-[10px] sm:text-xs font-bold uppercase text-purple-800 block">HSK 3 (Nâng Cao)</span>
                                <span className="text-lg sm:text-2xl font-black text-purple-700">{hsk3Correct}/6</span>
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

                        {/* Khóa học gợi ý tối ưu nhất */}
                        <div className="p-4 sm:p-6 rounded-2xl bg-gradient-to-r from-rose-50 to-indigo-50 border-2 border-rose-200 max-w-2xl mx-auto text-left flex flex-col sm:flex-row items-center justify-between gap-4">
                            <div className="space-y-1">
                                <span className="px-2 py-0.5 rounded-full text-[10px] font-black uppercase bg-rose-500 text-white shadow-2xs">
                                    {resultTier.recommendedCourse.badge}
                                </span>
                                <h4 className="text-base sm:text-lg font-black text-slate-900">
                                    {resultTier.recommendedCourse.title}
                                </h4>
                                <p className="text-xs text-slate-600 leading-snug">
                                    {resultTier.recommendedCourse.description}
                                </p>
                            </div>
                            <Link
                                href={resultTier.recommendedCourse.href}
                                className="px-5 py-2.5 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-xs sm:text-sm font-bold shadow-md hover:scale-105 active:scale-95 transition whitespace-nowrap shrink-0"
                            >
                                Xem Chi Tiết Khóa →
                            </Link>
                        </div>

                        {/* Biểu mẫu đăng ký tư vấn xếp lớp theo kết quả test */}
                        <div className="p-5 sm:p-8 rounded-2xl bg-slate-900 text-white max-w-2xl mx-auto text-left space-y-4">
                            <div>
                                <span className="text-xs font-bold text-amber-400 uppercase tracking-wider">
                                    Nhận Tư Vấn Xếp Lớp Cá Nhân Hóa
                                </span>
                                <h3 className="text-lg sm:text-xl font-black mt-0.5">
                                    Giữ Kết Quả & Nhận Lộ Trình Học Miễn Phí
                                </h3>
                                <p className="text-xs text-slate-300 mt-1">
                                    Giáo viên chuyên môn sẽ phân tích bài làm {correctCount}/20 câu của bạn và gọi điện tư vấn xếp lịch học, giáo trình phù hợp nhất.
                                </p>
                            </div>

                            {leadSubmitted ? (
                                <div className="p-4 rounded-xl bg-emerald-500/20 border border-emerald-400 text-emerald-300 text-xs sm:text-sm text-center font-bold animate-fade-in">
                                    🎉 Cảm ơn bạn! Trung tâm đã nhận được kết quả bài test {correctCount}/20 câu. Giáo viên sẽ liên hệ hỗ trợ bạn trong thời gian sớm nhất!
                                </div>
                            ) : (
                                <form onSubmit={handleSubmitLead} className="space-y-3">
                                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                                        <input
                                            type="text"
                                            value={leadName}
                                            onChange={e => setLeadName(e.target.value)}
                                            placeholder="Họ và tên của bạn..."
                                            className="px-3.5 py-2.5 rounded-xl bg-white/10 border border-white/20 text-white text-xs sm:text-sm placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-rose-400"
                                        />
                                        <input
                                            type="tel"
                                            required
                                            value={leadPhone}
                                            onChange={e => setLeadPhone(e.target.value)}
                                            placeholder="Số điện thoại / Zalo (*)"
                                            className="px-3.5 py-2.5 rounded-xl bg-white/10 border border-white/20 text-white text-xs sm:text-sm placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-rose-400"
                                        />
                                    </div>
                                    <input
                                        type="text"
                                        value={leadNote}
                                        onChange={e => setLeadNote(e.target.value)}
                                        placeholder="Mục tiêu của bạn (VD: Muốn học giao tiếp cấp tốc, thi HSK 3 đi làm...)"
                                        className="w-full px-3.5 py-2.5 rounded-xl bg-white/10 border border-white/20 text-white text-xs sm:text-sm placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-rose-400"
                                    />
                                    <button
                                        type="submit"
                                        disabled={isSubmittingLead}
                                        className="w-full py-3 rounded-xl bg-rose-600 hover:bg-rose-500 text-white text-xs sm:text-sm font-bold shadow-md cursor-pointer transition active:scale-98 disabled:opacity-50"
                                    >
                                        {isSubmittingLead ? 'Đang gửi...' : 'Gửi Kết Quả Nhận Tư Vấn Xếp Lớp'}
                                    </button>
                                </form>
                            )}

                            <div className="text-center pt-1 text-xs text-slate-400">
                                Hoặc gọi ngay Hotline: <a href={`tel:${SITE_PHONE}`} className="text-amber-300 font-bold underline">{SITE_PHONE}</a> (Tư vấn 08:00 - 21:00)
                            </div>
                        </div>

                        {/* Nút hành động phụ */}
                        <div className="flex flex-wrap items-center justify-center gap-3 pt-4">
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
            {(!isSubmitted || isReviewing) && (
                <div className="space-y-4">
                    {/* Thanh tiến độ 20 câu & Cấp độ độ khó */}
                    <div className="card p-3 sm:p-4 rounded-2xl bg-white/95 backdrop-blur-md border border-white/80 shadow-sm space-y-2.5">
                        <div className="flex items-center justify-between gap-2">
                            <div className="flex items-center gap-2">
                                <span className={`px-2.5 py-0.5 rounded-full text-[11px] sm:text-xs font-black border ${currentQuestion.levelBadgeColor}`}>
                                    {currentQuestion.levelLabel}
                                </span>
                                {isReviewing && (
                                    <span className="text-[11px] sm:text-xs text-slate-500 font-bold hidden sm:inline">
                                        Chủ đề: {currentQuestion.grammarTopic}
                                    </span>
                                )}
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
                                className="h-full bg-gradient-to-r from-emerald-500 via-amber-500 to-purple-600 transition-all duration-300"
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
                        <div className="space-y-2">
                            <div className="flex items-center justify-between">
                                <span className="text-xs font-extrabold text-slate-400 uppercase tracking-wider">
                                    Câu hỏi {currentIndex + 1} / {totalQuestions}
                                </span>
                                <button
                                    type="button"
                                    onClick={() => speakText(currentQuestion.passage ? `${currentQuestion.passage} ${currentQuestion.questionHanzi}` : currentQuestion.questionHanzi)}
                                    className={`px-2.5 py-1 rounded-full text-xs font-bold border transition flex items-center gap-1 ${
                                        isSpeaking
                                            ? 'bg-rose-600 text-white border-rose-600 animate-pulse'
                                            : 'bg-slate-100 hover:bg-slate-200 text-slate-700 border-slate-200'
                                    }`}
                                    title="Nghe phát âm chuẩn tiếng Trung"
                                >
                                    <span>🔊</span> {isSpeaking ? 'Đang đọc...' : 'Nghe câu hỏi'}
                                </button>
                            </div>

                            {/* Đoạn văn đọc hiểu nếu có (câu 20) */}
                            {currentQuestion.passage && (
                                <div className="p-3.5 sm:p-5 rounded-2xl bg-indigo-50/60 border border-indigo-100 text-slate-900 space-y-1.5 my-2">
                                    <span className="text-[10px] font-black uppercase text-indigo-700 tracking-wider block">
                                        📖 Đoạn văn đọc hiểu:
                                    </span>
                                    <p className="text-base sm:text-xl font-medium font-[family:var(--font-serif)] leading-relaxed">
                                        {currentQuestion.passage}
                                    </p>
                                    {showPinyin && currentQuestion.passagePinyin && (
                                        <p className="text-xs text-indigo-800/80 font-mono">
                                            {currentQuestion.passagePinyin}
                                        </p>
                                    )}
                                    {isReviewing && currentQuestion.passageTranslation && (
                                        <p className="text-xs text-slate-500 italic pt-1 border-t border-indigo-100/70">
                                            Dịch nghĩa: {currentQuestion.passageTranslation}
                                        </p>
                                    )}
                                </div>
                            )}

                            {/* Câu hỏi chữ Hán */}
                            <h2 className="text-xl sm:text-2xl md:text-3xl font-extrabold text-slate-900 font-[family:var(--font-serif)] tracking-wide leading-snug">
                                {currentQuestion.questionHanzi}
                            </h2>

                            {/* Pinyin câu hỏi */}
                            {showPinyin && (
                                <p className="text-xs sm:text-sm font-medium text-slate-500 font-mono tracking-wide">
                                    [{currentQuestion.questionPinyin}]
                                </p>
                            )}

                            {/* Gợi ý tiếng Việt */}
                            {isReviewing && currentQuestion.questionVietnameseHint && (
                                <p className="text-xs sm:text-sm text-slate-600 bg-slate-50 p-2.5 rounded-xl border border-slate-100">
                                    💡 Dịch nghĩa câu hỏi: <em>{currentQuestion.questionVietnameseHint}</em>
                                </p>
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
                                                <div className="text-base sm:text-lg font-bold font-[family:var(--font-serif)] text-slate-900 leading-snug">
                                                    {option.hanzi}
                                                </div>
                                                {showPinyin && option.pinyin && (
                                                    <div className="text-[11px] sm:text-xs text-slate-500 font-mono">
                                                        [{option.pinyin}]
                                                    </div>
                                                )}
                                                {isReviewing && (
                                                    <div className="text-xs text-slate-600 mt-1 pt-1 border-t border-slate-100 leading-snug font-medium">
                                                        Nghĩa: {option.vietnamese}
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
                            Bạn đã hoàn thành <strong>{answeredCount} / {totalQuestions}</strong> câu hỏi.
                            {answeredCount < totalQuestions && (
                                <span className="text-amber-600 font-bold block mt-1">
                                    ⚠️ Vẫn còn {totalQuestions - answeredCount} câu chưa chọn đáp án!
                                </span>
                            )}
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
                                onClick={handleSubmitTest}
                                className="px-5 py-2.5 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-xs sm:text-sm font-bold shadow-md transition cursor-pointer"
                            >
                                Đồng ý nộp bài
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
                                <span className="w-3 h-3 rounded-full bg-emerald-500 inline-block" /> Câu 1-7: HSK 1
                            </span>
                            <span className="flex items-center gap-1">
                                <span className="w-3 h-3 rounded-full bg-amber-500 inline-block" /> Câu 8-14: HSK 2
                            </span>
                            <span className="flex items-center gap-1">
                                <span className="w-3 h-3 rounded-full bg-purple-500 inline-block" /> Câu 15-20: HSK 3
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
