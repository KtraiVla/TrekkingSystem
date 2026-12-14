# Rà soát bộ prompt WILDROAM 00–39

Ngày rà soát: 20/10/2026. Phạm vi: source React từ ZIP Figma Make; không phải chỉnh native file Figma.

## Kết luận và giới hạn còn lại

- Toàn bộ 40 prompt đã được đối chiếu; các trang sản phẩm 02–22 đều có route và hành vi frontend. Không có nghĩa mọi yêu cầu native Figma đã hoàn thành.
- Chưa tạo/cập nhật pages, frames, Auto Layout, component instances, variants và constraints trong Figma cloud. UI Kit ở đây là React và CSS, không thay thế native Figma library.
- Chưa có backend xác thực, email, đổi mật khẩu hoặc lỗi API thực. Loading/error của danh sách có thể mở từ thư viện trạng thái để duyệt thiết kế.
- Nguồn mẫu thiếu ngày cập nhật địa điểm, ngày tham gia chính xác, category bài và ảnh thân bài riêng. Không tạo số liệu hoặc chức năng giả cho các trường chưa có. Ngày gửi yêu cầu không được coi là ngày tham gia.
- Gallery phụ hiện là ảnh cảm hứng outdoor minh họa có nhãn, chưa phải bộ ảnh đã xác minh chụp tại từng địa điểm.

## Các lỗi đã sửa trong đợt rà soát

1. Timeline nhóm theo ngày; form packing có trạng thái; lọc owner/payer/category; overview thêm quick action khoản chi.
2. Confirm xóa ghi rõ loại nội dung và hậu quả. Member capacity progress/cảnh báo full.
3. Hồ sơ công khai không tính/hiện chuyến nháp, ẩn, hủy; profile trip tab có empty.
4. Không render ngân sách dự kiến khi chưa có (>0). Không tự dùng DRAFT thay cho trạng thái đóng đăng ký; sửa nháp không tự công khai.
5. Notifications có phản hồi mark all read và empty đúng ngữ cảnh; requests có lời nhắn.
6. Field label kết nối cả control lồng nhau; validation dưới field; focus keyboard, disabled, reduced motion.
7. Pagination cộng đồng/chuyến cá nhân; UI kit thêm danger/size/loading, tooltip và 4 loại alert.
8. Bộ state preview 11 nhóm trang và 12 fixture nghiệp vụ, dùng trên trang duyệt prototype, không thêm menu quản trị vào sản phẩm.

## Đối chiếu từng prompt

