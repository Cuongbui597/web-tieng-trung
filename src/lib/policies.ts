export interface PolicyPage {
    slug: string;
    title: string;
    excerpt: string;
    content: string[];
}

export const policyPages: PolicyPage[] = [
    {
        slug: 'huong-dan-thanh-toan',
        title: 'Hướng dẫn thanh toán',
        excerpt: 'Các phương thức thanh toán học phí khóa học và giáo trình tiếng Trung.',
        content: [
            'Học viên có thể thanh toán học phí và đặt mua giáo trình qua chuyển khoản ngân hàng hoặc thanh toán trực tiếp tại trung tâm (hoặc COD đối với giáo trình in).',
            'Khi chuyển khoản, vui lòng ghi rõ Họ tên + Số điện thoại + Tên khóa học/HSK để hệ thống xác nhận và kích hoạt tài khoản học nhanh nhất.',
            'Nếu cần hỗ trợ xuất hóa đơn hoặc kiểm tra giao dịch, vui lòng liên hệ qua trang Liên hệ.',
        ],
    },
    {
        slug: 'chinh-sach-van-chuyen',
        title: 'Chính sách giao giáo trình & kích hoạt khóa học',
        excerpt: 'Thời gian kích hoạt tài khoản học online và giao nhận giáo trình, sách luyện thi HSK.',
        content: [
            'Đối với khóa học online và tài liệu số (PDF/Audio): tài khoản được kích hoạt trong vòng 15–30 phút sau khi xác nhận thanh toán.',
            'Đối với giáo trình giấy, sách luyện thi HSK và bộ thẻ từ vựng: thời gian giao hàng từ 2–4 ngày làm việc tùy khu vực.',
            'Trung tâm sẽ nhắn tin/gọi điện xác nhận thông tin nhận hàng trước khi gửi đơn.',
        ],
    },
    {
        slug: 'chinh-sach-doi-tra-hang',
        title: 'Chính sách bảo lưu, chuyển lớp & đổi trả giáo trình',
        excerpt: 'Quy định bảo lưu học phí, hỗ trợ chuyển lớp và đổi trả giáo trình nếu có lỗi in ấn.',
        content: [
            'Học viên được hỗ trợ bảo lưu học phí hoặc chuyển sang lớp/ca học phù hợp khi có lý do chính đáng và thông báo trước buổi học.',
            'Đối với giáo trình giấy hoặc bộ thẻ học tập: nếu phát hiện lỗi in ấn, thiếu trang hoặc hư hỏng do vận chuyển, trung tâm hỗ trợ đổi mới miễn phí trong vòng 7 ngày.',
            'Vui lòng liên hệ sớm qua trang Liên hệ để được bộ phận tư vấn xử lý nhanh chóng.',
        ],
    },
    {
        slug: 'chinh-sach-bao-mat',
        title: 'Chính sách bảo mật',
        excerpt: 'Cam kết bảo vệ thông tin cá nhân và dữ liệu học tập của học viên.',
        content: [
            'Thông tin cá nhân (họ tên, số điện thoại, email, kết quả kiểm tra trình độ) chỉ được dùng để tư vấn lộ trình học, kích hoạt khóa học và hỗ trợ học viên.',
            'Tiếng Trung HSK Việt cam kết không mua bán, chia sẻ dữ liệu học viên cho bên thứ ba.',
            'Học viên có thể yêu cầu cập nhật hoặc xóa thông tin cá nhân bất cứ lúc nào qua trang Liên hệ.',
        ],
    },
];

export function getPolicyBySlug(slug: string): PolicyPage | null {
    return policyPages.find((p) => p.slug === slug) || null;
}
