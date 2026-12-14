# ĐẶC TẢ NGHIỆP VỤ HỆ THỐNG TREKKING & DÃ NGOẠI

**Tên đề tài:** Xây dựng nền tảng kết nối cộng đồng và lập kế hoạch cho các hoạt động Trekking và Dã ngoại  
**Phiên bản:** 1.0  
**Mục đích:** Tài liệu nền tảng để thống nhất nghiệp vụ, Use Case, biểu đồ lớp, CSDL, API, giao diện và kiểm thử.

## Mục lục
1. Tổng quan và mục tiêu
2. Phạm vi hệ thống
3. Tác nhân và vai trò
4. Nguyên tắc nghiệp vụ cốt lõi
5. Danh mục Use Case
6. Đặc tả nghiệp vụ
7. Quy trình xuyên suốt
8. Trạng thái dữ liệu
9. Mô hình dữ liệu
10. Quy tắc nghiệp vụ
11. Yêu cầu phi chức năng
12. Lộ trình triển khai
13. Kiểm thử gợi ý
14. Thuật ngữ

---

## 1. Tổng quan và mục tiêu

Hệ thống là nền tảng web hỗ trợ người có cùng sở thích khám phá thiên nhiên tìm hiểu địa điểm, kết nối cộng đồng, tìm bạn đồng hành, tạo hoặc đăng ký tham gia chuyến Trekking/Dã ngoại và cùng lập kế hoạch trước khi khởi hành.

Điểm khác biệt của hệ thống là không chỉ cung cấp chức năng chia sẻ bài viết mà còn hỗ trợ nghiệp vụ tổ chức chuyến đi: quản lý thành viên, lịch trình, vật dụng cần mang theo, người chịu trách nhiệm chuẩn bị và các khoản chi phí phát sinh.

Chu trình giá trị:
**DISCOVER → CONNECT → PLAN → GO TRIP → REVIEW → COMMUNITY → DISCOVER**

- **Discover:** Khám phá địa điểm và chuyến đi.
- **Connect:** Kết nối cộng đồng, gửi yêu cầu tham gia.
- **Plan:** Quản lý lịch trình, vật dụng và chi phí.
- **Go Trip:** Theo dõi kế hoạch và thông tin chuyến đi.
- **Review:** Đánh giá địa điểm sau trải nghiệm.
- **Community:** Chia sẻ kinh nghiệm và nội dung cộng đồng.

### 1.1. Công nghệ dự kiến
- Frontend: ReactJS + TypeScript.
- Backend: Node.js + Express.js.
- Giao tiếp: RESTful API.
- CSDL: MySQL.
- Xác thực: JWT hoặc cơ chế phù hợp được triển khai ở backend.
- Kiến trúc: Giao diện web → REST API → xử lý nghiệp vụ → MySQL.

### 1.2. Mục tiêu
1. Tập trung thông tin địa điểm và chuyến đi.
2. Cho phép người dùng tạo chuyến đi hoặc đăng ký tham gia chuyến đi của người khác.
3. Hỗ trợ lập kế hoạch bằng lịch trình, danh sách vật dụng và chi phí.
4. Tạo không gian chia sẻ kinh nghiệm, đánh giá địa điểm và báo cáo nội dung vi phạm.
5. Cung cấp công cụ quản trị tài khoản, nội dung và hoạt động nền tảng.
6. Thiết kế dữ liệu có quan hệ rõ ràng, hạn chế trùng lặp và thuận tiện mở rộng.

## 2. Phạm vi hệ thống

### 2.1. Thuộc phạm vi chính
- Đăng ký, đăng nhập, quản lý hồ sơ.
- Khám phá, tìm kiếm, xem địa điểm.
- Xem, tìm kiếm, lọc và xem chi tiết chuyến đi.
- Tạo và quản lý chuyến đi.
- Gửi, xét duyệt, theo dõi yêu cầu tham gia.
- Quản lý thành viên và vai trò trong chuyến đi.
- Quản lý lịch trình.
- Quản lý vật dụng, phân công người chuẩn bị, cập nhật trạng thái.
- Ghi nhận và theo dõi chi phí.
- Đăng bài viết cộng đồng.
- Đánh giá địa điểm.
- Gửi và xử lý báo cáo vi phạm.
- Nhận thông báo.
- Admin quản lý người dùng, bài viết, địa điểm, chuyến đi, danh mục, báo cáo và thống kê cơ bản.

### 2.2. Chưa mặc nhiên thuộc phạm vi
Thanh toán trực tuyến; trò chuyện thời gian thực; theo dõi GPS trực tiếp; đặt vé/phòng qua đối tác; tự động chia tiền và đối soát công nợ; bình luận, lượt thích, lưu bài viết; đồng tổ chức nhiều cấp. Chỉ đưa vào phạm vi chính khi đã bổ sung nhất quán vào yêu cầu, biểu đồ lớp và CSDL.

## 3. Tác nhân và vai trò

### 3.1. Khách (Guest)
Chưa đăng nhập. Có thể xem nội dung công khai theo chính sách hệ thống, khám phá địa điểm/chuyến đi, xem bài viết và đăng ký hoặc đăng nhập. Không thể tạo chuyến đi, gửi yêu cầu, đăng bài, đánh giá hoặc gửi báo cáo nếu chưa xác thực.

### 3.2. Thành viên (Member)
Người dùng đã đăng nhập. Có thể quản lý hồ sơ, đăng bài, khám phá địa điểm/chuyến đi, tạo chuyến đi, gửi yêu cầu tham gia, tham gia lập kế hoạch trong phạm vi quyền, đánh giá địa điểm, báo cáo vi phạm và nhận thông báo.