| Prompt | Yêu cầu | Route | Kết quả / phần còn lại |
|---|---|---|---|
| 00 | Master brief | `/` | **Đã đối chiếu** — Giữ token trang chủ, vai trò theo chuyến; không thêm thanh toán/chat/admin. Bản này mô phỏng frontend. |
| 01 | Design System & UI Kit | `/design-system` | **Có giới hạn** — Có token, kiểu chữ, spacing, button size/state, field, modal, tooltip, alert, tabs, skeleton. Chưa có thư viện native Figma/variants. |
| 02 | Trang chủ | `/` | **Đã giữ thiết kế** — Dùng source gốc. Bổ sung điều hướng, guest navbar và badge thông báo; CSS trang chủ giữ nguyên. |
| 03 | Khám phá địa điểm | `/locations` | **Có giới hạn** — Search không dấu, khu vực/hoạt động/độ khó, rating sort, xem thêm, trạng thái. Không có ngày cập nhật trong nguồn nên chưa sort Mới cập nhật. |
| 04 | Chi tiết địa điểm | `/locations/1` | **Có giới hạn** — Giới thiệu, sidebar, gallery, chuyến liên quan, review CRUD/rating distribution. Gallery phụ là ảnh cảm hứng có ghi chú, chưa xác thực đúng địa điểm. |
| 05 | Khám phá chuyến đi | `/trips` | **Đã bổ sung** — Khoảng ngày, bộ lọc, sort, chip, loại bỏ chuyến nháp/ẩn/hủy; đủ chỗ không có CTA tham gia. |
| 06 | Chi tiết chuyến đi | `/trips/1` | **Đã bổ sung** — Guest return, pending/rejected/cancelled, member/host, full, preview kế hoạch và ngân sách chỉ khi >0. |
| 07 | Tạo chuyến đi | `/create` | **Đã có frontend** — Ba bước, upload, kiểm tra, validation, quay lại, thành công, cảnh báo rời trang. |
| 08 | Chỉnh sửa chuyến đi | `/edit/2` | **Đã sửa** — Điền sẵn, quyền, trạng thái giới hạn, xác nhận ảnh hưởng; giữ nháp khi chỉnh sửa thay vì tự công khai. |
| 09 | Quản lý thành viên | `/workspace/2/members` | **Có giới hạn** — Duyệt/từ chối/xóa có confirm, capacity progress, full warning. Nguồn chưa cung cấp ngày tham gia chính xác; không tự bịa ngày. |
| 10 | Tổng quan workspace | `/workspace/2/overview` | **Đã bổ sung** — Timeline, vật dụng thiếu, tổng chi, thành viên, quick actions gồm ghi khoản chi. |
| 11 | Lịch trình | `/workspace/2/schedule` | **Đã bổ sung** — Nhóm theo ngày, tự sắp thứ tự thời gian, CRUD, giới hạn ngày trong chuyến, confirm xóa cụ thể. |
| 12 | Vật dụng | `/workspace/2/packing` | **Đã bổ sung** — Lọc trạng thái/người phụ trách; form có ready; người phụ trách được tick; organizer quản lý. |
| 13 | Chi phí | `/workspace/2/expenses` | **Đã bổ sung** — Tổng từ dữ liệu, lọc payer/category, CRUD/confirm/validation; giữ payer cũ khi thành viên rời nhóm. |
| 14 | Cộng đồng | `/community` | **Có giới hạn** — Featured/list/search/pagination, đăng/sửa/xóa. Không thêm category filter do model bài viết chưa có category. |
| 15 | Chi tiết bài viết | `/posts/1` | **Có giới hạn** — Cột đọc, author, report/share, related. Chưa có ảnh nội dung riêng xen kẽ vì dữ liệu chỉ có cover và văn bản. |
| 16 | Hồ sơ | `/profile` | **Đã sửa** — Cover, avatar, tab/stats/empty; không để chuyến riêng tư xuất hiện trong hồ sơ công khai; không lộ email/phone. |
| 17 | Chuyến đi của tôi | `/my-trips` | **Đã bổ sung** — Tab theo quyền/trạng thái, action, empty, pagination khi >6 chuyến. |
| 18 | Yêu cầu tham gia | `/requests` | **Đã bổ sung** — Đủ trạng thái, lời nhắn, pending cancel/confirm, approved workspace; không gửi trùng. |
| 19 | Thông báo | `/notifications` | **Đã bổ sung** — Read/unread, lọc, điều hướng, badge, tất cả đã đọc có feedback và empty đúng ngữ cảnh. |
| 20 | Cài đặt tài khoản | `/settings` | **Có giới hạn** — Avatar/profile save; password fields/show-hide/validation. Đổi mật khẩu chỉ mô phỏng, không có dịch vụ xác thực. |
| 21 | Đăng nhập | `/login` | **Có giới hạn** — Split layout, validation/loading/show-hide/return route; phiên mẫu Minh Anh, không xác thực email/password thật. |
| 22 | Đăng ký | `/register` | **Có giới hạn** — Validation/match/loading/success riêng + login; tạo hồ sơ mẫu, chưa tạo tài khoản backend. |
| 23 | Trạng thái dùng chung | `/states` | **Đã bổ sung** — 11 nhóm trang có loading/empty/error & retry riêng, skeleton theo bố cục; confirm/action, field errors, success/warning/error/info. |
| 24 | Rà soát toàn bộ file | `/audit` | **Có giới hạn** — Đã rà soát source frontend và lưu checklist 00–39. Chưa truy cập/chỉnh được layer native trong cloud Figma. |
| 25 | Sửa lệch style | `/design-system` | **Đã rà soát** — Sử dụng token và component gốc; sửa nav contrast, focus, disabled, mobile; không thay palette theo master cũ. |
| 26 | Khóa chất lượng thị giác | `/screens` | **Đã rà soát** — Layout mỗi mục phù hợp nhiệm vụ, share component. Native Figma layer/constraints còn ngoài khả năng hiện tại. |
| 27 | Khám phá địa điểm nâng cấp | `/locations` | **Có giới hạn** — Đủ luồng lọc/trạng thái; thiếu dữ liệu updated date và gallery địa phương đã xác minh như ghi tại 03–04. |
| 28 | Chi tiết địa điểm nâng cấp | `/locations/1` | **Có giới hạn** — Gallery, một review/người/địa điểm, phân bố sao. Review cũ thiếu ngày được ghi rõ; review mới lưu ngày thực tế. |
| 29 | Khám phá chuyến đi nâng cấp | `/trips` | **Đã bổ sung** — Khoảng ngày, filters/mobile modal, sort/chips/empty/loading/error; tách trạng thái public/private. |
| 30 | Chi tiết chuyến đi nâng cấp | `/trips/1` | **Đã rà soát** — Các trạng thái CTA có tình huống kiểm thử tại thư viện; hidden chỉ host, cancelled/completed không tham gia mới. |
| 31 | Form chuyên nghiệp | `/create` | **Có giới hạn** — Stepper, preview, impact/unsaved confirm, field errors. Chưa có server error thực vì chưa tích hợp API. |
| 32 | Workspace đầy đủ | `/workspace/2/overview` | **Đã bổ sung** — Đủ 5 tab, quick actions, grouped timeline, packing/expense filters và quyền; đã gỡ cách gán sai đóng đăng ký thành nháp; thao tác đóng còn chờ thống nhất biểu diễn dữ liệu. |
| 33 | Cộng đồng nâng cấp | `/community` | **Có giới hạn** — Editorial + pagination/report; category và ảnh thân bài thiếu trong model nguồn, không tự thêm schema ngoài scope. |
| 34 | Hồ sơ và hành trình cá nhân | `/profile` | **Đã sửa** — Privacy, tabs/empty/actions, requests messages và pagination; không trust score hoặc role tài khoản organizer. |
| 35 | Thông báo & cài đặt nâng cấp | `/notifications` | **Có giới hạn** — Read feedback, local save; chưa có email hoặc xác thực bảo mật backend. |
| 36 | Auth nâng cấp | `/register` | **Có giới hạn** — Split desktop, form mobile, validation/loading/success; không thêm social/OTP hoặc quên mật khẩu giả. |
| 37 | Responsive & interaction | `/screens` | **Đã kiểm tra** — Desktop/mobile/tablet được kiểm tra; focus-visible, reduced-motion, keyboard avatar menu, modal Escape, tabs cuộn. |
| 38 | Kiểm thử nghiệp vụ | `/states` | **Đã mở rộng** — Bộ test có guest/login return, request approval, planning CRUD, review/report, notices/settings, các trạng thái trip/request. |
| 39 | Review cuối | `/audit` | **Có giới hạn** — Frontend build/typecheck và kiểm tra browser; ghi cụ thể dữ liệu/API/Figma còn thiếu. Không tuyên bố hoàn tất native Figma. |

