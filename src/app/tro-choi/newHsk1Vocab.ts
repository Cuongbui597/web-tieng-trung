export interface NewHsk1LessonMeta {
    id: string;
    number: number;
    title: string;
    icon: string;
    count: number;
}

export interface NewHsk1WordItem {
    id: string;
    hanzi: string;
    pinyin: string;
    meanings: string[];
    category: 'new-hsk-1';
    categoryLabel: string;
    lesson: string;
    lessonLabel: string;
    exampleSentence: {
        hanzi: string;
        pinyin: string;
        vietnamese: string;
        grammarNote?: string;
    };
}

export const NEW_HSK_1_LESSONS: NewHsk1LessonMeta[] = [
    { id: 'nhsk1_1', number: 1, title: 'Chào hỏi & Cảm ơn', icon: '👋', count: 8 },
    { id: 'nhsk1_2', number: 2, title: 'Hỏi & Giới thiệu tên', icon: '🪪', count: 8 },
    { id: 'nhsk1_3', number: 3, title: 'Quốc tịch & Câu chữ 是', icon: '🌍', count: 8 },
    { id: 'nhsk1_4', number: 4, title: 'Gia đình & Tuổi tác', icon: '👨‍👩‍👧‍👦', count: 8 },
    { id: 'nhsk1_5', number: 5, title: 'Công việc & Ngày tháng', icon: '📅', count: 8 },
    { id: 'nhsk1_6', number: 6, title: 'Điện thoại & Số đếm', icon: '📱', count: 8 },
    { id: 'nhsk1_7', number: 7, title: 'Giờ giấc & Sinh hoạt', icon: '⏰', count: 8 },
    { id: 'nhsk1_8', number: 8, title: 'Nghề nghiệp & Nơi làm việc', icon: '🏥', count: 8 },
    { id: 'nhsk1_9', number: 9, title: 'Trường học & Học tập', icon: '🏫', count: 8 },
    { id: 'nhsk1_10', number: 10, title: 'Mua sắm & Giá cả', icon: '🍎', count: 8 },
    { id: 'nhsk1_11', number: 11, title: 'Đại học & Đang diễn ra', icon: '🎓', count: 8 },
    { id: 'nhsk1_12', number: 12, title: 'Thời tiết & Quá khứ (了/没)', icon: '❄️', count: 8 },
    { id: 'nhsk1_13', number: 13, title: 'Đồ uống & Cầu khiến (请/给)', icon: '🍵', count: 8 },
    { id: 'nhsk1_14', number: 14, title: 'Xem phim & Sở thích', icon: '🎬', count: 8 },
    { id: 'nhsk1_15', number: 15, title: 'Sân bay & Hẹn gặp lại', icon: '✈️', count: 8 },
];