### 3.3. Quản trị viên (Admin)
Quản lý người dùng, bài viết, địa điểm, chuyến đi, danh mục, báo cáo và thống kê. Admin là vai trò cấp hệ thống; không mặc nhiên là Organizer hoặc Participant trong mọi chuyến đi.

### 3.4. Người tổ chức (Organizer)
Vai trò trong từng chuyến đi, lưu tại `ThanhVienChuyenDi.VaiTroChuyenDi = ORGANIZER`. Tạo/cập nhật chuyến đi, xét duyệt yêu cầu, quản lý thành viên, lịch trình, vật dụng và chi phí. Phiên bản hiện tại quy định mỗi chuyến đi có đúng một Organizer chính.

### 3.5. Thành viên tham gia (Participant)
Vai trò trong từng chuyến đi, lưu tại `ThanhVienChuyenDi.VaiTroChuyenDi = PARTICIPANT`. Theo dõi thông tin, lịch trình, vật dụng được giao, chi phí được chia sẻ và rời chuyến đi theo quy tắc.

**Một tài khoản có thể tổ chức chuyến A và tham gia chuyến B.** Organizer/Participant không phải vai trò toàn cục của tài khoản.

## 4. Nguyên tắc nghiệp vụ cốt lõi

1. `NguoiDung.LoaiVaiTro` chỉ biểu diễn quyền cấp hệ thống: `MEMBER`, `ADMIN`.
2. `ThanhVienChuyenDi.VaiTroChuyenDi` biểu diễn vai trò theo chuyến: `ORGANIZER`, `PARTICIPANT`.
3. `YeuCauThamGia` lưu tiến trình xin tham gia; `ThanhVienChuyenDi` lưu quan hệ thành viên thực tế. Yêu cầu đang chờ không có nghĩa người dùng đã là thành viên.
4. `VatDung` là đồ vật cần chuẩn bị và mang theo, ví dụ lều, túi ngủ, đèn pin, nước uống, áo mưa, túi sơ cứu; không phải bảng công việc tổng quát.
5. `ChiPhi` ghi nhận khoản chi và người thanh toán; không đồng nghĩa với thanh toán trực tuyến hoặc đối soát công nợ.
6. `DanhGia` đánh giá địa điểm, không mặc nhiên đánh giá chuyến đi/người tổ chức.
7. `BaoCao` dùng `LoaiDoiTuong + MaDoiTuong` để xác định bài viết, tài khoản hoặc chuyến đi cần báo cáo; backend phải xác minh đối tượng đích.
8. Ưu tiên ẩn/khóa/chuyển trạng thái hơn xóa vật lý khi dữ liệu còn quan hệ hoặc cần lưu lịch sử.
9. Quyền truy cập phải được kiểm tra ở backend, không tin vai trò do frontend gửi lên.
10. Thống nhất nghiệp vụ từ đặc tả → Use Case → lớp → ERD/CSDL → API → giao diện → kiểm thử.

## 5. Danh mục Use Case cấp cao

| Mã | Use Case | Tác nhân | Mục tiêu |
|---|---|---|---|
| UC01 | Đăng ký tài khoản | Guest | Tạo tài khoản |
| UC02 | Đăng nhập | Guest, Member, Admin | Xác thực |
| UC03 | Quản lý tài khoản cá nhân | Member | Xem/sửa hồ sơ, đổi mật khẩu |
| UC04 | Tham gia cộng đồng | Member | Xem và đăng bài |
| UC05 | Khám phá địa điểm | Guest, Member | Tìm kiếm và xem địa điểm |
| UC06 | Quản lý chuyến đi | Member/Organizer | Tạo và quản lý chuyến do mình tổ chức |
| UC07 | Tham gia chuyến đi | Member | Khám phá, gửi yêu cầu, theo dõi tham gia |
| UC08 | Quản lý kế hoạch chuyến đi | Organizer/Participant theo quyền | Lịch trình, vật dụng, chi phí |
| UC09 | Đánh giá & Báo cáo | Member | Đánh giá địa điểm, gửi báo cáo |
| UC10 | Nhận thông báo | Người dùng | Xem/đánh dấu đã đọc |
| UC11 | Quản lý người dùng | Admin | Tìm kiếm, xem, khóa/mở khóa |
| UC12 | Quản lý bài viết | Admin | Kiểm duyệt, ẩn/khôi phục |
| UC13 | Quản lý địa điểm | Admin | Thêm/sửa/ẩn địa điểm |
| UC14 | Quản trị chuyến đi | Admin | Kiểm tra, ẩn/khôi phục/hủy |
| UC15 | Quản lý danh mục | Admin | Quản lý phân loại chuyến đi |
| UC16 | Xử lý báo cáo và vi phạm | Admin | Xem xét và xử lý báo cáo |
| UC17 | Xem thống kê | Admin | Theo dõi số liệu hệ thống |

### 5.1. Phân rã UC07
- **UC07.1 Khám phá chuyến đi:** Danh sách, tìm kiếm, lọc, chi tiết.
- **UC07.2 Đăng ký tham gia:** Gửi yêu cầu và theo dõi kết quả.
- **UC07.3 Quản lý việc tham gia:** Xem trạng thái, rời chuyến đi theo chính sách.

Đây là phân rã nghiệp vụ; không tự động đồng nghĩa mọi mục con là `<<include>>` hoặc `<<extend>>` trong UML.

### 5.2. Phân rã UC08
- **Lịch trình:** Xem/thêm/sửa/xóa/sắp xếp hoạt động.
- **Vật dụng:** Xem/thêm/sửa/xóa, phân công người chuẩn bị, cập nhật trạng thái.
- **Chi phí:** Xem/thêm/sửa/xóa theo quyền, xem tổng chi phí thực tế.
- Backend xác minh người thao tác có quyền đối với chuyến đi.

