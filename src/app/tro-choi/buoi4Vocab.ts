export interface Buoi4WordItem {
    id: string;
    hanzi: string;
    pinyin: string;
    meanings: string[];
    category: 'buoi-4';
    categoryLabel: string;
    part: 'A' | 'B';
    partTitle: string;
    note?: string;
}

export const BUOI_4_VOCAB: Buoi4WordItem[] = [
    { id: 'b4_1', hanzi: '衣服', pinyin: 'yīfu', meanings: ['quần áo'], category: 'buoi-4', categoryLabel: 'Buổi 4: Trang phục & Ngày tháng', part: 'A', partTitle: 'Quần áo, Giày dép & Ngày tháng' },
    { id: 'b4_2', hanzi: '裤子', pinyin: 'kùzi', meanings: ['quần'], category: 'buoi-4', categoryLabel: 'Buổi 4: Trang phục & Ngày tháng', part: 'A', partTitle: 'Quần áo, Giày dép & Ngày tháng' },
    { id: 'b4_3', hanzi: '裙子', pinyin: 'qúnzi', meanings: ['váy', 'đầm'], category: 'buoi-4', categoryLabel: 'Buổi 4: Trang phục & Ngày tháng', part: 'A', partTitle: 'Quần áo, Giày dép & Ngày tháng' },
    { id: 'b4_4', hanzi: '衬衫', pinyin: 'chènshān', meanings: ['áo sơ mi'], category: 'buoi-4', categoryLabel: 'Buổi 4: Trang phục & Ngày tháng', part: 'A', partTitle: 'Quần áo, Giày dép & Ngày tháng' },
    { id: 'b4_5', hanzi: '外套', pinyin: 'wàitào', meanings: ['áo khoác'], category: 'buoi-4', categoryLabel: 'Buổi 4: Trang phục & Ngày tháng', part: 'A', partTitle: 'Quần áo, Giày dép & Ngày tháng' },
    { id: 'b4_6', hanzi: '鞋子', pinyin: 'xiézi', meanings: ['giày dép', 'giày'], category: 'buoi-4', categoryLabel: 'Buổi 4: Trang phục & Ngày tháng', part: 'A', partTitle: 'Quần áo, Giày dép & Ngày tháng' },
    { id: 'b4_7', hanzi: '袜子', pinyin: 'wàzi', meanings: ['tất', 'vớ'], category: 'buoi-4', categoryLabel: 'Buổi 4: Trang phục & Ngày tháng', part: 'A', partTitle: 'Quần áo, Giày dép & Ngày tháng' },
    { id: 'b4_8', hanzi: '帽子', pinyin: 'màozi', meanings: ['mũ', 'nón'], category: 'buoi-4', categoryLabel: 'Buổi 4: Trang phục & Ngày tháng', part: 'A', partTitle: 'Quần áo, Giày dép & Ngày tháng' },
    { id: 'b4_9', hanzi: '眼镜', pinyin: 'yǎnjìng', meanings: ['kính mắt'], category: 'buoi-4', categoryLabel: 'Buổi 4: Trang phục & Ngày tháng', part: 'A', partTitle: 'Quần áo, Giày dép & Ngày tháng' },
    { id: 'b4_10', hanzi: '手表', pinyin: 'shǒubiǎo', meanings: ['đồng hồ đeo tay'], category: 'buoi-4', categoryLabel: 'Buổi 4: Trang phục & Ngày tháng', part: 'A', partTitle: 'Quần áo, Giày dép & Ngày tháng' },
    { id: 'b4_11', hanzi: '试穿', pinyin: 'shìchuān', meanings: ['mặc thử', 'thử đồ'], category: 'buoi-4', categoryLabel: 'Buổi 4: Trang phục & Ngày tháng', part: 'A', partTitle: 'Quần áo, Giày dép & Ngày tháng' },
    { id: 'b4_12', hanzi: '合适', pinyin: 'héshì', meanings: ['vừa vặn', 'thích hợp'], category: 'buoi-4', categoryLabel: 'Buổi 4: Trang phục & Ngày tháng', part: 'A', partTitle: 'Quần áo, Giày dép & Ngày tháng' },
    { id: 'b4_13', hanzi: '号', pinyin: 'hào', meanings: ['ngày (trong tháng)', 'cỡ size'], category: 'buoi-4', categoryLabel: 'Buổi 4: Trang phục & Ngày tháng', part: 'A', partTitle: 'Quần áo, Giày dép & Ngày tháng' },
    { id: 'b4_14', hanzi: '月', pinyin: 'yuè', meanings: ['tháng'], category: 'buoi-4', categoryLabel: 'Buổi 4: Trang phục & Ngày tháng', part: 'A', partTitle: 'Quần áo, Giày dép & Ngày tháng' },
    { id: 'b4_15', hanzi: '生日', pinyin: 'shēngrì', meanings: ['sinh nhật'], category: 'buoi-4', categoryLabel: 'Buổi 4: Trang phục & Ngày tháng', part: 'A', partTitle: 'Quần áo, Giày dép & Ngày tháng' },
    { id: 'b4_16', hanzi: '尺码', pinyin: 'chǐmǎ', meanings: ['cỡ size quần áo'], category: 'buoi-4', categoryLabel: 'Buổi 4: Trang phục & Ngày tháng', part: 'B', partTitle: 'Từ vựng trên chuyền may' },
];
