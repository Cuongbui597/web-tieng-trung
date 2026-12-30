export interface CourseModule {
    title: string;
    detail: string;
}

export interface CourseFaq {
    q: string;
    a: string;
}

export interface CourseDetail {
    slug: string;
    href: string;
    title: string;
    shortTitle: string;
    hanzi: string;
    pinyin: string;
    category: 'hsk' | 'thuc-chien';
    categoryLabel: string;
    levelTag: string;
    badge: string;
    popular?: boolean;
    vocab: number;
    sessions: number;
    priceVnd: number;
    duration: string;
    format: string;
    materials: string;
    desc: string;
    focusSummary: string;
    highlights: string[];
    targetAudience: string[];
    outcomes: string[];
    modules: CourseModule[];
    faqs: CourseFaq[];
    nextCourseSlug?: string;
    theme: {
        heroBg: string;
        topBar: string;
        badgeBg: string;
        badgeText: string;
        accentText: string;
        ringHover: string;
        iconBg: string;
    };
}

export const COURSES_DATA: CourseDetail[] = [
    {
        slug: 'hsk-1',
        href: '/khoa-hoc/hsk-1',
        title: 'HSK 1 – Sơ Cấp',
        shortTitle: 'HSK 1',
        hanzi: '初级',
        pinyin: 'Chūjí',
        category: 'hsk',
        categoryLabel: 'Luyện thi HSK',
        levelTag: 'Trình độ A1 · Từ số 0',
        badge: '150+ từ vựng',
        popular: true,
        vocab: 150,
        sessions: 24,
        priceVnd: 1600000,
        duration: '24 buổi (2 – 2.5 tháng)',
        format: 'Nhóm nhỏ 6–10 học viên hoặc 1 kèm 1 (Online / Offline)',
        materials: 'Giáo trình HSK 1 Chuẩn + New HSK Course 1 (15 Bài) + Luyện nói Shadowing',
        desc: 'Khóa học HSK 1 dành cho người mới bắt đầu từ con số 0. Làm chủ phát âm Pinyin chuẩn xác, 150+ từ vựng thiết yếu và phản xạ hội thoại sinh hoạt căn bản.',
        focusSummary: 'Phát âm Pinyin, 4 thanh điệu & giao tiếp sinh hoạt nền tảng',
        highlights: [
            'Chuẩn hóa phát âm Pinyin & biến điệu ngay 3 buổi đầu',
            '150+ từ vựng cốt lõi & 30+ mẫu câu đời sống hàng ngày',
            'Đủ năng lực thi đỗ chứng chỉ HSK 1 quốc tế',
        ],
        targetAudience: [
            'Người mới bắt đầu từ con số 0, chưa biết gì về tiếng Trung.',
            'Học sinh, sinh viên hoặc người đi làm muốn xây nền tảng phát âm Pinyin chuẩn.',
            'Người chuẩn bị đi du lịch, du học hoặc làm việc bước đầu với đối tác Trung Quốc.',
        ],
        outcomes: [
            'Phát âm chuẩn 4 thanh điệu và ghép vần Pinyin không bị ngọng.',
            'Nắm vững 150+ từ vựng cốt lõi và 30+ mẫu câu giao tiếp hàng ngày.',
            'Nghe hiểu và phản xạ trôi chảy các tình huống chào hỏi, mua sắm, hỏi giờ, ăn uống.',
            'Đủ năng lực thi đỗ chứng chỉ HSK 1 quốc tế với điểm số cao.',
        ],
        modules: [
            { title: 'Phát âm Pinyin & Thanh điệu', detail: 'Thanh mẫu, vận mẫu, 4 thanh điệu, quy tắc biến điệu 不 / 一 và dấu thanh.' },
            { title: 'Chào hỏi & Xưng hô lịch sự', detail: 'Giới thiệu tên, quốc tịch, dùng kính ngữ 您, hỏi thăm và cảm ơn.' },
            { title: 'Số đếm, Ngày tháng, Giờ giấc', detail: 'Đếm số, nói giờ phút, thứ trong tuần, ngày sinh nhật và lịch hẹn.' },
            { title: 'Gia đình & Bản thân', detail: 'Giới thiệu thành viên gia đình, nghề nghiệp, tuổi tác với 几岁 / 多大.' },
            { title: 'Mua sắm đồ dùng hàng ngày', detail: 'Hỏi giá 多少钱, đọc tiền tệ Nhân dân tệ, mặc cả và nhận xét đồ vật.' },
            { title: 'Ăn uống & Sinh hoạt cơ bản', detail: 'Gọi món, đồ uống, câu cầu khiến lịch sự 请 / 给 và tổng ôn đề HSK 1.' },
        ],
        faqs: [
            { q: 'Mất gốc hoàn toàn, chưa biết chữ Hán có học được không?', a: 'Hoàn toàn được. Khóa học bắt đầu từ bảng chữ cái Pinyin và cách nhận mặt chữ Hán cơ bản ngay từ những buổi đầu tiên.' },
            { q: 'Học xong HSK 1 có giao tiếp được không?', a: 'Bạn có thể nghe hiểu và phản xạ các câu giao tiếp sinh hoạt cơ bản, tự giới thiệu bản thân, hỏi giờ, mua sắm và hỏi đáp đơn giản.' },
            { q: 'Nếu bận đột xuất có được học bù không?', a: 'Trung tâm hỗ trợ xem lại tài liệu bài giảng, học bù sang lớp song song hoặc bảo lưu buổi học linh hoạt.' },
        ],
        nextCourseSlug: 'hsk-2',
        theme: {
            heroBg: 'from-rose-50 via-orange-50/70 to-amber-50/50',
            topBar: 'from-rose-600 via-red-500 to-orange-500',
            badgeBg: 'bg-rose-100/90',
            badgeText: 'text-rose-800',
            accentText: 'text-rose-700',
            ringHover: 'hover:border-rose-300',
            iconBg: 'bg-rose-50 text-rose-700 border-rose-200/80',
        },
    },
    {
        slug: 'hsk-2',
        href: '/khoa-hoc/hsk-2',
        title: 'HSK 2 – Cơ Bản',
        shortTitle: 'HSK 2',
        hanzi: '基础',
        pinyin: 'Jīchǔ',
        category: 'hsk',
        categoryLabel: 'Luyện thi HSK',
        levelTag: 'Trình độ A2 · Mở rộng',
        badge: '300+ từ vựng',
        vocab: 300,
        sessions: 26,
        priceVnd: 1900000,
        duration: '26 buổi (2.5 – 3 tháng)',
        format: 'Nhóm nhỏ 6–10 học viên hoặc 1 kèm 1 (Online / Offline)',
        materials: 'Giáo trình HSK 2 Chuẩn + Kho bài tập phản xạ & Game từ vựng tương tác',
        desc: 'Mở rộng vốn từ lên 300+ từ, làm chủ cấu trúc câu phức vừa phải, kỹ năng nghe hiểu và phản xạ giao tiếp đời thường trôi chảy.',
        focusSummary: 'Câu so sánh, trạng thái, giao tiếp du lịch & công việc hằng ngày',
        highlights: [
            'Nâng vốn từ lên 300+ từ & mẫu câu ghép thực tế',
            '60% thời lượng luyện phản xạ hội thoại & sửa phát âm',
            'Đọc hiểu đoạn văn ngắn & gõ Pinyin nhanh trên máy',
        ],
        targetAudience: [
            'Học viên đã hoàn thành HSK 1 hoặc có nền tảng ~150 từ vựng cơ bản.',
            'Người muốn mở rộng khả năng diễn đạt câu dài, hỏi đường, khám bệnh, du lịch.',
            'Người cần nền tảng vững chắc để bước lên trình độ trung cấp HSK 3.',
        ],
        outcomes: [
            'Làm chủ 300+ từ vựng thông dụng và các cấu trúc so sánh, thời gian, trạng thái.',
            'Giao tiếp tự nhiên trong các tình huống du lịch, công việc hàng ngày, sở thích.',
            'Đọc hiểu đoạn văn ngắn và gõ tiếng Trung Pinyin nhanh trên điện thoại/máy tính.',
            'Tự tin chinh phục kỳ thi HSK 2 quốc tế.',
        ],
        modules: [
            { title: 'Thời tiết & Mùa màng', detail: 'Miêu tả khí hậu, nhiệt độ, dự báo thời tiết và các hoạt động theo mùa.' },
            { title: 'Du lịch & Hỏi đường', detail: 'Phương vị từ, hỏi chỉ đường, đặt phòng, phương tiện đi lại.' },
            { title: 'Sức khỏe & Khám bệnh', detail: 'Diễn đạt triệu chứng, đi bệnh viện, lời khuyên chăm sóc sức khỏe.' },
            { title: 'Công việc & Thói quen', detail: 'Mô tả lịch trình hằng ngày, câu so sánh hơn chữ 比 và bổ ngữ trạng thái.' },
            { title: 'Sở thích & Giải trí', detail: 'Chia sẻ sở thích cá nhân, rủ bạn đi chơi, xem phim, thể thao.' },
            { title: 'Tổng ôn & Giải đề HSK 2', detail: 'Rèn kỹ năng nghe nhanh, đọc hiểu và chiến lược làm bài thi HSK 2.' },
        ],
        faqs: [
            { q: 'Chưa thi HSK 1 nhưng tự học ở nhà rồi có vào thẳng HSK 2 được không?', a: 'Bạn có thể làm bài Test đầu vào 20 câu miễn phí trên web để trung tâm đánh giá và xếp lớp đúng trình độ.' },
            { q: 'Khóa HSK 2 có luyện nói nhiều không?', a: 'Hơn 60% thời lượng trên lớp dành cho thực hành hội thoại theo cặp và sửa phát âm trực tiếp với giảng viên.' },
            { q: 'Có tài liệu tự luyện ở nhà không?', a: 'Học viên được dùng miễn phí toàn bộ hệ thống Luyện nói Shadowing chấm điểm % và Game từ vựng trên website.' },
        ],
        nextCourseSlug: 'hsk-3',
        theme: {
            heroBg: 'from-emerald-50 via-teal-50/70 to-cyan-50/50',
            topBar: 'from-emerald-600 via-teal-500 to-cyan-500',
            badgeBg: 'bg-emerald-100/90',
            badgeText: 'text-emerald-800',
            accentText: 'text-emerald-700',
            ringHover: 'hover:border-emerald-300',
            iconBg: 'bg-emerald-50 text-emerald-700 border-emerald-200/80',
        },
    },
    {
        slug: 'hsk-3',
        href: '/khoa-hoc/hsk-3',
        title: 'HSK 3 – Trung Cấp',
        shortTitle: 'HSK 3',
        hanzi: '中级',
        pinyin: 'Zhōngjí',
        category: 'hsk',
        categoryLabel: 'Luyện thi HSK',
        levelTag: 'Trình độ B1 · Chứng chỉ',
        badge: '600+ từ vựng',
        vocab: 600,
        sessions: 30,
        priceVnd: 2400000,
        duration: '30 buổi (3 tháng)',
        format: 'Nhóm nhỏ 6–10 học viên hoặc 1 kèm 1 (Online / Offline)',
        materials: 'Giáo trình HSK 3 Chuẩn + Bộ đề thi thử HSK 3 thực chiến sát đề thật',
        desc: 'Nâng cấp lên 600+ từ vựng, diễn đạt quan điểm cá nhân mạch lạc, đọc hiểu đoạn văn dài và tự tin thi đạt chứng chỉ HSK 3 quốc tế.',
        focusSummary: 'Ngữ pháp câu chữ 把/被, bổ ngữ phức & luyện đề HSK 3 thực chiến',
        highlights: [
            'Làm chủ 600+ từ vựng & ngữ pháp trung cấp cốt lõi',
            'Luyện viết đoạn văn ngắn, phỏng vấn & trình bày quan điểm',
            '5 buổi luyện giải đề thi thật HSK 3 cuối khóa',
        ],
        targetAudience: [
            'Học viên đã có nền tảng HSK 2 (~300 từ vựng).',
            'Người cần chứng chỉ HSK 3 để xét tốt nghiệp, xin học bổng hoặc ứng tuyển việc làm.',
            'Người muốn giao tiếp lưu loát, trình bày quan điểm cá nhân bằng tiếng Trung.',
        ],
        outcomes: [
            'Thành thạo 600+ từ vựng và các cấu trúc ngữ pháp trung cấp quan trọng (bổ ngữ kết quả, câu chữ 把/被).',
            'Đọc hiểu văn bản dài, viết đoạn văn ngắn và trả lời phỏng vấn cơ bản.',
            'Nghe hiểu hội thoại tốc độ tự nhiên của người bản xứ.',
            'Đạt mục tiêu chứng chỉ HSK 3 quốc tế ngay sau khóa học.',
        ],
        modules: [
            { title: 'Phỏng vấn & Xin việc làm', detail: 'Giới thiệu kinh nghiệm, điểm mạnh, trả lời câu hỏi nhà tuyển dụng.' },
            { title: 'Kinh tế & Thương mại cơ bản', detail: 'Mua bán, dịch vụ, ngân hàng, thanh toán và thương lượng đơn giản.' },
            { title: 'Văn hóa & Đời sống xã hội', detail: 'Phong tục tập quán, ẩm thực, câu chữ 把 và câu bị động 被.' },
            { title: 'Môi trường & Đô thị', detail: 'Trình bày quan điểm, so sánh thay đổi, bổ ngữ xu hướng phức hợp.' },
            { title: 'Công nghệ & Mạng xã hội', detail: 'Thói quen số, ứng dụng hiện đại, cấu trúc liên từ phức.' },
            { title: 'Luyện đề thi thật HSK 3', detail: 'Giải trọn bộ đề nghe – đọc – viết bấm giờ thực chiến.' },
        ],
        faqs: [
            { q: 'HSK 3 có bắt buộc phải viết tay chữ Hán không?', a: 'Bạn sẽ được luyện nhận mặt chữ, gõ máy tính chuẩn xác cho kỳ thi HSK trên máy và luyện viết các chữ trọng tâm.' },
            { q: 'Khóa học có luyện đề thi HSK 3 không?', a: 'Có, 5 buổi cuối khóa tập trung giải đề thi thật và rèn kỹ năng phân bổ thời gian làm bài.' },
            { q: 'Sau HSK 3 có thể đi làm công ty Trung Quốc được chưa?', a: 'Hoàn toàn có thể ứng tuyển các vị trí nhân viên văn phòng, trợ lý hoặc học tiếp chuyên ngành Công ty / Công xưởng.' },
        ],
        nextCourseSlug: 'cong-ty',
        theme: {
            heroBg: 'from-blue-50 via-indigo-50/70 to-sky-50/50',
            topBar: 'from-blue-600 via-indigo-500 to-sky-500',
            badgeBg: 'bg-blue-100/90',
            badgeText: 'text-blue-800',
            accentText: 'text-blue-700',
            ringHover: 'hover:border-blue-300',
            iconBg: 'bg-blue-50 text-blue-700 border-blue-200/80',
        },
    },
    {
        slug: 'cong-xuong',
        href: '/khoa-hoc/cong-xuong',
        title: 'Giao Tiếp Công Xưởng',
        shortTitle: 'Công Xưởng',
        hanzi: '工厂',
        pinyin: 'Gōngchǎng',
        category: 'thuc-chien',
        categoryLabel: 'Giao tiếp Thực chiến',
        levelTag: 'Thực chiến Nhà máy · KCN',
        badge: '250+ từ xưởng',
        popular: true,
        vocab: 250,
        sessions: 20,
        priceVnd: 1800000,
        duration: '20 buổi (2 tháng)',
        format: 'Nhóm nhỏ hoặc 1 kèm 1 linh hoạt theo ca làm & ngành nghề',
        materials: 'Giáo trình Tiếng Trung Công Xưởng độc quyền + 12 Bài Dệt May QC + Audio xưởng',
        desc: 'Tiếng Trung thực chiến tại nhà máy, xí nghiệp, khu công nghiệp. Từ vựng chuyên ngành may mặc, cơ khí, điện tử, kiểm hàng QC và giao tiếp quản đốc.',
        focusSummary: 'Nghe nói cấp tốc ngoài hiện trường, kiểm hàng QC, báo cáo sản lượng',
        highlights: [
            'Nói được ngay trong tuần đầu, không đặt nặng viết chữ Hán',
            '250+ từ vựng nhà máy, may mặc, QC/KCS, an toàn & kho vận',
            'Ca học tối & cuối tuần linh hoạt cho người làm tăng ca',
        ],
        targetAudience: [
            'Công nhân, tổ trưởng, kỹ thuật viên, QC/KCS đang làm việc tại nhà máy Trung Quốc/Đài Loan.',
            'Người chuẩn bị phỏng vấn vào các khu công nghiệp, xưởng sản xuất.',
            'Người cần giao tiếp nhanh ngoài hiện trường mà không cần học nặng về viết chữ Hán.',
        ],
        outcomes: [
            'Nghe nói phản xạ nhanh các mệnh lệnh sản xuất, giao ca, báo cáo sản lượng.',
            'Nắm vững 250+ từ vựng chuyên ngành: máy móc, bảo hộ, kiểm tra chất lượng (QC), kho vận.',
            'Giao tiếp tự tin với quản đốc, chuyên gia người Trung Quốc/Đài Loan.',
            'Tăng cơ hội thăng tiến lên tổ trưởng, quản lý chuyền và tăng thu nhập.',
        ],
        modules: [
            { title: 'Quy tắc an toàn & Thiết bị bảo hộ', detail: 'Nội quy xưởng, trang phục bảo hộ, cảnh báo an toàn lao động.' },
            { title: 'Vận hành máy & Báo cáo sự cố', detail: 'Mô tả lỗi máy, dừng chuyền, gọi kỹ thuật sửa chữa kịp thời.' },
            { title: 'Báo cáo sản lượng & Giao ca', detail: 'Báo số lượng hàng đạt/lỗi, tiến độ đơn hàng, bàn giao giữa các ca.' },
            { title: 'Kiểm tra chất lượng (QC / KCS)', detail: 'Từ vựng lỗi vải, đường may, kích cỡ size (尺码), duyệt mẫu kỹ thuật.' },
            { title: 'Vật tư & Quản lý kho bãi', detail: 'Lĩnh phụ liệu, chỉ may, nhập xuất kho, kiểm kê nguyên liệu.' },
            { title: 'Giao tiếp Đốc công & Đời sống KTX', detail: 'Xin nghỉ phép, tăng ca, giao tiếp ký túc xá và sinh hoạt hàng ngày.' },
        ],
        faqs: [
            { q: 'Chưa biết tiếng Trung có học thẳng khóa Công xưởng được không?', a: 'Được, khóa học có phần ghép âm Pinyin thực chiến giúp bạn nghe và nói được các câu hiện trường ngay trong tuần đầu tiên.' },
            { q: 'Tôi làm ngành may mặc/điện tử có được học từ vựng riêng ngành mình không?', a: 'Có, giảng viên sẽ bổ sung bộ từ vựng chuyên ngành sát với dây chuyền xưởng bạn đang làm.' },
            { q: 'Lịch học có phù hợp với người làm ca không?', a: 'Trung tâm bố trí các ca tối và cuối tuần linh hoạt cho anh chị em đi làm theo ca.' },
        ],
        nextCourseSlug: 'cong-ty',
        theme: {
            heroBg: 'from-amber-50 via-yellow-50/70 to-orange-50/50',
            topBar: 'from-amber-600 via-orange-500 to-yellow-500',
            badgeBg: 'bg-amber-100/90',
            badgeText: 'text-amber-900',
            accentText: 'text-amber-700',
            ringHover: 'hover:border-amber-300',
            iconBg: 'bg-amber-50 text-amber-700 border-amber-200/80',
        },
    },
    {
        slug: 'cong-ty',
        href: '/khoa-hoc/cong-ty',
        title: 'Giao Tiếp Công Ty & Văn Phòng',
        shortTitle: 'Công Ty',
        hanzi: '公司',
        pinyin: 'Gōngsī',
        category: 'thuc-chien',
        categoryLabel: 'Giao tiếp Thực chiến',
        levelTag: 'Thương mại · Doanh nghiệp',
        badge: '300+ từ công sở',
        vocab: 300,
        sessions: 24,
        priceVnd: 2200000,
        duration: '24 buổi (2.5 tháng)',
        format: 'Nhóm nhỏ 4–8 học viên hoặc 1 kèm 1 / Đào tạo doanh nghiệp',
        materials: 'Giáo trình Tiếng Trung Thương Mại & Bộ mẫu Email / Hợp đồng thực tế',
        desc: 'Tiếng Trung công sở và thương mại chuyên nghiệp: họp dự án, soạn email, văn bản kinh doanh, đàm phán hợp đồng và giao tiếp đối tác.',
        focusSummary: 'Họp hành, thuyết trình, email WeChat/Zalo & đàm phán hợp đồng',
        highlights: [
            'Soạn thảo email, tin nhắn WeChat công sở chuẩn văn phong',
            'Role-play thực chiến đàm phán giá, đơn hàng & xử lý khiếu nại',
            'Có gói thiết kế riêng cho phòng ban doanh nghiệp',
        ],
        targetAudience: [
            'Nhân viên văn phòng, sale, thu mua, xuất nhập khẩu, kế toán làm việc với đối tác Trung Quốc.',
            'Trợ lý giám đốc, phiên dịch viên muốn nâng cao văn phong thương mại chuyên nghiệp.',
            'Chủ doanh nghiệp, người kinh doanh nhập hàng cần đàm phán trực tiếp.',
        ],
        outcomes: [
            'Thành thạo kỹ năng họp hành, thuyết trình dự án và báo cáo công việc bằng tiếng Trung.',
            'Soạn thảo email, tin nhắn WeChat/Zalo chuyên nghiệp, đúng lễ nghi công sở.',
            'Tự tin đàm phán giá cả, điều khoản hợp đồng và xử lý khiếu nại khách hàng.',
            'Mở rộng vốn từ chuyên ngành kinh tế, xuất nhập khẩu và tài chính.',
        ],
        modules: [
            { title: 'Giới thiệu doanh nghiệp & Năng lực', detail: 'Trình bày hồ sơ năng lực, cơ cấu phòng ban, thế mạnh sản phẩm.' },
            { title: 'Họp giao ban & Thuyết trình dự án', detail: 'Điều phối cuộc họp, báo cáo tiến độ, đề xuất phương án xử lý.' },
            { title: 'Soạn Email & WeChat công sở', detail: 'Cấu trúc thư thương mại lịch sự, xác nhận đơn hàng, gửi báo giá.' },
            { title: 'Điện thoại & Đón tiếp đối tác', detail: 'Lễ nghi tiếp khách, sắp xếp lịch công tác, tiệc giao lưu đối tác.' },
            { title: 'Thương lượng giá & Hợp đồng', detail: 'Đàm phán chiết khấu, điều kiện thanh toán, giao hàng và bảo hành.' },
            { title: 'Báo cáo tài chính & Xuất nhập khẩu', detail: 'Thuật ngữ hóa đơn, công nợ, vận chuyển logistics và hải quan.' },
        ],
        faqs: [
            { q: 'Khóa học yêu cầu trình độ đầu vào như thế nào?', a: 'Phù hợp nhất với học viên đã có nền tảng tương đương HSK 2 trở lên.' },
            { q: 'Có được thực hành tình huống đàm phán thật không?', a: 'Mỗi buổi đều có phần đóng vai (role-play) xử lý email, gọi điện và thương lượng trực tiếp với đối tác.' },
            { q: 'Công ty muốn đăng ký đào tạo cho cả phòng ban có được không?', a: 'Có, trung tâm có gói đào tạo doanh nghiệp thiết kế giáo trình riêng theo đúng ngành hàng của công ty.' },
        ],
        theme: {
            heroBg: 'from-purple-50 via-fuchsia-50/60 to-rose-50/50',
            topBar: 'from-purple-600 via-fuchsia-500 to-rose-500',
            badgeBg: 'bg-purple-100/90',
            badgeText: 'text-purple-800',
            accentText: 'text-purple-700',
            ringHover: 'hover:border-purple-300',
            iconBg: 'bg-purple-50 text-purple-700 border-purple-200/80',
        },
    },
];

export function getCourseBySlug(slug: string): CourseDetail | undefined {
    return COURSES_DATA.find((c) => c.slug === slug);
}
