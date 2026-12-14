# Trekking System — WILDROAM

Frontend gồm toàn bộ giao diện WILDROAM đã thống nhất: trang chủ, khám phá, kế hoạch nhóm, cộng đồng, tài khoản và Admin. Giữ Manrope/DM Sans, màu xanh rừng, cỡ chữ dễ đọc, responsive và hiệu ứng nhẹ.

## Chạy giao diện

Mở terminal tại `D:\DoAn4\TrekkingSystem`:

```powershell
npm --prefix FE install
npm run dev
```

- Trang chủ: http://127.0.0.1:5173/
- Tất cả màn hình và đổi người xem: http://127.0.0.1:5173/#/screens
- Chọn **Quản trị viên** trong trang màn hình để mở Admin.
- UI Kit: http://127.0.0.1:5173/#/design-system

Địa chỉ FE cũ như `/trips/create`, `/trips/2/members`, `/trips/2/workspace` vẫn được ánh xạ sang giao diện tương ứng. Liên kết bên trong dùng hash routing.

## Cấu trúc

- `FE/src/main.tsx`: nạp CSS theo đúng thứ tự, khởi tạo điều hướng.
- `FE/src/App.tsx`: entry cho giao diện đã duyệt.
- `FE/src/wildroam/`: toàn bộ trang, component, tokens, responsive, hiệu ứng và dữ liệu giao diện.
- `FE/scripts/`: kiểm tra trình duyệt, responsive và luồng nghiệp vụ mô phỏng.
- `FE/docs/`: tài liệu đối chiếu prompt, Admin và các đợt rà soát.
- `BE/`: backend Express/Sequelize/MySQL hiện có, giữ nguyên trong đợt này.
- `trekkingdb.sql`: giữ nguyên, chưa import lại trong đợt này.

## Phạm vi hiện tại

Theo lựa chọn **hoàn tất toàn bộ giao diện trước**, FE dùng dữ liệu minh họa lưu trong trình duyệt. Có thể thử tìm kiếm/lọc, CRUD kế hoạch, tham gia/duyệt thành viên, bài viết, hồ sơ và kiểm duyệt Admin. Các thao tác chưa gọi API/MySQL.

Ảnh chọn từ thiết bị có xem trước và lưu ở trình duyệt dùng thử. Chưa tải file lên máy chủ hoặc chia sẻ ảnh mới sang thiết bị khác. Đăng nhập/đăng ký/đổi mật khẩu là mô phỏng, không nhập mật khẩu thật. Đổi vai trò ở `/screens` chỉ phục vụ kiểm tra UI.

Ảnh phong cảnh và font hiện cần Internet. Vite đã cấu hình proxy `/api` và `/uploads` tới backend cổng 3000 để chuẩn bị cho bước sau; proxy không có nghĩa là form hiện đã nối API.

## Kiểm tra

```powershell
npm run typecheck
npm run build
# Chạy khi FE đã mở ở cổng 5173 và máy có Google Chrome:
npm run verify:ui
```

Kết quả/ảnh chụp ở `FE/verification/`. Có thể chọn trình duyệt qua `$env:CHROME_PATH`.

## Sao lưu

FE cũ được sao lưu ở `.backups/ui-before-wildroam-2026-11-29/` gồm src, public và cấu hình. Các trang cũ trong `FE/src/pages`, layouts, components giữ để tham khảo, không nằm trong entry đang chạy.

Chi tiết: [FE/docs/INTEGRATION.md](FE/docs/INTEGRATION.md).

## Ứng dụng mobile riêng — React Native + Expo

Mã nguồn ở `Mobile/`, dùng lại phong cách WILDROAM và các nhóm chức năng của bản web, gồm cả Admin. Mobile có bốn tab, màn hình chi tiết, bộ chọn ngày/ảnh thiết bị và lưu trạng thái dùng thử riêng qua AsyncStorage.

```powershell
npm --prefix Mobile install
npm run mobile
```

Cài Expo Go hỗ trợ SDK 58, kết nối cùng Wi-Fi và quét QR trong terminal. Có thể chạy `Start-Mobile.cmd`. Xem target web tại http://127.0.0.1:8081/ và danh sách tại http://127.0.0.1:8081/screens khi server đang mở.

Mobile có cùng phạm vi dữ liệu mô phỏng với FE, chưa kết nối API/MySQL. Chi tiết cách chạy và kiểm tra: [Mobile/README.md](Mobile/README.md).