### 5.3. Phân rã UC09
- **Đánh giá địa điểm:** Xem, chấm điểm, nhận xét, sửa/xóa đánh giá của mình.
- **Báo cáo nội dung:** Chọn đối tượng, lý do và gửi báo cáo.
- Admin xử lý báo cáo ở UC16.


---

## 6. Đặc tả nghiệp vụ chi tiết

### 6.1. UC01 – Đăng ký tài khoản
**Mục tiêu:** Tạo tài khoản để sử dụng chức năng thành viên.

**Luồng chính:**
1. Khách nhập họ tên, email, mật khẩu và thông tin bắt buộc.
2. Backend kiểm tra dữ liệu, định dạng email, chính sách mật khẩu và email chưa tồn tại.
3. Backend băm mật khẩu bằng thuật toán phù hợp.
4. Tạo tài khoản với `LoaiVaiTro = MEMBER`, `TrangThai = ACTIVE`.
5. Thông báo đăng ký thành công.

**Ngoại lệ:** Email trùng, dữ liệu sai định dạng hoặc lỗi hệ thống. Không tạo tài khoản dở dang.

**Quy tắc:** Không lưu mật khẩu dạng văn bản thuần; người đăng ký không được tự chọn `ADMIN`.

### 6.2. UC02 – Đăng nhập
1. Người dùng nhập email và mật khẩu.
2. Backend tìm tài khoản và xác minh mật khẩu với giá trị băm.
3. Kiểm tra trạng thái tài khoản.
4. Nếu hợp lệ, cấp phiên/JWT theo cấu hình.
5. Giao diện hiển thị chức năng phù hợp với vai trò.

Từ chối đăng nhập nếu thông tin sai hoặc tài khoản bị khóa. Không tiết lộ thông tin nhạy cảm qua thông báo lỗi.

### 6.3. UC03 – Quản lý tài khoản cá nhân
Người dùng xem và cập nhật họ tên, số điện thoại, ảnh đại diện và đổi mật khẩu. Chỉ được sửa hồ sơ của chính mình, trừ quyền quản trị riêng. Không trả mật khẩu hoặc giá trị băm mật khẩu về frontend. Nếu chưa có bảng tùy chọn thông báo, chưa coi cài đặt thông báo cá nhân là chức năng đã hoàn thiện.

### 6.4. UC04 – Tham gia cộng đồng
Thành viên xem danh sách và chi tiết bài viết; tạo bài viết với nội dung và ảnh đính kèm nếu được hỗ trợ; xem bài viết của mình; sửa hoặc ẩn/xóa mềm bài viết của mình theo chính sách. Admin có thể ẩn nội dung vi phạm.

**Quy tắc:** Bài viết phải có nội dung hợp lệ. Chỉ tác giả hoặc Admin có quyền mới được sửa/ẩn. Bài ẩn/xóa mềm không hiển thị công khai. Bình luận, lượt thích và lưu bài viết chưa nằm trong phạm vi chính nếu chưa bổ sung đồng bộ vào Use Case, lớp và CSDL.

### 6.5. UC05 – Khám phá địa điểm
Người dùng xem danh sách địa điểm hoạt động, tìm kiếm theo tên/từ khóa, lọc theo độ khó hoặc tiêu chí đã triển khai, xem mô tả, ảnh, tọa độ, độ khó, các chuyến đi liên quan và đánh giá.

**Quy tắc:** Địa điểm bị ẩn/ngừng hoạt động không xuất hiện công khai và không được chọn cho chuyến đi mới. Tọa độ phải hợp lệ: vĩ độ từ -90 đến 90, kinh độ từ -180 đến 180.

### 6.6. UC06 – Quản lý chuyến đi
**Dữ liệu:** Địa điểm, danh mục, tiêu đề, mô tả, thời gian bắt đầu/kết thúc, số thành viên tối đa, chi phí dự kiến và trạng thái.

**Tạo chuyến đi:**
1. Thành viên nhập thông tin.
2. Backend kiểm tra dữ liệu bắt buộc, địa điểm/danh mục hợp lệ, thời gian, số thành viên và chi phí.
3. Lưu `ChuyenDi`.
4. Tạo bản ghi `ThanhVienChuyenDi` cho người tạo với vai trò `ORGANIZER`.
5. Thực hiện hai thao tác trong cùng transaction.
6. Thông báo kết quả.

**Sau khi tạo:** Organizer xem và cập nhật chuyến đi, mở/đóng đăng ký, theo dõi yêu cầu và thành viên, hủy chuyến khi cần. Chỉ người tổ chức hợp lệ hoặc Admin mới được thực hiện các thao tác tương ứng.

**Quy tắc:** Mỗi chuyến có một Organizer chính. Không nhận yêu cầu khi chuyến đã hủy/đóng/ẩn/hoàn tất. Ưu tiên chuyển trạng thái hủy thay vì xóa vật lý dữ liệu có liên quan.

### 6.7. UC07 – Tham gia chuyến đi

#### Khám phá chuyến đi
Danh sách và chi tiết nên thể hiện tiêu đề, mô tả, địa điểm, thời gian, số lượng tối đa/hiện tại, chi phí dự kiến, Organizer và trạng thái đăng ký. Cho phép tìm kiếm/lọc theo các tiêu chí thực sự được triển khai.

#### Gửi yêu cầu
1. Thành viên mở chuyến đi đang nhận đăng ký.
2. Gửi yêu cầu, kèm lời nhắn nếu có.
3. Backend kiểm tra tài khoản hoạt động, chuyến còn mở, người gửi không phải Organizer, chưa là thành viên đang hoạt động và không có yêu cầu chờ trùng.
4. Tạo `YeuCauThamGia` với `TrangThai = PENDING`.
5. Có thể tạo thông báo cho Organizer.

