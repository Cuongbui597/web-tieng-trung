import Link from 'next/link';
import { Metadata } from 'next';
import { SITE_URL } from '@/lib/constants';
import { getBreadcrumbSchema, getFAQSchema, getOfferCatalogSchema, toJsonLd } from '@/lib/schema';
import PricingExplorer, { PricePlan } from './PricingExplorer';
import CourseFaqAccordion from '@/app/(courses)/khoa-hoc/[cap-do]/CourseFaqAccordion';

export const metadata: Metadata = {
    title: 'Bảng Học Phí & Ưu Đãi Khóa Học Tiếng Trung',
    description:
        'Bảng học phí minh bạch các khóa học tiếng Trung HSK 1, HSK 2, HSK 3, Giao tiếp công xưởng và Giao tiếp công ty tại Đà Nẵng. Trọn gói giáo trình, không phụ phí.',
    keywords: [
        'học phí tiếng trung đà nẵng',
        'bảng giá khóa học hsk 1 2 3',
        'học phí tiếng trung công xưởng',
        'ưu đãi sinh viên học tiếng trung',
    ],
    alternates: {
        canonical: `${SITE_URL}/hoc-phi`,
    },
    openGraph: {
        title: 'Bảng Học Phí & Ưu Đãi Khóa Học Tiếng Trung – HSK Việt',
        description:
            'Học phí trọn gói chỉ từ 1.600.000đ/khóa, tặng giáo trình và ưu đãi giảm tới 15% cho học sinh – sinh viên.',
        url: `${SITE_URL}/hoc-phi`,
        type: 'website',
        images: [{ url: `${SITE_URL}/og-image.png`, width: 1200, height: 630, alt: 'Bảng Học Phí Tiếng Trung HSK Việt' }],
    },
};