## Kiểm chứng

- `npm run typecheck` và `npm run build`.
- `scripts/verify.cjs`: 23 route desktop/mobile + request approval + packing/expense.
- `scripts/verify-extension.cjs`: gallery/review/edit impact/guest return/register success/UI kit.
- `scripts/verify-audit.cjs`: kiểm thử bổ sung bộ trạng thái và quyền, form/filters, tablet và các link gallery trạng thái.
- Ảnh và báo cáo nằm trong `verification/`. Không dùng việc build thành công để thay cho kiểm tra UI hoặc backend.

## Ghi chú nghiệp vụ từ bản đặc tả

Đã đối chiếu thêm mục 6.7–6.8 và 8.2 của đặc tả: có nhắc mở/đóng đăng ký nhưng enum không có trạng thái đóng riêng. Bản cũ gán đóng đăng ký thành DRAFT là sai nghĩa; đã gỡ thao tác đó. Hiện có mở đăng ký từ nháp và hủy chuyến. Cần thống nhất cách biểu diễn đóng đăng ký với backend trước khi khôi phục thao tác này, không tự thêm enum ngoài đặc tả.

Các thao tác UI đã ẩn link chỉnh sửa tại trạng thái hủy/hoàn thành/đang diễn ra. Trang chủ dùng cùng dữ liệu chuyến với trang khám phá, nên chuyến nháp/ẩn/hủy không xuất hiện và số thành viên được cập nhật đồng bộ.

