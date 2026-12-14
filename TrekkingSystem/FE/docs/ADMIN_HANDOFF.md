# WILDROAM — Khu vực Admin

Ngày cập nhật: 22/10/2026. Triển khai frontend theo UC11–UC17 trong đặc tả nghiệp vụ.

## Mở bản xem thử

1. Chạy `npm run dev:local` trong thư mục dự án.
2. Mở http://127.0.0.1:4174/#/screens.
3. Chọn **Quản trị viên** để mở `/admin`.
4. Từ sidebar hoặc menu trên điện thoại, chọn phân hệ cần xem. Nếu đang dùng dữ liệu cũ và muốn xem bộ mẫu mới, dùng nút khôi phục dữ liệu tại `/screens` rồi chọn lại Quản trị viên. Nút khôi phục có xác nhận vì thay dữ liệu thử trong trình duyệt.

## Màn hình và nghiệp vụ

| Phân hệ | Route | Hành vi frontend |
|---|---|---|
| Tổng quan | `/admin` | Số liệu từ state hiện tại, báo cáo cần xem xét, phân bố trạng thái, liên kết quản lý |
| Người dùng | `/admin/users` | Tìm kiếm không dấu, trạng thái/vai trò, phân trang |
| Chi tiết tài khoản | `/admin/users/:id` | Hồ sơ, chuyến liên quan, khóa/mở khóa có lý do; ngăn tự khóa và khóa Admin hoạt động cuối cùng |
| Bài viết | `/admin/posts`, `/admin/posts/:id` | Xem nội dung, ẩn/khôi phục có lý do; bài xóa mềm không tự khôi phục |
| Địa điểm | `/admin/locations`, `/admin/locations/:id` | Xem tham chiếu, trạng thái, kích hoạt/ẩn |
| Biên tập địa điểm | `/admin/locations/new`, `/admin/locations/:id/edit` | Tên/tỉnh/khu vực, hoạt động/độ khó, mô tả, ảnh upload/URL, tọa độ tùy chọn, validation và thời gian cập nhật |
| Chuyến đi | `/admin/trips`, `/admin/trips/:id` | Kiểm tra, ẩn/khôi phục/hủy; lưu trạng thái trước ẩn; không tự thêm Admin vào thành viên |
| Danh mục | `/admin/categories` | Thêm/sửa/ngừng hoạt động; tên duy nhất; rename cập nhật tham chiếu; không xóa danh mục đang được dùng |
| Báo cáo | `/admin/reports`, `/admin/reports/:id` | PENDING → REVIEWING → RESOLVED/REJECTED; ghi kết luận, người xử lý, ngày và biện pháp |
| Thống kê | `/admin/statistics` | Lọc ngày tạo/ngày gửi; ghi rõ bản ghi thiếu ngày; tài khoản/chuyến/bài/báo cáo theo trạng thái |

Các danh sách có tìm kiếm/lọc, phân trang, rỗng và mô phỏng tải/lỗi. Thêm `?preview=loading`, `?preview=empty` hoặc `?preview=error` vào route danh sách để duyệt trạng thái. Cần phiên Admin; các liên kết được thêm vào `/states`.

## Đồng bộ với các trang người dùng

- Bài ẩn hoặc xóa mềm được loại khỏi cộng đồng, trang chủ, bài liên quan và hồ sơ công khai. Tác giả vẫn có thể xem bài ẩn của mình với ghi chú.
- Địa điểm ẩn rời khám phá, trang chủ và lựa chọn chuyến mới. Các chuyến/lịch sử tham chiếu được giữ.
- Danh mục ngừng hoạt động không dùng cho chuyến mới; chuyến cũ vẫn giữ tham chiếu.
- Hủy/ẩn chuyến hủy yêu cầu đang chờ và tạo thông báo cho thành viên/người đang chờ. Khôi phục không tự tạo lại yêu cầu đã hủy; trạng thái OPEN/FULL được kiểm tra theo sức chứa.
- Tài khoản khóa bị chặn sử dụng giao diện thành viên. Yêu cầu từ tài khoản khóa không thể được người tổ chức chấp nhận.
- Admin xem nội dung quản trị riêng; không được tự gán vai trò organizer/participant.
- Admin cập nhật địa điểm sẽ lưu ngày cập nhật. Khám phá địa điểm có sắp xếp Mới cập nhật; bản ghi cũ chưa có ngày được xếp sau.

## Dữ liệu và kiểm tra

`loadState` bổ sung accounts/locations/categories khi đọc dữ liệu từ phiên bản cũ, giữ các thay đổi hiện có. Bộ seed có 9 tài khoản, trong đó 1 Admin; báo cáo mẫu được đánh dấu minh họa, không phải kết luận có vi phạm.

- `npm run typecheck`, `npm run build`.
- `scripts/verify-admin.cjs`: 16 đường dẫn ở 5 chiều rộng (1440, 1024, 834, 390, 320), 80 lượt kiểm tra bố cục và các luồng quản trị chính.
- `scripts/verify-admin-extra.cjs`: migration, phân trang/tìm kiếm, đổi tên danh mục, sửa địa điểm/sắp xếp, khoảng thống kê, xử lý báo cáo tài khoản và tài khoản khóa.
- `scripts/verify.cjs`, `scripts/verify-audit.cjs`: hồi quy các luồng người dùng và trạng thái sau khi tích hợp Admin.
- Ảnh và kết quả nằm trong `verification/admin/`.

## Phạm vi triển khai

Đây là giao diện React với state/localStorage, có guard vai trò và mô phỏng thao tác. Chưa có backend, xác thực thật, API quản trị, giao dịch đồng thời hoặc audit log phía server. Bộ chọn nhân vật tại `/screens` phục vụ duyệt prototype, không phải cơ chế cấp quyền của hệ thống thật. Chưa cập nhật native Figma cloud.
