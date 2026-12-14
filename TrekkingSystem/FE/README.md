# WILDROAM — frontend Trekking System

Toàn bộ giao diện đã duyệt hiện nằm trong chính D:/DoAn4/TrekkingSystem/FE.

Chạy: npm install, sau đó npm run dev:local.

- Trang chủ: http://127.0.0.1:5173/
- Danh mục màn hình/đổi người xem: http://127.0.0.1:5173/#/screens
- Chọn Quản trị viên để mở Admin.

Entry: src/main.tsx → src/App.tsx → src/wildroam/Website.tsx. CSS nạp theo thứ tự: index.css, pages.css, visual-fixes.css, admin.css, readability-motion.css trong module wildroam.

React 19, TypeScript strict, Vite 8, Tailwind 4. Giữ bật kiểm tra unused imports. Các trang trước đây còn trong src/pages để tham khảo, không nằm trong entry mới.

Kiểm tra: npm run typecheck; npm run build; npm run verify:ui (cần FE đang chạy và Google Chrome). Kết quả ở verification/.

Theo lựa chọn của người dùng, đợt này hoàn tất giao diện trước: dữ liệu minh họa lưu trong trình duyệt, chưa nối API/MySQL hoặc upload máy chủ. Không nhập mật khẩu thật vào form mô phỏng. BE và SQL giữ nguyên.

Chi tiết màn hình, sao lưu và cách thử: [docs/INTEGRATION.md](docs/INTEGRATION.md). Hướng dẫn chung: [README gốc](../README.md).