export const NEW_HSK_1_VOCAB: NewHsk1WordItem[] = [
    // ==================== BÀI 1 (LESSON 1) ====================
    {
        id: 'nh1_1_1', hanzi: '你好', pinyin: 'nǐ hǎo', meanings: ['xin chào', 'chào bạn', 'xin chao', 'chao'],
        category: 'new-hsk-1', categoryLabel: 'New HSK 1 – Bài 1', lesson: 'nhsk1_1', lessonLabel: 'Bài 1: Chào hỏi & Cảm ơn',
        exampleSentence: { hanzi: '你好！很高兴认识你。', pinyin: 'Nǐ hǎo! Hěn gāoxìng rènshi nǐ.', vietnamese: 'Xin chào! Rất vui được làm quen với bạn.', grammarNote: 'Dùng "你好 / 大家好" để chào hỏi.' },
    },
    {
        id: 'nh1_1_2', hanzi: '大家', pinyin: 'dàjiā', meanings: ['mọi người', 'moi nguoi'],
        category: 'new-hsk-1', categoryLabel: 'New HSK 1 – Bài 1', lesson: 'nhsk1_1', lessonLabel: 'Bài 1: Chào hỏi & Cảm ơn',
        exampleSentence: { hanzi: '大家好！', pinyin: 'Dàjiā hǎo!', vietnamese: 'Chào mọi người!', grammarNote: 'Chào tập thể dùng "大家好！".' },
    },
    {
        id: 'nh1_1_3', hanzi: '好', pinyin: 'hǎo', meanings: ['tốt; khỏe', 'tốt', 'khỏe', 'tot', 'khoe'],
        category: 'new-hsk-1', categoryLabel: 'New HSK 1 – Bài 1', lesson: 'nhsk1_1', lessonLabel: 'Bài 1: Chào hỏi & Cảm ơn',
        exampleSentence: { hanzi: '你今天好吗？', pinyin: 'Nǐ jīntiān hǎo ma?', vietnamese: 'Hôm nay bạn khỏe không?' },
    },
    {
        id: 'nh1_1_4', hanzi: '学生', pinyin: 'xuésheng', meanings: ['học sinh; sinh viên', 'học sinh', 'sinh viên', 'hoc sinh', 'sinh vien'],
        category: 'new-hsk-1', categoryLabel: 'New HSK 1 – Bài 1', lesson: 'nhsk1_1', lessonLabel: 'Bài 1: Chào hỏi & Cảm ơn',
        exampleSentence: { hanzi: '我是学生。', pinyin: 'Wǒ shì xuésheng.', vietnamese: 'Tôi là học sinh/sinh viên.', grammarNote: 'Số nhiều thêm 们: 学生们 (các học sinh).' },
    },
    {
        id: 'nh1_1_5', hanzi: '老师', pinyin: 'lǎoshī', meanings: ['giáo viên', 'thầy giáo', 'cô giáo', 'giao vien'],
        category: 'new-hsk-1', categoryLabel: 'New HSK 1 – Bài 1', lesson: 'nhsk1_1', lessonLabel: 'Bài 1: Chào hỏi & Cảm ơn',
        exampleSentence: { hanzi: '她是我的老师。', pinyin: 'Tā shì wǒ de lǎoshī.', vietnamese: 'Cô ấy là giáo viên của tôi.' },
    },
    {
        id: 'nh1_1_6', hanzi: '您', pinyin: 'nín', meanings: ['ngài; ông/bà (lịch sự)', 'ngài', 'ông bà', 'ngai'],
        category: 'new-hsk-1', categoryLabel: 'New HSK 1 – Bài 1', lesson: 'nhsk1_1', lessonLabel: 'Bài 1: Chào hỏi & Cảm ơn',
        exampleSentence: { hanzi: '您好，王老师！', pinyin: 'Nín hǎo, Wáng lǎoshī!', vietnamese: 'Em/cháu chào cô Vương!', grammarNote: '"您" là dạng kính ngữ của "你" dùng với người lớn tuổi/cần tôn trọng.' },
    },
    {
        id: 'nh1_1_7', hanzi: '谢谢', pinyin: 'xièxie', meanings: ['cảm ơn', 'cám ơn', 'cam on'],
        category: 'new-hsk-1', categoryLabel: 'New HSK 1 – Bài 1', lesson: 'nhsk1_1', lessonLabel: 'Bài 1: Chào hỏi & Cảm ơn',
        exampleSentence: { hanzi: '谢谢你的帮助。', pinyin: 'Xièxie nǐ de bāngzhù.', vietnamese: 'Cảm ơn sự giúp đỡ của bạn.', grammarNote: 'Đáp lại "谢谢！" dùng "不客气！".' },
    },
    {
        id: 'nh1_1_8', hanzi: '再见', pinyin: 'zàijiàn', meanings: ['tạm biệt', 'tam biet', 'hẹn gặp lại'],
        category: 'new-hsk-1', categoryLabel: 'New HSK 1 – Bài 1', lesson: 'nhsk1_1', lessonLabel: 'Bài 1: Chào hỏi & Cảm ơn',
        exampleSentence: { hanzi: '老师，再见！', pinyin: 'Lǎoshī, zàijiàn!', vietnamese: 'Tạm biệt cô/thầy!', grammarNote: 'Số nhiều với 们: 同学们，再见！' },
    },

    // ==================== BÀI 2 (LESSON 2) ====================
    {
        id: 'nh1_2_1', hanzi: '我', pinyin: 'wǒ', meanings: ['tôi', 'toi', 'mình'],
        category: 'new-hsk-1', categoryLabel: 'New HSK 1 – Bài 2', lesson: 'nhsk1_2', lessonLabel: 'Bài 2: Hỏi & Giới thiệu tên',
        exampleSentence: { hanzi: '我叫李文。', pinyin: 'Wǒ jiào Lǐ Wén.', vietnamese: 'Tôi tên là Lý Văn.', grammarNote: 'Trật tự câu cơ bản: S + V + O (我 + 叫 + 李文).' },
    },
    {
        id: 'nh1_2_2', hanzi: '叫', pinyin: 'jiào', meanings: ['tên là; gọi là', 'tên là', 'gọi là', 'ten la', 'goi la'],
        category: 'new-hsk-1', categoryLabel: 'New HSK 1 – Bài 2', lesson: 'nhsk1_2', lessonLabel: 'Bài 2: Hỏi & Giới thiệu tên',
        exampleSentence: { hanzi: '你叫什么名字？', pinyin: 'Nǐ jiào shénme míngzi?', vietnamese: 'Bạn tên là gì?', grammarNote: 'Hỏi tên: 主语 + 叫什么名字？ Trả lời: 主语 + 叫 + [Tên].' },
    },
    {
        id: 'nh1_2_3', hanzi: '名字', pinyin: 'míngzi', meanings: ['tên', 'ten'],
        category: 'new-hsk-1', categoryLabel: 'New HSK 1 – Bài 2', lesson: 'nhsk1_2', lessonLabel: 'Bài 2: Hỏi & Giới thiệu tên',
        exampleSentence: { hanzi: '我的名字是安妮。', pinyin: 'Wǒ de míngzi shì Ānnī.', vietnamese: 'Tên tôi là Annie.' },
    },
    {
        id: 'nh1_2_4', hanzi: '是', pinyin: 'shì', meanings: ['là', 'la'],
        category: 'new-hsk-1', categoryLabel: 'New HSK 1 – Bài 2', lesson: 'nhsk1_2', lessonLabel: 'Bài 2: Hỏi & Giới thiệu tên',
        exampleSentence: { hanzi: '我是老师。', pinyin: 'Wǒ shì lǎoshī.', vietnamese: 'Tôi là giáo viên.' },
    },
    {
        id: 'nh1_2_5', hanzi: '你', pinyin: 'nǐ', meanings: ['bạn', 'ban'],
        category: 'new-hsk-1', categoryLabel: 'New HSK 1 – Bài 2', lesson: 'nhsk1_2', lessonLabel: 'Bài 2: Hỏi & Giới thiệu tên',
        exampleSentence: { hanzi: '你叫什么？', pinyin: 'Nǐ jiào shénme?', vietnamese: 'Bạn tên gì?' },
    },
    {
        id: 'nh1_2_6', hanzi: '他', pinyin: 'tā', meanings: ['anh ấy; ông ấy', 'anh ấy', 'ông ấy', 'anh ay', 'ong ay'],
        category: 'new-hsk-1', categoryLabel: 'New HSK 1 – Bài 2', lesson: 'nhsk1_2', lessonLabel: 'Bài 2: Hỏi & Giới thiệu tên',
        exampleSentence: { hanzi: '他叫李文。', pinyin: 'Tā jiào Lǐ Wén.', vietnamese: 'Anh ấy tên Lý Văn.' },
    },
    {
        id: 'nh1_2_7', hanzi: '她', pinyin: 'tā', meanings: ['cô ấy; bà ấy', 'cô ấy', 'bà ấy', 'co ay', 'ba ay'],
        category: 'new-hsk-1', categoryLabel: 'New HSK 1 – Bài 2', lesson: 'nhsk1_2', lessonLabel: 'Bài 2: Hỏi & Giới thiệu tên',
        exampleSentence: { hanzi: '她是我的同学。', pinyin: 'Tā shì wǒ de tóngxué.', vietnamese: 'Cô ấy là bạn học của tôi.' },
    },
    {
        id: 'nh1_2_8', hanzi: '吗', pinyin: 'ma', meanings: ['trợ từ nghi vấn', 'không (hỏi)', 'tro tu nghi van', 'phải không'],
        category: 'new-hsk-1', categoryLabel: 'New HSK 1 – Bài 2', lesson: 'nhsk1_2', lessonLabel: 'Bài 2: Hỏi & Giới thiệu tên',
        exampleSentence: { hanzi: '你是学生吗？', pinyin: 'Nǐ shì xuésheng ma?', vietnamese: 'Bạn là học sinh phải không?' },
    },

    // ==================== BÀI 3 (LESSON 3) ====================
    {
        id: 'nh1_3_1', hanzi: '中国', pinyin: 'Zhōngguó', meanings: ['Trung Quốc', 'trung quoc'],
        category: 'new-hsk-1', categoryLabel: 'New HSK 1 – Bài 3', lesson: 'nhsk1_3', lessonLabel: 'Bài 3: Quốc tịch & Câu chữ 是',
        exampleSentence: { hanzi: '我是中国人。', pinyin: 'Wǒ shì Zhōngguó rén.', vietnamese: 'Tôi là người Trung Quốc.', grammarNote: 'Câu chữ 是: A + 是 + B; Phủ định: A + 不是 + B.' },
    },
    {
        id: 'nh1_3_2', hanzi: '人', pinyin: 'rén', meanings: ['người', 'nguoi'],
        category: 'new-hsk-1', categoryLabel: 'New HSK 1 – Bài 3', lesson: 'nhsk1_3', lessonLabel: 'Bài 3: Quốc tịch & Câu chữ 是',
        exampleSentence: { hanzi: '他是中国人。', pinyin: 'Tā shì Zhōngguó rén.', vietnamese: 'Anh ấy là người Trung Quốc.' },
    },
    {
        id: 'nh1_3_3', hanzi: '哪', pinyin: 'nǎ', meanings: ['nào; đâu', 'nào', 'đâu', 'nao', 'dau'],
        category: 'new-hsk-1', categoryLabel: 'New HSK 1 – Bài 3', lesson: 'nhsk1_3', lessonLabel: 'Bài 3: Quốc tịch & Câu chữ 是',
        exampleSentence: { hanzi: '你是哪国人？', pinyin: 'Nǐ shì nǎ guó rén?', vietnamese: 'Bạn là người nước nào?' },
    },
    {
        id: 'nh1_3_4', hanzi: '国', pinyin: 'guó', meanings: ['nước; quốc gia', 'nước', 'quốc gia', 'nuoc', 'quoc gia'],
        category: 'new-hsk-1', categoryLabel: 'New HSK 1 – Bài 3', lesson: 'nhsk1_3', lessonLabel: 'Bài 3: Quốc tịch & Câu chữ 是',
        exampleSentence: { hanzi: '你去哪个国家？', pinyin: 'Nǐ qù nǎ ge guójiā?', vietnamese: 'Bạn đi quốc gia nào?' },
    },
    {
        id: 'nh1_3_5', hanzi: '美国', pinyin: 'Měiguó', meanings: ['Mỹ', 'nước Mỹ', 'my', 'nuoc my'],
        category: 'new-hsk-1', categoryLabel: 'New HSK 1 – Bài 3', lesson: 'nhsk1_3', lessonLabel: 'Bài 3: Quốc tịch & Câu chữ 是',
        exampleSentence: { hanzi: '她是美国人。', pinyin: 'Tā shì Měiguó rén.', vietnamese: 'Cô ấy là người Mỹ.' },
    },
    {
        id: 'nh1_3_6', hanzi: '越南', pinyin: 'Yuènán', meanings: ['Việt Nam', 'viet nam'],
        category: 'new-hsk-1', categoryLabel: 'New HSK 1 – Bài 3', lesson: 'nhsk1_3', lessonLabel: 'Bài 3: Quốc tịch & Câu chữ 是',
        exampleSentence: { hanzi: '我来自越南。', pinyin: 'Wǒ láizì Yuènán.', vietnamese: 'Tôi đến từ Việt Nam.' },
    },
    {
        id: 'nh1_3_7', hanzi: '也', pinyin: 'yě', meanings: ['cũng', 'cung'],
        category: 'new-hsk-1', categoryLabel: 'New HSK 1 – Bài 3', lesson: 'nhsk1_3', lessonLabel: 'Bài 3: Quốc tịch & Câu chữ 是',
        exampleSentence: { hanzi: '我也是学生。', pinyin: 'Wǒ yě shì xuésheng.', vietnamese: 'Tôi cũng là học sinh.', grammarNote: 'Phó từ "也" đứng trước động từ hoặc tính từ.' },
    },
    {
        id: 'nh1_3_8', hanzi: '呢', pinyin: 'ne', meanings: ['trợ từ nghi vấn/đề tài', 'thì sao', 'nhỉ', 'tro tu nghi van'],
        category: 'new-hsk-1', categoryLabel: 'New HSK 1 – Bài 3', lesson: 'nhsk1_3', lessonLabel: 'Bài 3: Quốc tịch & Câu chữ 是',
        exampleSentence: { hanzi: '你呢？', pinyin: 'Nǐ ne?', vietnamese: 'Còn bạn thì sao?' },
    },

    // ==================== BÀI 4 (LESSON 4) ====================
    {
        id: 'nh1_4_1', hanzi: '有', pinyin: 'yǒu', meanings: ['có', 'co'],
        category: 'new-hsk-1', categoryLabel: 'New HSK 1 – Bài 4', lesson: 'nhsk1_4', lessonLabel: 'Bài 4: Gia đình & Tuổi tác',
        exampleSentence: { hanzi: '我有两个孩子。', pinyin: 'Wǒ yǒu liǎng ge háizi.', vietnamese: 'Tôi có hai đứa con.', grammarNote: 'Câu chữ 有: A + 有 + B; Phủ định: A + 没有 + B.' },
    },
    {
        id: 'nh1_4_2', hanzi: '两个', pinyin: 'liǎng ge', meanings: ['hai (lượng từ)', 'hai cái', 'hai người', 'hai'],
        category: 'new-hsk-1', categoryLabel: 'New HSK 1 – Bài 4', lesson: 'nhsk1_4', lessonLabel: 'Bài 4: Gia đình & Tuổi tác',
        exampleSentence: { hanzi: '我有两个朋友。', pinyin: 'Wǒ yǒu liǎng ge péngyou.', vietnamese: 'Tôi có hai người bạn.', grammarNote: 'Trước lượng từ dùng "两" (两个人, 两口人), không dùng "二".' },
    },
    {
        id: 'nh1_4_3', hanzi: '孩子', pinyin: 'háizi', meanings: ['đứa trẻ; con', 'đứa trẻ', 'con', 'trẻ em', 'dua tre'],
        category: 'new-hsk-1', categoryLabel: 'New HSK 1 – Bài 4', lesson: 'nhsk1_4', lessonLabel: 'Bài 4: Gia đình & Tuổi tác',
        exampleSentence: { hanzi: '孩子在家。', pinyin: 'Háizi zài jiā.', vietnamese: 'Đứa trẻ ở nhà.' },
    },
    {
        id: 'nh1_4_4', hanzi: '几', pinyin: 'jǐ', meanings: ['mấy; bao nhiêu', 'mấy', 'bao nhiêu', 'may'],
        category: 'new-hsk-1', categoryLabel: 'New HSK 1 – Bài 4', lesson: 'nhsk1_4', lessonLabel: 'Bài 4: Gia đình & Tuổi tác',
        exampleSentence: { hanzi: '你有几个孩子？', pinyin: 'Nǐ yǒu jǐ ge háizi?', vietnamese: 'Bạn có mấy người con?', grammarNote: 'Dùng "几岁" hỏi tuổi trẻ dưới 10 tuổi; dùng "多大" cho người lớn.' },
    },
    {
        id: 'nh1_4_5', hanzi: '岁', pinyin: 'suì', meanings: ['tuổi', 'tuoi'],
        category: 'new-hsk-1', categoryLabel: 'New HSK 1 – Bài 4', lesson: 'nhsk1_4', lessonLabel: 'Bài 4: Gia đình & Tuổi tác',
        exampleSentence: { hanzi: '我女儿十岁。', pinyin: 'Wǒ nǚ\'ér shí suì.', vietnamese: 'Con gái tôi 10 tuổi.' },
    },
    {
        id: 'nh1_4_6', hanzi: '多少', pinyin: 'duōshao', meanings: ['bao nhiêu', 'bao nhieu'],
        category: 'new-hsk-1', categoryLabel: 'New HSK 1 – Bài 4', lesson: 'nhsk1_4', lessonLabel: 'Bài 4: Gia đình & Tuổi tác',
        exampleSentence: { hanzi: '你家有多少人？', pinyin: 'Nǐ jiā yǒu duōshao rén?', vietnamese: 'Nhà bạn có bao nhiêu người?' },
    },
    {
        id: 'nh1_4_7', hanzi: '家', pinyin: 'jiā', meanings: ['nhà; gia đình', 'nhà', 'gia đình', 'nha', 'gia dinh'],
        category: 'new-hsk-1', categoryLabel: 'New HSK 1 – Bài 4', lesson: 'nhsk1_4', lessonLabel: 'Bài 4: Gia đình & Tuổi tác',
        exampleSentence: { hanzi: '我家有四个人。', pinyin: 'Wǒ jiā yǒu sì ge rén.', vietnamese: 'Gia đình tôi có bốn người.' },
    },
    {
        id: 'nh1_4_8', hanzi: '口', pinyin: 'kǒu', meanings: ['lượng từ (thành viên gia đình)', 'nhân khẩu', 'miệng', 'khẩu'],
        category: 'new-hsk-1', categoryLabel: 'New HSK 1 – Bài 4', lesson: 'nhsk1_4', lessonLabel: 'Bài 4: Gia đình & Tuổi tác',
        exampleSentence: { hanzi: '我家有三口人。', pinyin: 'Wǒ jiā yǒu sān kǒu rén.', vietnamese: 'Nhà tôi có ba người.', grammarNote: 'Cấu trúc số lượng: Số từ + Lượng từ (个, 口, 岁...) + Danh từ.' },
    },

    // ==================== BÀI 5 (LESSON 5) ====================
    {
        id: 'nh1_5_1', hanzi: '今天', pinyin: 'jīntiān', meanings: ['hôm nay', 'hom nay'],
        category: 'new-hsk-1', categoryLabel: 'New HSK 1 – Bài 5', lesson: 'nhsk1_5', lessonLabel: 'Bài 5: Công việc & Ngày tháng',
        exampleSentence: { hanzi: '今天我休息。', pinyin: 'Jīntiān wǒ xiūxi.', vietnamese: 'Hôm nay tôi nghỉ.', grammarNote: 'Thứ tự thời gian lớn → nhỏ: 年 → 月 → 日/号 → 星期.' },
    },
    {
        id: 'nh1_5_2', hanzi: '休息', pinyin: 'xiūxi', meanings: ['nghỉ ngơi', 'nghỉ', 'nghi ngoi'],
        category: 'new-hsk-1', categoryLabel: 'New HSK 1 – Bài 5', lesson: 'nhsk1_5', lessonLabel: 'Bài 5: Công việc & Ngày tháng',
        exampleSentence: { hanzi: '我想休息。', pinyin: 'Wǒ xiǎng xiūxi.', vietnamese: 'Tôi muốn nghỉ ngơi.' },
    },
    {
        id: 'nh1_5_3', hanzi: '明天', pinyin: 'míngtiān', meanings: ['ngày mai', 'ngay mai', 'mai'],
        category: 'new-hsk-1', categoryLabel: 'New HSK 1 – Bài 5', lesson: 'nhsk1_5', lessonLabel: 'Bài 5: Công việc & Ngày tháng',
        exampleSentence: { hanzi: '明天我上班。', pinyin: 'Míngtiān wǒ shàngbān.', vietnamese: 'Ngày mai tôi đi làm.' },
    },
    {
        id: 'nh1_5_4', hanzi: '工作', pinyin: 'gōngzuò', meanings: ['làm việc; công việc', 'làm việc', 'công việc', 'lam viec', 'cong viec'],
        category: 'new-hsk-1', categoryLabel: 'New HSK 1 – Bài 5', lesson: 'nhsk1_5', lessonLabel: 'Bài 5: Công việc & Ngày tháng',
        exampleSentence: { hanzi: '我在公司工作。', pinyin: 'Wǒ zài gōngsī gōngzuò.', vietnamese: 'Tôi làm việc ở công ty.' },
    },
    {
        id: 'nh1_5_5', hanzi: '上班', pinyin: 'shàngbān', meanings: ['đi làm', 'di lam'],
        category: 'new-hsk-1', categoryLabel: 'New HSK 1 – Bài 5', lesson: 'nhsk1_5', lessonLabel: 'Bài 5: Công việc & Ngày tháng',
        exampleSentence: { hanzi: '我八点上班。', pinyin: 'Wǒ bā diǎn shàngbān.', vietnamese: 'Tôi đi làm lúc 8 giờ.' },
    },
    {
        id: 'nh1_5_6', hanzi: '不', pinyin: 'bù', meanings: ['không', 'khong'],
        category: 'new-hsk-1', categoryLabel: 'New HSK 1 – Bài 5', lesson: 'nhsk1_5', lessonLabel: 'Bài 5: Công việc & Ngày tháng',
        exampleSentence: { hanzi: '我今天不上班。', pinyin: 'Wǒ jīntiān bù shàngbān.', vietnamese: 'Hôm nay tôi không đi làm.' },
    },
    {
        id: 'nh1_5_7', hanzi: '会', pinyin: 'huì', meanings: ['biết; có thể', 'biết', 'có thể', 'biet'],
        category: 'new-hsk-1', categoryLabel: 'New HSK 1 – Bài 5', lesson: 'nhsk1_5', lessonLabel: 'Bài 5: Công việc & Ngày tháng',
        exampleSentence: { hanzi: '我会说中文。', pinyin: 'Wǒ huì shuō Zhōngwén.', vietnamese: 'Tôi biết nói tiếng Trung.', grammarNote: 'Động từ năng nguyện "会" chỉ kỹ năng học được. Phủ định: 不会.' },
    },
    {
        id: 'nh1_5_8', hanzi: '想', pinyin: 'xiǎng', meanings: ['muốn; nghĩ', 'muốn', 'nghĩ', 'muon', 'nghi'],
        category: 'new-hsk-1', categoryLabel: 'New HSK 1 – Bài 5', lesson: 'nhsk1_5', lessonLabel: 'Bài 5: Công việc & Ngày tháng',
        exampleSentence: { hanzi: '我想喝水。', pinyin: 'Wǒ xiǎng hē shuǐ.', vietnamese: 'Tôi muốn uống nước.' },
    },

    // ==================== BÀI 6 (LESSON 6) ====================
    {
        id: 'nh1_6_1', hanzi: '手机', pinyin: 'shǒujī', meanings: ['điện thoại di động', 'điện thoại', 'dien thoai di dong', 'dien thoai'],
        category: 'new-hsk-1', categoryLabel: 'New HSK 1 – Bài 6', lesson: 'nhsk1_6', lessonLabel: 'Bài 6: Điện thoại & Số đếm',
        exampleSentence: { hanzi: '这是我的手机。', pinyin: 'Zhè shì wǒ de shǒujī.', vietnamese: 'Đây là điện thoại của tôi.' },
    },
    {
        id: 'nh1_6_2', hanzi: '号码', pinyin: 'hàomǎ', meanings: ['số', 'số điện thoại', 'mã số', 'so'],
        category: 'new-hsk-1', categoryLabel: 'New HSK 1 – Bài 6', lesson: 'nhsk1_6', lessonLabel: 'Bài 6: Điện thoại & Số đếm',
        exampleSentence: { hanzi: '你的电话号码是多少？', pinyin: 'Nǐ de diànhuà hàomǎ shì duōshao?', vietnamese: 'Số điện thoại của bạn là bao nhiêu?' },
    },
    {
        id: 'nh1_6_3', hanzi: '电话', pinyin: 'diànhuà', meanings: ['điện thoại', 'dien thoai'],
        category: 'new-hsk-1', categoryLabel: 'New HSK 1 – Bài 6', lesson: 'nhsk1_6', lessonLabel: 'Bài 6: Điện thoại & Số đếm',
        exampleSentence: { hanzi: '我给你打电话。', pinyin: 'Wǒ gěi nǐ dǎ diànhuà.', vietnamese: 'Tôi gọi điện cho bạn.' },
    },
    {
        id: 'nh1_6_4', hanzi: '多少', pinyin: 'duōshao', meanings: ['bao nhiêu', 'bao nhieu'],
        category: 'new-hsk-1', categoryLabel: 'New HSK 1 – Bài 6', lesson: 'nhsk1_6', lessonLabel: 'Bài 6: Điện thoại & Số đếm',
        exampleSentence: { hanzi: '这个多少钱？', pinyin: 'Zhège duōshao qián?', vietnamese: 'Cái này bao nhiêu tiền?' },
    },
    {
        id: 'nh1_6_5', hanzi: '数字', pinyin: 'shùzì', meanings: ['chữ số', 'con số', 'chu so'],
        category: 'new-hsk-1', categoryLabel: 'New HSK 1 – Bài 6', lesson: 'nhsk1_6', lessonLabel: 'Bài 6: Điện thoại & Số đếm',
        exampleSentence: { hanzi: '请写下这个数字。', pinyin: 'Qǐng xiě xià zhège shùzì.', vietnamese: 'Hãy viết chữ số này xuống.' },
    },
    {
        id: 'nh1_6_6', hanzi: '零', pinyin: 'líng', meanings: ['số không', 'không (số 0)', 'so khong'],
        category: 'new-hsk-1', categoryLabel: 'New HSK 1 – Bài 6', lesson: 'nhsk1_6', lessonLabel: 'Bài 6: Điện thoại & Số đếm',
        exampleSentence: { hanzi: '我的号码里有一个零。', pinyin: 'Wǒ de hàomǎ lǐ yǒu yí ge líng.', vietnamese: 'Trong số điện thoại của tôi có một số 0.' },
    },
    {
        id: 'nh1_6_7', hanzi: '给', pinyin: 'gěi', meanings: ['cho; đưa', 'cho', 'đưa', 'dua'],
        category: 'new-hsk-1', categoryLabel: 'New HSK 1 – Bài 6', lesson: 'nhsk1_6', lessonLabel: 'Bài 6: Điện thoại & Số đếm',
        exampleSentence: { hanzi: '请给我你的号码。', pinyin: 'Qǐng gěi wǒ nǐ de hàomǎ.', vietnamese: 'Hãy cho tôi số của bạn.' },
    },
    {
        id: 'nh1_6_8', hanzi: '请', pinyin: 'qǐng', meanings: ['mời; xin', 'mời', 'xin', 'moi'],
        category: 'new-hsk-1', categoryLabel: 'New HSK 1 – Bài 6', lesson: 'nhsk1_6', lessonLabel: 'Bài 6: Điện thoại & Số đếm',
        exampleSentence: { hanzi: '请告诉我。', pinyin: 'Qǐng gàosu wǒ.', vietnamese: 'Xin hãy nói cho tôi biết.' },
    },

    // ==================== BÀI 7 (LESSON 7) ====================
    {
        id: 'nh1_7_1', hanzi: '晚上', pinyin: 'wǎnshang', meanings: ['buổi tối', 'tối', 'buoi toi'],
        category: 'new-hsk-1', categoryLabel: 'New HSK 1 – Bài 7', lesson: 'nhsk1_7', lessonLabel: 'Bài 7: Giờ giấc & Sinh hoạt',
        exampleSentence: { hanzi: '我晚上六点下班。', pinyin: 'Wǒ wǎnshang liù diǎn xiàbān.', vietnamese: 'Buổi tối 6 giờ tôi tan làm.', grammarNote: 'Từ chỉ thời gian đứng trước động từ làm trạng ngữ.' },
    },
    {
        id: 'nh1_7_2', hanzi: '六点半', pinyin: 'liù diǎn bàn', meanings: ['6 giờ rưỡi', 'sáu giờ rưỡi', '6 gio ruoi'],
        category: 'new-hsk-1', categoryLabel: 'New HSK 1 – Bài 7', lesson: 'nhsk1_7', lessonLabel: 'Bài 7: Giờ giấc & Sinh hoạt',
        exampleSentence: { hanzi: '我六点半回家。', pinyin: 'Wǒ liù diǎn bàn huí jiā.', vietnamese: 'Tôi về nhà lúc 6 giờ rưỡi.', grammarNote: 'Nửa tiếng dùng "半" (六点半).' },
    },
    {
        id: 'nh1_7_3', hanzi: '下班', pinyin: 'xiàbān', meanings: ['tan làm', 'tan ca', 'tan lam'],
        category: 'new-hsk-1', categoryLabel: 'New HSK 1 – Bài 7', lesson: 'nhsk1_7', lessonLabel: 'Bài 7: Giờ giấc & Sinh hoạt',
        exampleSentence: { hanzi: '你几点下班？', pinyin: 'Nǐ jǐ diǎn xiàbān?', vietnamese: 'Bạn mấy giờ tan làm?' },
    },
    {
        id: 'nh1_7_4', hanzi: '几点', pinyin: 'jǐ diǎn', meanings: ['mấy giờ', 'may gio'],
        category: 'new-hsk-1', categoryLabel: 'New HSK 1 – Bài 7', lesson: 'nhsk1_7', lessonLabel: 'Bài 7: Giờ giấc & Sinh hoạt',
        exampleSentence: { hanzi: '现在几点？', pinyin: 'Xiànzài jǐ diǎn?', vietnamese: 'Bây giờ là mấy giờ?' },
    },
    {
        id: 'nh1_7_5', hanzi: '每天', pinyin: 'měitiān', meanings: ['mỗi ngày', 'hàng ngày', 'moi ngay'],
        category: 'new-hsk-1', categoryLabel: 'New HSK 1 – Bài 7', lesson: 'nhsk1_7', lessonLabel: 'Bài 7: Giờ giấc & Sinh hoạt',
        exampleSentence: { hanzi: '我每天学习中文。', pinyin: 'Wǒ měitiān xuéxí Zhōngwén.', vietnamese: 'Mỗi ngày tôi học tiếng Trung.' },
    },
    {
        id: 'nh1_7_6', hanzi: '早上', pinyin: 'zǎoshang', meanings: ['buổi sáng', 'sáng', 'buoi sang'],
        category: 'new-hsk-1', categoryLabel: 'New HSK 1 – Bài 7', lesson: 'nhsk1_7', lessonLabel: 'Bài 7: Giờ giấc & Sinh hoạt',
        exampleSentence: { hanzi: '我早上七点起床。', pinyin: 'Wǒ zǎoshang qī diǎn qǐchuáng.', vietnamese: 'Tôi thức dậy lúc 7 giờ sáng.' },
    },
    {
        id: 'nh1_7_7', hanzi: '回家', pinyin: 'huí jiā', meanings: ['về nhà', 've nha'],
        category: 'new-hsk-1', categoryLabel: 'New HSK 1 – Bài 7', lesson: 'nhsk1_7', lessonLabel: 'Bài 7: Giờ giấc & Sinh hoạt',
        exampleSentence: { hanzi: '我下班以后回家。', pinyin: 'Wǒ xiàbān yǐhòu huí jiā.', vietnamese: 'Sau khi tan làm tôi về nhà.' },
    },
    {
        id: 'nh1_7_8', hanzi: '时候', pinyin: 'shíhou', meanings: ['lúc; khi', 'lúc', 'khi', 'thời điểm', 'luc'],
        category: 'new-hsk-1', categoryLabel: 'New HSK 1 – Bài 7', lesson: 'nhsk1_7', lessonLabel: 'Bài 7: Giờ giấc & Sinh hoạt',
        exampleSentence: { hanzi: '你什么时候下班？', pinyin: 'Nǐ shénme shíhou xiàbān?', vietnamese: 'Khi nào bạn tan làm?' },
    },

    // ==================== BÀI 8 (LESSON 8) ====================
    {
        id: 'nh1_8_1', hanzi: '爸爸', pinyin: 'bàba', meanings: ['bố', 'ba', 'cha', 'bo'],
        category: 'new-hsk-1', categoryLabel: 'New HSK 1 – Bài 8', lesson: 'nhsk1_8', lessonLabel: 'Bài 8: Nghề nghiệp & Nơi làm việc',
        exampleSentence: { hanzi: '我爸爸在医院工作。', pinyin: 'Wǒ bàba zài yīyuàn gōngzuò.', vietnamese: 'Bố tôi làm việc ở bệnh viện.', grammarNote: 'Giới từ "在": S + 在 + [địa điểm] + V + O.' },
    },
    {
        id: 'nh1_8_2', hanzi: '妈妈', pinyin: 'māma', meanings: ['mẹ', 'má', 'me'],
        category: 'new-hsk-1', categoryLabel: 'New HSK 1 – Bài 8', lesson: 'nhsk1_8', lessonLabel: 'Bài 8: Nghề nghiệp & Nơi làm việc',
        exampleSentence: { hanzi: '我妈妈是老师。', pinyin: 'Wǒ māma shì lǎoshī.', vietnamese: 'Mẹ tôi là giáo viên.' },
    },
    {
        id: 'nh1_8_3', hanzi: '医院', pinyin: 'yīyuàn', meanings: ['bệnh viện', 'benh vien'],
        category: 'new-hsk-1', categoryLabel: 'New HSK 1 – Bài 8', lesson: 'nhsk1_8', lessonLabel: 'Bài 8: Nghề nghiệp & Nơi làm việc',
        exampleSentence: { hanzi: '他在医院工作。', pinyin: 'Tā zài yīyuàn gōngzuò.', vietnamese: 'Anh ấy làm việc ở bệnh viện.' },
    },
    {
        id: 'nh1_8_4', hanzi: '医生', pinyin: 'yīshēng', meanings: ['bác sĩ', 'bac si'],
        category: 'new-hsk-1', categoryLabel: 'New HSK 1 – Bài 8', lesson: 'nhsk1_8', lessonLabel: 'Bài 8: Nghề nghiệp & Nơi làm việc',
        exampleSentence: { hanzi: '她是医生。', pinyin: 'Tā shì yīshēng.', vietnamese: 'Cô ấy là bác sĩ.' },
    },
    {
        id: 'nh1_8_5', hanzi: '也', pinyin: 'yě', meanings: ['cũng', 'cung'],
        category: 'new-hsk-1', categoryLabel: 'New HSK 1 – Bài 8', lesson: 'nhsk1_8', lessonLabel: 'Bài 8: Nghề nghiệp & Nơi làm việc',
        exampleSentence: { hanzi: '我爸爸也在这儿工作。', pinyin: 'Wǒ bàba yě zài zhèr gōngzuò.', vietnamese: 'Bố tôi cũng làm việc ở đây.' },
    },
    {
        id: 'nh1_8_6', hanzi: '在', pinyin: 'zài', meanings: ['ở; đang', 'ở', 'đang', 'o', 'dang'],
        category: 'new-hsk-1', categoryLabel: 'New HSK 1 – Bài 8', lesson: 'nhsk1_8', lessonLabel: 'Bài 8: Nghề nghiệp & Nơi làm việc',
        exampleSentence: { hanzi: '我在公司。', pinyin: 'Wǒ zài gōngsī.', vietnamese: 'Tôi ở công ty.' },
    },
    {
        id: 'nh1_8_7', hanzi: '能', pinyin: 'néng', meanings: ['có thể', 'co the'],
        category: 'new-hsk-1', categoryLabel: 'New HSK 1 – Bài 8', lesson: 'nhsk1_8', lessonLabel: 'Bài 8: Nghề nghiệp & Nơi làm việc',
        exampleSentence: { hanzi: '你今天能来吗？', pinyin: 'Nǐ jīntiān néng lái ma?', vietnamese: 'Hôm nay bạn có thể đến không?', grammarNote: 'Động từ năng nguyện "能" biểu thị khả năng/điều kiện. Phủ định: 不能.' },
    },
    {
        id: 'nh1_8_8', hanzi: '公司', pinyin: 'gōngsī', meanings: ['công ty', 'cong ty'],
        category: 'new-hsk-1', categoryLabel: 'New HSK 1 – Bài 8', lesson: 'nhsk1_8', lessonLabel: 'Bài 8: Nghề nghiệp & Nơi làm việc',
        exampleSentence: { hanzi: '我在一家公司工作。', pinyin: 'Wǒ zài yì jiā gōngsī gōngzuò.', vietnamese: 'Tôi làm việc ở một công ty.' },
    },

    // ==================== BÀI 9 (LESSON 9) ====================
    {
        id: 'nh1_9_1', hanzi: '明天', pinyin: 'míngtiān', meanings: ['ngày mai', 'ngay mai'],
        category: 'new-hsk-1', categoryLabel: 'New HSK 1 – Bài 9', lesson: 'nhsk1_9', lessonLabel: 'Bài 9: Trường học & Học tập',
        exampleSentence: { hanzi: '明天我去学校。', pinyin: 'Míngtiān wǒ qù xuéxiào.', vietnamese: 'Ngày mai tôi đến trường.' },
    },
    {
        id: 'nh1_9_2', hanzi: '上午', pinyin: 'shàngwǔ', meanings: ['buổi sáng (trước trưa)', 'buổi sáng', 'buoi sang'],
        category: 'new-hsk-1', categoryLabel: 'New HSK 1 – Bài 9', lesson: 'nhsk1_9', lessonLabel: 'Bài 9: Trường học & Học tập',
        exampleSentence: { hanzi: '我上午有课。', pinyin: 'Wǒ shàngwǔ yǒu kè.', vietnamese: 'Buổi sáng tôi có tiết học.', grammarNote: 'Thứ tự: S + [Thời gian] + [Nơi chốn (在...)] + V + O.' },
    },
    {
        id: 'nh1_9_3', hanzi: '学校', pinyin: 'xuéxiào', meanings: ['trường học', 'trường', 'truong hoc'],
        category: 'new-hsk-1', categoryLabel: 'New HSK 1 – Bài 9', lesson: 'nhsk1_9', lessonLabel: 'Bài 9: Trường học & Học tập',
        exampleSentence: { hanzi: '学校很大。', pinyin: 'Xuéxiào hěn dà.', vietnamese: 'Trường học rất lớn.' },
    },
    {
        id: 'nh1_9_4', hanzi: '学习', pinyin: 'xuéxí', meanings: ['học tập', 'học', 'hoc tap'],
        category: 'new-hsk-1', categoryLabel: 'New HSK 1 – Bài 9', lesson: 'nhsk1_9', lessonLabel: 'Bài 9: Trường học & Học tập',
        exampleSentence: { hanzi: '我学习汉语。', pinyin: 'Wǒ xuéxí Hànyǔ.', vietnamese: 'Tôi học tiếng Trung.' },
    },
    {
        id: 'nh1_9_5', hanzi: '先', pinyin: 'xiān', meanings: ['trước tiên', 'trước', 'truoc tien'],
        category: 'new-hsk-1', categoryLabel: 'New HSK 1 – Bài 9', lesson: 'nhsk1_9', lessonLabel: 'Bài 9: Trường học & Học tập',
        exampleSentence: { hanzi: '我先吃饭，再学习。', pinyin: 'Wǒ xiān chīfàn, zài xuéxí.', vietnamese: 'Tôi ăn cơm trước, rồi học.' },
    },
    {
        id: 'nh1_9_6', hanzi: '去', pinyin: 'qù', meanings: ['đi', 'di'],
        category: 'new-hsk-1', categoryLabel: 'New HSK 1 – Bài 9', lesson: 'nhsk1_9', lessonLabel: 'Bài 9: Trường học & Học tập',
        exampleSentence: { hanzi: '我明天去学校。', pinyin: 'Wǒ míngtiān qù xuéxiào.', vietnamese: 'Ngày mai tôi đi học.' },
    },
    {
        id: 'nh1_9_7', hanzi: '第', pinyin: 'dì', meanings: ['thứ (số thứ tự)', 'thứ', 'thu'],
        category: 'new-hsk-1', categoryLabel: 'New HSK 1 – Bài 9', lesson: 'nhsk1_9', lessonLabel: 'Bài 9: Trường học & Học tập',
        exampleSentence: { hanzi: '今天是第一天。', pinyin: 'Jīntiān shì dì yī tiān.', vietnamese: 'Hôm nay là ngày đầu tiên.', grammarNote: 'Tiền tố số thứ tự: 第 + Số từ (+ Lượng từ + Danh từ).' },
    },
    {
        id: 'nh1_9_8', hanzi: '教室', pinyin: 'jiàoshì', meanings: ['phòng học', 'lớp học', 'phong hoc'],
        category: 'new-hsk-1', categoryLabel: 'New HSK 1 – Bài 9', lesson: 'nhsk1_9', lessonLabel: 'Bài 9: Trường học & Học tập',
        exampleSentence: { hanzi: '学生在教室里。', pinyin: 'Xuésheng zài jiàoshì lǐ.', vietnamese: 'Học sinh ở trong lớp.' },
    },

    // ==================== BÀI 10 (LESSON 10) ====================
    {
        id: 'nh1_10_1', hanzi: '苹果', pinyin: 'píngguǒ', meanings: ['táo', 'quả táo', 'tao'],
        category: 'new-hsk-1', categoryLabel: 'New HSK 1 – Bài 10', lesson: 'nhsk1_10', lessonLabel: 'Bài 10: Mua sắm & Giá cả',
        exampleSentence: { hanzi: '我买了三个苹果。', pinyin: 'Wǒ mǎi le sān ge píngguǒ.', vietnamese: 'Tôi đã mua ba quả táo.' },
    },
    {
        id: 'nh1_10_2', hanzi: '便宜', pinyin: 'piányi', meanings: ['rẻ', 're'],
        category: 'new-hsk-1', categoryLabel: 'New HSK 1 – Bài 10', lesson: 'nhsk1_10', lessonLabel: 'Bài 10: Mua sắm & Giá cả',
        exampleSentence: { hanzi: '这里的苹果很便宜。', pinyin: 'Zhèlǐ de píngguǒ hěn piányi.', vietnamese: 'Táo ở đây rất rẻ.', grammarNote: 'Câu vị ngữ tính từ: 很 / 真 / 非常 + Tính từ.' },
    },
    {
        id: 'nh1_10_3', hanzi: '贵', pinyin: 'guì', meanings: ['đắt', 'mắc', 'dat'],
        category: 'new-hsk-1', categoryLabel: 'New HSK 1 – Bài 10', lesson: 'nhsk1_10', lessonLabel: 'Bài 10: Mua sắm & Giá cả',
        exampleSentence: { hanzi: '这个太贵了。', pinyin: 'Zhège tài guì le.', vietnamese: 'Cái này đắt quá.' },
    },
    {
        id: 'nh1_10_4', hanzi: '钱', pinyin: 'qián', meanings: ['tiền', 'tien'],
        category: 'new-hsk-1', categoryLabel: 'New HSK 1 – Bài 10', lesson: 'nhsk1_10', lessonLabel: 'Bài 10: Mua sắm & Giá cả',
        exampleSentence: { hanzi: '我没有带钱。', pinyin: 'Wǒ méiyǒu dài qián.', vietnamese: 'Tôi không mang tiền.', grammarNote: 'Đơn vị tiền tệ RMB: 元/块 (tệ) → 角/毛 (hào) → 分 (xu).' },
    },
    {
        id: 'nh1_10_5', hanzi: '买', pinyin: 'mǎi', meanings: ['mua'],
        category: 'new-hsk-1', categoryLabel: 'New HSK 1 – Bài 10', lesson: 'nhsk1_10', lessonLabel: 'Bài 10: Mua sắm & Giá cả',
        exampleSentence: { hanzi: '我想买水果。', pinyin: 'Wǒ xiǎng mǎi shuǐguǒ.', vietnamese: 'Tôi muốn mua trái cây.' },
    },
    {
        id: 'nh1_10_6', hanzi: '水果', pinyin: 'shuǐguǒ', meanings: ['trái cây', 'hoa quả', 'trai cay', 'hoa qua'],
        category: 'new-hsk-1', categoryLabel: 'New HSK 1 – Bài 10', lesson: 'nhsk1_10', lessonLabel: 'Bài 10: Mua sắm & Giá cả',
        exampleSentence: { hanzi: '我喜欢吃水果。', pinyin: 'Wǒ xǐhuan chī shuǐguǒ.', vietnamese: 'Tôi thích ăn trái cây.' },
    },
    {
        id: 'nh1_10_7', hanzi: '多少', pinyin: 'duōshao', meanings: ['bao nhiêu', 'bao nhieu'],
        category: 'new-hsk-1', categoryLabel: 'New HSK 1 – Bài 10', lesson: 'nhsk1_10', lessonLabel: 'Bài 10: Mua sắm & Giá cả',
        exampleSentence: { hanzi: '一斤苹果多少钱？', pinyin: 'Yì jīn píngguǒ duōshao qián?', vietnamese: 'Một cân táo bao nhiêu tiền?' },
    },
    {
        id: 'nh1_10_8', hanzi: '真', pinyin: 'zhēn', meanings: ['thật; rất', 'thật', 'rất', 'that', 'rat'],
        category: 'new-hsk-1', categoryLabel: 'New HSK 1 – Bài 10', lesson: 'nhsk1_10', lessonLabel: 'Bài 10: Mua sắm & Giá cả',
        exampleSentence: { hanzi: '这个苹果真甜。', pinyin: 'Zhège píngguǒ zhēn tián.', vietnamese: 'Quả táo này thật ngọt.' },
    },

    // ==================== BÀI 11 (LESSON 11) ====================
    {
        id: 'nh1_11_1', hanzi: '大学', pinyin: 'dàxué', meanings: ['đại học', 'dai hoc'],
        category: 'new-hsk-1', categoryLabel: 'New HSK 1 – Bài 11', lesson: 'nhsk1_11', lessonLabel: 'Bài 11: Đại học & Đang diễn ra',
        exampleSentence: { hanzi: '我在大学学习。', pinyin: 'Wǒ zài dàxué xuéxí.', vietnamese: 'Tôi học ở đại học.' },
    },
    {
        id: 'nh1_11_2', hanzi: '读', pinyin: 'dú', meanings: ['đọc; học', 'đọc', 'học', 'doc'],
        category: 'new-hsk-1', categoryLabel: 'New HSK 1 – Bài 11', lesson: 'nhsk1_11', lessonLabel: 'Bài 11: Đại học & Đang diễn ra',
        exampleSentence: { hanzi: '我读大学。', pinyin: 'Wǒ dú dàxué.', vietnamese: 'Tôi học đại học.' },
    },
    {
        id: 'nh1_11_3', hanzi: '学生', pinyin: 'xuésheng', meanings: ['học sinh; sinh viên', 'sinh viên', 'học sinh'],
        category: 'new-hsk-1', categoryLabel: 'New HSK 1 – Bài 11', lesson: 'nhsk1_11', lessonLabel: 'Bài 11: Đại học & Đang diễn ra',
        exampleSentence: { hanzi: '我是大学生。', pinyin: 'Wǒ shì dàxuéshēng.', vietnamese: 'Tôi là sinh viên.' },
    },
    {
        id: 'nh1_11_4', hanzi: '正在', pinyin: 'zhèngzài', meanings: ['đang', 'dang'],
        category: 'new-hsk-1', categoryLabel: 'New HSK 1 – Bài 11', lesson: 'nhsk1_11', lessonLabel: 'Bài 11: Đại học & Đang diễn ra',
        exampleSentence: { hanzi: '我正在学习中文。', pinyin: 'Wǒ zhèngzài xuéxí Zhōngwén.', vietnamese: 'Tôi đang học tiếng Trung.', grammarNote: 'Dùng "正在 / 在 + V (+ 呢)" để diễn tả hành động đang tiếp diễn.' },
    },
    {
        id: 'nh1_11_5', hanzi: '学习', pinyin: 'xuéxí', meanings: ['học tập', 'học', 'hoc tap'],
        category: 'new-hsk-1', categoryLabel: 'New HSK 1 – Bài 11', lesson: 'nhsk1_11', lessonLabel: 'Bài 11: Đại học & Đang diễn ra',
        exampleSentence: { hanzi: '她学习英语。', pinyin: 'Tā xuéxí Yīngyǔ.', vietnamese: 'Cô ấy học tiếng Anh.' },
    },
    {
        id: 'nh1_11_6', hanzi: '课', pinyin: 'kè', meanings: ['tiết học; bài học', 'tiết học', 'bài học', 'tiet hoc', 'bai hoc'],
        category: 'new-hsk-1', categoryLabel: 'New HSK 1 – Bài 11', lesson: 'nhsk1_11', lessonLabel: 'Bài 11: Đại học & Đang diễn ra',
        exampleSentence: { hanzi: '今天有三节课。', pinyin: 'Jīntiān yǒu sān jié kè.', vietnamese: 'Hôm nay có ba tiết học.' },
    },
    {
        id: 'nh1_11_7', hanzi: '教室', pinyin: 'jiàoshì', meanings: ['phòng học', 'lớp học', 'phong hoc'],
        category: 'new-hsk-1', categoryLabel: 'New HSK 1 – Bài 11', lesson: 'nhsk1_11', lessonLabel: 'Bài 11: Đại học & Đang diễn ra',
        exampleSentence: { hanzi: '我们在教室上课。', pinyin: 'Wǒmen zài jiàoshì shàngkè.', vietnamese: 'Chúng tôi học trong lớp.' },
    },
    {
        id: 'nh1_11_8', hanzi: '要', pinyin: 'yào', meanings: ['muốn; cần; sẽ', 'muốn', 'cần', 'sẽ', 'phải', 'muon', 'can'],
        category: 'new-hsk-1', categoryLabel: 'New HSK 1 – Bài 11', lesson: 'nhsk1_11', lessonLabel: 'Bài 11: Đại học & Đang diễn ra',
        exampleSentence: { hanzi: '我明天要上课。', pinyin: 'Wǒ míngtiān yào shàngkè.', vietnamese: 'Ngày mai tôi phải đi học.', grammarNote: 'Động từ năng nguyện "要" biểu thị dự định, mong muốn hoặc sự cần thiết.' },
    },

    // ==================== BÀI 12 (LESSON 12) ====================
    {
        id: 'nh1_12_1', hanzi: '昨天', pinyin: 'zuótiān', meanings: ['hôm qua', 'hom qua'],
        category: 'new-hsk-1', categoryLabel: 'New HSK 1 – Bài 12', lesson: 'nhsk1_12', lessonLabel: 'Bài 12: Thời tiết & Quá khứ (了/没)',
        exampleSentence: { hanzi: '昨天我很忙。', pinyin: 'Zuótiān wǒ hěn máng.', vietnamese: 'Hôm qua tôi rất bận.' },
    },
    {
        id: 'nh1_12_2', hanzi: '下雪', pinyin: 'xiàxuě', meanings: ['tuyết rơi', 'tuyet roi'],
        category: 'new-hsk-1', categoryLabel: 'New HSK 1 – Bài 12', lesson: 'nhsk1_12', lessonLabel: 'Bài 12: Thời tiết & Quá khứ (了/没)',
        exampleSentence: { hanzi: '昨天北京下雪了。', pinyin: 'Zuótiān Běijīng xiàxuě le.', vietnamese: 'Hôm qua Bắc Kinh có tuyết rơi.', grammarNote: 'Trợ từ động thái "了" biểu thị hành động đã xảy ra/hoàn thành.' },
    },
    {
        id: 'nh1_12_3', hanzi: '天气', pinyin: 'tiānqì', meanings: ['thời tiết', 'thoi tiet'],
        category: 'new-hsk-1', categoryLabel: 'New HSK 1 – Bài 12', lesson: 'nhsk1_12', lessonLabel: 'Bài 12: Thời tiết & Quá khứ (了/没)',
        exampleSentence: { hanzi: '今天天气很好。', pinyin: 'Jīntiān tiānqì hěn hǎo.', vietnamese: 'Thời tiết hôm nay rất đẹp.', grammarNote: 'Miêu tả thời tiết: [Thời gian/Địa điểm] + 天气 + 很/太 + [tính từ].' },
    },
    {
        id: 'nh1_12_4', hanzi: '冷', pinyin: 'lěng', meanings: ['lạnh', 'lanh'],
        category: 'new-hsk-1', categoryLabel: 'New HSK 1 – Bài 12', lesson: 'nhsk1_12', lessonLabel: 'Bài 12: Thời tiết & Quá khứ (了/没)',
        exampleSentence: { hanzi: '今天很冷。', pinyin: 'Jīntiān hěn lěng.', vietnamese: 'Hôm nay rất lạnh.' },
    },
    {
        id: 'nh1_12_5', hanzi: '大', pinyin: 'dà', meanings: ['to; lớn', 'to', 'lớn', 'lon'],
        category: 'new-hsk-1', categoryLabel: 'New HSK 1 – Bài 12', lesson: 'nhsk1_12', lessonLabel: 'Bài 12: Thời tiết & Quá khứ (了/没)',
        exampleSentence: { hanzi: '今天的雪很大。', pinyin: 'Jīntiān de xuě hěn dà.', vietnamese: 'Tuyết hôm nay rơi rất lớn.' },
    },
    {
        id: 'nh1_12_6', hanzi: '没', pinyin: 'méi', meanings: ['không; chưa', 'không', 'chưa', 'chua'],
        category: 'new-hsk-1', categoryLabel: 'New HSK 1 – Bài 12', lesson: 'nhsk1_12', lessonLabel: 'Bài 12: Thời tiết & Quá khứ (了/没)',
        exampleSentence: { hanzi: '我没去学校。', pinyin: 'Wǒ méi qù xuéxiào.', vietnamese: 'Tôi đã không đến trường.', grammarNote: 'Phủ định hành động đã xảy ra dùng "没/没有 + V" (bỏ "了").' },
    },
    {
        id: 'nh1_12_7', hanzi: '昨天晚上', pinyin: 'zuótiān wǎnshang', meanings: ['tối hôm qua', 'toi hom qua'],
        category: 'new-hsk-1', categoryLabel: 'New HSK 1 – Bài 12', lesson: 'nhsk1_12', lessonLabel: 'Bài 12: Thời tiết & Quá khứ (了/没)',
        exampleSentence: { hanzi: '昨天晚上我在家。', pinyin: 'Zuótiān wǎnshang wǒ zài jiā.', vietnamese: 'Tối hôm qua tôi ở nhà.' },
    },
    {
        id: 'nh1_12_8', hanzi: '下雨', pinyin: 'xiàyǔ', meanings: ['mưa', 'trời mưa', 'mua'],
        category: 'new-hsk-1', categoryLabel: 'New HSK 1 – Bài 12', lesson: 'nhsk1_12', lessonLabel: 'Bài 12: Thời tiết & Quá khứ (了/没)',
        exampleSentence: { hanzi: '外面下雨了。', pinyin: 'Wàimiàn xiàyǔ le.', vietnamese: 'Bên ngoài trời mưa rồi.' },
    },

    // ==================== BÀI 13 (LESSON 13) ====================
    {
        id: 'nh1_13_1', hanzi: '茶', pinyin: 'chá', meanings: ['trà', 'chè', 'tra'],
        category: 'new-hsk-1', categoryLabel: 'New HSK 1 – Bài 13', lesson: 'nhsk1_13', lessonLabel: 'Bài 13: Đồ uống & Cầu khiến (请/给)',
        exampleSentence: { hanzi: '我想喝一杯茶。', pinyin: 'Wǒ xiǎng hē yì bēi chá.', vietnamese: 'Tôi muốn uống một cốc trà.' },
    },
    {
        id: 'nh1_13_2', hanzi: '一杯', pinyin: 'yì bēi', meanings: ['một cốc', 'một ly', 'mot coc', 'mot ly'],
        category: 'new-hsk-1', categoryLabel: 'New HSK 1 – Bài 13', lesson: 'nhsk1_13', lessonLabel: 'Bài 13: Đồ uống & Cầu khiến (请/给)',
        exampleSentence: { hanzi: '请给我一杯水。', pinyin: 'Qǐng gěi wǒ yì bēi shuǐ.', vietnamese: 'Làm ơn cho tôi một cốc nước.', grammarNote: 'Cấu trúc song tân ngữ với "给": S + 给 + [người nhận] + [vật].' },
    },
    {
        id: 'nh1_13_3', hanzi: '喝', pinyin: 'hē', meanings: ['uống', 'uong'],
        category: 'new-hsk-1', categoryLabel: 'New HSK 1 – Bài 13', lesson: 'nhsk1_13', lessonLabel: 'Bài 13: Đồ uống & Cầu khiến (请/给)',
        exampleSentence: { hanzi: '你喝茶吗？', pinyin: 'Nǐ hē chá ma?', vietnamese: 'Bạn uống trà không?' },
    },
    {
        id: 'nh1_13_4', hanzi: '水', pinyin: 'shuǐ', meanings: ['nước', 'nuoc'],
        category: 'new-hsk-1', categoryLabel: 'New HSK 1 – Bài 13', lesson: 'nhsk1_13', lessonLabel: 'Bài 13: Đồ uống & Cầu khiến (请/给)',
        exampleSentence: { hanzi: '我想喝水。', pinyin: 'Wǒ xiǎng hē shuǐ.', vietnamese: 'Tôi muốn uống nước.' },
    },
    {
        id: 'nh1_13_5', hanzi: '请', pinyin: 'qǐng', meanings: ['mời; xin', 'mời', 'xin', 'moi'],
        category: 'new-hsk-1', categoryLabel: 'New HSK 1 – Bài 13', lesson: 'nhsk1_13', lessonLabel: 'Bài 13: Đồ uống & Cầu khiến (请/给)',
        exampleSentence: { hanzi: '请坐。', pinyin: 'Qǐng zuò.', vietnamese: 'Mời ngồi.', grammarNote: 'Câu cầu khiến lịch sự: 请 + V (+ O).' },
    },
    {
        id: 'nh1_13_6', hanzi: '给', pinyin: 'gěi', meanings: ['đưa; cho', 'đưa', 'cho', 'dua'],
        category: 'new-hsk-1', categoryLabel: 'New HSK 1 – Bài 13', lesson: 'nhsk1_13', lessonLabel: 'Bài 13: Đồ uống & Cầu khiến (请/给)',
        exampleSentence: { hanzi: '请给我一杯茶。', pinyin: 'Qǐng gěi wǒ yì bēi chá.', vietnamese: 'Làm ơn đưa tôi một cốc trà.' },
    },
    {
        id: 'nh1_13_7', hanzi: '杯子', pinyin: 'bēizi', meanings: ['cái cốc', 'cái ly', 'cốc', 'cai coc'],
        category: 'new-hsk-1', categoryLabel: 'New HSK 1 – Bài 13', lesson: 'nhsk1_13', lessonLabel: 'Bài 13: Đồ uống & Cầu khiến (请/给)',
        exampleSentence: { hanzi: '这个杯子很漂亮。', pinyin: 'Zhège bēizi hěn piàoliang.', vietnamese: 'Cái cốc này rất đẹp.' },
    },
    {
        id: 'nh1_13_8', hanzi: '热', pinyin: 'rè', meanings: ['nóng', 'nong'],
        category: 'new-hsk-1', categoryLabel: 'New HSK 1 – Bài 13', lesson: 'nhsk1_13', lessonLabel: 'Bài 13: Đồ uống & Cầu khiến (请/给)',
        exampleSentence: { hanzi: '茶有点儿热。', pinyin: 'Chá yǒudiǎnr rè.', vietnamese: 'Trà hơi nóng.' },
    },

    // ==================== BÀI 14 (LESSON 14) ====================
    {
        id: 'nh1_14_1', hanzi: '电影', pinyin: 'diànyǐng', meanings: ['phim điện ảnh', 'phim', 'phim dien anh'],
        category: 'new-hsk-1', categoryLabel: 'New HSK 1 – Bài 14', lesson: 'nhsk1_14', lessonLabel: 'Bài 14: Xem phim & Sở thích',
        exampleSentence: { hanzi: '我看了一个电影。', pinyin: 'Wǒ kàn le yí ge diànyǐng.', vietnamese: 'Tôi đã xem một bộ phim.' },
    },
    {
        id: 'nh1_14_2', hanzi: '看', pinyin: 'kàn', meanings: ['xem; nhìn', 'xem', 'nhìn', 'nhin'],
        category: 'new-hsk-1', categoryLabel: 'New HSK 1 – Bài 14', lesson: 'nhsk1_14', lessonLabel: 'Bài 14: Xem phim & Sở thích',
        exampleSentence: { hanzi: '我们一起看电影。', pinyin: 'Wǒmen yìqǐ kàn diànyǐng.', vietnamese: 'Chúng tôi cùng xem phim.' },
    },
    {
        id: 'nh1_14_3', hanzi: '昨天', pinyin: 'zuótiān', meanings: ['hôm qua', 'hom qua'],
        category: 'new-hsk-1', categoryLabel: 'New HSK 1 – Bài 14', lesson: 'nhsk1_14', lessonLabel: 'Bài 14: Xem phim & Sở thích',
        exampleSentence: { hanzi: '昨天我看电影了。', pinyin: 'Zuótiān wǒ kàn diànyǐng le.', vietnamese: 'Hôm qua tôi đã xem phim.' },
    },
    {
        id: 'nh1_14_4', hanzi: '朋友', pinyin: 'péngyou', meanings: ['bạn bè', 'bạn', 'ban be'],
        category: 'new-hsk-1', categoryLabel: 'New HSK 1 – Bài 14', lesson: 'nhsk1_14', lessonLabel: 'Bài 14: Xem phim & Sở thích',
        exampleSentence: { hanzi: '我和朋友去看电影。', pinyin: 'Wǒ hé péngyou qù kàn diànyǐng.', vietnamese: 'Tôi và bạn đi xem phim.', grammarNote: 'Cấu trúc "和……一起……": S + 和 + [người] + 一起 + V (+ O).' },
    },
    {
        id: 'nh1_14_5', hanzi: '一起', pinyin: 'yìqǐ', meanings: ['cùng nhau', 'cùng', 'cung nhau'],
        category: 'new-hsk-1', categoryLabel: 'New HSK 1 – Bài 14', lesson: 'nhsk1_14', lessonLabel: 'Bài 14: Xem phim & Sở thích',
        exampleSentence: { hanzi: '我们一起去吧。', pinyin: 'Wǒmen yìqǐ qù ba.', vietnamese: 'Chúng ta cùng đi nhé.' },
    },
    {
        id: 'nh1_14_6', hanzi: '喜欢', pinyin: 'xǐhuan', meanings: ['thích', 'thich'],
        category: 'new-hsk-1', categoryLabel: 'New HSK 1 – Bài 14', lesson: 'nhsk1_14', lessonLabel: 'Bài 14: Xem phim & Sở thích',
        exampleSentence: { hanzi: '我喜欢看电影。', pinyin: 'Wǒ xǐhuan kàn diànyǐng.', vietnamese: 'Tôi thích xem phim.' },
    },
    {
        id: 'nh1_14_7', hanzi: '已经', pinyin: 'yǐjīng', meanings: ['đã', 'da'],
        category: 'new-hsk-1', categoryLabel: 'New HSK 1 – Bài 14', lesson: 'nhsk1_14', lessonLabel: 'Bài 14: Xem phim & Sở thích',
        exampleSentence: { hanzi: '电影已经开始了。', pinyin: 'Diànyǐng yǐjīng kāishǐ le.', vietnamese: 'Phim đã bắt đầu rồi.', grammarNote: 'Cấu trúc "已经……了" nhấn mạnh hành động/trạng thái đã hoàn thành.' },
    },
    {
        id: 'nh1_14_8', hanzi: '了', pinyin: 'le', meanings: ['trợ từ hoàn thành/thay đổi', 'rồi', 'đã', 'roi'],
        category: 'new-hsk-1', categoryLabel: 'New HSK 1 – Bài 14', lesson: 'nhsk1_14', lessonLabel: 'Bài 14: Xem phim & Sở thích',
        exampleSentence: { hanzi: '我吃饭了。', pinyin: 'Wǒ chīfàn le.', vietnamese: 'Tôi ăn cơm rồi.' },
    },

    // ==================== BÀI 15 (LESSON 15) ====================
    {
        id: 'nh1_15_1', hanzi: '机场', pinyin: 'jīchǎng', meanings: ['sân bay', 'san bay'],
        category: 'new-hsk-1', categoryLabel: 'New HSK 1 – Bài 15', lesson: 'nhsk1_15', lessonLabel: 'Bài 15: Sân bay & Hẹn gặp lại',
        exampleSentence: { hanzi: '我们去机场。', pinyin: 'Wǒmen qù jīchǎng.', vietnamese: 'Chúng tôi đi sân bay.' },
    },
    {
        id: 'nh1_15_2', hanzi: '见', pinyin: 'jiàn', meanings: ['gặp', 'gap'],
        category: 'new-hsk-1', categoryLabel: 'New HSK 1 – Bài 15', lesson: 'nhsk1_15', lessonLabel: 'Bài 15: Sân bay & Hẹn gặp lại',
        exampleSentence: { hanzi: '明天见！', pinyin: 'Míngtiān jiàn!', vietnamese: 'Ngày mai gặp nhé!', grammarNote: 'Cách hẹn gặp: [Thời gian] + 见！' },
    },
    {
        id: 'nh1_15_3', hanzi: '大兴', pinyin: 'Dàxīng', meanings: ['Đại Hưng (địa danh)', 'Đại Hưng', 'dai hung'],
        category: 'new-hsk-1', categoryLabel: 'New HSK 1 – Bài 15', lesson: 'nhsk1_15', lessonLabel: 'Bài 15: Sân bay & Hẹn gặp lại',
        exampleSentence: { hanzi: '大兴机场很大。', pinyin: 'Dàxīng jīchǎng hěn dà.', vietnamese: 'Sân bay Đại Hưng rất lớn.' },
    },
    {
        id: 'nh1_15_4', hanzi: '再', pinyin: 'zài', meanings: ['lại; lần nữa', 'lại', 'lần nữa', 'lai', 'lan nua'],
        category: 'new-hsk-1', categoryLabel: 'New HSK 1 – Bài 15', lesson: 'nhsk1_15', lessonLabel: 'Bài 15: Sân bay & Hẹn gặp lại',
        exampleSentence: { hanzi: '我们再见面吧。', pinyin: 'Wǒmen zài jiànmiàn ba.', vietnamese: 'Chúng ta gặp lại nhé.', grammarNote: 'Phó từ "再" đứng trước động từ chỉ hành động lặp lại trong tương lai.' },
    },
    {
        id: 'nh1_15_5', hanzi: '朋友', pinyin: 'péngyou', meanings: ['bạn bè', 'bạn', 'ban be'],
        category: 'new-hsk-1', categoryLabel: 'New HSK 1 – Bài 15', lesson: 'nhsk1_15', lessonLabel: 'Bài 15: Sân bay & Hẹn gặp lại',
        exampleSentence: { hanzi: '他是我的朋友。', pinyin: 'Tā shì wǒ de péngyou.', vietnamese: 'Anh ấy là bạn tôi.' },
    },
    {
        id: 'nh1_15_6', hanzi: '明天', pinyin: 'míngtiān', meanings: ['ngày mai', 'ngay mai'],
        category: 'new-hsk-1', categoryLabel: 'New HSK 1 – Bài 15', lesson: 'nhsk1_15', lessonLabel: 'Bài 15: Sân bay & Hẹn gặp lại',
        exampleSentence: { hanzi: '明天你有时间吗？', pinyin: 'Míngtiān nǐ yǒu shíjiān ma?', vietnamese: 'Ngày mai bạn có thời gian không?' },
    },
    {
        id: 'nh1_15_7', hanzi: '到', pinyin: 'dào', meanings: ['đến', 'tới', 'den', 'toi'],
        category: 'new-hsk-1', categoryLabel: 'New HSK 1 – Bài 15', lesson: 'nhsk1_15', lessonLabel: 'Bài 15: Sân bay & Hẹn gặp lại',
        exampleSentence: { hanzi: '我到机场了。', pinyin: 'Wǒ dào jīchǎng le.', vietnamese: 'Tôi đến sân bay rồi.' },
    },
    {
        id: 'nh1_15_8', hanzi: '欢迎', pinyin: 'huānyíng', meanings: ['hoan nghênh; chào mừng', 'chào mừng', 'hoan nghênh', 'chao mung'],
        category: 'new-hsk-1', categoryLabel: 'New HSK 1 – Bài 15', lesson: 'nhsk1_15', lessonLabel: 'Bài 15: Sân bay & Hẹn gặp lại',
        exampleSentence: { hanzi: '欢迎你来中国。', pinyin: 'Huānyíng nǐ lái Zhōngguó.', vietnamese: 'Chào mừng bạn đến Trung Quốc.', grammarNote: 'Cấu trúc: 欢迎 + S + 来 + [địa điểm].' },
    },
];