#### Duyệt yêu cầu
1. Organizer xem danh sách yêu cầu của chuyến đi mình tổ chức.
2. Chọn chấp nhận hoặc từ chối.
3. Backend xác minh quyền Organizer.
4. Nếu chấp nhận, kiểm tra lại sức chứa và trạng thái chuyến trong transaction.
5. Cập nhật yêu cầu `APPROVED` và tạo/kích hoạt thành viên `PARTICIPANT`; nếu từ chối, cập nhật `REJECTED`.
6. Thông báo kết quả cho người gửi.

**Quy tắc quan trọng:**
- Không duyệt khi chuyến đi đã đóng, bị hủy/ẩn/hoàn tất hoặc đã đầy.
- Không tạo thành viên trùng.
- Cập nhật yêu cầu và thành viên phải nhất quán.
- Nếu cho phép gửi lại sau khi bị từ chối/hủy, phải quy định rõ cách lưu lịch sử; không để nhiều yêu cầu `PENDING` trùng cho cùng người và chuyến đi.
- Kiểm tra sức chứa theo cách an toàn khi nhiều yêu cầu được duyệt đồng thời.

#### Rời chuyến đi
Thành viên có thể rời theo chính sách. Cập nhật trạng thái thành viên thành `LEFT` thay vì nhất thiết xóa lịch sử. Cập nhật sức chứa và xem xét mở lại đăng ký. Nếu thành viên được giao vật dụng, Organizer cần phân công lại. Organizer không thể rời theo cách làm chuyến đi mất người tổ chức; cần chuyển giao nếu có chức năng này hoặc hủy chuyến.

### 6.8. UC08 – Quản lý kế hoạch chuyến đi

#### Lịch trình
`LichTrinh` biểu diễn từng hoạt động/mốc thời gian. Người có quyền xem, thêm, sửa, xóa và sắp xếp hoạt động. Mỗi mục thuộc đúng một chuyến đi. Thời gian hoạt động nên nằm trong khoảng thời gian chuyến đi, trừ khi quy tắc triển khai cho phép khác. Phiên bản cơ bản nên để Organizer quản lý chỉnh sửa lịch trình.

#### Vật dụng
`VatDung` là danh sách đồ cần mang theo. Người có quyền có thể xem/thêm/sửa/xóa vật dụng, đặt số lượng, phân công người chuẩn bị và cập nhật trạng thái.

Ví dụ: Lều → thành viên A → đã chuẩn bị; Túi ngủ → thành viên B → chưa chuẩn bị; Nước uống → thành viên C → đã chuẩn bị.

**Quy tắc:**
- Mỗi vật dụng thuộc một chuyến đi.
- Người chuẩn bị có thể để trống trước khi phân công.
- Người được giao phải là tài khoản hợp lệ; nên là thành viên đang hoạt động của chuyến.
- Số lượng phải là số nguyên dương.
- Chỉ người có quyền được thêm/sửa/xóa/phân công.
- Có thể phân công lại nếu thành viên rời chuyến đi.

#### Chi phí
`ChiPhi` ghi nhận từng khoản chi của chuyến đi: số tiền, loại chi, ghi chú, ngày chi và người thanh toán.

Chức năng gồm xem danh sách, ghi nhận khoản chi, sửa/xóa theo quyền và tính tổng chi phí thực tế. Có thể so sánh tổng thực tế với `ChiPhiDuKien`.

**Quy tắc:**
- Số tiền phải lớn hơn 0.
- Mỗi khoản chi thuộc một chuyến đi và gắn với một người thanh toán hợp lệ.
- `ChiPhiDuKien` là ước tính; không phải tổng chi thực tế.
- Phiên bản cơ bản chỉ ghi nhận khoản chi, không mặc nhiên chuyển tiền, chia tiền hoặc đối soát công nợ.
- Cần thống nhất quyền: đề xuất Organizer quản lý, thành viên xem khoản chi được chia sẻ; quyền ghi nhận khoản chi có thể cấp theo chính sách cụ thể.

### 6.9. UC09 – Đánh giá và báo cáo

#### Đánh giá địa điểm
1. Thành viên mở trang địa điểm.
2. Chọn điểm từ 1 đến 5 và nhập nhận xét nếu muốn.
3. Backend xác thực tài khoản và điểm hợp lệ.
4. Nếu chưa có đánh giá, tạo mới; nếu đã có, cập nhật đánh giá hiện hành theo chính sách.
5. Hiển thị kết quả.

Trong mô hình hiện tại, mỗi người dùng có tối đa một đánh giá hiện hành cho mỗi địa điểm. Chỉ chủ sở hữu hoặc Admin có quyền phù hợp mới được sửa/xóa.

#### Báo cáo vi phạm
Đối tượng dự kiến: `USER`, `POST`, `TRIP`.

1. Thành viên chọn đối tượng, lý do và mô tả nếu có.
2. Backend kiểm tra loại và sự tồn tại của đối tượng.
3. Tạo báo cáo `PENDING`.
4. Báo cáo được đưa vào danh sách xử lý của Admin.

`MaDoiTuong` không thể dùng một khóa ngoại thông thường tới nhiều bảng; backend phải xác minh đích theo `LoaiDoiTuong`. Người gửi không được tự thay đổi trạng thái xử lý.

### 6.10. UC10 – Nhận thông báo
Thông báo có thể phát sinh khi có yêu cầu tham gia mới, yêu cầu được chấp nhận/từ chối, chuyến đi thay đổi/hủy, người dùng được giao vật dụng hoặc có thông tin quan trọng.

Người dùng xem danh sách, mở chi tiết, đánh dấu một thông báo hoặc tất cả thông báo đã đọc.

**Quy tắc:** Chỉ được xem và cập nhật thông báo của chính mình. `DaDoc = FALSE` là chưa đọc; `TRUE` là đã đọc. Email/push notification là tích hợp riêng, không mặc nhiên nằm trong phạm vi.

