export interface PlacementOption {
    id: 'A' | 'B' | 'C' | 'D';
    text: string;
    pinyin?: string;
    subtext?: string;
}

export interface PlacementQuestion {
    id: number;
    level: 'hsk-1' | 'hsk-2';
    levelNumber: 1 | 2;
    levelLabel: string;
    levelBadgeColor: string;
    questionPrompt: string;
    sentenceHanzi?: string;
    sentencePinyin?: string;
    options: PlacementOption[];
    correctOption: 'A' | 'B' | 'C' | 'D';
    explanation: string;
    grammarTopic: string;
}

export const PLACEMENT_QUESTIONS: PlacementQuestion[] = [
    // ==========================================
    // PHẦN 1: 15 CÂU HSK 1 SIÊU DỄ (Câu 1 -> 15)
    // ==========================================
    {
        id: 1,
        level: 'hsk-1',
        levelNumber: 1,
        levelLabel: 'HSK 1 - Dễ',
        levelBadgeColor: 'bg-emerald-100 text-emerald-800 border-emerald-300',
        questionPrompt: 'Lời chào "你好" (Nǐ hǎo) trong tiếng Việt có nghĩa là gì?',
        sentenceHanzi: '你好！',
        sentencePinyin: 'Nǐ hǎo!',
        options: [
            { id: 'A', text: 'Xin chào / Chào bạn' },
            { id: 'B', text: 'Tạm biệt' },
            { id: 'C', text: 'Cảm ơn' },
            { id: 'D', text: 'Xin lỗi' },
        ],
        correctOption: 'A',
        explanation: '"你好" (Nǐ hǎo) là lời chào hỏi cơ bản và quen thuộc nhất trong tiếng Trung, có nghĩa là "Xin chào" hoặc "Chào bạn".',
        grammarTopic: 'Chào hỏi cơ bản HSK 1',
    },
    {
        id: 2,
        level: 'hsk-1',
        levelNumber: 1,
        levelLabel: 'HSK 1 - Dễ',
        levelBadgeColor: 'bg-emerald-100 text-emerald-800 border-emerald-300',
        questionPrompt: 'Chữ Hán "三" (sān) tương ứng với số mấy?',
        sentenceHanzi: '三',
        sentencePinyin: 'sān',
        options: [
            { id: 'A', text: 'Số 1' },
            { id: 'B', text: 'Số 2' },
            { id: 'C', text: 'Số 3' },
            { id: 'D', text: 'Số 4' },
        ],
        correctOption: 'C',
        explanation: 'Trong tiếng Trung: 一 (yī) = 1, 二 (èr) = 2, 三 (sān) = 3, 四 (sì) = 4. Vì vậy "三" là số 3.',
        grammarTopic: 'Số đếm cơ bản HSK 1',
    },
    {
        id: 3,
        level: 'hsk-1',
        levelNumber: 1,
        levelLabel: 'HSK 1 - Dễ',
        levelBadgeColor: 'bg-emerald-100 text-emerald-800 border-emerald-300',
        questionPrompt: 'Từ "谢谢" (xièxie) dùng trong trường hợp nào?',
        sentenceHanzi: '谢谢！',
        sentencePinyin: 'Xièxie!',
        options: [
            { id: 'A', text: 'Khi muốn cảm ơn' },
            { id: 'B', text: 'Khi chào tạm biệt' },
            { id: 'C', text: 'Khi muốn xin lỗi' },
            { id: 'D', text: 'Khi khen ngợi ai đó' },
        ],
        correctOption: 'A',
        explanation: '"谢谢" (xièxie) nghĩa là "Cảm ơn", dùng để bày tỏ sự biết ơn khi người khác giúp đỡ mình.',
        grammarTopic: 'Khẩu ngữ cảm ơn HSK 1',
    },
    {
        id: 4,
        level: 'hsk-1',
        levelNumber: 1,
        levelLabel: 'HSK 1 - Dễ',
        levelBadgeColor: 'bg-emerald-100 text-emerald-800 border-emerald-300',
        questionPrompt: 'Đại từ xưng hô "我" (wǒ) trong tiếng Việt có nghĩa là gì?',
        sentenceHanzi: '我',
        sentencePinyin: 'wǒ',
        options: [
            { id: 'A', text: 'Tôi / Mình / Em' },
            { id: 'B', text: 'Bạn / Anh / Chị' },
            { id: 'C', text: 'Anh ấy / Cô ấy' },
            { id: 'D', text: 'Chúng tôi / Các bạn' },
        ],
        correctOption: 'A',
        explanation: '"我" (wǒ) là đại từ nhân xưng ngôi thứ nhất số ít (Tôi/Mình). "你" (nǐ) là Bạn, "他/她" (tā) là Anh ấy/Cô ấy.',
        grammarTopic: 'Đại từ nhân xưng HSK 1',
    },
    {
        id: 5,
        level: 'hsk-1',
        levelNumber: 1,
        levelLabel: 'HSK 1 - Dễ',
        levelBadgeColor: 'bg-emerald-100 text-emerald-800 border-emerald-300',
        questionPrompt: 'Từ "妈妈" (māma) trong tiếng Việt có nghĩa là ai?',
        sentenceHanzi: '妈妈',
        sentencePinyin: 'māma',
        options: [
            { id: 'A', text: 'Bố / Ba' },
            { id: 'B', text: 'Mẹ / Má' },
            { id: 'C', text: 'Anh trai' },
            { id: 'D', text: 'Chị gái' },
        ],
        correctOption: 'B',
        explanation: '"妈妈" (māma) nghĩa là Mẹ. Bố là "爸爸" (bàba), anh trai là "哥哥" (gēge), chị gái là "姐姐" (jiějie).',
        grammarTopic: 'Từ vựng gia đình HSK 1',
    },
    {
        id: 6,
        level: 'hsk-1',
        levelNumber: 1,
        levelLabel: 'HSK 1 - Dễ',
        levelBadgeColor: 'bg-emerald-100 text-emerald-800 border-emerald-300',
        questionPrompt: 'Chọn từ đúng điền vào chỗ trống: "Tôi là người Việt Nam."',
        sentenceHanzi: '我 ______ 越南人。',
        sentencePinyin: 'Wǒ ______ Yuènán rén.',
        options: [
            { id: 'A', text: '是', pinyin: 'shì', subtext: 'là' },
            { id: 'B', text: '不', pinyin: 'bù', subtext: 'không' },
            { id: 'C', text: '很', pinyin: 'hěn', subtext: 'rất' },
            { id: 'D', text: '吗', pinyin: 'ma', subtext: 'phải không' },
        ],
        correctOption: 'A',
        explanation: 'Động từ "是" (shì) mang nghĩa là "là". Cấu trúc: A + 是 + B ("我 是 越南人" = Tôi là người Việt Nam).',
        grammarTopic: 'Động từ phán đoán 是',
    },
    {
        id: 7,
        level: 'hsk-1',
        levelNumber: 1,
        levelLabel: 'HSK 1 - Dễ',
        levelBadgeColor: 'bg-emerald-100 text-emerald-800 border-emerald-300',
        questionPrompt: 'Khi kết thúc cuộc gặp gỡ và chào tạm biệt ra về, người ta nói câu nào sau đây?',
        options: [
            { id: 'A', text: '再见！', pinyin: 'Zàijiàn!', subtext: 'Tạm biệt!' },
            { id: 'B', text: '你好！', pinyin: 'Nǐ hǎo!', subtext: 'Xin chào!' },
            { id: 'C', text: '谢谢！', pinyin: 'Xièxie!', subtext: 'Cảm ơn!' },
            { id: 'D', text: '对不起！', pinyin: 'Duìbuqǐ!', subtext: 'Xin lỗi!' },
        ],
        correctOption: 'A',
        explanation: '"再见" (Zàijiàn) có nghĩa là "Tạm biệt" (hẹn gặp lại). Khi kết thúc cuộc gặp gỡ và chào tạm biệt ra về, người ta nói "再见！".',
        grammarTopic: 'Khẩu ngữ tạm biệt HSK 1',
    },
    {
        id: 8,
        level: 'hsk-1',
        levelNumber: 1,
        levelLabel: 'HSK 1 - Dễ',
        levelBadgeColor: 'bg-emerald-100 text-emerald-800 border-emerald-300',
        questionPrompt: 'Từ "水" (shuǐ) chỉ đồ vật hoặc đồ uống nào sau đây?',
        sentenceHanzi: '水',
        sentencePinyin: 'shuǐ',
        options: [
            { id: 'A', text: 'Cơm' },
            { id: 'B', text: 'Nước / Nước lọc' },
            { id: 'C', text: 'Trà' },
            { id: 'D', text: 'Sữa tươi' },
        ],
        correctOption: 'B',
        explanation: '"水" (shuǐ) có nghĩa là Nước / Nước uống. Trà là "茶" (chá), sữa là "牛奶" (niúnǎi), cơm là "米饭" (mǐfàn).',
        grammarTopic: 'Từ vựng ăn uống HSK 1',
    },
    {
        id: 9,
        level: 'hsk-1',
        levelNumber: 1,
        levelLabel: 'HSK 1 - Dễ',
        levelBadgeColor: 'bg-emerald-100 text-emerald-800 border-emerald-300',
        questionPrompt: 'Từ "今天" (jīntiān) dùng để chỉ mốc thời gian nào?',
        sentenceHanzi: '今天',
        sentencePinyin: 'jīntiān',
        options: [
            { id: 'A', text: 'Hôm qua' },
            { id: 'B', text: 'Hôm nay' },
            { id: 'C', text: 'Ngày mai' },
            { id: 'D', text: 'Buổi tối' },
        ],
        correctOption: 'B',
        explanation: '"今天" (jīntiān) nghĩa là Hôm nay. Hôm qua là "昨天" (zuótiān), ngày mai là "明天" (míngtiān).',
        grammarTopic: 'Thời gian HSK 1',
    },
    {
        id: 10,
        level: 'hsk-1',
        levelNumber: 1,
        levelLabel: 'HSK 1 - Dễ',
        levelBadgeColor: 'bg-emerald-100 text-emerald-800 border-emerald-300',
        questionPrompt: 'Chọn từ thích hợp điền vào chỗ trống: "Tôi muốn ăn cơm."',
        sentenceHanzi: '我想吃 ______。',
        sentencePinyin: 'Wǒ xiǎng chī ______.',
        options: [
            { id: 'A', text: '米饭', pinyin: 'mǐfàn', subtext: 'cơm' },
            { id: 'B', text: '喝', pinyin: 'hē', subtext: 'uống (động từ)' },
            { id: 'C', text: '听', pinyin: 'tīng', subtext: 'nghe (động từ)' },
            { id: 'D', text: '昨天', pinyin: 'zuótiān', subtext: 'hôm qua' },
        ],
        correctOption: 'A',
        explanation: '"吃" là động từ Ăn, đi kèm với món ăn "米饭" (cơm). "我想吃米饭" = Tôi muốn ăn cơm.',
        grammarTopic: 'Từ vựng ẩm thực HSK 1',
    },
    {
        id: 11,
        level: 'hsk-1',
        levelNumber: 1,
        levelLabel: 'HSK 1 - Dễ',
        levelBadgeColor: 'bg-emerald-100 text-emerald-800 border-emerald-300',
        questionPrompt: 'Để chuyển câu "Anh ấy là bác sĩ." thành câu hỏi "Anh ấy là bác sĩ phải không?", ta thêm từ nào vào cuối câu?',
        sentenceHanzi: '他是医生 ______？',
        sentencePinyin: 'Tā shì yīshēng ______?',
        options: [
            { id: 'A', text: '吗', pinyin: 'ma', subtext: 'phải không / à' },
            { id: 'B', text: '呢', pinyin: 'ne', subtext: 'thế / còn... thì sao' },
            { id: 'C', text: '的', pinyin: 'de', subtext: 'của' },
            { id: 'D', text: '很', pinyin: 'hěn', subtext: 'rất' },
        ],
        correctOption: 'A',
        explanation: 'Trợ từ nghi vấn "吗" (ma) đặt ở cuối câu trần thuật để tạo thành câu hỏi Có... không / Phải... không.',
        grammarTopic: 'Trợ từ nghi vấn 吗',
    },
    {
        id: 12,
        level: 'hsk-1',
        levelNumber: 1,
        levelLabel: 'HSK 1 - Dễ',
        levelBadgeColor: 'bg-emerald-100 text-emerald-800 border-emerald-300',
        questionPrompt: 'Chữ Hán "十" (shí) tương ứng với số mấy?',
        sentenceHanzi: '十',
        sentencePinyin: 'shí',
        options: [
            { id: 'A', text: 'Số 5' },
            { id: 'B', text: 'Số 8' },
            { id: 'C', text: 'Số 10' },
            { id: 'D', text: 'Số 100' },
        ],
        correctOption: 'C',
        explanation: '"十" (shí) là số 10. Số 5 là "五" (wǔ), số 8 là "八" (bā), số 100 là "百" (bǎi).',
        grammarTopic: 'Số đếm HSK 1',
    },
    {
        id: 13,
        level: 'hsk-1',
        levelNumber: 1,
        levelLabel: 'HSK 1 - Dễ',
        levelBadgeColor: 'bg-emerald-100 text-emerald-800 border-emerald-300',
        questionPrompt: 'Từ "老师" (lǎoshī) chỉ nghề nghiệp nào trong xã hội?',
        sentenceHanzi: '老师',
        sentencePinyin: 'lǎoshī',
        options: [
            { id: 'A', text: 'Thầy cô giáo' },
            { id: 'B', text: 'Bác sĩ' },
            { id: 'C', text: 'Kỹ sư' },
            { id: 'D', text: 'Học sinh' },
        ],
        correctOption: 'A',
        explanation: '"老师" (lǎoshī) nghĩa là Thầy cô giáo / Giáo viên. Bác sĩ là "医生" (yīshēng), học sinh là "学生" (xuésheng).',
        grammarTopic: 'Từ vựng nghề nghiệp HSK 1',
    },
    {
        id: 14,
        level: 'hsk-1',
        levelNumber: 1,
        levelLabel: 'HSK 1 - Dễ',
        levelBadgeColor: 'bg-emerald-100 text-emerald-800 border-emerald-300',
        questionPrompt: 'Từ nào mang nghĩa trái ngược với từ "大" (dà - to lớn)?',
        sentenceHanzi: '大',
        sentencePinyin: 'dà',
        options: [
            { id: 'A', text: '小', pinyin: 'xiǎo', subtext: 'nhỏ bé' },
            { id: 'B', text: '多', pinyin: 'duō', subtext: 'nhiều' },
            { id: 'C', text: '好', pinyin: 'hǎo', subtext: 'tốt' },
            { id: 'D', text: '白', pinyin: 'bái', subtext: 'trắng' },
        ],
        correctOption: 'A',
        explanation: '"大" (dà - to lớn) trái nghĩa với "小" (xiǎo - nhỏ bé). Cặp từ "大小" (to nhỏ) là kiến thức rất quen thuộc của HSK 1.',
        grammarTopic: 'Tính từ trái nghĩa HSK 1',
    },
    {
        id: 15,
        level: 'hsk-1',
        levelNumber: 1,
        levelLabel: 'HSK 1 - Dễ',
        levelBadgeColor: 'bg-emerald-100 text-emerald-800 border-emerald-300',
        questionPrompt: 'Câu "他在家。" (Tā zài jiā.) có nghĩa là gì?',
        sentenceHanzi: '他在家。',
        sentencePinyin: 'Tā zài jiā.',
        options: [
            { id: 'A', text: 'Anh ấy ở nhà.' },
            { id: 'B', text: 'Anh ấy đi làm.' },
            { id: 'C', text: 'Anh ấy đi học.' },
            { id: 'D', text: 'Anh ấy đang ngủ.' },
        ],
        correctOption: 'A',
        explanation: '"在" (zài) là ở/tại, "家" (jiā) là nhà. "他在家。" = Anh ấy ở nhà.',
        grammarTopic: 'Cấu trúc nơi chốn với 在',
    },

    // ==========================================
    // PHẦN 2: 5 CÂU HSK 2 THỬ THÁCH (Câu 16 -> 20)
    // ==========================================
    {
        id: 16,
        level: 'hsk-2',
        levelNumber: 2,
        levelLabel: 'HSK 2 - Thử Thách',
        levelBadgeColor: 'bg-amber-100 text-amber-800 border-amber-300',
        questionPrompt: 'Chọn lượng từ chuẩn điền vào chỗ trống: "Tôi đọc một quyển sách."',
        sentenceHanzi: '我看了一 ______ 书。',
        sentencePinyin: 'Wǒ kànle yì ______ shū.',
        options: [
            { id: 'A', text: '本', pinyin: 'běn', subtext: 'quyển / cuốn (dùng cho sách vở)' },
            { id: 'B', text: '件', pinyin: 'jiàn', subtext: 'chiếc / cái (dùng cho áo, sự việc)' },
            { id: 'C', text: '张', pinyin: 'zhāng', subtext: 'tấm / tờ (dùng cho giấy, vé, bàn)' },
            { id: 'D', text: '个', pinyin: 'gè', subtext: 'cái (lượng từ chung)' },
        ],
        correctOption: 'A',
        explanation: 'Lượng từ chuẩn xác chuyên dùng cho sách, vở, từ điển là "本" (běn). Ví dụ: 一本书 (một quyển sách).',
        grammarTopic: 'Lượng từ danh từ HSK 2',
    },
    {
        id: 17,
        level: 'hsk-2',
        levelNumber: 2,
        levelLabel: 'HSK 2 - Thử Thách',
        levelBadgeColor: 'bg-amber-100 text-amber-800 border-amber-300',
        questionPrompt: 'Trong câu so sánh hơn "Hôm nay lạnh hơn hôm qua", ta điền từ nào vào chỗ trống?',
        sentenceHanzi: '今天 ______ 昨天冷。',
        sentencePinyin: 'Jīntiān ______ zuótiān lěng.',
        options: [
            { id: 'A', text: '比', pinyin: 'bǐ', subtext: 'so với / hơn' },
            { id: 'B', text: '跟', pinyin: 'gēn', subtext: 'cùng / với' },
            { id: 'C', text: '和', pinyin: 'hé', subtext: 'và' },
            { id: 'D', text: '很', pinyin: 'hěn', subtext: 'rất' },
        ],
        correctOption: 'A',
        explanation: 'Cấu trúc câu so sánh hơn trong tiếng Trung: A + 比 + B + Tính từ ("今天 比 昨天 冷" = Hôm nay lạnh hơn hôm qua).',
        grammarTopic: 'Cấu trúc so sánh chữ 比',
    },
    {
        id: 18,
        level: 'hsk-2',
        levelNumber: 2,
        levelLabel: 'HSK 2 - Thử Thách',
        levelBadgeColor: 'bg-amber-100 text-amber-800 border-amber-300',
        questionPrompt: 'Để hỏi về trải nghiệm "Bạn đã từng đi Bắc Kinh chưa?", ta điền trợ từ nào sau động từ?',
        sentenceHanzi: '你去 ______ 北京吗？',
        sentencePinyin: 'Nǐ qù ______ Běijīng ma?',
        options: [
            { id: 'A', text: '过', pinyin: 'guo', subtext: 'đã từng (trợ từ kinh nghiệm)' },
            { id: 'B', text: '了', pinyin: 'le', subtext: 'rồi (biểu thị hoàn thành)' },
            { id: 'C', text: '着', pinyin: 'zhe', subtext: 'đang (biểu thị trạng thái tiếp diễn)' },
            { id: 'D', text: '在', pinyin: 'zài', subtext: 'ở / đang' },
        ],
        correctOption: 'A',
        explanation: 'Trợ từ động thái "过" (guo) đứng ngay sau động từ để biểu thị hành động đã từng xảy ra trong quá khứ (từng trải qua).',
        grammarTopic: 'Trợ từ động thái kinh nghiệm 过',
    },
    {
        id: 19,
        level: 'hsk-2',
        levelNumber: 2,
        levelLabel: 'HSK 2 - Thử Thách',
        levelBadgeColor: 'bg-amber-100 text-amber-800 border-amber-300',
        questionPrompt: 'Khi đi mua sắm và muốn hỏi giá "Bộ quần áo này bao nhiêu tiền?", ta điền từ nào?',
        sentenceHanzi: '这件衣服多少 ______？',
        sentencePinyin: 'Zhè jiàn yīfu duōshao ______?',
        options: [
            { id: 'A', text: '钱', pinyin: 'qián', subtext: 'tiền (bao nhiêu tiền)' },
            { id: 'B', text: '人', pinyin: 'rén', subtext: 'người' },
            { id: 'C', text: '岁', pinyin: 'suì', subtext: 'tuổi' },
            { id: 'D', text: '天', pinyin: 'tiān', subtext: 'ngày' },
        ],
        correctOption: 'A',
        explanation: 'Mẫu câu hỏi giá tiền kinh điển trong khẩu ngữ tiếng Trung là "多少钱？" (Duōshao qián? - Bao nhiêu tiền?).',
        grammarTopic: 'Khẩu ngữ mua sắm hỏi giá HSK 2',
    },
    {
        id: 20,
        level: 'hsk-2',
        levelNumber: 2,
        levelLabel: 'HSK 2 - Thử Thách',
        levelBadgeColor: 'bg-amber-100 text-amber-800 border-amber-300',
        questionPrompt: 'Khi bạn bè rủ: "Chiều mai chúng ta cùng đi mua sắm nhé?", câu đáp lại đồng ý tự nhiên nhất là gì?',
        sentenceHanzi: '明天下午我们一起去买东西，好吗？',
        sentencePinyin: 'Míngtiān xiàwǔ wǒmen yìqǐ qù mǎi dōngxi, hǎo ma?',
        options: [
            { id: 'A', text: '好的，没问题。', pinyin: 'Hǎo de, méi wèntí.', subtext: 'Được chứ, không thành vấn đề.' },
            { id: 'B', text: '我叫王明。', pinyin: 'Wǒ jiào Wáng Míng.', subtext: 'Tôi tên Vương Minh.' },
            { id: 'C', text: '这是苹果。', pinyin: 'Zhè shì píngguǒ.', subtext: 'Đây là quả táo.' },
            { id: 'D', text: '我今年二十岁。', pinyin: 'Wǒ jīnnián èrshí suì.', subtext: 'Năm nay tôi hai mươi tuổi.' },
        ],
        correctOption: 'A',
        explanation: 'Khi được rủ đi mua sắm và hỏi ý kiến "...好吗？", câu trả lời đồng ý tự nhiên và đúng ngữ cảnh nhất là "好的，没问题。" (Được chứ, không thành vấn đề).',
        grammarTopic: 'Hội thoại phản xạ HSK 2',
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
        title: 'Trình Độ Cơ Bản (Vững HSK 1 – Sẵn Sàng Lên HSK 2)',
        description: 'Chúc mừng bạn! Bạn đã nắm chắc nền tảng từ vựng cơ bản và câu đơn. Bạn hoàn toàn đủ năng lực để bước tiếp vào chương trình HSK 2, làm chủ các cấu trúc so sánh chữ 比, trợ từ kinh nghiệm 过 và lượng từ trong đời sống.',
        recommendedCourse: {
            title: 'Khóa Học HSK 2 – Cơ Bản & Giao Tiếp Đời Sống',
            href: '/khoa-hoc/hsk-2',
            description: 'Mở rộng lên 300+ từ vựng, tự tin mua sắm, trả giá, chỉ đường, hỏi giờ và giao tiếp lưu loát với người bản xứ.',
            badge: 'Lộ trình tối ưu nhất 🚀',
        },
        strengths: [
            'Nhận biết chữ Hán và Pinyin tốt, phản xạ nhanh với các câu giao tiếp thông thường.',
            'Hiểu rõ cấu trúc câu đơn giản và các câu hỏi nghi vấn cơ bản.',
        ],
        improvements: [
            'Nắm chắc các trợ từ động thái (了, 过, 着) và phân biệt lượng từ.',
            'Mở rộng câu so sánh hơn chữ 比 và tăng phản xạ hội thoại thực tế.',
        ],
    },
    {
        level: 'HSK 2+',
        levelName: 'Đạt Chuẩn HSK 2 / Sẵn Sàng Lên HSK 3',
        scoreRange: [15, 20],
        badgeColor: 'bg-indigo-100 text-indigo-800 border-indigo-300',
        textColor: 'text-indigo-700',
        title: 'Trình Độ Đạt Chuẩn HSK 2 (Nền Tảng Rất Tốt)',
        description: 'Rất xuất sắc! Bạn đã làm chủ hoàn toàn từ vựng và ngữ pháp HSK 1 & HSK 2, nắm vững lượng từ, câu so sánh chữ 比 và trợ từ kinh nghiệm. Bạn hoàn toàn đủ điều kiện để học thẳng HSK 3 hoặc các lớp Giao Tiếp Thực Chiến / Đi Làm!',
        recommendedCourse: {
            title: 'Khóa Học HSK 2 Nâng Cao / Luyện Thi HSK 3',
            href: '/khoa-hoc/hsk-2',
            description: 'Bứt phá phản xạ giao tiếp nâng cao, mở rộng vốn từ đời sống và công việc, làm quen với đề thi HSK chuẩn quốc tế.',
            badge: 'Khóa học bứt phá 🏆',
        },
        strengths: [
            'Nắm rất vững ngữ pháp và từ vựng HSK 1 - HSK 2.',
            'Khả năng đọc hiểu câu tiếng Trung và phản xạ chọn đáp án chính xác cao.',
        ],
        improvements: [
            'Mở rộng thêm từ vựng chuyên ngành hoặc bắt đầu tiếp cận ngữ pháp HSK 3.',
            'Luyện tập phản xạ nói lưu loát theo đoạn hội thoại thực tế.',
        ],
    },
];