## Kiểm tra lại các ghi chú ngày 21/10/2026

- Native Figma: chưa thực hiện cập nhật cloud; không có bằng chứng đã tạo native frames/Auto Layout/instances/variants. Không suy ra cloud đã được đồng bộ từ source export hoặc UI Kit React.
- Gallery: giao diện có sẵn, nhưng `Explore.tsx` dùng `[loc.image, images.storyOne, images.storyTwo]` cho mọi địa điểm. Hai ảnh phụ dùng chung chưa phải gallery riêng của từng địa điểm.
- Ngày cập nhật: model địa điểm chưa có trường thời gian; trang danh sách chưa có sort Mới cập nhật.
- Ngày tham gia: trip chỉ giữ `memberIds`; handler duyệt yêu cầu chưa ghi thời điểm thành viên được chấp nhận. Ngày `JoinRequest.date` là ngày gửi yêu cầu, không phải ngày tham gia.
- Category: `Trip.category` đã có và được lưu/lọc. `Post` chưa có category; UI chưa có chọn/lọc category bài. Đặc tả hiện gắn DanhMuc với ChuyenDi, không gắn với BaiViet.
- Ảnh thân bài: `Post.image` là ảnh bìa; `Post.content` đang render văn bản. Chưa có giao diện chèn hoặc render ảnh xen kẽ thân bài.
- Những thiếu sót frontend này không chỉ là thiếu dữ liệu mẫu và không nhất thiết phải chờ backend mới có thể triển khai bản mô phỏng.

Trang audit và ghi chú từng prompt đã được sửa để mô tả rõ các điểm trên. Lần kiểm tra này chỉ chỉnh báo cáo, chưa bổ sung các chức năng còn thiếu.

## Cập nhật Admin ngày 22/10/2026

Đã bổ sung giao diện UC11–UC17: tổng quan và thống kê; quản lý người dùng, bài viết, địa điểm, chuyến đi, danh mục và báo cáo. Có trang chi tiết, biểu mẫu, bộ lọc/phân trang, xác nhận và các trạng thái. Xem `ADMIN_HANDOFF.md`.

Địa điểm hiện có `updatedAt` khi Admin lưu/đổi trạng thái, cùng sort Mới cập nhật ở phía public. Các ghi chú cũ ngày 20–21/10 về chưa có trường ngày cập nhật được thay thế bởi cập nhật này. Các dữ liệu mẫu cũ chưa có ngày vẫn không bị gán ngày giả.

Phần còn thiếu về native Figma, backend xác thực, gallery ảnh riêng theo địa điểm, ngày tham gia chính xác, category bài viết và ảnh thân bài không thuộc đợt xây dựng Admin này.