const PRICE_PLANS: PricePlan[] = [
    {
        slug: 'hsk-1',
        name: 'HSK 1 – Sơ Cấp',
        hanzi: '初级班',
        category: 'hsk',
        levelTag: 'Trình độ A1 · Từ số 0',
        basePrice: 1600000,
        unit: 'khóa 2 tháng',
        sessions: 24,
        duration: '90 phút/buổi',
        topBar: 'from-rose-600 via-red-500 to-orange-500',
        features: [
            '150+ từ vựng cốt lõi & phát âm chuẩn Pinyin',
            'Giáo trình HSK 1 chuẩn + New HSK Course 1 (15 bài)',
            'Sĩ số lớp nhỏ: 6 – 8 học viên, kèm sát từng người',
            'Sửa phát âm trực tiếp từng buổi học',
            'Miễn phí kho Game từ vựng & Luyện nói Shadowing',
            'Cam kết đầu ra HSK 1 đạt điểm cao',
        ],
        href: '/khoa-hoc/hsk-1',
    },
    {
        slug: 'hsk-2',
        name: 'HSK 2 – Cơ Bản',
        hanzi: '基础班',
        category: 'hsk',
        levelTag: 'Trình độ A2 · Mở rộng',
        basePrice: 1900000,
        unit: 'khóa 2.5 tháng',
        sessions: 30,
        duration: '90 phút/buổi',
        topBar: 'from-emerald-600 via-teal-500 to-cyan-500',
        features: [
            '300+ từ vựng & cấu trúc ngữ pháp câu phức',
            'Phản xạ giao tiếp tự nhiên các tình huống đời thường',
            'Rèn kỹ năng nghe hiểu tốc độ chuẩn người bản xứ',
            'Thi thử mô phỏng kỳ thi thật trên máy tính',
            'Học lại miễn phí nếu chưa đạt chứng chỉ',
            'Hỗ trợ giải đáp thắc mắc 24/7 qua Zalo nhóm lớp',
        ],
        highlight: true,
        href: '/khoa-hoc/hsk-2',
    },
    {
        slug: 'hsk-3',
        name: 'HSK 3 – Trung Cấp',
        hanzi: '中级班',
        category: 'hsk',
        levelTag: 'Trình độ B1 · Chứng chỉ',
        basePrice: 2400000,
        unit: 'khóa 3 tháng',
        sessions: 36,
        duration: '90 phút/buổi',
        topBar: 'from-blue-600 via-indigo-500 to-sky-500',
        features: [
            '600+ từ vựng nâng cao & đọc hiểu văn bản dài',
            'Tự tin thuyết trình và viết đoạn văn bằng chữ Hán',
            'Chiến thuật làm bài thi HSK 3 đạt điểm tối đa',
            'Bộ đề thi thử độc quyền cập nhật sát đề mới nhất',
            'Cấp chứng nhận hoàn thành khóa học tại trung tâm',
            'Tư vấn & giới thiệu cơ hội việc làm liên kết doanh nghiệp',
        ],
        href: '/khoa-hoc/hsk-3',
    },
    {
        slug: 'cong-xuong',
        name: 'Giao Tiếp Công Xưởng',
        hanzi: '工厂实战',
        category: 'thuc-chien',
        levelTag: 'Nhà máy · May mặc · QC',
        basePrice: 1800000,
        unit: 'khóa 1.5 tháng',
        sessions: 18,
        duration: '90 phút/buổi',
        topBar: 'from-amber-600 via-orange-500 to-yellow-500',
        features: [
            'Từ vựng chuyên ngành xưởng: máy móc, may mặc, QC/KCS',
            'Kỹ năng báo cáo sản lượng, hàng lỗi, đơn hàng gấp',
            'Giao tiếp chuẩn xác với chuyên gia & quản đốc Đài Loan',
            'Thực hành đóng vai tình huống ngay tại phân xưởng',
            'Tài liệu song ngữ Hán – Việt tiện tra cứu trên điện thoại',
            'Học linh hoạt ca tối hoặc cuối tuần cho người làm ca',
        ],
        href: '/khoa-hoc/cong-xuong',
    },
    {
        slug: 'cong-ty',
        name: 'Giao Tiếp Công Ty Văn Phòng',
        hanzi: '商务汉语',
        category: 'thuc-chien',
        levelTag: 'Thương mại · Doanh nghiệp',
        basePrice: 2200000,
        unit: 'khóa 2 tháng',
        sessions: 24,
        duration: '90 phút/buổi',
        topBar: 'from-purple-600 via-fuchsia-500 to-rose-500',
        features: [
            'Tiếng Trung thương mại, đàm phán và thuyết trình dự án',
            'Kỹ năng viết email, WeChat & báo cáo tuần chuyên nghiệp',
            'Quy tắc xã giao, văn hóa ứng xử doanh nghiệp Hoa – Đài',
            'Luyện phản xạ phỏng vấn xin việc tiếng Trung',
            'Mẫu hợp đồng kinh tế, báo giá và hóa đơn chứng từ',
            'Phù hợp nhân viên văn phòng, thu mua, xuất nhập khẩu',
        ],
        href: '/khoa-hoc/cong-ty',
    },
];

const INCLUDED_GUARANTEES = [
    {
        title: '0đ Phụ Phí Giáo Trình',
        desc: 'Đã bao gồm giáo trình, tài liệu bài tập và file audio ôn luyện xuyên suốt khóa.',
    },
    {
        title: 'Học Thử Miễn Phí 1 Buổi',
        desc: 'Trải nghiệm trực tiếp phương pháp giảng dạy và kiểm tra phát âm trước khi đóng học phí.',
    },
    {
        title: 'Bảo Lưu & Học Bù Linh Hoạt',
        desc: 'Bận đột xuất hoặc đổi ca tăng ca đều được hỗ trợ học bù lớp song song hoặc bảo lưu.',
    },
    {
        title: 'Miễn Phí App Tự Luyện',
        desc: 'Tặng quyền sử dụng toàn bộ Game từ vựng, Ghép câu và Luyện nói Shadowing trên web.',
    },
];