### 6.11. UC11 – Quản lý người dùng (Admin)
Admin xem/tìm kiếm tài khoản, xem chi tiết, khóa và mở khóa. Thành viên không được tự nâng vai trò thành Admin. Tài khoản bị khóa không được thực hiện chức năng thành viên. Nên ưu tiên khóa thay vì xóa vật lý khi còn dữ liệu liên quan.

### 6.12. UC12 – Quản lý bài viết (Admin)
Admin xem/tìm kiếm bài viết, xem nội dung/tác giả, ẩn nội dung vi phạm, khôi phục nếu đủ điều kiện hoặc xóa theo chính sách. Trạng thái phải được kiểm tra trước khi hiển thị công khai.

### 6.13. UC13 – Quản lý địa điểm (Admin)
Admin xem/tìm kiếm, thêm, sửa thông tin, độ khó, tọa độ, ảnh và kích hoạt/ẩn địa điểm. Không nên xóa vật lý địa điểm đang được chuyến đi tham chiếu; ưu tiên chuyển sang không hoạt động.

### 6.14. UC14 – Quản trị chuyến đi (Admin)
Admin xem/tìm kiếm, kiểm tra, ẩn, khôi phục hoặc hủy chuyến đi vi phạm. Khi chuyến bị hủy/ẩn, cần xác định cách xử lý yêu cầu đang chờ và thông báo cho thành viên. Admin không cần trở thành Organizer để thực hiện quyền quản trị.

### 6.15. UC15 – Quản lý danh mục (Admin)
Admin xem, thêm, sửa, kích hoạt/ngừng hoạt động hoặc xóa danh mục nếu không có dữ liệu tham chiếu và chính sách cho phép. Tên danh mục nên duy nhất. Danh mục ngừng hoạt động không dùng cho chuyến mới.

### 6.16. UC16 – Xử lý báo cáo và vi phạm (Admin)
1. Admin xem danh sách và lọc báo cáo.
2. Mở chi tiết và đối tượng liên quan.
3. Chuyển `PENDING` sang `REVIEWING`.
4. Xác minh nội dung.
5. Nếu có vi phạm, áp dụng biện pháp phù hợp: ẩn bài viết, khóa tài khoản, ẩn/hủy chuyến đi.
6. Cập nhật `RESOLVED`; nếu không đủ căn cứ, cập nhật `REJECTED`.

`RESOLVED` nghĩa là báo cáo đã được xử lý, không nhất thiết đối tượng luôn bị xóa. Chỉ Admin được xử lý trạng thái báo cáo.

### 6.17. UC17 – Xem thống kê (Admin)
Chỉ số cơ bản: tổng người dùng và tài khoản theo trạng thái; chuyến đi theo trạng thái; tổng bài viết; địa điểm hoạt động; báo cáo theo trạng thái. Nếu thống kê theo thời gian, cần định nghĩa rõ khoảng ngày/tháng/năm. Tránh nhân bản số liệu khi JOIN nhiều bảng.

---

## 7. Quy trình nghiệp vụ xuyên suốt

### 7.1. Tạo chuyến đi
```text
Thành viên đăng nhập
  → Nhập thông tin chuyến đi
  → Backend kiểm tra dữ liệu, địa điểm, danh mục, thời gian
  → Tạo ChuyenDi
  → Tạo ThanhVienChuyenDi với ORGANIZER
  → Mở đăng ký khi đủ điều kiện
```
Tạo chuyến đi và bản ghi Organizer phải nằm trong một transaction.

### 7.2. Xin tham gia
```text
Thành viên xem chuyến
  → Gửi yêu cầu
  → YeuCauThamGia = PENDING
  → Organizer xét duyệt
      ├─ Từ chối → REJECTED → Thông báo kết quả
      └─ Chấp nhận → kiểm tra sức chứa
                    → APPROVED + tạo/kích hoạt PARTICIPANT
                    → Thông báo kết quả
```

### 7.3. Lập kế hoạch
```text
Chuyến đi
  ├─ Lịch trình: các hoạt động theo thời gian
  ├─ Vật dụng: tên, số lượng, người chuẩn bị, trạng thái
  └─ Chi phí: các khoản chi, người thanh toán, tổng thực tế
```

### 7.4. Báo cáo vi phạm
```text
Thành viên gửi báo cáo → PENDING → Admin xem xét → REVIEWING
                                             ├─ Có vi phạm → RESOLVED
                                             └─ Không đủ căn cứ → REJECTED
```


---

## 8. Trạng thái và vòng đời dữ liệu

Các giá trị dưới đây là quy ước đề xuất; phải dùng thống nhất ở frontend, backend và MySQL.

### 8.1. Người dùng
- `LoaiVaiTro`: `MEMBER`, `ADMIN`.
- `TrangThai`: `ACTIVE`, `LOCKED`.

### 8.2. Chuyến đi
| Giá trị | Ý nghĩa |
|---|---|
| `DRAFT` | Bản nháp, chưa mở đăng ký |
| `OPEN` | Đang nhận yêu cầu tham gia |
| `FULL` | Đã đủ số thành viên |
| `ONGOING` | Đang diễn ra |
| `COMPLETED` | Đã hoàn thành |
| `CANCELLED` | Đã hủy |
| `HIDDEN` | Bị ẩn khỏi danh sách công khai |

Các chuyển trạng thái cần được kiểm soát. Chuyến `CANCELLED` không nhận yêu cầu mới; chuyến `COMPLETED` không nên tự quay về `OPEN` nếu không có quy tắc đặc biệt.

