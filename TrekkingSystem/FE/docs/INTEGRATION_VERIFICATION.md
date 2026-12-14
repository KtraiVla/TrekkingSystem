# Kiểm tra tích hợp — 29/11/2026

## Bản được kiểm tra

- Project: `D:\DoAn4\TrekkingSystem\FE`.
- Dev URL: `http://127.0.0.1:5173/`.
- Entry: `src/main.tsx` → `src/App.tsx` → `src/wildroam/Website.tsx`.
- Nguồn thiết kế: bộ WILDROAM đã chốt và rà soát trong project `wildroam-figma` trước đó.
- Phạm vi người dùng chọn: toàn bộ giao diện trước; chưa nối API/MySQL/upload máy chủ.

## Thay đổi tích hợp

1. Sao lưu src/public và cấu hình frontend cũ vào `.backups/ui-before-wildroam-2026-11-29/` trước khi thay entry.
2. Tích hợp đủ các trang public, tài khoản, 5 phần workspace, 8 nhóm Admin, trang hỗ trợ, UI Kit và trạng thái mô phỏng. Giữ token, typography, navbar/footer, responsive, cỡ chữ và các sửa lỗi đã chốt.
3. Tương thích với React 19/TypeScript 6/Vite 8 đang có; thêm Tailwind 4 cho đúng stylesheet nền. Giữ strict và kiểm tra unused imports, sửa 13 import thừa thay vì tắt kiểm tra.
4. Giữ URL cũ bằng routing adapter, hỗ trợ cả direct URL và hash cũ sau khi ứng dụng đã mở. Giữ query tìm kiếm và luồng browser Back/reload.
5. Thêm title, ngôn ngữ vi, description, theme color và favicon WILDROAM.
6. Thêm lệnh chạy/build/kiểm tra từ thư mục gốc, tài liệu hướng dẫn và bộ kiểm tra riêng trong FE.
7. Sửa lỗi phát hiện khi chạy thực tế: animation dịch cả trang khiến fixed tooltip tạo tràn ngang tạm thời ở 320/390px. Trang chuyển bằng opacity, tiêu đề dịch nhẹ; tooltip có vị trí mặc định an toàn.
8. BE, SQL và dữ liệu MySQL giữ nguyên. Proxy /api và /uploads chỉ chuẩn bị cho giai đoạn kết nối.

## Kết quả thực thi

`npm run build` từ thư mục gốc: **đạt**, gồm TypeScript build và Vite production build, không lỗi biên dịch.

`npm run verify:ui` từ thư mục gốc: **PASS: 10 UI verification suites**.

| Bộ kiểm tra | Kết quả |
| --- | --- |
| verify-project-integration | 12 kiểm tra: trang chủ/điều hướng/history/reload, 6 URL cũ, hash alias, query, 2 kích thước animation, chọn ảnh thiết bị/xem trước/tạo bài/lưu sau reload |
| verify-readability-motion | 306 lượt = 51 đường dẫn × 6 chiều rộng (1440, 1024, 834, 600, 390, 320px), không lỗi runtime/tràn ngang/cắt nhãn trong fixture; kiểm tra type scale, modal màn hình thấp, animation và reduced motion đạt |
| verify-visual-interactions | 91 kiểm tra modal, màn hình ngang/thấp, nút lưu, menu, keyboard tabs và nội dung dài |
| verify-ui-details | 13 kiểm tra bài nổi bật, callout mobile, tooltip, footer, reduced motion, phân trang nhiều dữ liệu và tên modal dài |
| review-ui-stress | 174 tình huống nội dung dài public/Admin, không tràn ngang hoặc tiêu đề vượt khung ảnh trong fixture |
| verify | 46 lượt trang desktop/mobile và luồng gửi/duyệt yêu cầu, vật dụng, chi phí |
| verify-extension | Gallery, đánh giá, xác nhận sửa chuyến, quay lại sau đăng nhập, đăng ký thành công, UI Kit/mobile |
| verify-audit | 39 lượt bố cục, 33 trạng thái preview; các luồng quyền/CRUD/báo cáo/tài khoản |
| verify-admin | 80 lượt bố cục, CRUD/kiểm duyệt, đồng bộ public, quyền, báo cáo và mobile menu |
| verify-admin-extra | Migration dữ liệu mẫu, phân trang/tìm kiếm, đổi danh mục, cập nhật địa điểm, khoảng thời gian thống kê, báo cáo người dùng và tài khoản bị khóa |

Đã xem ảnh chụp Cộng đồng desktop và Admin mobile của chính project mới. Các kiểm thử Chrome headless dùng browser context riêng, không đặt lại dữ liệu tab người dùng. Bộ kiểm tra kết thúc thành công sau sửa lỗi animation.

## Bằng chứng trên máy

- `verification/project-integration/results.json`
- `verification/readability-motion/results.json` và ảnh desktop/mobile
- `verification/visual-interactions.json`
- `verification/ui-audit/details.json`, `stress.json`, ảnh modal/callout/phân trang
- `verification/results.json`
- `verification/audit-results.json`
- `verification/admin/results.json` và ảnh Admin

Các thư mục dependency, dist, verification và backup được bỏ qua trong Git. Playwright là dev dependency; các script hỗ trợ CHROME_PATH. Để chạy lại, mở FE ở cổng 5173 trước, sau đó `npm run verify:ui` từ thư mục gốc.

## Giới hạn

Kết quả trên xác nhận frontend tương tác và các fixture trong Chrome trên Windows. Chưa kiểm tra trên thiết bị vật lý/Safari/Firefox. Dữ liệu, quyền Admin, đăng nhập, đăng ký, đổi mật khẩu và ảnh chọn vẫn là mô phỏng trong trình duyệt, không xác nhận backend hoặc lưu ảnh dùng chung. Không cập nhật native Figma cloud.