const PRICING_FAQS = [
    {
        q: 'Học phí đã bao gồm sách giáo trình và tài liệu chưa?',
        a: 'Học phí niêm yết là trọn gói, đã bao gồm toàn bộ giáo trình học, tài liệu ôn tập, file nghe audio và quyền sử dụng các công cụ tự luyện trên website. Không phát sinh phụ phí.',
    },
    {
        q: 'Ưu đãi nhóm 2 người (-10%) và Học sinh – Sinh viên (-15%) có áp dụng chung không?',
        a: 'Mỗi học viên sẽ được áp dụng mức ưu đãi cao nhất mà mình đủ điều kiện (ví dụ HSSV được giảm ngay 15% tổng học phí khóa).',
    },
    {
        q: 'Nếu sau khóa học tôi thi chưa đạt chứng chỉ HSK thì sao?',
        a: 'Với học viên đi học chuyên cần và hoàn thành bài tập đúng lộ trình, trung tâm cam kết hỗ trợ ôn bổ trợ và học lại hoàn toàn miễn phí cho đến khi đạt mục tiêu.',
    },
    {
        q: 'Tôi có thể đăng ký học thử trước khi quyết định đóng học phí không?',
        a: 'Hoàn toàn được! Bạn chỉ cần điền form đăng ký hoặc nhắn Zalo, trung tâm sẽ sắp xếp 01 buổi học thử miễn phí và đánh giá trình độ đầu vào cho bạn.',
    },
];

