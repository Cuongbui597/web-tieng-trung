export interface PlacementOption {
    id: 'A' | 'B' | 'C' | 'D';
    hanzi: string;
    pinyin?: string;
    vietnamese: string;
}

export interface PlacementQuestion {
    id: number;
    level: 'hsk-1' | 'hsk-2' | 'hsk-3';
    levelNumber: 1 | 2 | 3;
    levelLabel: string;
    levelBadgeColor: string;
    questionHanzi: string;
    questionPinyin: string;
    questionVietnameseHint?: string;
    passage?: string;
    passagePinyin?: string;
    passageTranslation?: string;
    options: PlacementOption[];
    correctOption: 'A' | 'B' | 'C' | 'D';
    explanation: string;
    grammarTopic: string;
}

export const PLACEMENT_QUESTIONS: PlacementQuestion[] = [
    // ==========================================
    // CHẶNG 1: HSK 1 - CƠ BẢN & KHỞI ĐỘNG (Câu 1 -> 7)
    // ==========================================
    {
        id: 1,
        level: 'hsk-1',
        levelNumber: 1,
        levelLabel: 'HSK 1 - Khởi Động',
        levelBadgeColor: 'bg-emerald-100 text-emerald-800 border-emerald-300',
        questionHanzi: '当别人对你说“你好！”时，你应该回答什么？',
        questionPinyin: 'Dāng biérén duì nǐ shuō “Nǐ hǎo!” shí, nǐ yīnggāi huídá shénme?',
        questionVietnameseHint: 'Khi người khác nói với bạn "你好！" (Xin chào!), bạn nên đáp lại bằng câu nào?',
        options: [
            { id: 'A', hanzi: '谢谢！', pinyin: 'Xièxie!', vietnamese: 'Cảm ơn!' },
            { id: 'B', hanzi: '你好！', pinyin: 'Nǐ hǎo!', vietnamese: 'Chào bạn!' },
            { id: 'C', hanzi: '再见！', pinyin: 'Zàijiàn!', vietnamese: 'Tạm biệt!' },
            { id: 'D', hanzi: '不客气！', pinyin: 'Bú kèqi!', vietnamese: 'Đừng khách sáo!' },
        ],
        correctOption: 'B',
        explanation: 'Trong tiếng Trung, khi ai đó chào bạn bằng "你好！" (Nǐ hǎo - Xin chào), lời đáp lịch sự và tự nhiên nhất là chào lại "你好！".',
        grammarTopic: 'Khẩu ngữ chào hỏi cơ bản',
    },
    {
        id: 2,
        level: 'hsk-1',
        levelNumber: 1,
        levelLabel: 'HSK 1 - Khởi Động',
        levelBadgeColor: 'bg-emerald-100 text-emerald-800 border-emerald-300',
        questionHanzi: '句子“我今年十八岁。”中的“十八”是多少？',
        questionPinyin: 'Jùzi “Wǒ jīnnián shíbā suì.” zhōng de “shíbā” shì duōshao?',
        questionVietnameseHint: 'Trong câu "我今年十八岁。" (Tôi năm nay 18 tuổi), từ "十八" là số bao nhiêu?',
        options: [
            { id: 'A', hanzi: '8', pinyin: 'bā', vietnamese: 'Số 8' },
            { id: 'B', hanzi: '18', pinyin: 'shíbā', vietnamese: 'Số 18' },
            { id: 'C', hanzi: '80', pinyin: 'bāshí', vietnamese: 'Số 80' },
            { id: 'D', hanzi: '28', pinyin: 'èrshíbā', vietnamese: 'Số 28' },
        ],
        correctOption: 'B',
        explanation: 'Từ "十" (mười) kết hợp với "八" (tám) tạo thành "十八" (mười tám - 18). Số 8 là "八", số 80 là "八十".',
        grammarTopic: 'Số đếm & Tuổi tác HSK 1',
    },
    {
        id: 3,
        level: 'hsk-1',
        levelNumber: 1,
        levelLabel: 'HSK 1 - Khởi Động',
        levelBadgeColor: 'bg-emerald-100 text-emerald-800 border-emerald-300',
        questionHanzi: '汉字“谢谢”的正确拼音是什么？',
        questionPinyin: 'Hànzì “xièxie” de zhèngquè pīnyīn shì shénme?',
        questionVietnameseHint: 'Phiên âm Pinyin chuẩn của chữ Hán "谢谢" (Cảm ơn) là gì?',
        options: [
            { id: 'A', hanzi: 'xièxie', vietnamese: 'xièxie (Thanh 4 + Thanh nhẹ)' },
            { id: 'B', hanzi: 'xǐexie', vietnamese: 'xǐexie' },
            { id: 'C', hanzi: 'shèyshey', vietnamese: 'shèyshey' },
            { id: 'D', hanzi: 'xiānxian', vietnamese: 'xiānxian' },
        ],
        correctOption: 'A',
        explanation: 'Chữ "谢" có pinyin là xiè (âm đầu x-, vận mẫu -ie, thanh 4). Từ ghép lặp "谢谢" đọc là xièxie (âm tiết thứ hai chuyển thành thanh nhẹ).',
        grammarTopic: 'Quy tắc phát âm & Pinyin',
    },
    {
        id: 4,
        level: 'hsk-1',
        levelNumber: 1,
        levelLabel: 'HSK 1 - Khởi Động',
        levelBadgeColor: 'bg-emerald-100 text-emerald-800 border-emerald-300',
        questionHanzi: '选词填空：这是我的______，我在里面学习汉语。',
        questionPinyin: 'Xuǎn cí tiánkòng: Zhè shì wǒ de ______, wǒ zài lǐmiàn xuéxí Hànyǔ.',
        questionVietnameseHint: 'Chọn từ điền vào chỗ trống: "Đây là ______ của tôi, tôi học tiếng Trung ở bên trong đó."',
        options: [
            { id: 'A', hanzi: '苹果', pinyin: 'píngguǒ', vietnamese: 'Quả táo' },
            { id: 'B', hanzi: '老师', pinyin: 'lǎoshī', vietnamese: 'Thầy cô giáo' },
            { id: 'C', hanzi: '学校', pinyin: 'xuéxiào', vietnamese: 'Trường học' },
            { id: 'D', hanzi: '昨天', pinyin: 'zuótiān', vietnamese: 'Hôm qua' },
        ],
        correctOption: 'C',
        explanation: 'Vế sau có "我在里面学习汉语" (tôi học tiếng Trung ở bên trong đó) chỉ nơi chốn học tập, do đó chỉ có danh từ "学校" (xuéxiào - trường học) là phù hợp ngữ cảnh.',
        grammarTopic: 'Từ vựng nơi chốn HSK 1',
    },
    {
        id: 5,
        level: 'hsk-1',
        levelNumber: 1,
        levelLabel: 'HSK 1 - Khởi Động',
        levelBadgeColor: 'bg-emerald-100 text-emerald-800 border-emerald-300',
        questionHanzi: '选词填空：你是中国人______？',
        questionPinyin: 'Xuǎn cí tiánkòng: Nǐ shì Zhōngguó rén ______?',
        questionVietnameseHint: 'Chọn từ điền vào chỗ trống: "Bạn là người Trung Quốc ______?"',
        options: [
            { id: 'A', hanzi: '吗', pinyin: 'ma', vietnamese: 'Trợ từ nghi vấn "...phải không?"' },
            { id: 'B', hanzi: '呢', pinyin: 'ne', vietnamese: 'Trợ từ ngữ khí "...thế còn?"' },
            { id: 'C', hanzi: '的', pinyin: 'de', vietnamese: 'Trợ từ kết cấu "của"' },
            { id: 'D', hanzi: '了', pinyin: 'le', vietnamese: 'Trợ từ động thái "rồi"' },
        ],
        correctOption: 'A',
        explanation: 'Trợ từ nghi vấn "吗" (ma) đặt ở cuối câu trần thuật để tạo thành câu hỏi phán đoán Yes/No ("Bạn là người Trung Quốc phải không?").',
        grammarTopic: 'Câu hỏi nghi vấn với chữ 吗',
    },
    {
        id: 6,
        level: 'hsk-1',
        levelNumber: 1,
        levelLabel: 'HSK 1 - Khởi Động',
        levelBadgeColor: 'bg-emerald-100 text-emerald-800 border-emerald-300',
        questionHanzi: '选词填空：我口渴了，我想______一杯水。',
        questionPinyin: 'Xuǎn cí tiánkòng: Wǒ kǒu kě le, wǒ xiǎng ______ yì bēi shuǐ.',
        questionVietnameseHint: 'Chọn từ điền vào chỗ trống: "Tôi khát nước rồi, tôi muốn ______ một ly nước."',
        options: [
            { id: 'A', hanzi: '吃', pinyin: 'chī', vietnamese: 'Ăn' },
            { id: 'B', hanzi: '喝', pinyin: 'hē', vietnamese: 'Uống' },
            { id: 'C', hanzi: '听', pinyin: 'tīng', vietnamese: 'Nghe' },
            { id: 'D', hanzi: '买', pinyin: 'mǎi', vietnamese: 'Mua' },
        ],
        correctOption: 'B',
        explanation: 'Đi với "水" (nước) là động từ "喝" (hē - uống) -> "喝水" (uống nước). "吃" dùng cho đồ ăn, "听" dùng cho âm thanh.',
        grammarTopic: 'Động từ hành động cơ bản',
    },
    {
        id: 7,
        level: 'hsk-1',
        levelNumber: 1,
        levelLabel: 'HSK 1 - Khởi Động',
        levelBadgeColor: 'bg-emerald-100 text-emerald-800 border-emerald-300',
        questionHanzi: '选词填空：书在桌子______面，没在地上。',
        questionPinyin: 'Xuǎn cí tiánkòng: Shū zài zhuōzi ______ mian, méi zài dì shang.',
        questionVietnameseHint: 'Chọn từ điền vào chỗ trống: "Sách ở ______ mặt bàn, không ở dưới đất."',
        options: [
            { id: 'A', hanzi: '上', pinyin: 'shàng', vietnamese: 'Trên (bên trên)' },
            { id: 'B', hanzi: '去', pinyin: 'qù', vietnamese: 'Đi' },
            { id: 'C', hanzi: '很', pinyin: 'hěn', vietnamese: 'Rất' },
            { id: 'D', hanzi: '做', pinyin: 'zuò', vietnamese: 'Làm' },
        ],
        correctOption: 'A',
        explanation: 'Phương vị từ "上面" (shàngmian) nghĩa là "phía trên / bên trên". Câu hoàn chỉnh: "书在桌子上面" (Sách ở bên trên mặt bàn).',
        grammarTopic: 'Phương vị từ chỉ nơi chốn',
    },

    // ==========================================
    // CHẶNG 2: HSK 2 - VẬN DỤNG & GIAO TIẾP (Câu 8 -> 14)
    // ==========================================
    {
        id: 8,
        level: 'hsk-2',
        levelNumber: 2,
        levelLabel: 'HSK 2 - Vận Dụng',
        levelBadgeColor: 'bg-amber-100 text-amber-800 border-amber-300',
        questionHanzi: '句子“今天下雨了，天气变冷了。”中的第二个“了”表示什么？',
        questionPinyin: 'Jùzi “Jīntiān xià yǔ le, tiānqì biàn lěng le.” zhōng de dì-èr gè “le” biàoshì shénme?',
        questionVietnameseHint: 'Chữ "了" thứ hai trong câu "Hôm nay mưa rồi, thời tiết trở lạnh rồi." biểu thị điều gì?',
        options: [
            { id: 'A', hanzi: '表示否定', pinyin: 'biǎoshì fǒudìng', vietnamese: 'Biểu thị sự phủ định' },
            { id: 'B', hanzi: '表示情况发生了新的变化', pinyin: 'biǎoshì qíngkuàng fāshēng le xīn de biànhuà', vietnamese: 'Biểu thị trạng thái/tình hình có sự thay đổi mới' },
            { id: 'C', hanzi: '表示疑问', pinyin: 'biǎoshì yíwèn', vietnamese: 'Biểu thị câu hỏi nghi vấn' },
            { id: 'D', hanzi: '表示正在进行', pinyin: 'biǎoshì zhèngzài jìnxíng', vietnamese: 'Biểu thị hành động đang diễn ra' },
        ],
        correctOption: 'B',
        explanation: 'Trợ từ ngữ khí "了" đặt ở cuối câu biểu thị sự xuất hiện của tình huống mới hoặc sự thay đổi trạng thái (trước đó chưa lạnh, nay thời tiết chuyển sang lạnh).',
        grammarTopic: 'Trợ từ ngữ khí 了 biểu thị sự thay đổi',
    },
    {
        id: 9,
        level: 'hsk-2',
        levelNumber: 2,
        levelLabel: 'HSK 2 - Vận Dụng',
        levelBadgeColor: 'bg-amber-100 text-amber-800 border-amber-300',
        questionHanzi: '选词填空：哥哥______弟弟高五厘米。',
        questionPinyin: 'Xuǎn cí tiánkòng: Gēge ______ dìdi gāo wǔ límǐ.',
        questionVietnameseHint: 'Chọn từ điền vào chỗ trống: "Anh trai ______ em trai cao hơn 5 centimet."',
        options: [
            { id: 'A', hanzi: '跟', pinyin: 'gēn', vietnamese: 'Cùng với' },
            { id: 'B', hanzi: '比', pinyin: 'bǐ', vietnamese: 'So với (chữ 比 trong câu so sánh)' },
            { id: 'C', hanzi: '和', pinyin: 'hé', vietnamese: 'Và' },
            { id: 'D', hanzi: '对', pinyin: 'duì', vietnamese: 'Đối với' },
        ],
        correctOption: 'B',
        explanation: 'Cấu trúc câu so sánh hơn trong tiếng Trung: A + 比 + B + Tính từ (+ Độ chênh lệch). "哥哥比弟弟高五厘米" nghĩa là "Anh trai cao hơn em trai 5cm".',
        grammarTopic: 'Cấu trúc câu so sánh chữ 比',
    },
    {
        id: 10,
        level: 'hsk-2',
        levelNumber: 2,
        levelLabel: 'HSK 2 - Vận Dụng',
        levelBadgeColor: 'bg-amber-100 text-amber-800 border-amber-300',
        questionHanzi: '选词填空：你以前去______中国北京吗？',
        questionPinyin: 'Xuǎn cí tiánkòng: Nǐ yǐqián qù ______ Zhōngguó Běijīng ma?',
        questionVietnameseHint: 'Chọn từ điền vào chỗ trống: "Trước đây bạn đã từng đi ______ Bắc Kinh Trung Quốc chưa?"',
        options: [
            { id: 'A', hanzi: '了', pinyin: 'le', vietnamese: 'Rồi' },
            { id: 'B', hanzi: '过', pinyin: 'guo', vietnamese: 'Từng (trợ từ kinh nghiệm)' },
            { id: 'C', hanzi: '着', pinyin: 'zhe', vietnamese: 'Đang (trợ từ trạng thái)' },
            { id: 'D', hanzi: '在', pinyin: 'zài', vietnamese: 'Ở / Đang' },
        ],
        correctOption: 'B',
        explanation: 'Cấu trúc "Động từ + 过" dùng để diễn đạt kinh nghiệm từng trải qua trong quá khứ ("đã từng đi"). Đi cùng từ nhận biết "以前" (trước đây).',
        grammarTopic: 'Trợ từ động thái 过 biểu thị kinh nghiệm',
    },
    {
        id: 11,
        level: 'hsk-2',
        levelNumber: 2,
        levelLabel: 'HSK 2 - Vận Dụng',
        levelBadgeColor: 'bg-amber-100 text-amber-800 border-amber-300',
        questionHanzi: '选量词填空：妈妈给我买了两______新衣服。',
        questionPinyin: 'Xuǎn liàngcí tiánkòng: Māma gěi wǒ mǎi le liǎng ______ xīn yīfu.',
        questionVietnameseHint: 'Chọn lượng từ đúng: "Mẹ mua cho tôi hai ______ quần áo mới."',
        options: [
            { id: 'A', hanzi: '本', pinyin: 'běn', vietnamese: 'Quyển / Cuốn (dùng cho sách, vở)' },
            { id: 'B', hanzi: '件', pinyin: 'jiàn', vietnamese: 'Chiếc / Bộ (dùng cho quần áo, sự việc)' },
            { id: 'C', hanzi: '张', pinyin: 'zhāng', vietnamese: 'Tờ / Tấm (dùng cho giấy, vé, bàn)' },
            { id: 'D', hanzi: '块', pinyin: 'kuài', vietnamese: 'Miếng / Đồng (dùng cho đồng hồ, tiền)' },
        ],
        correctOption: 'B',
        explanation: 'Lượng từ chuẩn cho "衣服" (quần áo) là "件" (jiàn). Ví dụ: "一件衬衫" (một chiếc áo sơ mi), "两件衣服" (hai bộ quần áo).',
        grammarTopic: 'Lượng từ tiếng Trung HSK 2',
    },
    {
        id: 12,
        level: 'hsk-2',
        levelNumber: 2,
        levelLabel: 'HSK 2 - Vận Dụng',
        levelBadgeColor: 'bg-amber-100 text-amber-800 border-amber-300',
        questionHanzi: '选词填空：她汉语说______非常流利。',
        questionPinyin: 'Xuǎn cí tiánkòng: Tā Hànyǔ shuō ______ fēicháng liúlì.',
        questionVietnameseHint: 'Chọn từ điền vào chỗ trống: "Cô ấy nói tiếng Trung rất lưu loát."',
        options: [
            { id: 'A', hanzi: '得', pinyin: 'de', vietnamese: 'Trợ từ kết cấu 得 (nối động từ và bổ ngữ)' },
            { id: 'B', hanzi: '地', pinyin: 'de', vietnamese: 'Trợ từ kết cấu 地 (nối trạng ngữ và động từ)' },
            { id: 'C', hanzi: '的', pinyin: 'de', vietnamese: 'Trợ từ kết cấu 的 (định ngữ)' },
            { id: 'D', hanzi: '到', pinyin: 'dào', vietnamese: 'Đến' },
        ],
        correctOption: 'A',
        explanation: 'Bổ ngữ trạng thái dùng để miêu tả, đánh giá mức độ/kết quả của hành động: "Động từ + 得 + Trạng thái". "说得非常流利" nghĩa là "nói rất lưu loát".',
        grammarTopic: 'Bổ ngữ trạng thái với chữ 得',
    },
    {
        id: 13,
        level: 'hsk-2',
        levelNumber: 2,
        levelLabel: 'HSK 2 - Vận Dụng',
        levelBadgeColor: 'bg-amber-100 text-amber-800 border-amber-300',
        questionHanzi: '问：“这双皮鞋多少钱？” 最合适的回答是：',
        questionPinyin: 'Wèn: “Zhè shuāng píxié duōshao qián?” Zuì héshì de huídá shì:',
        questionVietnameseHint: 'Hỏi: "Đôi giày da này bao nhiêu tiền?" Câu trả lời phù hợp nhất là:',
        options: [
            { id: 'A', hanzi: '现在三点半。', pinyin: 'Xiànzài sān diǎn bàn.', vietnamese: 'Bây giờ là 3 giờ rưỡi.' },
            { id: 'B', hanzi: '两百六十块。', pinyin: 'Liǎng bǎi liùshí kuài.', vietnamese: '260 tệ (đồng).' },
            { id: 'C', hanzi: '味道非常好吃。', pinyin: 'Wèidào fēicháng hǎochī.', vietnamese: 'Mùi vị rất ngon.' },
            { id: 'D', hanzi: '我明天不想去。', pinyin: 'Wǒ míngtiān bù xiǎng qù.', vietnamese: 'Ngày mai tôi không muốn đi.' },
        ],
        correctOption: 'B',
        explanation: 'Câu hỏi "多少钱？" (Bao nhiêu tiền?) dùng để hỏi giá cả trong mua sắm, do đó câu trả lời phải nêu số tiền: "两百六十块" (260 tệ).',
        grammarTopic: 'Giao tiếp hỏi giá & Mua sắm',
    },
    {
        id: 14,
        level: 'hsk-2',
        levelNumber: 2,
        levelLabel: 'HSK 2 - Vận Dụng',
        levelBadgeColor: 'bg-amber-100 text-amber-800 border-amber-300',
        questionHanzi: '选词填空：我家离公司很______，走路五分钟就到了。',
        questionPinyin: 'Xuǎn cí tiánkòng: Wǒ jiā lí gōngsī hěn ______, zǒulù wǔ fēnzhōng jiù dào le.',
        questionVietnameseHint: 'Chọn từ điền vào chỗ trống: "Nhà tôi cách công ty rất ______, đi bộ 5 phút là tới nơi rồi."',
        options: [
            { id: 'A', hanzi: '远', pinyin: 'yuǎn', vietnamese: 'Xa' },
            { id: 'B', hanzi: '近', pinyin: 'jìn', vietnamese: 'Gần' },
            { id: 'C', hanzi: '慢', pinyin: 'màn', vietnamese: 'Chậm' },
            { id: 'D', hanzi: '贵', pinyin: 'guì', vietnamese: 'Đắt' },
        ],
        correctOption: 'B',
        explanation: 'Cấu trúc "A 离 B 很近" (A cách B rất gần). Vế sau có "đi bộ 5 phút là tới" chứng tỏ khoảng cách rất gần, nên chọn "近" (gần).',
        grammarTopic: 'Khoảng cách & Phương hướng với 离',
    },

    // ==========================================
    // CHẶNG 3: HSK 3 - NÂNG CAO & ĐỌC HIỂU (Câu 15 -> 20)
    // ==========================================
    {
        id: 15,
        level: 'hsk-3',
        levelNumber: 3,
        levelLabel: 'HSK 3 - Nâng Cao',
        levelBadgeColor: 'bg-purple-100 text-purple-800 border-purple-300',
        questionHanzi: '选词填空：离开办公室前，请你把空调______。',
        questionPinyin: 'Xuǎn cí tiánkòng: Líkāi bàngōngshì qián, qǐng nǐ bǎ kōngtiáo ______.',
        questionVietnameseHint: 'Chọn từ điền vào chỗ trống: "Trước khi rời khỏi văn phòng, xin bạn hãy tắt điều hòa ______."',
        options: [
            { id: 'A', hanzi: '关上', pinyin: 'guānshang', vietnamese: 'Tắt đi / Đóng lại' },
            { id: 'B', hanzi: '开车', pinyin: 'kāichē', vietnamese: 'Lái xe' },
            { id: 'C', hanzi: '借给', pinyin: 'jiègěi', vietnamese: 'Cho mượn' },
            { id: 'D', hanzi: '拿来', pinyin: 'nálái', vietnamese: 'Mang lại' },
        ],
        correctOption: 'A',
        explanation: 'Cấu trúc câu chữ 把: "把 + Đối tượng (空调) + Động từ (关) + Bổ ngữ (上)". Hành động phù hợp nhất khi rời văn phòng đối với điều hòa là "关上" (tắt đi).',
        grammarTopic: 'Cấu trúc câu chữ 把 đặc trưng',
    },
    {
        id: 16,
        level: 'hsk-3',
        levelNumber: 3,
        levelLabel: 'HSK 3 - Nâng Cao',
        levelBadgeColor: 'bg-purple-100 text-purple-800 border-purple-300',
        questionHanzi: '选词填空：桌子上的玻璃杯被小猫______碎了。',
        questionPinyin: 'Xuǎn cí tiánkòng: Zhuōzi shang de bōlibēi bèi xiǎomāo ______ suì le.',
        questionVietnameseHint: 'Chọn từ điền vào chỗ trống: "Chiếc ly thủy tinh trên bàn bị con mèo con ______ vỡ rồi."',
        options: [
            { id: 'A', hanzi: '碰', pinyin: 'pèng', vietnamese: 'Va quẹt / Đụng vào' },
            { id: 'B', hanzi: '喝', pinyin: 'hē', vietnamese: 'Uống' },
            { id: 'C', hanzi: '走', pinyin: 'zǒu', vietnamese: 'Đi' },
            { id: 'D', hanzi: '听', pinyin: 'tīng', vietnamese: 'Nghe' },
        ],
        correctOption: 'A',
        explanation: 'Cấu trúc câu bị động chữ 被: "Chủ thể bị tác động (玻璃杯) + 被 + Tác nhân (小猫) + Động từ (碰) + Kết quả (碎了)". Động từ "碰" (va đụng) làm ly vỡ.',
        grammarTopic: 'Cấu trúc câu bị động chữ 被',
    },
    {
        id: 17,
        level: 'hsk-3',
        levelNumber: 3,
        levelLabel: 'HSK 3 - Nâng Cao',
        levelBadgeColor: 'bg-purple-100 text-purple-800 border-purple-300',
        questionHanzi: '选关联词填空：______今天工作非常忙，______大家一点儿也不觉得累。',
        questionPinyin: 'Xuǎn guānliáncí tiánkòng: ______ jīntiān gōngzuò fēicháng máng, ______ dàjiā yìdiǎnr yě bù juéde lèi.',
        questionVietnameseHint: 'Chọn cặp liên từ thích hợp: "______ hôm nay công việc rất bận rộn, ______ mọi người một chút cũng không thấy mệt."',
        options: [
            { id: 'A', hanzi: '因为……所以……', pinyin: 'Yīnwèi... suǒyǐ...', vietnamese: 'Bởi vì... cho nên...' },
            { id: 'B', hanzi: '虽然……但是……', pinyin: 'Suīrán... dànshì...', vietnamese: 'Tuy rằng... nhưng mà...' },
            { id: 'C', hanzi: '如果……就……', pinyin: 'Rúguǒ... jiù...', vietnamese: 'Nếu như... thì...' },
            { id: 'D', hanzi: '不但……而且……', pinyin: 'Búdàn... érqiě...', vietnamese: 'Không những... mà còn...' },
        ],
        correctOption: 'B',
        explanation: 'Hai phân câu biểu thị mối quan hệ tương phản, chuyển ngoặt (công việc rất bận đối lập với việc không hề thấy mệt), do đó cần dùng cặp liên từ "虽然……但是……".',
        grammarTopic: 'Liên từ chuyển ngoặt 虽然...但是...',
    },
    {
        id: 18,
        level: 'hsk-3',
        levelNumber: 3,
        levelLabel: 'HSK 3 - Nâng Cao',
        levelBadgeColor: 'bg-purple-100 text-purple-800 border-purple-300',
        questionHanzi: '选补语填空：外面开始下大雪了，天气太冷，我们快______屋里去吧！',
        questionPinyin: 'Xuǎn bǔyǔ tiánkòng: Wàimiàn kāishǐ xià dà xuě le, tiānqì tài lěng, wǒmen kuài ______ wū li qù ba!',
        questionVietnameseHint: 'Chọn bổ ngữ xu hướng đúng: "Bên ngoài bắt đầu có tuyết rơi lớn rồi, trời lạnh quá, chúng ta mau ______ trong phòng đi thôi!"',
        options: [
            { id: 'A', hanzi: '走下', pinyin: 'zǒuxia', vietnamese: 'Đi xuống' },
            { id: 'B', hanzi: '走进', pinyin: 'zǒujìn', vietnamese: 'Bước vào' },
            { id: 'C', hanzi: '站起', pinyin: 'zhànqǐ', vietnamese: 'Đứng lên' },
            { id: 'D', hanzi: '跑出', pinyin: 'pǎochū', vietnamese: 'Chạy ra' },
        ],
        correctOption: 'B',
        explanation: 'Bổ ngữ xu hướng chỉ hướng chuyển động từ bên ngoài vào bên trong kết hợp với "去": "走进屋里去" (bước vào trong phòng).',
        grammarTopic: 'Bổ ngữ xu hướng phức tạp',
    },
    {
        id: 19,
        level: 'hsk-3',
        levelNumber: 3,
        levelLabel: 'HSK 3 - Nâng Cao',
        levelBadgeColor: 'bg-purple-100 text-purple-800 border-purple-300',
        questionHanzi: '选词填空：经过大家的共同努力，这个生产上的难题终于得到______了。',
        questionPinyin: 'Xuǎn cí tiánkòng: Jīngguò dàjiā de gòngtóng nǔlì, zhè ge shēngchǎn shang de nántí zhōngyú dédào ______ le.',
        questionVietnameseHint: 'Chọn từ điền vào chỗ trống: "Trải qua sự nỗ lực chung của mọi người, bài toán khó trong sản xuất này cuối cùng đã được ______ rồi."',
        options: [
            { id: 'A', hanzi: '解决', pinyin: 'jiějué', vietnamese: 'Giải quyết' },
            { id: 'B', hanzi: '决定', pinyin: 'juédìng', vietnamese: 'Quyết định' },
            { id: 'C', hanzi: '影响', pinyin: 'yǐngxiǎng', vietnamese: 'Ảnh hưởng' },
            { id: 'D', hanzi: '参加', pinyin: 'cānjiā', vietnamese: 'Tham gia' },
        ],
        correctOption: 'A',
        explanation: 'Cụm từ cố định trong công việc và thực tế: "得到解决" nghĩa là "được giải quyết ổn thỏa". Đi với "难题" (vấn đề nan giải / bài toán khó).',
        grammarTopic: 'Từ vựng công xưởng & Doanh nghiệp HSK 3',
    },
    {
        id: 20,
        level: 'hsk-3',
        levelNumber: 3,
        levelLabel: 'HSK 3 - Nâng Cao',
        levelBadgeColor: 'bg-purple-100 text-purple-800 border-purple-300',
        questionHanzi: '根据短文回答问题：为什么大家推荐李明去上海培训？',
        questionPinyin: 'Gēnjù duǎnwén huídá wèntí: Wèishénme dàjiā tuījiàn Lǐ Míng qù Shànghǎi péixùn?',
        questionVietnameseHint: 'Căn cứ vào đoạn văn sau, hãy trả lời câu hỏi: Vì sao mọi người đề cử Lý Minh đi Thượng Hải đào tạo?',
        passage: '“李明平时工作非常努力，总是热心帮助同事。这次公司选拔优秀员工去中国上海培训半年，大家都一致推荐他去。”',
        passagePinyin: '“Lǐ Míng píngshí gōngzuò fēicháng nǔlì, zǒngshì rèxīn bāngzhù tóngshì. Zhè cì gōngsī xuǎnbá yōuxiù yuángōng qù Zhōngguó Shànghǎi péixùn bàn nián, dàjiā dōu yízhì tuījiàn tā qù.”',
        passageTranslation: '“Lý Minh ngày thường làm việc rất chăm chỉ, luôn nhiệt tình giúp đỡ đồng nghiệp. Lần này công ty tuyển chọn nhân viên xuất sắc đi Thượng Hải (Trung Quốc) đào tạo nửa năm, mọi người đều nhất trí đề cử anh ấy đi.”',
        options: [
            { id: 'A', hanzi: '因为他是上海人。', pinyin: 'Yīnwèi tā shì Shànghǎi rén.', vietnamese: 'Vì anh ấy là người Thượng Hải.' },
            { id: 'B', hanzi: '因为他平时工作努力，表现优秀。', pinyin: 'Yīnwèi tā píngshí gōngzuò nǔlì, biǎoxiàn yōuxiù.', vietnamese: 'Vì anh ấy làm việc chăm chỉ và thể hiện xuất sắc.' },
            { id: 'C', hanzi: '因为他刚进公司工作不久。', pinyin: 'Yīnwèi tā gāng jìn gōngsī gōngzuò bù jiǔ.', vietnamese: 'Vì anh ấy mới vào công ty chưa lâu.' },
            { id: 'D', hanzi: '因为他不想在工厂上班了。', pinyin: 'Yīnwèi tā bù xiǎng zài gōngchǎng shàngbān le.', vietnamese: 'Vì anh ấy không muốn làm việc ở nhà máy nữa.' },
        ],
        correctOption: 'B',
        explanation: 'Đoạn văn nêu rõ hai phẩm chất: "工作非常努力" (làm việc rất chăm chỉ) và công ty cần "选拔优秀员工" (tuyển chọn nhân viên xuất sắc), do đó đáp án B là hoàn toàn chính xác theo nội dung suy luận của bài.',
        grammarTopic: 'Đọc hiểu & Suy luận đoạn văn HSK 3',
    },
];