### 8.3. Thành viên chuyến đi
- Vai trò: `ORGANIZER`, `PARTICIPANT`.
- Trạng thái: `ACTIVE`, `LEFT`, `REMOVED`.
- Chỉ thành viên `ACTIVE` được tính vào sức chứa.

### 8.4. Yêu cầu tham gia
- `PENDING`: chờ xử lý.
- `APPROVED`: được chấp nhận.
- `REJECTED`: bị từ chối.
- `CANCELLED`: người gửi đã hủy yêu cầu.

### 8.5. Bài viết
- `VISIBLE`: hiển thị công khai.
- `HIDDEN`: bị ẩn.
- `DELETED`: đã đánh dấu xóa/xóa mềm.

### 8.6. Báo cáo
- `PENDING`: chờ xử lý.
- `REVIEWING`: đang xem xét.
- `RESOLVED`: đã xử lý.
- `REJECTED`: không chấp nhận báo cáo.

### 8.7. Vật dụng và thông báo
- `VatDung.DaChuanBi = FALSE`: chưa chuẩn bị; `TRUE`: đã chuẩn bị.
- `ThongBao.DaDoc = FALSE`: chưa đọc; `TRUE`: đã đọc.

### 8.8. Quy tắc trạng thái đầy chỗ
`FULL` phải dựa trên số thành viên `ACTIVE` và giới hạn thành viên. Khi duyệt yêu cầu, backend cần kiểm tra sức chứa trong transaction. Khi thành viên rời đi, hệ thống có thể mở lại đăng ký nếu chuyến vẫn đủ điều kiện.

---

## 9. Mô hình dữ liệu và quan hệ giữa các lớp

### 9.1. Danh sách 13 bảng chính

| STT | Bảng | Vai trò |
|---:|---|---|
| 1 | `NguoiDung` | Tài khoản, hồ sơ, vai trò hệ thống |
| 2 | `DanhMuc` | Phân loại chuyến đi |
| 3 | `DiaDiem` | Địa điểm, mô tả, độ khó, tọa độ, ảnh |
| 4 | `ChuyenDi` | Thông tin và trạng thái chuyến đi |
| 5 | `ThanhVienChuyenDi` | Liên kết người dùng/chuyến đi, vai trò và trạng thái |
| 6 | `YeuCauThamGia` | Yêu cầu tham gia và kết quả xét duyệt |
| 7 | `LichTrinh` | Các hoạt động trong lịch trình |
| 8 | `VatDung` | Đồ dùng cần chuẩn bị, số lượng, người phụ trách, trạng thái |
| 9 | `ChiPhi` | Khoản chi và người thanh toán |
| 10 | `BaiViet` | Bài viết cộng đồng |
| 11 | `DanhGia` | Đánh giá địa điểm |
| 12 | `BaoCao` | Báo cáo vi phạm |
| 13 | `ThongBao` | Thông báo gửi đến người dùng |

### 9.2. Quan hệ chính
- `DanhMuc` 1—N `ChuyenDi`: mỗi chuyến thuộc một danh mục; một danh mục có thể có nhiều chuyến.
- `DiaDiem` 1—N `ChuyenDi`: mỗi chuyến diễn ra tại một địa điểm; một địa điểm có thể có nhiều chuyến.
- `NguoiDung` N—N `ChuyenDi` thông qua `ThanhVienChuyenDi`.
- `NguoiDung` 1—N `YeuCauThamGia`; `ChuyenDi` 1—N `YeuCauThamGia`.
- `ChuyenDi` 1—N `LichTrinh`, `VatDung`, `ChiPhi`.
- `NguoiDung` 1—N `BaiViet`.
- `NguoiDung` 1—N `DanhGia`; `DiaDiem` 1—N `DanhGia`.
- `NguoiDung` 1—N `BaoCao` với tư cách người gửi.
- `NguoiDung` 1—N `ThongBao`.

### 9.3. Khóa và ràng buộc dữ liệu
- Email người dùng là duy nhất.
- Dùng khóa chính, khóa ngoại, unique và check constraint phù hợp.
- `ThanhVienChuyenDi` dùng khóa chính ghép `(MaChuyenDi, MaNguoiDung)` để tránh thành viên trùng.
- `SoThanhVienToiDa > 0`.
- `NgayKetThuc > NgayBatDau`.
- `ChiPhiDuKien >= 0`.
- `VatDung.SoLuong > 0`.
- `ChiPhi.SoTien > 0`.
- `DanhGia.DiemDanhGia` từ 1 đến 5.
- `UNIQUE(MaNguoiDung, MaDiaDiem)` nếu mỗi người chỉ có một đánh giá hiện hành cho một địa điểm.
- Các giá trị vai trò/trạng thái phải thuộc tập giá trị hợp lệ.

### 9.4. Các lưu ý thiết kế
1. Quy tắc “mỗi chuyến có đúng một Organizer” không được bảo đảm chỉ bằng khóa ngoại thông thường. Backend cần tạo chuyến và bản ghi Organizer trong transaction, đồng thời kiểm soát thay đổi vai trò.
2. Không nên xóa vật lý chuyến đi khi còn dữ liệu liên quan; cân nhắc trạng thái hủy.
3. `BaoCao.MaDoiTuong` kết hợp `LoaiDoiTuong` là quan hệ đa hình; backend phải xác minh đối tượng đích.
4. Nếu cần nhiều ảnh cho địa điểm/bài viết, cân nhắc bảng ảnh riêng thay vì lưu nhiều đường dẫn trong một trường.
5. Nếu bổ sung bình luận, lượt thích hoặc lưu bài viết, cần bổ sung Use Case, biểu đồ lớp và bảng tương ứng.
6. Tên bảng, thuộc tính phải thống nhất giữa biểu đồ lớp, ERD, tài liệu và code.

---

## 10. Quy tắc nghiệp vụ cần kiểm tra