export default function HocPhiPage() {
    const breadcrumbSchema = getBreadcrumbSchema([
        { name: 'Trang chủ', url: '/' },
        { name: 'Học phí', url: '/hoc-phi' },
    ]);

    const offerCatalogSchema = getOfferCatalogSchema(
        PRICE_PLANS.map((p) => ({
            name: `Khóa học ${p.name}`,
            url: p.href,
            description: `${p.levelTag} – ${p.sessions} buổi (${p.unit}). ${p.features[0]}`,
            priceVnd: p.basePrice,
        }))
    );

    const faqSchema = getFAQSchema(PRICING_FAQS.map((f) => ({ question: f.q, answer: f.a })));

    return (
        <main className="min-h-screen bg-[#fcfbf9]">
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: toJsonLd(breadcrumbSchema) }} />
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: toJsonLd(offerCatalogSchema) }} />
            {faqSchema && (
                <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: toJsonLd(faqSchema) }} />
            )}
            {/* Editorial Pricing Hero */}
            <section className="relative overflow-hidden border-b border-slate-200/70 bg-gradient-to-b from-rose-50/75 via-[#fcfbf9] to-[#fcfbf9] pt-12 pb-12 sm:pt-16 sm:pb-16 px-4">
                <div
                    aria-hidden="true"
                    className="pointer-events-none select-none absolute -top-6 right-4 sm:right-12 text-[9rem] sm:text-[15rem] font-[family:var(--font-serif)] font-bold text-[var(--accent)]/[0.045] leading-none"
                >
                    学费
                </div>

                <div className="container-app relative z-10">
                    <div className="max-w-3xl mx-auto text-center">
                        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-rose-200/80 shadow-xs text-xs font-bold text-[var(--accent)] mb-5">
                            <span className="w-2 h-2 rounded-full bg-[var(--accent)]" />
                            Minh Bạch · Trọn Gói Giáo Trình · Không Phụ Phí
                        </div>
                        <h1 className="text-3xl sm:text-5xl font-extrabold text-[var(--text)] tracking-tight leading-[1.12] mb-4">
                            Bảng{' '}
                            <span className="text-[var(--accent)] font-[family:var(--font-serif)]">
                                Học Phí
                            </span>{' '}
                            &amp; Ưu Đãi Khóa Học
                        </h1>
                        <p className="text-base sm:text-lg text-[var(--muted)] leading-relaxed max-w-2xl mx-auto">
                            Đầu tư rõ ràng, chi phí hợp lý chỉ từ ~63.000đ/buổi kèm sát sĩ số nhỏ. Chọn đối tượng ưu đãi bên dưới để xem ngay mức học phí thực đóng của bạn.
                        </p>
                    </div>
                </div>
            </section>

            {/* Interactive Pricing Explorer */}
            <section className="py-10 sm:py-14 px-4">
                <div className="container-app">
                    <PricingExplorer plans={PRICE_PLANS} />
                </div>
            </section>

            {/* Included In Every Course Guarantees */}
            <section className="py-12 sm:py-16 px-4 bg-white border-y border-slate-200/70">
                <div className="container-app">
                    <div className="max-w-2xl mb-8">
                        <span className="text-xs font-bold uppercase tracking-wider text-[var(--accent)]">
                            Cam kết minh bạch
                        </span>
                        <h2 className="text-2xl sm:text-3xl font-extrabold text-[var(--text)] mt-1">
                            Quyền Lợi Đi Kèm Mọi Khóa Học
                        </h2>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                        {INCLUDED_GUARANTEES.map((g, idx) => (
                            <div
                                key={idx}
                                className="rounded-2xl bg-[#fcfbf9] border border-slate-200/80 p-5"
                            >
                                <div className="w-9 h-9 rounded-xl bg-emerald-50 text-emerald-700 border border-emerald-200/80 flex items-center justify-center mb-3.5">
                                    <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                                        <polyline points="20 6 9 17 4 12" />
                                    </svg>
                                </div>
                                <h3 className="font-bold text-sm sm:text-base text-[var(--text)] mb-1.5">
                                    {g.title}
                                </h3>
                                <p className="text-xs sm:text-sm text-[var(--muted)] leading-relaxed">
                                    {g.desc}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Pricing FAQ */}
            <section className="py-12 sm:py-16 px-4">
                <div className="container-app max-w-3xl">
                    <div className="text-center mb-8">
                        <span className="text-xs font-bold uppercase tracking-wider text-[var(--accent)]">
                            Giải đáp về học phí
                        </span>
                        <h2 className="text-2xl sm:text-3xl font-extrabold text-[var(--text)] mt-1">
                            Câu Hỏi Thường Gặp Khi Đăng Ký
                        </h2>
                    </div>
                    <CourseFaqAccordion faqs={PRICING_FAQS} />
                </div>
            </section>

            {/* Final Consultation CTA */}
            <section className="pb-16 sm:pb-24 px-4">
                <div className="container-app">
                    <div className="rounded-[2rem] bg-gradient-to-br from-[#1c1917] via-[#29201d] to-[#3a1d1a] text-white p-8 sm:p-12 shadow-xl flex flex-col lg:flex-row lg:items-center justify-between gap-6">
                        <div className="max-w-xl">
                            <span className="text-xs font-bold uppercase tracking-wider text-amber-300">
                                Tư vấn 1-1 miễn phí
                            </span>
                            <h2 className="text-2xl sm:text-3xl font-extrabold mt-1 mb-2">
                                Chưa Chắc Nên Bắt Đầu Từ Khóa Nào?
                            </h2>
                            <p className="text-sm sm:text-base text-white/75 leading-relaxed">
                                Làm nhanh bài test đầu vào 20 câu hoặc để lại thông tin để cô Yên tư vấn lộ trình và lịch học phù hợp nhất với quỹ thời gian của bạn.
                            </p>
                        </div>
                        <div className="flex flex-wrap gap-3 shrink-0">
                            <Link
                                href="/dang-ky"
                                className="px-6 py-4 rounded-2xl bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-white text-sm sm:text-base font-bold shadow-lg transition"
                            >
                                Nhận Tư Vấn Miễn Phí →
                            </Link>
                            <Link
                                href="/kiem-tra-trinh-do"
                                className="px-6 py-4 rounded-2xl bg-white text-slate-900 hover:bg-slate-100 text-sm sm:text-base font-bold transition"
                            >
                                Test Đầu Vào 20 Câu
                            </Link>
                        </div>
                    </div>
                </div>
            </section>
        </main>
    );
}
