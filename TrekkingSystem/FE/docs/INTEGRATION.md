# Tích hợp giao diện WILDROAM — 29/11/2026

## Phạm vi

Người dùng yêu cầu đưa toàn bộ giao diện đã chốt vào `D:\DoAn4\TrekkingSystem` và xác nhận **hoàn tất toàn bộ giao diện trước**. Đợt này chưa nối API/MySQL, xác thực thật hoặc upload máy chủ. Không thay đổi BE, thông tin kết nối, SQL hoặc database.

## Màn hình

| Nhóm | Địa chỉ (sau `/#`) |
| --- | --- |
| Trang chủ | `/` |
| Địa điểm | `/locations`, `/locations/:id` |
| Chuyến đi | `/trips`, `/trips/:id` |
| Tạo/sửa chuyến | `/create`, `/edit/:id` |
| Kế hoạch — 5 phần | `/workspace/:id/overview`, `/workspace/:id/schedule`, `/workspace/:id/packing`, `/workspace/:id/expenses`, `/workspace/:id/members` |
| Cộng đồng/bài viết | `/community`, `/posts/:id` |
| Hồ sơ cá nhân/công khai | `/profile`, `/profile/:id` |
| Chuyến/yêu cầu của tôi | `/my-trips`, `/requests` |
| Thông báo/cài đặt | `/notifications`, `/settings` |
| Đăng nhập/đăng ký | `/login`, `/register` |
| Hỗ trợ | `/help` |
| Tổng quan Admin | `/admin` |
| Người dùng | `/admin/users`, `/admin/users/:id` |
| Bài viết Admin | `/admin/posts`, `/admin/posts/:id` |
| Địa điểm Admin | `/admin/locations`, `/admin/locations/new`, `/admin/locations/:id`, `/admin/locations/:id/edit` |
| Chuyến đi Admin | `/admin/trips`, `/admin/trips/:id` |
| Danh mục | `/admin/categories`, hộp thoại thêm/sửa/xóa |
| Báo cáo | `/admin/reports`, `/admin/reports/:id` |
| Thống kê | `/admin/statistics` |
| Danh mục trang/đổi người xem | `/screens` |
| Loading/empty/error và tình huống | `/states` |
| UI Kit/tokens | `/design-system` |
| Đối chiếu 40 prompt | `/audit` |

Navbar, footer, ảnh, component, thang chữ và các sửa lỗi responsive đã chốt được giữ nguyên. Nội dung 16–17px, ô nhập/nút 16px, chữ phụ 13–14px. Admin cuộn bảng riêng, hiệu ứng tự tắt theo prefers-reduced-motion.

## Địa chỉ FE cũ

`src/wildroam/routing.ts` chuyển các đường dẫn sau về hash:

- `/trips/create` → `/#/create`
- `/trips/:id/members` → `/#/workspace/:id/members`
- `/trips/:id/workspace` → `/#/workspace/:id/overview`
- `/trips/:id/workspace/:tab` → tab tương ứng
- `/trips/:id/edit` → `/#/edit/:id`
- `/locations/1`, `/admin/users` và các URL trực tiếp khác giữ nội dung qua hash, bảo toàn query tìm kiếm.

Vite hỗ trợ SPA fallback. Khi deploy static server, cấu hình fallback `/index.html` cho đường dẫn cũ dạng pathname; các URL hash không cần rewrite server.

## Thử tương tác

1. Mở `/screens`. Minh Anh tổ chức Cát Bà (id 2), tham gia Tà Năng (id 3); Linh Nguyễn tổ chức Tà Xùa (id 1).
2. Minh Anh gửi yêu cầu vào Tà Xùa; đổi sang Linh Nguyễn, vào thành viên để duyệt; đổi lại Minh Anh để mở kế hoạch.
3. Minh Anh vào workspace chuyến 2 để thêm/sửa/xóa lịch trình, vật dụng/phân công, khoản chi và quản lý thành viên.
4. Cộng đồng: tạo bài, chọn ảnh thiết bị, xem trước, chỉnh sửa/xóa bài của mình; hồ sơ, tạo chuyến và địa điểm Admin cũng có chọn ảnh.
5. Chọn Quản trị viên để thử 8 trang Admin. Ẩn/khôi phục bài/chuyến/địa điểm đồng bộ với public trong cùng dữ liệu trình duyệt.
6. `/states` có tải/rỗng/lỗi và các fixture. Nạp tình huống/khôi phục dữ liệu sẽ thay bộ dữ liệu thử và có bước xác nhận.

## Chuẩn bị cho backend

BE Express/Sequelize cho 13 nhóm bảng giữ nguyên. Proxy `/api`, `/uploads` → `http://127.0.0.1:3000` chỉ là chuẩn bị; các thao tác UI chưa gọi API. Dữ liệu thử lưu key `wildroam-figma-v1`. Ảnh mới chọn lưu cục bộ, chưa dùng chung thiết bị.

Bước kết nối sau cần ánh xạ SQL và thống nhất các trường chưa có: tiêu đề bài viết, tên khoản chi, ảnh bìa/lưu ý chuyến, khu vực địa điểm, giới thiệu hồ sơ, metadata xử lý báo cáo và đích thông báo. Không coi nội dung trên UI là đã lưu vào MySQL.

Không đồng bộ native Figma cloud. Tài liệu rà soát tháng 10 là lịch sử thiết kế; kết quả chạy trên project mới ghi riêng ở `INTEGRATION_VERIFICATION.md`.

## Sao lưu

Trước thay đổi đã sao lưu src/public và cấu hình/lock FE vào `.backups/ui-before-wildroam-2026-11-29/`. Entry mới không nạp các trang/CSS cũ, tránh xung đột design tokens.

## Kiểm tra

Trong FE: `npm run typecheck`, `npm run build`, `npm run verify:ui`. Có thể chạy `node scripts/run-ui-checks.cjs --quick`. Kết quả và ảnh ở `verification/`.