| Mã | Quy tắc | Nơi kiểm tra |
|---|---|---|
| BR01 | Email không trùng | CSDL + backend |
| BR02 | Mật khẩu được băm trước khi lưu | Backend |
| BR03 | Tài khoản bị khóa không thao tác như thành viên hoạt động | Backend |
| BR04 | Chỉ Admin gọi chức năng quản trị | Backend |
| BR05 | Mỗi chuyến có đúng một Organizer chính | Backend + transaction |
| BR06 | Người tạo chuyến được ghi vào `ThanhVienChuyenDi` với vai trò Organizer | Backend + transaction |
| BR07 | Không duyệt yêu cầu khi chuyến không mở hoặc đã đầy | Backend + transaction |
| BR08 | Không tạo thành viên hoạt động trùng trong cùng chuyến | PK/unique + backend |
| BR09 | Chỉ Organizer hợp lệ duyệt yêu cầu chuyến của mình | Backend |
| BR10 | Duyệt yêu cầu và tạo thành viên phải nhất quán | Transaction |
| BR11 | Không vượt số thành viên tối đa | Backend + transaction/locking |
| BR12 | Số lượng vật dụng là số nguyên dương | CSDL + backend |
| BR13 | Người chuẩn bị phải hợp lệ; nên là thành viên đang hoạt động | Backend |
| BR14 | Mỗi khoản chi có chuyến đi và người thanh toán hợp lệ | CSDL + backend |
| BR15 | Điểm đánh giá từ 1 đến 5 | CSDL + backend |
| BR16 | Chỉ chủ sở hữu hoặc người có quyền mới sửa/xóa nội dung | Backend |
| BR17 | Loại báo cáo hợp lệ và đối tượng đích tồn tại | Backend |
| BR18 | Chỉ Admin xử lý báo cáo | Backend |
| BR19 | Người dùng chỉ xem/cập nhật thông báo của mình | Backend |
| BR20 | Địa điểm/danh mục không hoạt động không dùng cho chuyến mới | Backend |
| BR21 | Ngày kết thúc sau ngày bắt đầu | CSDL + backend |
| BR22 | Chỉ người có quyền của chuyến được sửa kế hoạch | Backend |
| BR23 | Khi chuyến bị hủy, xử lý yêu cầu và thông báo liên quan | Backend |
| BR24 | Trạng thái chuyến đi chỉ chuyển theo quy trình hợp lệ | Backend |

**Lưu ý:** Khi nhiều Organizer thao tác duyệt yêu cầu gần như đồng thời, cách “đếm thành viên rồi mới thêm” nếu không có transaction/khóa phù hợp có thể làm vượt sức chứa. Kiểm tra và ghi dữ liệu phải được thực hiện theo cách an toàn trước các thao tác đồng thời.

---

## 11. Yêu cầu phi chức năng

### 11.1. Bảo mật
- Xác thực và kiểm tra quyền ở backend.
- Không tin vai trò do frontend gửi.
- Băm mật khẩu; không lưu mật khẩu thuần.
- Kiểm tra dữ liệu đầu vào và dùng truy vấn tham số hóa/ORM phù hợp để giảm SQL injection.
- Không trả thông tin nhạy cảm trong API.
- Bảo vệ endpoint quản trị và giới hạn thông tin trong thông báo lỗi.

### 11.2. Toàn vẹn dữ liệu
- Dùng PK, FK, unique và check constraint phù hợp.
- Dùng transaction cho quy trình nhiều thao tác phải thành công cùng nhau.
- Tránh thành viên trùng, duyệt vượt sức chứa và bản ghi yêu cầu/thành viên không nhất quán.
- Xác định cách xử lý dữ liệu khi chuyến đi bị hủy, tài khoản bị khóa hoặc nội dung bị ẩn.

### 11.3. Hiệu năng
- Tạo chỉ mục cho trường thường dùng để tìm kiếm, lọc và JOIN.
- Phân trang danh sách chuyến đi, bài viết, người dùng và báo cáo.
- Tránh truy vấn dư thừa hoặc tải toàn bộ dữ liệu không cần thiết.
- Thiết kế thống kê tránh đếm trùng khi JOIN nhiều bảng.

### 11.4. Khả năng sử dụng
- Giao diện nhất quán, dễ hiểu.
- Hiển thị rõ trạng thái chuyến đi, yêu cầu, vật dụng và thông báo.
- Có trạng thái tải, rỗng, lỗi và thành công.
- Các hành động nguy hiểm như hủy chuyến hoặc xóa nên có xác nhận.

### 11.5. Bảo trì và mở rộng
- Tách frontend, API, nghiệp vụ và truy cập dữ liệu.
- Tổ chức backend theo module.
- Chuẩn hóa định dạng phản hồi/lỗi API.
- Quản lý cấu hình bí mật bằng biến môi trường.
- Có dữ liệu mẫu và kịch bản kiểm thử.

---

## 12. Lộ trình triển khai gợi ý

### Giai đoạn 1 – Nền tảng
- Tạo CSDL và dữ liệu mẫu.
- Đăng ký, đăng nhập, phân quyền.
- Quản lý hồ sơ.
- Danh mục, địa điểm.
- Tạo/xem/cập nhật chuyến đi.

### Giai đoạn 2 – Tham gia và lập kế hoạch
- Gửi và duyệt yêu cầu.
- Quản lý thành viên.
- Lịch trình.
- Vật dụng và phân công.
- Chi phí và tổng chi phí thực tế.

### Giai đoạn 3 – Cộng đồng và quản trị
- Bài viết.
- Đánh giá địa điểm.
- Báo cáo và xử lý vi phạm.
- Thông báo.
- Màn hình Admin và thống kê.