export interface PlacementResultTier {
    level: string;
    levelName: string;
    scoreRange: [number, number];
    badgeColor: string;
    textColor: string;
    title: string;
    description: string;
    recommendedCourse: {
        title: string;
        href: string;
        description: string;
        badge: string;
    };
    strengths: string[];
    improvements: string[];
}

export const PLACEMENT_TIERS: PlacementResultTier[] = [
    {
        level: 'HSK 1',
        levelName: 'Sơ Cấp / Mất Gốc',
        scoreRange: [0, 7],
        badgeColor: 'bg-emerald-100 text-emerald-800 border-emerald-300',
        textColor: 'text-emerald-700',
        title: 'Trình Độ Sơ Cấp (Mới Bắt Đầu / Mất Gốc)',
        description: 'Bạn đang ở giai đoạn khởi đầu làm quen với tiếng Trung. Cần tập trung xây dựng nền tảng phiên âm Pinyin chuẩn ngữ điệu, quy tắc viết chữ Hán và các mẫu câu giao tiếp đơn giản hàng ngày.',
        recommendedCourse: {
            title: 'Khóa Học HSK 1 – Sơ Cấp & Phát Âm Chuẩn',
            href: '/khoa-hoc/hsk-1',
            description: 'Làm chủ 150 từ vựng cốt lõi, bảng chữ cái Pinyin, giao tiếp tự tin các chủ đề đời sống cơ bản chỉ sau 24 buổi.',
            badge: 'Khuyên dùng cho bạn ⭐',
        },
        strengths: [
            'Có tinh thần học hỏi và sẵn sàng tiếp cận ngôn ngữ mới.',
            'Dễ dàng tiếp thu cách phát âm chuẩn ngay từ đầu mà không bị bỡ ngỡ.',
        ],
        improvements: [
            'Luyện tập nhận diện thanh điệu và các vận mẫu khó trong Pinyin.',
            'Tích lũy vốn từ vựng cơ bản về số đếm, chào hỏi và đồ vật quen thuộc.',
        ],
    },
    {
        level: 'HSK 2',
        levelName: 'Cơ Bản / Tiền Trung Cấp',
        scoreRange: [8, 14],
        badgeColor: 'bg-amber-100 text-amber-800 border-amber-300',
        textColor: 'text-amber-700',
        title: 'Trình Độ Cơ Bản (Vững HSK 1 – Sẵn Sàng Vào HSK 2)',
        description: 'Chúc mừng bạn! Bạn đã nắm chắc nền tảng từ vựng cơ bản và câu đơn. Bạn hoàn toàn đủ năng lực để bước tiếp vào chương trình HSK 2, làm chủ các cấu trúc so sánh chữ 比, trợ từ 了/过 và lượng từ trong đời sống.',
        recommendedCourse: {
            title: 'Khóa Học HSK 2 – Cơ Bản & Giao Tiếp Đời Sống',
            href: '/khoa-hoc/hsk-2',
            description: 'Mở rộng lên 300+ từ vựng, tự tin mua sắm, trả giá, chỉ đường, hỏi giờ và giao tiếp lưu loát với người bản xứ.',
            badge: 'Lộ trình tối ưu nhất 🚀',
        },
        strengths: [
            'Nhận biết chữ Hán và Pinyin tốt, phản xạ nhanh với các câu giao tiếp thông thường.',
            'Hiểu rõ cấu trúc câu đơn giản và các câu hỏi nghi vấn.',
        ],
        improvements: [
            'Nắm chắc các trợ từ động thái (了, 过, 着) và phân biệt lượng từ.',
            'Mở rộng câu ghép so sánh và bổ ngữ trạng thái với chữ 得.',
        ],
    },
    {
        level: 'HSK 3',
        levelName: 'Trung Cấp / Thực Chiến',
        scoreRange: [15, 20],
        badgeColor: 'bg-purple-100 text-purple-800 border-purple-300',
        textColor: 'text-purple-700',
        title: 'Trình Độ Trung Cấp (Nền Tảng Vững Chắc – HSK 3+)',
        description: 'Rất xuất sắc! Bạn sở hữu nền tảng tiếng Trung rất tốt, hiểu sâu cấu trúc câu chữ 把, câu bị động 被, liên từ phức hợp và có khả năng đọc hiểu suy luận đoạn văn. Bạn nên vào thẳng khóa HSK 3 hoặc Tiếng Trung Thực Chiến Công Xưởng / Doanh Nghiệp.',
        recommendedCourse: {
            title: 'Khóa Học HSK 3 – Trung Cấp & Giao Tiếp Doanh Nghiệp',
            href: '/khoa-hoc/hsk-3',
            description: 'Làm chủ 600+ từ vựng, đọc hiểu văn bản dài, đàm phán hợp đồng, họp hành và giải quyết công việc tự tin.',
            badge: 'Khóa học bứt phá 🏆',
        },
        strengths: [
            'Nắm chắc các cấu trúc ngữ pháp phức tạp nhất của tiếng Trung hiện đại.',
            'Kỹ năng đọc hiểu và suy luận ngữ cảnh rất tốt.',
        ],
        improvements: [
            'Nâng cao phản xạ đàm thoại nhanh và từ vựng chuyên ngành dệt may / công xưởng / thương mại.',
            'Luyện viết đoạn văn và thuyết trình bằng tiếng Trung.',
        ],
    },
];
