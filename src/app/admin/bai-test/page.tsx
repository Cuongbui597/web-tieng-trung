"use client";

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { PlacementSubmission } from '@/lib/placementSubmissions';

export default function AdminPlacementSubmissionsPage() {
    const [submissions, setSubmissions] = useState<PlacementSubmission[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState('');
    const [searchTerm, setSearchTerm] = useState('');
    const [statusFilter, setStatusFilter] = useState<'all' | 'new' | 'contacted' | 'enrolled'>('all');
    const [levelFilter, setLevelFilter] = useState<'all' | 'HSK 1' | 'HSK 2' | 'HSK 2+'>('all');
    const [selectedSubmission, setSelectedSubmission] = useState<PlacementSubmission | null>(null);
    const [isUpdatingStatus, setIsUpdatingStatus] = useState<string | null>(null);

    // Tải dữ liệu từ API và kết hợp với dữ liệu bài thi cục bộ
    const fetchSubmissions = async () => {
        setIsLoading(true);
        setError('');
        try {
            let serverList: PlacementSubmission[] = [];
            try {
                const res = await fetch('/api/admin/placement-submissions', { cache: 'no-store' });
                const data = await res.json();
                if (data.ok) {
                    serverList = data.submissions || [];
                }
            } catch (apiErr) {
                console.warn('API fetch error, falling back to local cache:', apiErr);
            }

            // Đồng bộ thêm các bài thi từ localStorage nếu có
            let localList: PlacementSubmission[] = [];
            try {
                if (typeof window !== 'undefined') {
                    localList = JSON.parse(localStorage.getItem('hsk_placement_submissions') || '[]');
                }
            } catch {
                localList = [];
            }

            // Gộp danh sách, loại bỏ trùng ID và trùng SĐT
            const serverIds = new Set(serverList.map(s => s.id));
            const serverPhones = new Set(serverList.map(s => s.studentPhone));
            const merged = [...serverList];

            for (const item of localList) {
                if (!serverIds.has(item.id) && !serverPhones.has(item.studentPhone)) {
                    merged.push(item);
                    serverIds.add(item.id);
                    // Tự động đẩy lên server để đồng bộ
                    fetch('/api/placement-test/submit', {
                        method: 'POST',
                        headers: { 'Content-Type': 'application/json' },
                        body: JSON.stringify(item),
                    }).catch(() => null);
                }
            }

            setSubmissions(merged.sort((a, b) => new Date(b.submittedAt).getTime() - new Date(a.submittedAt).getTime()));
        } catch {
            setError('Lỗi kết nối khi tải bài thi');
        } finally {
            setIsLoading(false);
        }
    };

    useEffect(() => {
        fetchSubmissions();
    }, []);

    // Cập nhật trạng thái
    const handleUpdateStatus = async (id: string, newStatus: 'new' | 'contacted' | 'enrolled') => {
        setIsUpdatingStatus(id);
        try {
            const res = await fetch('/api/admin/placement-submissions', {
                method: 'PATCH',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ id, status: newStatus }),
            });
            const data = await res.json();
            if (data.ok) {
                setSubmissions(prev =>
                    prev.map(s => (s.id === id ? { ...s, status: newStatus } : s))
                );
                if (selectedSubmission && selectedSubmission.id === id) {
                    setSelectedSubmission(prev => (prev ? { ...prev, status: newStatus } : null));
                }
            } else {
                alert(data.error || 'Cập nhật thất bại');
            }
        } catch {
            alert('Lỗi kết nối khi cập nhật trạng thái');
        } finally {
            setIsUpdatingStatus(null);
        }
    };

    // Xóa bài thi
    const handleDeleteSubmission = async (id: string, name: string) => {
        if (!confirm(`Bạn có chắc chắn muốn xóa bài thi của học viên "${name}" không?`)) {
            return;
        }

        // Xóa khỏi localStorage nếu có
        try {
            if (typeof window !== 'undefined') {
                const local = JSON.parse(localStorage.getItem('hsk_placement_submissions') || '[]');
                const filtered = local.filter((s: any) => s.id !== id);
                localStorage.setItem('hsk_placement_submissions', JSON.stringify(filtered));
            }
        } catch {
            // ignore
        }

        try {
            const res = await fetch(`/api/admin/placement-submissions?id=${encodeURIComponent(id)}`, {
                method: 'DELETE',
            });
            const data = await res.json();
            if (data.ok) {
                setSubmissions(prev => prev.filter(s => s.id !== id));
                if (selectedSubmission?.id === id) {
                    setSelectedSubmission(null);
                }
            } else {
                alert(data.error || 'Xóa bài thi thất bại');
            }
        } catch {
            alert('Lỗi kết nối khi xóa bài thi');
        }
    };

    // Format thời gian
    const formatDateTime = (isoString: string) => {
        try {
            const date = new Date(isoString);
            return date.toLocaleString('vi-VN', {
                hour: '2-digit',
                minute: '2-digit',
                day: '2-digit',
                month: '2-digit',
                year: 'numeric',
            });
        } catch {
            return isoString;
        }
    };

    const formatDuration = (seconds: number) => {
        const m = Math.floor(seconds / 60);
        const s = seconds % 60;
        return `${m}p ${s < 10 ? '0' : ''}${s}s`;
    };

    // Lọc dữ liệu
    const filteredSubmissions = submissions.filter(item => {
        const matchSearch =
            item.studentName.toLowerCase().includes(searchTerm.toLowerCase()) ||
            item.studentPhone.includes(searchTerm);
        const matchStatus = statusFilter === 'all' || item.status === statusFilter;
        const matchLevel = levelFilter === 'all' || item.levelTier === levelFilter;
        return matchSearch && matchStatus && matchLevel;
    });

    // Thống kê số liệu
    const totalCount = submissions.length;
    const newCount = submissions.filter(s => s.status === 'new').length;
    const contactedCount = submissions.filter(s => s.status === 'contacted').length;
    const avgScore = totalCount > 0
        ? (submissions.reduce((acc, s) => acc + s.score, 0) / totalCount).toFixed(1)
        : '0';

    return (
        <div className="space-y-6">
            {/* Header trang quản trị bài thi */}
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <div>
                    <h1 className="text-2xl font-black text-slate-900 flex items-center gap-2">
                        <span>📋</span> Quản Lý Bài Test Đầu Vào Học Viên
                    </h1>
                    <p className="text-xs sm:text-sm text-slate-500 mt-1">
                        Theo dõi kết quả làm bài trắc nghiệm HSK 1 - 2, chấm điểm chi tiết và quản lý thông tin liên hệ.
                    </p>
                </div>

                <div className="flex items-center gap-2">
                    <button
                        type="button"
                        onClick={fetchSubmissions}
                        disabled={isLoading}
                        className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold transition cursor-pointer disabled:opacity-50"
                    >
                        <span className={isLoading ? 'animate-spin' : ''}>🔄</span>
                        {isLoading ? 'Đang tải...' : 'Làm mới'}
                    </button>
                    <Link
                        href="/kiem-tra-trinh-do"
                        target="_blank"
                        className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-xs font-bold transition shadow-xs"
                    >
                        <span>📝</span> Xem Trang Test ↗
                    </Link>
                </div>
            </div>

            {/* Thẻ thống kê KPI */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
                <div className="p-4 rounded-2xl bg-white border border-slate-200 shadow-xs">
                    <div className="flex items-center justify-between text-slate-400 text-xs font-bold uppercase">
                        <span>Tổng bài nộp</span>
                        <span>📊</span>
                    </div>
                    <div className="text-2xl sm:text-3xl font-black text-slate-900 mt-1">
                        {totalCount}
                    </div>
                    <span className="text-[11px] text-slate-500 mt-0.5 block">Hồ sơ thi đã ghi nhận</span>
                </div>

                <div className="p-4 rounded-2xl bg-amber-50/60 border border-amber-200 shadow-xs">
                    <div className="flex items-center justify-between text-amber-700 text-xs font-bold uppercase">
                        <span>Chưa liên hệ</span>
                        <span>⏳</span>
                    </div>
                    <div className="text-2xl sm:text-3xl font-black text-amber-600 mt-1">
                        {newCount}
                    </div>
                    <span className="text-[11px] text-amber-700/80 mt-0.5 block">Cần giáo viên tư vấn</span>
                </div>

                <div className="p-4 rounded-2xl bg-blue-50/60 border border-blue-200 shadow-xs">
                    <div className="flex items-center justify-between text-blue-700 text-xs font-bold uppercase">
                        <span>Đã liên hệ</span>
                        <span>📞</span>
                    </div>
                    <div className="text-2xl sm:text-3xl font-black text-blue-600 mt-1">
                        {contactedCount}
                    </div>
                    <span className="text-[11px] text-blue-700/80 mt-0.5 block">Đã gọi / nhắn Zalo</span>
                </div>

                <div className="p-4 rounded-2xl bg-emerald-50/60 border border-emerald-200 shadow-xs">
                    <div className="flex items-center justify-between text-emerald-700 text-xs font-bold uppercase">
                        <span>Điểm trung bình</span>
                        <span>🎯</span>
                    </div>
                    <div className="text-2xl sm:text-3xl font-black text-emerald-600 mt-1">
                        {avgScore} <span className="text-sm font-semibold text-slate-400">/ 20</span>
                    </div>
                    <span className="text-[11px] text-emerald-700/80 mt-0.5 block">Toàn bộ học viên</span>
                </div>
            </div>

            {/* Thanh tìm kiếm và bộ lọc */}
            <div className="p-4 rounded-2xl bg-white border border-slate-200 shadow-xs space-y-3">
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    <div className="sm:col-span-1">
                        <input
                            type="text"
                            value={searchTerm}
                            onChange={e => setSearchTerm(e.target.value)}
                            placeholder="🔍 Tìm theo tên hoặc SĐT..."
                            className="w-full px-3.5 py-2 rounded-xl border border-slate-200 text-xs sm:text-sm bg-slate-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-rose-500 transition"
                        />
                    </div>

                    <div className="flex items-center gap-2">
                        <span className="text-xs font-bold text-slate-500 whitespace-nowrap">Trạng thái:</span>
                        <select
                            value={statusFilter}
                            onChange={e => setStatusFilter(e.target.value as any)}
                            className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs sm:text-sm bg-slate-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-rose-500 transition"
                        >
                            <option value="all">Tất cả ({totalCount})</option>
                            <option value="new">Chưa liên hệ ({newCount})</option>
                            <option value="contacted">Đã liên hệ ({contactedCount})</option>
                            <option value="enrolled">Đã chốt học</option>
                        </select>
                    </div>

                    <div className="flex items-center gap-2">
                        <span className="text-xs font-bold text-slate-500 whitespace-nowrap">Xếp lớp:</span>
                        <select
                            value={levelFilter}
                            onChange={e => setLevelFilter(e.target.value as any)}
                            className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs sm:text-sm bg-slate-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-rose-500 transition"
                        >
                            <option value="all">Tất cả cấp độ</option>
                            <option value="HSK 1">HSK 1 (0 - 7 câu)</option>
                            <option value="HSK 2">HSK 2 (8 - 14 câu)</option>
                            <option value="HSK 2+">HSK 2+ (15 - 20 câu)</option>
                        </select>
                    </div>
                </div>
            </div>

            {/* Bảng danh sách bài thi */}
            {isLoading && submissions.length === 0 ? (
                <div className="p-12 text-center bg-white rounded-2xl border border-slate-200">
                    <span className="text-3xl animate-spin inline-block">⏳</span>
                    <p className="text-sm font-bold text-slate-600 mt-2">Đang tải danh sách bài thi...</p>
                </div>
            ) : error ? (
                <div className="p-6 text-center bg-rose-50 rounded-2xl border border-rose-200 text-rose-700 text-sm font-bold">
                    ⚠️ {error}
                </div>
            ) : filteredSubmissions.length === 0 ? (
                <div className="p-12 text-center bg-white rounded-2xl border border-slate-200 text-slate-500 space-y-2">
                    <span className="text-4xl">📭</span>
                    <h3 className="text-base font-bold text-slate-800">Chưa có bài thi nào</h3>
                    <p className="text-xs text-slate-500 max-w-sm mx-auto">
                        {searchTerm || statusFilter !== 'all' || levelFilter !== 'all'
                            ? 'Không tìm thấy bài thi phù hợp với bộ lọc hiện tại.'
                            : 'Khi học viên làm bài test tại trang /kiem-tra-trinh-do, bài nộp sẽ tự động hiển thị tại đây.'}
                    </p>
                </div>
            ) : (
                <div className="bg-white rounded-2xl border border-slate-200 shadow-xs overflow-hidden">
                    <div className="overflow-x-auto">
                        <table className="w-full text-left text-xs sm:text-sm">
                            <thead className="bg-slate-50 border-b border-slate-200 text-slate-500 uppercase text-[11px] font-black tracking-wider">
                                <tr>
                                    <th className="py-3.5 px-4">Thời gian</th>
                                    <th className="py-3.5 px-4">Thí sinh & SĐT</th>
                                    <th className="py-3.5 px-4">Kết quả</th>
                                    <th className="py-3.5 px-4">Xếp lớp</th>
                                    <th className="py-3.5 px-4">Thời gian làm</th>
                                    <th className="py-3.5 px-4">Trạng thái</th>
                                    <th className="py-3.5 px-4 text-right">Thao tác</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-100 font-medium text-slate-700">
                                {filteredSubmissions.map(item => {
                                    let badgeColor = 'bg-emerald-100 text-emerald-800 border-emerald-300';
                                    if (item.levelTier === 'HSK 2') {
                                        badgeColor = 'bg-amber-100 text-amber-800 border-amber-300';
                                    } else if (item.levelTier === 'HSK 2+') {
                                        badgeColor = 'bg-purple-100 text-purple-800 border-purple-300';
                                    }

                                    return (
                                        <tr key={item.id} className="hover:bg-slate-50/80 transition">
                                            <td className="py-3.5 px-4 text-slate-500 whitespace-nowrap text-xs">
                                                {formatDateTime(item.submittedAt)}
                                            </td>

                                            <td className="py-3.5 px-4">
                                                <div className="font-bold text-slate-900 text-sm">
                                                    {item.studentName}
                                                </div>
                                                <div className="text-xs text-slate-500 font-mono">
                                                    {item.studentPhone}
                                                </div>
                                                {item.targetNote && (
                                                    <div className="text-[11px] text-slate-400 truncate max-w-xs" title={item.targetNote}>
                                                        🎯 {item.targetNote}
                                                    </div>
                                                )}
                                            </td>

                                            <td className="py-3.5 px-4 whitespace-nowrap">
                                                <span className="text-base font-black text-rose-600">
                                                    {item.score}
                                                </span>
                                                <span className="text-xs text-slate-400 font-bold"> / 20</span>
                                                <div className="text-[10px] text-slate-400">
                                                    (H1: {item.hsk1Score}/15 • H2: {item.hsk2Score}/5)
                                                </div>
                                            </td>

                                            <td className="py-3.5 px-4 whitespace-nowrap">
                                                <span className={`px-2.5 py-1 rounded-full text-xs font-black border ${badgeColor}`}>
                                                    {item.levelTier}
                                                </span>
                                            </td>

                                            <td className="py-3.5 px-4 text-xs text-slate-600 whitespace-nowrap">
                                                ⏱️ {formatDuration(item.timeSpentSeconds)}
                                            </td>

                                            <td className="py-3.5 px-4 whitespace-nowrap">
                                                <select
                                                    value={item.status}
                                                    disabled={isUpdatingStatus === item.id}
                                                    onChange={e => handleUpdateStatus(item.id, e.target.value as any)}
                                                    className={`px-2.5 py-1 rounded-xl text-xs font-bold border cursor-pointer transition ${
                                                        item.status === 'new'
                                                            ? 'bg-amber-50 text-amber-800 border-amber-300'
                                                            : item.status === 'contacted'
                                                            ? 'bg-blue-50 text-blue-800 border-blue-300'
                                                            : 'bg-emerald-50 text-emerald-800 border-emerald-300'
                                                    }`}
                                                >
                                                    <option value="new">⏳ Chưa liên hệ</option>
                                                    <option value="contacted">📞 Đã liên hệ</option>
                                                    <option value="enrolled">🎉 Đã chốt học</option>
                                                </select>
                                            </td>

                                            <td className="py-3.5 px-4 text-right whitespace-nowrap">
                                                <div className="inline-flex items-center gap-1.5">
                                                    <button
                                                        type="button"
                                                        onClick={() => setSelectedSubmission(item)}
                                                        className="px-2.5 py-1.5 rounded-lg bg-indigo-50 hover:bg-indigo-100 text-indigo-700 text-xs font-bold transition cursor-pointer"
                                                        title="Xem chi tiết 20 câu làm của học viên"
                                                    >
                                                        🔍 Soi bài
                                                    </button>

                                                    <a
                                                        href={`https://zalo.me/${item.studentPhone}`}
                                                        target="_blank"
                                                        rel="noopener noreferrer"
                                                        className="px-2 py-1.5 rounded-lg bg-blue-50 hover:bg-blue-100 text-blue-700 text-xs font-bold transition"
                                                        title="Nhắn tin Zalo"
                                                    >
                                                        💬 Zalo
                                                    </a>

                                                    <a
                                                        href={`tel:${item.studentPhone}`}
                                                        className="px-2 py-1.5 rounded-lg bg-emerald-50 hover:bg-emerald-100 text-emerald-700 text-xs font-bold transition"
                                                        title="Gọi điện thoại"
                                                    >
                                                        📞 Gọi
                                                    </a>

                                                    <button
                                                        type="button"
                                                        onClick={() => handleDeleteSubmission(item.id, item.studentName)}
                                                        className="px-2 py-1.5 rounded-lg hover:bg-rose-50 text-slate-400 hover:text-rose-600 text-xs font-bold transition cursor-pointer"
                                                        title="Xóa bài thi"
                                                    >
                                                        🗑️
                                                    </button>
                                                </div>
                                            </td>
                                        </tr>
                                    );
                                })}
                            </tbody>
                        </table>
                    </div>
                </div>
            )}

            {/* ========================================================
                MODAL CHI TIẾT BÀI LÀM: SOI TỪNG CÂU HỌC VIÊN LÀM
                ======================================================== */}
            {selectedSubmission && (
                <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-3 sm:p-5 animate-fade-in overflow-y-auto">
                    <div className="card rounded-[1.75rem] max-w-3xl w-full bg-white shadow-2xl space-y-4 my-8 p-5 sm:p-7 max-h-[90vh] flex flex-col">
                        {/* Header Modal */}
                        <div className="flex items-start justify-between pb-3 border-b border-slate-200 shrink-0">
                            <div>
                                <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-black uppercase bg-indigo-100 text-indigo-800">
                                    <span>🔍</span> Bảng Chấm Chi Tiết Bài Làm
                                </div>
                                <h3 className="text-lg sm:text-xl font-black text-slate-900 mt-1">
                                    {selectedSubmission.studentName}
                                </h3>
                                <p className="text-xs text-slate-500">
                                    SĐT / Zalo: <strong className="text-slate-800 font-mono">{selectedSubmission.studentPhone}</strong> • Nộp lúc: {formatDateTime(selectedSubmission.submittedAt)}
                                </p>
                            </div>

                            <button
                                type="button"
                                onClick={() => setSelectedSubmission(null)}
                                className="w-8 h-8 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-black text-sm flex items-center justify-center cursor-pointer transition"
                            >
                                ✕
                            </button>
                        </div>

                        {/* Điểm số & Xếp loại tóm tắt */}
                        <div className="grid grid-cols-3 gap-2.5 p-3 rounded-xl bg-slate-50 border border-slate-200 text-center shrink-0">
                            <div>
                                <span className="text-[10px] uppercase font-bold text-slate-400 block">Tổng điểm</span>
                                <span className="text-xl sm:text-2xl font-black text-rose-600">
                                    {selectedSubmission.score} / {selectedSubmission.totalQuestions}
                                </span>
                            </div>
                            <div className="border-x border-slate-200">
                                <span className="text-[10px] uppercase font-bold text-slate-400 block">Xếp lớp</span>
                                <span className="text-sm sm:text-base font-black text-indigo-700">
                                    {selectedSubmission.levelTier}
                                </span>
                            </div>
                            <div>
                                <span className="text-[10px] uppercase font-bold text-slate-400 block">Thời gian làm</span>
                                <span className="text-sm sm:text-base font-black text-slate-700">
                                    {formatDuration(selectedSubmission.timeSpentSeconds)}
                                </span>
                            </div>
                        </div>

                        {/* Danh sách 20 câu hỏi cuộn được */}
                        <div className="flex-1 overflow-y-auto space-y-3 pr-1">
                            <span className="text-xs font-bold text-slate-500 uppercase tracking-wider block">
                                Chi tiết toàn bộ 20 câu làm bài:
                            </span>

                            {selectedSubmission.answers && selectedSubmission.answers.length > 0 ? (
                                selectedSubmission.answers.map((ans, idx) => {
                                    const isCorrect = ans.isCorrect;

                                    return (
                                        <div
                                            key={ans.questionId || idx}
                                            className={`p-3.5 rounded-xl border text-xs sm:text-sm space-y-1.5 transition ${
                                                isCorrect
                                                    ? 'bg-emerald-50/50 border-emerald-200 text-emerald-950'
                                                    : 'bg-rose-50/60 border-rose-200 text-rose-950'
                                            }`}
                                        >
                                            <div className="flex items-center justify-between gap-2">
                                                <span className="font-black text-xs">
                                                    Câu #{idx + 1}
                                                    {ans.topic && (
                                                        <span className="font-normal text-slate-500 ml-1.5 text-[11px]">
                                                            ({ans.topic})
                                                        </span>
                                                    )}
                                                </span>
                                                <span className={`px-2 py-0.5 rounded-md text-[11px] font-black ${
                                                    isCorrect
                                                        ? 'bg-emerald-600 text-white'
                                                        : 'bg-rose-600 text-white'
                                                }`}>
                                                    {isCorrect ? '✓ Đúng' : '✕ Sai'}
                                                </span>
                                            </div>

                                            <p className="font-bold text-slate-900 leading-snug">
                                                {ans.questionPrompt}
                                            </p>

                                            {ans.sentenceHanzi && (
                                                <p className="font-bold text-indigo-950 font-[family:var(--font-serif)] text-base">
                                                    {ans.sentenceHanzi}
                                                </p>
                                            )}

                                            <div className="flex flex-wrap items-center gap-3 pt-1 text-xs font-medium">
                                                <div>
                                                    Học sinh chọn:{' '}
                                                    <strong className={`font-black ${isCorrect ? 'text-emerald-700' : 'text-rose-700 underline'}`}>
                                                        {ans.studentAnswer}
                                                    </strong>
                                                </div>
                                                {!isCorrect && (
                                                    <div className="text-emerald-700 font-bold">
                                                        Đáp án chuẩn: <strong className="font-black">{ans.correctAnswer}</strong>
                                                    </div>
                                                )}
                                            </div>
                                        </div>
                                    );
                                })
                            ) : (
                                <p className="text-xs text-slate-400 italic">
                                    Không có dữ liệu chi tiết từng câu cho bài làm này.
                                </p>
                            )}
                        </div>

                        {/* Footer Modal: Nút hành động */}
                        <div className="pt-3 border-t border-slate-200 flex flex-wrap items-center justify-between gap-2 shrink-0">
                            <div className="flex items-center gap-2">
                                <a
                                    href={`https://zalo.me/${selectedSubmission.studentPhone}`}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold transition flex items-center gap-1.5"
                                >
                                    <span>💬</span> Nhắn Zalo Cho Học Viên
                                </a>
                                <a
                                    href={`tel:${selectedSubmission.studentPhone}`}
                                    className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold transition flex items-center gap-1.5"
                                >
                                    <span>📞</span> Gọi Điện Tư Vấn
                                </a>
                            </div>

                            <button
                                type="button"
                                onClick={() => setSelectedSubmission(null)}
                                className="px-4 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold transition cursor-pointer"
                            >
                                Đóng lại
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