### Giai đoạn 4 – Kiểm thử và hoàn thiện
- Kiểm thử chức năng và quyền truy cập.
- Kiểm thử dữ liệu biên và các tình huống lỗi.
- Sửa lỗi giao diện/nghiệp vụ.
- Chuẩn bị tài liệu, ảnh minh họa và kịch bản demo.

Đây là thứ tự gợi ý, có thể điều chỉnh theo tiến độ thực tế.

### Hướng phát triển tương lai
- Bình luận, lượt thích, lưu bài viết.
- Nhiều ảnh cho địa điểm/bài viết.
- Trò chuyện thời gian thực.
- Bản đồ và định vị.
- Quản lý công việc chuẩn bị tổng quát.
- Chia chi phí/đối soát.
- Đồng tổ chức.
- Nhật ký kiểm toán quản trị.
- Email/push notification.
- Cơ chế xác minh và an toàn cho chuyến đi.

Chỉ đưa các tính năng mở rộng vào phạm vi chính khi đã cập nhật yêu cầu, mô hình lớp và CSDL.

---

## 13. Danh sách kiểm thử nghiệp vụ gợi ý

| Mã | Tình huống | Kết quả mong đợi |
|---|---|---|
| TC01 | Đăng ký email mới hợp lệ | Tạo tài khoản MEMBER |
| TC02 | Đăng ký email đã tồn tại | Bị từ chối, không tạo trùng |
| TC03 | Đăng nhập sai mật khẩu | Không cấp phiên/JWT |
| TC04 | Tài khoản bị khóa gọi API thành viên | Bị từ chối |
| TC05 | Tạo chuyến đi hợp lệ | Tạo chuyến và bản ghi Organizer |
| TC06 | Ngày kết thúc trước ngày bắt đầu | Bị từ chối |
| TC07 | Số thành viên tối đa bằng 0 | Bị từ chối |
| TC08 | Gửi yêu cầu vào chuyến đang mở | Tạo `PENDING` |
| TC09 | Gửi yêu cầu trùng khi đang chờ | Không tạo yêu cầu chờ trùng |
| TC10 | Người không phải Organizer duyệt yêu cầu | Bị từ chối |
| TC11 | Duyệt khi còn chỗ | `APPROVED` và tạo/kích hoạt Participant |
| TC12 | Duyệt khi chuyến đã đầy | Không vượt sức chứa |
| TC13 | Vật dụng có số lượng <= 0 | Bị từ chối |
| TC14 | Giao vật dụng cho người không thuộc chuyến | Bị từ chối theo quy tắc |
| TC15 | Chi phí bằng 0 hoặc âm | Bị từ chối |
| TC16 | Đánh giá 6 sao | Bị từ chối |
| TC17 | Đánh giá lại cùng địa điểm | Cập nhật đánh giá hiện hành, không tạo trùng |
| TC18 | Báo cáo đối tượng không tồn tại | Bị từ chối |
| TC19 | Xem thông báo của người khác | Bị từ chối |
| TC20 | Thành viên gọi API Admin | Bị từ chối |
| TC21 | Admin ẩn bài vi phạm | Bài không còn công khai |
| TC22 | Admin xử lý báo cáo | Trạng thái chuyển hợp lệ |
| TC23 | Thành viên rời chuyến | Cập nhật trạng thái và sức chứa |
| TC24 | Organizer rời mà không có người thay | Chặn hoặc yêu cầu chuyển giao/hủy |
| TC25 | Chuyến đi bị hủy | Không nhận yêu cầu mới; dữ liệu liên quan xử lý theo chính sách |

---

## 14. Thuật ngữ

| Thuật ngữ | Giải thích |
|---|---|
| Trekking | Đi bộ khám phá thiên nhiên, thường trên cung đường dài hoặc địa hình tự nhiên |
| Dã ngoại | Hoạt động ngoài trời để nghỉ ngơi, trải nghiệm hoặc sinh hoạt nhóm |
| Guest | Khách chưa đăng nhập |
| Member | Người dùng đã đăng nhập |
| Admin | Quản trị viên hệ thống |
| Organizer | Người tổ chức chính của một chuyến đi |
| Participant | Thành viên tham gia chuyến đi |
| Use Case | Trường hợp sử dụng mô tả mục tiêu/chức năng của tác nhân |
| RESTful API | Giao diện API dùng các quy ước HTTP để trao đổi dữ liệu |
| JWT | JSON Web Token, định dạng token thường dùng trong xác thực |
| PK | Primary Key – khóa chính |
| FK | Foreign Key – khóa ngoại |
| Transaction | Giao dịch CSDL bảo đảm nhóm thao tác được thực hiện nhất quán |
| ERD | Entity Relationship Diagram – sơ đồ thực thể và quan hệ |
| Soft delete | Đánh dấu đã xóa/không hiển thị mà chưa xóa vật lý |
| Polymorphic association | Quan hệ có thể trỏ tới nhiều loại đối tượng, cần backend xác minh đích |

---

## Kết luận

Hệ thống Trekking và Dã ngoại hướng đến việc kết hợp kết nối cộng đồng với công cụ tổ chức và lập kế hoạch chuyến đi. Các nghiệp vụ cốt lõi gồm khám phá địa điểm, tạo và tham gia chuyến đi, quản lý thành viên, lịch trình, vật dụng, chi phí, bài viết, đánh giá địa điểm, báo cáo vi phạm, thông báo và quản trị.

Để triển khai nhất quán, cần giữ liên kết giữa **đặc tả nghiệp vụ → Use Case → biểu đồ lớp → ERD/CSDL → API → giao diện → kiểm thử**. Những quy tắc như một Organizer chính, duyệt thành viên không vượt sức chứa, quyền truy cập theo chuyến đi và xác minh đối tượng báo cáo cần được xử lý rõ ở backend và cơ sở dữ liệu.
