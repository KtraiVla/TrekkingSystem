# Cải thiện cỡ chữ và chuyển động — 22/10/2026

## Thay đổi

- Giữ Manrope, DM Sans, các màu forest/green/mint và bố cục hiện có.
- Nội dung 17px trên desktop, 16px trên điện thoại; bài viết dài 18px/17px. Giãn dòng nội dung 1.65–1.9 tùy mục đích.
- Nút và ô nhập 16px, nhãn biểu mẫu 15px. Thông tin chuyến đi 14–15px, thông tin phụ 13–14px; một số ký hiệu/nhãn trang trí nhỏ hơn.
- Bảng Admin dùng chữ 15px, tiêu đề cột 13px. Bảng có vùng cuộn ngang riêng; không thu nhỏ chữ để ép cột vào điện thoại.
- Tăng độ đậm màu chữ phụ ở thanh tìm kiếm trang chủ, thẻ chuyến đi, câu chuyện và các bước biểu mẫu.
- Chuyển trang 320ms, xuất hiện khi cuộn 480ms; nút phản hồi khi bấm, thẻ ảnh nâng nhẹ trên thiết bị có chuột, ảnh phóng nhẹ khi rê chuột.
- Hộp thoại xuất hiện trong 240ms, thông báo trong 280ms; nút đang lưu có spinner và trạng thái tải có pulse.
- Không thêm thư viện, không thay đổi luồng nghiệp vụ. Nội dung luôn hiển thị khi JavaScript animation hoặc IntersectionObserver không hỗ trợ; không ẩn nội dung chờ cuộn.

## Khả năng tiếp cận

- `prefers-reduced-motion: reduce` tắt animation CSS và JavaScript; đổi cài đặt khi đang mở trang cũng dừng animation hiện tại.
- Điều hướng bàn phím dừng animation chứa phần tử vừa nhận focus. Hộp thoại giữ cơ chế focus/Escape và trả focus khi đóng.
- Thang chữ dùng rem. Thiết bị cảm ứng không bị trạng thái hover nâng thẻ dính sau khi chạm.

## Kiểm tra hoàn tất

- `npm run typecheck`: đạt.
- `npm run build`: đạt; còn cảnh báo cấu hình native loader trong tương lai từ scaffold Figma gốc.
- `scripts/verify-readability-motion.cjs`: 306 lượt bố cục = 51 đường dẫn × 6 chiều rộng (1440, 1024, 834, 600, 390, 320px). Không phát hiện tràn ngang, nhãn/tiêu đề bị cắt ngang hay lỗi JavaScript.
- Kiểm tra cỡ chữ thực tế trong bảng Admin, ô nhập và nhãn; hộp thoại thêm khoản chi ở 320×568, 844×390 và 1440×1000, cuộn và nút lưu sử dụng được.
- Kiểm tra animation chuyển trang, cuộn vào thẻ địa điểm, mở hộp thoại, trả focus khi Escape và tắt toàn bộ animation khi giảm chuyển động.
- `scripts/verify.cjs`: 46 lượt trang desktop/mobile, cùng thao tác yêu cầu tham gia, duyệt thành viên, thêm vật dụng và khoản chi: đạt.
- Đã xem ảnh chụp trang chủ, cộng đồng, biểu mẫu tạo chuyến, vật dụng và Admin ở desktop/mobile. Kết quả máy và ảnh ở `verification/readability-motion/`.

## Xem thử

Mở http://127.0.0.1:4174/ và cuộn xuống để xem hiệu ứng xuất hiện. Các trang ở http://127.0.0.1:4174/#/screens; UI Kit ở http://127.0.0.1:4174/#/design-system.

Đây là thay đổi trong mã nguồn React cục bộ. Chưa đồng bộ native Figma cloud; dữ liệu và xác thực vẫn là bản mô phỏng lưu trong trình duyệt.
