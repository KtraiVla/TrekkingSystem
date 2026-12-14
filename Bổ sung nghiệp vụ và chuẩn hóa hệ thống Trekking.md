# Bổ sung nghiệp vụ và chuẩn hóa hệ thống Trekking

Dec 14, 2026

## Tổng quan: thiếu sót và cách xử lý

Tài liệu này gom toàn bộ phần bổ sung cần đưa vào báo cáo để lấp 5 thiếu sót nghiệp vụ và các lỗi CSDL/Backend đã rà soát. Mỗi mục đi kèm một thay đổi cụ thể trong file `trekkingdb_v2.sql`.

| Thiếu sót | Giải pháp chốt | Thay đổi CSDL |
| --- | --- | --- |
| Kết nối cộng đồng mỏng | Thêm bình luận bài viết và bảng tin nội bộ chuyến | Bảng `BinhLuan`, `BangTinChuyenDi` |
| Chưa có chuyển giao Organizer; khóa tài khoản Organizer chưa có luồng | UC18 chuyển giao; quy trình xử lý chuyến khi khóa tài khoản | `MaNguoiTao`, ràng buộc 1 Organizer ACTIVE, `LyDoKhoa` |
| Vòng đời `ChuyenDi` chưa khép kín | Bảng chuyển trạng thái, scheduler, nhớ trạng thái trước khi ẩn | `TrangThaiTruocKhiAn`, `LichSuTrangThaiChuyenDi`, thủ tục `sp_CapNhatTrangThaiChuyenDi` |
| Đánh giá không có điều kiện | Chỉ thành viên chuyến COMPLETED mới đánh giá địa điểm; hồ sơ Trekking thay điểm uy tín | `DanhGia.MaChuyenDi`, view `HoSoTrekking` |
| Thiếu thuộc tính Trekking | Chuẩn hóa tỉnh, khu vực, điểm tập kết, thể lực, an toàn, tọa độ | 7 cột mới ở `DiaDiem`, 4 cột ở `ChuyenDi`, CHECK tọa độ |
| Cột thiếu so với giao diện, index bị comment, UNIQUE + xóa mềm | Bổ sung cột, bỏ comment toàn bộ index, cột sinh `Khoa...` | Toàn bộ file SQL v2 |

## Kết nối cộng đồng

Chương 1 đã hứa "thích, bình luận, theo dõi" trong khi Tuần 1–4 ghi các tính năng này ngoài phạm vi. Hội đồng sẽ nêu mâu thuẫn đó. Giải pháp là bổ sung hai tính năng nhỏ và sửa lời hứa trong Chương 1 cho khớp.

### UC04 mở rộng: bình luận bài viết

- **Tác nhân:** Member đã đăng nhập được bình luận; Guest chỉ xem.
- **Luồng chính:** Member mở bài viết → nhập nội dung (1–1000 ký tự) → hệ thống lưu `BinhLuan` trạng thái VISIBLE → gửi thông báo cho tác giả bài viết.
- **Quy tắc:** chỉ chủ bình luận sửa/xóa (xóa mềm: DELETED); tác giả bài viết và Admin ẩn được bình luận; bình luận có thể bị báo cáo (`LoaiDoiTuong = COMMENT`); bài viết HIDDEN/DELETED không nhận bình luận mới.

### UC08 mở rộng: bảng tin nội bộ chuyến đi

- **Tác nhân:** Organizer đăng thông báo; Participant ACTIVE xem và phản hồi.
- **Luồng chính:** Organizer đăng thông báo (đổi giờ tập kết, nhắc mang đồ) → có thể ghim đầu → hệ thống gửi thông báo tới toàn bộ thành viên ACTIVE → thành viên phản hồi bằng `MaBangTinCha`.
- **Quy tắc:** người đã rời (LEFT) hoặc bị xóa (REMOVED) không xem được nội dung; chỉ thông báo gốc mới được ghim; chuyến COMPLETED hoặc CANCELLED thì bảng tin chuyển sang chỉ đọc.
- Bỏ chữ "chia tiền" trong mô tả UC08, vì Tuần 1–4 đã xác định chia tiền tự động nằm ngoài phạm vi. UC08 chỉ ghi nhận khoản chi và hiển thị tổng.

### Luận điểm bảo vệ phạm vi

- "Kết nối" trong đề tài là kết nối **qua chuyến đi**: tìm chuyến, xin tham gia, xét duyệt, phối hợp trong workspace; bình luận bài viết và bảng tin chuyến là hai kênh trao đổi tối thiểu.
- Chat thời gian thực thuộc loại dịch vụ đã có (Zalo, Messenger). Hệ thống chỉ lưu liên kết nhóm ngoài (`ChuyenDi.LienKetNhom`) để thành viên vào nhóm chat.
- Thích bài viết, theo dõi người dùng và chat nội bộ đưa vào hướng phát triển. Sửa Chương 1 để chỉ nêu "bình luận" và "bảng tin".

## Ngoại lệ với Organizer

Mỗi chuyến luôn có đúng một Organizer ACTIVE. Ràng buộc này được đặt ở mức CSDL (cột sinh `KhoaToChuc` + UNIQUE trên `ThanhVienChuyenDi`), nên lỗi ở service không thể tạo ra chuyến có hai người tổ chức.

### UC18 – Chuyển giao quyền Organizer

- **Tác nhân:** Organizer hiện tại; Admin (khi khóa tài khoản, xem mục dưới).
- **Tiền điều kiện:** chuyến ở DRAFT, OPEN, FULL hoặc ONGOING; người nhận là Participant ACTIVE của chính chuyến đó và tài khoản không bị LOCKED.
- **Luồng chính:** Organizer chọn một Participant → xác nhận → hệ thống đổi hai bản ghi trong **một transaction** (người cũ thành PARTICIPANT trước, người mới thành ORGANIZER sau) → ghi `LichSuTrangThaiChuyenDi` → gửi thông báo cho người nhận và toàn bộ thành viên.
- **Ngoại lệ:** chuyến đã COMPLETED/CANCELLED/HIDDEN thì từ chối; người nhận đã rời hoặc bị khóa giữa chừng thì rollback.
- **API:** `PATCH /chuyendi/:id/organizer` với body `{ "maNguoiNhan": 12 }`.

### UC07 – Rời chuyến (khớp TC24)

Organizer không được rời chuyến. Hệ thống trả lỗi "Hãy chuyển giao quyền tổ chức hoặc hủy chuyến". CSDL cũng chặn (`CK_TVCD_OrganizerActive`), nên chỉ có Participant mới đổi được sang LEFT. Participant rời được giải phóng chỗ; chuyến FULL tự về OPEN.

### UC11 mở rộng – Admin khóa tài khoản đang là Organizer

Admin phải nhập lý do khóa (lưu `LyDoKhoa`, `NgayKhoa`). Việc khóa và xử lý các chuyến do người đó tổ chức chạy trong **cùng một transaction**, nên không có thời điểm chuyến không có người tổ chức. Admin có thể chọn người nhận cho từng chuyến; nếu không chọn thì áp dụng mặc định:

| Trạng thái chuyến | Xử lý mặc định | Nếu không còn Participant ACTIVE |
| --- | --- | --- |
| DRAFT | Hủy chuyến (chưa có thành viên) | Hủy chuyến |
| OPEN, FULL | Chuyển quyền cho Participant ACTIVE có `NgayThamGia` sớm nhất; các yêu cầu PENDING giữ nguyên cho Organizer mới duyệt | Hủy chuyến, các yêu cầu PENDING chuyển CANCELLED |
| ONGOING | Chuyển quyền ngay vì đoàn đang đi | Giữ ONGOING, gửi cảnh báo cho Admin; scheduler vẫn tự chuyển COMPLETED khi hết hạn |

- Người bị khóa: các yêu cầu PENDING của họ chuyển CANCELLED; vị trí Participant ở chuyến OPEN/FULL chuyển REMOVED (giải phóng chỗ); chuyến ONGOING giữ nguyên đến khi kết thúc.
- Mọi chuyến bị hủy do khóa ghi `LyDoHuy` và gửi thông báo cho thành viên.
- Mở khóa tài khoản không trả lại quyền Organizer. Người đó vẫn là `MaNguoiTao` nên hồ sơ Trekking vẫn tính đúng.

## Vòng đời chuyến đi

Chuyến đi chỉ đi một chiều tới COMPLETED hoặc CANCELLED; HIDDEN là trạng thái tạm do Admin đặt và luôn quay về được.

&#91;embedded content: vòng đời ChuyenDi · 7 trạng thái\]

Hai bước theo sĩ số (OPEN ↔ FULL) xảy ra ngay trong transaction duyệt hoặc rời chuyến. Hai bước theo ngày (tới ONGOING, tới COMPLETED) do thủ tục `sp_CapNhatTrangThaiChuyenDi` đảm nhiệm.

| Từ | Sang | Ai hoặc cơ chế | Điều kiện |
| --- | --- | --- | --- |
| DRAFT | OPEN | Organizer đăng | Đủ dữ liệu bắt buộc, `NgayBatDau` ở tương lai |
| OPEN | FULL | Tự động | Số thành viên ACTIVE bằng `SoThanhVienToiDa` |
| FULL | OPEN | Tự động | Có thành viên rời hoặc bị xóa |
| OPEN, FULL | ONGOING | Scheduler chạy mỗi giờ | `NgayBatDau` ≤ hiện tại |
| ONGOING | COMPLETED | Scheduler, hoặc Organizer bấm "Kết thúc chuyến" | `NgayKetThuc` ≤ hiện tại (Organizer được chốt sớm) |
| DRAFT, OPEN, FULL, ONGOING | CANCELLED | Organizer hoặc Admin | Có `LyDoHuy`; yêu cầu PENDING chuyển CANCELLED; thông báo thành viên |
| DRAFT, OPEN, FULL, ONGOING | HIDDEN | Admin, sau khi xử lý báo cáo | Lưu trạng thái hiện tại vào `TrangThaiTruocKhiAn` |
| HIDDEN | Trạng thái trước đó | Admin | Đọc `TrangThaiTruocKhiAn` rồi xóa giá trị; nếu mốc thời gian đã qua thì tính lại (ví dụ `NgayKetThuc` đã qua thì sang COMPLETED) |

- Chỉ chuyến OPEN nhận yêu cầu tham gia mới. FULL, ONGOING và các trạng thái còn lại từ chối.
- Scheduler bỏ qua chuyến HIDDEN, vì vậy lúc khôi phục phải tính lại như bảng trên.
- Mỗi lần đổi trạng thái ghi một dòng vào `LichSuTrangThaiChuyenDi` (người thực hiện rỗng nghĩa là hệ thống).
- CSDL chặn hai lỗi dữ liệu: HIDDEN mà thiếu `TrangThaiTruocKhiAn`, CANCELLED mà thiếu `LyDoHuy`.

## Chính sách đánh giá và hồ sơ Trekking

Chỉ thành viên đã thực sự đi một chuyến tại địa điểm mới được đánh giá địa điểm đó. Độ uy tín của người dẫn đoàn được thể hiện bằng số liệu khách quan trong hồ sơ Trekking, không phải điểm chủ quan.

### Điều kiện đánh giá địa điểm (UC09 sửa lại)

- Người đánh giá là thành viên ACTIVE của ít nhất một chuyến COMPLETED tại đúng địa điểm đó. Chuyến làm căn cứ được lưu vào `DanhGia.MaChuyenDi`.
- Mỗi người có tối đa một đánh giá đang hiển thị cho một địa điểm (UNIQUE trên `MaNguoiDung`, `MaDiaDiem`, `KhoaHoatDong`). Đánh giá đã xóa mềm thì cho đánh giá lại.
- Điểm từ 1 đến 5. Chủ đánh giá được sửa hoặc xóa; Admin ẩn đánh giá vi phạm (`TrangThai = HIDDEN`) và đánh giá ẩn không tính vào điểm trung bình.
- Cũng sửa UC09: "mở đánh giá khi chuyến ở trạng thái COMPLETED" (tự động hoặc do Organizer chốt), thay cho câu "Trưởng đoàn xác nhận Hoàn thành mới mở đánh giá".

Truy vấn kiểm tra quyền đánh giá (tham số `:nguoiDung`, `:diaDiem`); nếu có kết quả thì cho phép và lấy `MaChuyenDi` lưu lại:

```sql
SELECT c.MaChuyenDi
FROM ThanhVienChuyenDi tv
JOIN ChuyenDi c ON c.MaChuyenDi = tv.MaChuyenDi
WHERE tv.MaNguoiDung = :nguoiDung
  AND tv.TrangThai = 'ACTIVE'
  AND c.MaDiaDiem = :diaDiem
  AND c.TrangThai = 'COMPLETED'
ORDER BY c.NgayKetThuc DESC
LIMIT 1;
```

### Việc sửa Chương 1

Chương 1 đang ghi "đánh giá chuyến đi" và "chấm điểm uy tín". Sửa thành "đánh giá địa điểm có xác thực chuyến đi" và "hồ sơ Trekking" để báo cáo không hứa nhiều hơn những gì hệ thống làm.

### Hồ sơ Trekking thay cho điểm uy tín Organizer

View `HoSoTrekking` tính từ dữ liệu có sẵn, không cần bảng mới và không ai chấm điểm được cho ai:

| Chỉ số | Cách tính |
| --- | --- |
| Số chuyến đã tổ chức | Chuyến có `MaNguoiTao` là người đó, trừ DRAFT |
| Số chuyến tổ chức hoàn thành | Các chuyến đó ở trạng thái COMPLETED |
| Số chuyến tổ chức bị hủy | Các chuyến đó ở trạng thái CANCELLED |
| Số chuyến đã tham gia | Thành viên ACTIVE của chuyến COMPLETED |
| Tỉ lệ hoàn thành (API tính thêm) | hoàn thành ÷ (hoàn thành + bị hủy) |

Hiển thị hồ sơ trên trang chi tiết chuyến đi (cạnh tên Organizer) và trang cá nhân. API: `GET /users/:id/trekking-profile`.

### Vì sao chỉ đánh giá địa điểm

- Đánh giá người tổ chức phải có cơ chế chống trả đũa (một Participant bị từ chối có thể chấm 1 sao), cần thêm quy tắc và kiểm duyệt vượt phạm vi đồ án.
- Số liệu hành vi (đã tổ chức, đã hoàn thành, đã hủy) khó làm giả hơn điểm sao.
- Đánh giá Organizer đưa vào hướng phát triển (`DanhGiaNguoiToChuc`): chỉ sau khi chuyến COMPLETED, mỗi thành viên một lần cho mỗi chuyến.

## Thuộc tính Trekking và từ điển dữ liệu mới

Các thông tin người đi trekking cần biết trước chuyến (điểm tập kết, khu vực, thể lực, an toàn) đã có trên giao diện nhưng chưa có trong đặc tả. Bảng dưới đây là phần cần thêm vào từ điển dữ liệu (Chương 3).

### Thuộc tính đặc thù Trekking

| Bảng | Cột | Kiểu | Ý nghĩa và ràng buộc |
| --- | --- | --- | --- |
| DiaDiem | `TinhThanh` | VARCHAR(100) | Tỉnh/thành để lọc và hiển thị |
| DiaDiem | `KhuVuc` | VARCHAR(50) | Khu vực dùng cho bộ lọc trên giao diện |
| DiaDiem | `DoKho` | VARCHAR(30) | EASY, MEDIUM hoặc HARD (giao diện hiển thị Dễ, Trung bình, Khó) |
| DiaDiem | `YeuCauTheLuc` | VARCHAR(30) | Cùng thang EASY, MEDIUM, HARD |
| DiaDiem | `DoCaoM` | INT | Độ cao tính bằng mét, không âm |
| DiaDiem | `KhoangCachKm` | DECIMAL(6,1) | Quãng đường, không âm |
| DiaDiem | `DiemTapKet` | VARCHAR(255) | Điểm tập kết mặc định của địa điểm |
| DiaDiem | `LuuYAnToan` | TEXT | Lưu ý an toàn (thời tiết, động vật, cấp cứu) |
| DiaDiem | `ViDo`, `KinhDo` | DECIMAL(10,7) | CHECK ViDo từ -90 đến 90, KinhDo từ -180 đến 180; phải nhập cả hai hoặc bỏ trống cả hai |
| ChuyenDi | `DiemTapKet` | VARCHAR(255) | Ghi đè điểm tập kết của địa điểm cho từng đoàn |
| ChuyenDi | `LuuY` | TEXT | Ghi chú của Organizer (mang gì, giờ giấc) |
| ChuyenDi | `LienKetNhom` | VARCHAR(500) | Liên kết nhóm chat Zalo/Messenger |
| ChuyenDi | `AnhBia` | VARCHAR(500) | Ảnh bìa chuyến |

### Cột bổ sung theo nghiệp vụ và giao diện

| Bảng | Cột | Ghi chú |
| --- | --- | --- |
| ChuyenDi | `MaNguoiTao` | Người tạo ban đầu, không đổi khi chuyển giao |
| ChuyenDi | `TrangThaiTruocKhiAn` | Bắt buộc khi HIDDEN; chỉ nhận DRAFT, OPEN, FULL, ONGOING |
| ChuyenDi | `LyDoKiemDuyet`, `LyDoHuy` | Lý do Admin ẩn; lý do hủy (bắt buộc khi CANCELLED) |
| ThanhVienChuyenDi | `NgayRoi`, `KhoaToChuc` | Thời điểm rời; cột sinh đảm bảo tối đa 1 Organizer ACTIVE |
| YeuCauThamGia | `LyDoTuChoi`, `KhoaCho` | Lý do từ chối; cột sinh đảm bảo tối đa 1 yêu cầu PENDING mỗi người mỗi chuyến |
| NguoiDung | `GioiThieu` | Tiểu sử hiển thị trong hồ sơ |
| NguoiDung | `LyDoKhoa`, `NgayKhoa`, `NgayXoa` | Khóa tài khoản và xóa mềm |
| BaiViet | `TieuDe`, `NgayCapNhat` | Giao diện có tiêu đề bài viết |
| ChiPhi | `TenKhoanChi` | Tách tên khoản chi khỏi ghi chú |
| DanhGia | `MaChuyenDi`, `TrangThai`, `NgayXoa` | Chuyến làm căn cứ; ẩn/hiển; xóa mềm |
| BaoCao | `MaNguoiXuLy`, `KetLuan`, `HanhDongXuLy`, `NgayXuLy` | Hành động: NONE, WARN, HIDE, DELETE, LOCK\_USER; báo cáo đã đóng bắt buộc có người xử lý và ngày xử lý; thêm đối tượng COMMENT |
| ThongBao | `LoaiDoiTuong`, `MaDoiTuong`, `DuongDan` | Bấm thông báo mở đúng trang liên quan |

### Bảng mới

| Bảng | Mục đích |
| --- | --- |
| `BinhLuan` | Bình luận bài viết (UC04 mở rộng) |
| `BangTinChuyenDi` | Thông báo của Organizer và phản hồi của thành viên (UC08 mở rộng) |
| `LichSuTrangThaiChuyenDi` | Nhật ký mọi lần đổi trạng thái chuyến đi |

### Hiển thị bản đồ

Không cần tích hợp API bản đồ. Trang địa điểm mở Google Maps bằng liên kết `https://www.google.com/maps?q={ViDo},{KinhDo}` hoặc nhúng iframe. Việc này dùng đúng định dạng tọa độ đã có và tránh phụ thuộc dịch vụ bên ngoài; bản đồ tương tác để lại hướng phát triển.

### Xóa mềm không gây lỗi UNIQUE

`NguoiDung` và `DanhGia` dùng cột sinh `KhoaHoatDong` (bằng 1 khi chưa xóa, NULL khi đã xóa) và UNIQUE trên (cột nghiệp vụ, `KhoaHoatDong`). MySQL không coi NULL là trùng, nên bản ghi đã xóa không còn chặn việc tạo lại cùng email hoặc cùng đánh giá. `ThanhVienChuyenDi` không xóa mềm: rời chuyến đổi `TrangThai` thành LEFT và tham gia lại là cập nhật lại chính dòng đó.

## Quy tắc nghiệp vụ và API bổ sung

Các quy tắc dưới đây nối tiếp danh mục BR hiện có (đánh số BR25 trở đi; hãy đổi cho khớp số cuối cùng trong báo cáo của bạn).

### Quy tắc nghiệp vụ mới

| Mã | Quy tắc |
| --- | --- |
| BR25 | Mỗi chuyến có đúng một Organizer ACTIVE; Organizer không được rời chuyến, chỉ chuyển giao hoặc hủy chuyến |
| BR26 | Chuyển giao chỉ cho Participant ACTIVE của chính chuyến đó, thực hiện trong một transaction |
| BR27 | Khóa tài khoản Organizer phải xử lý xong các chuyến DRAFT/OPEN/FULL/ONGOING của họ trong cùng transaction (chuyển giao hoặc hủy) |
| BR28 | Trạng thái chuyến đi chỉ đổi theo bảng chuyển trạng thái; COMPLETED và CANCELLED là trạng thái cuối |
| BR29 | Chuyến HIDDEN phải lưu `TrangThaiTruocKhiAn`; khôi phục thì đọc lại và tính lại theo thời gian |
| BR30 | Chuyến CANCELLED phải có `LyDoHuy`; thông báo thành viên; yêu cầu PENDING chuyển CANCELLED |
| BR31 | Chỉ thành viên ACTIVE của chuyến COMPLETED tại địa điểm mới được đánh giá địa điểm đó |
| BR32 | Thông báo bảng tin do Organizer đăng; phản hồi do Participant ACTIVE; chuyến COMPLETED/CANCELLED chỉ đọc |
| BR33 | Bình luận bài viết thuộc người viết; bài HIDDEN/DELETED không nhận bình luận mới |
| BR34 | Admin xử lý báo cáo phải ghi `KetLuan`, `HanhDongXuLy`, người xử lý và ngày xử lý |

### API bổ sung

| Phương thức và đường dẫn | Quyền | Chức năng |
| --- | --- | --- |
| `PATCH /chuyendi/:id/organizer` | Organizer | Chuyển giao quyền tổ chức (UC18) |
| `POST /chuyendi/:id/ket-thuc` | Organizer | Chốt hoàn thành sớm |
| `POST /chuyendi/:id/huy` | Organizer, Admin | Hủy chuyến, bắt buộc lý do |
| `POST /admin/chuyendi/:id/an` | Admin | Ẩn chuyến, lưu trạng thái trước |
| `POST /admin/chuyendi/:id/khoi-phuc` | Admin | Khôi phục, tính lại trạng thái |
| `POST /admin/users/:id/khoa` | Admin | Khóa tài khoản kèm xử lý chuyến của Organizer |
| `GET, POST /baiviet/:id/binhluan` | Guest xem; Member đăng | Bình luận bài viết |
| `PUT, DELETE /binhluan/:id` | Chủ bình luận; Admin | Sửa, xóa bình luận |
| `GET, POST /chuyendi/:id/bangtin` | Thành viên ACTIVE (POST gốc chỉ Organizer) | Bảng tin chuyến |
| `GET /users/:id/trekking-profile` | Công khai | Hồ sơ Trekking |
| `PUT /users/me/password` | Member | Đổi mật khẩu, xác minh mật khẩu cũ |
| `POST /upload` | Member | Tải ảnh lên (multer) |
| `GET /admin/thongke` | Admin | Thống kê (UC17) |

Kiểm tra bảng này với danh sách API hiện có trong Chương 4 để tránh trùng đường dẫn.

### Quy trình duyệt yêu cầu tham gia (BR07–BR11)

Backend đang thiếu luồng này nên cần một transaction có khóa dòng để tránh hai Organizer hoặc hai lần bấm cùng lúc vượt quá sức chứa:

1. Mở transaction; `SELECT ... FOR UPDATE` dòng `ChuyenDi` và dòng `YeuCauThamGia`.
2. Kiểm tra người gọi là Organizer, chuyến đang OPEN, yêu cầu đang PENDING.
3. Đếm thành viên ACTIVE; nếu đã bằng `SoThanhVienToiDa` thì từ chối kèm thông báo "chuyến đã đủ chỗ".
4. Duyệt: tạo hoặc kích hoạt lại dòng `ThanhVienChuyenDi` (ACTIVE) và đổi yêu cầu thành APPROVED.
5. Nếu số ACTIVE vừa bằng sức chứa thì đổi chuyến sang FULL và ghi `LichSuTrangThaiChuyenDi`.
6. Commit rồi gửi thông báo cho người xin tham gia.

## Sửa lỗi Backend

Phần này dựa trên danh sách lỗi bạn đã rà soát, chưa đối chiếu với mã nguồn thật nên tên trường, tên model là giả định (Express, Sequelize 6, `jsonwebtoken`, `bcrypt`). Hãy đổi tên cho khớp code của bạn khi dán vào. Thứ tự sửa nên theo độ nghiêm trọng:

1. Lỗi bảo mật: phân quyền Admin, tài khoản LOCKED, leo thang quyền, lộ mật khẩu.
2. Lỗi gây crash: model `users`, chữ hoa/thường `Email`.
3. Sai phân quyền Guest trên API công khai.
4. Nghiệp vụ còn thiếu ở 12 service, module thống kê, upload ảnh, đổi mật khẩu.

### 1. Model người dùng: hết crash và xóa mềm đúng

Bật `timestamps` để Sequelize tự điền `created_at`, `updated_at`; bật `paranoid` để `destroy()` thành xóa mềm; ẩn `password` mặc định để `findAll()` và `findById()` không trả mật khẩu. Bỏ hai cột `created_at`, `updated_at` khỏi phần khai báo thuộc tính.

```js
Users.init({ /* ... giữ các cột nghiệp vụ, bỏ created_at, updated_at ... */ }, {
  sequelize,
  tableName: 'users',
  timestamps: true,
  underscored: true,   // createdAt -> created_at, updatedAt -> updated_at
  paranoid: true,      // deletedAt -> deleted_at, destroy() = xóa mềm
  defaultScope: { attributes: { exclude: ['password'] } },
  scopes: { withPassword: { attributes: { include: ['password'] } } },
});
```

### 2. Email viết hoa và đăng nhập

Trường trong model là `Email`, nên `where` và payload JWT phải dùng `Email`. Đăng nhập lấy mật khẩu bằng scope `withPassword` và chặn tài khoản khóa (BR03):

```js
async login(email, plain) {
  const user = await Users.scope('withPassword').findOne({ where: { Email: email } });
  if (!user || !(await bcrypt.compare(plain, user.password))) {
    throw httpError(401, 'Email hoặc mật khẩu không đúng');
  }
  if (user.TrangThai === 'LOCKED') throw httpError(403, 'Tài khoản đã bị khóa');
  const token = jwt.sign(
    { id: user.id, email: user.Email, role: user.LoaiVaiTro },
    process.env.JWT_SECRET, { expiresIn: '1d' });
  return { token };
}
```

### 3. Middleware xác thực, Admin và xác thực tùy chọn

Middleware phải đọc lại người dùng từ CSDL mỗi request, vì token còn hạn không có nghĩa tài khoản chưa bị khóa:

```js
async function loadUser(req) {
  const h = req.headers.authorization || '';
  const token = h.startsWith('Bearer ') ? h.slice(7) : null;
  if (!token) return null;
  const payload = jwt.verify(token, process.env.JWT_SECRET);
  return Users.findByPk(payload.id);          // null nếu đã xóa mềm
}

exports.auth = async (req, res, next) => {
  try {
    const user = await loadUser(req);
    if (!user) return res.status(401).json({ message: 'Chưa đăng nhập' });
    if (user.TrangThai === 'LOCKED') return res.status(403).json({ message: 'Tài khoản đã bị khóa' });
    req.user = { id: user.id, role: user.LoaiVaiTro };
    next();
  } catch { res.status(401).json({ message: 'Token không hợp lệ' }); }
};

// Guest xem được; nếu có token hợp lệ thì gắn req.user
exports.optionalAuth = async (req, res, next) => {
  try { const u = await loadUser(req); if (u && u.TrangThai === 'ACTIVE') req.user = { id: u.id, role: u.LoaiVaiTro }; }
  catch { /* bỏ qua, coi như Guest */ }
  next();
};

exports.admin = (req, res, next) =>
  req.user?.role === 'ADMIN' ? next() : res.status(403).json({ message: 'Cần quyền Admin' });
```

Áp dụng vào route: các `GET` công khai (`/chuyendi`, `/diadiem`, `/danhmuc`, `/baiviet`) bỏ `auth` (hoặc dùng `optionalAuth`); `POST`, `PUT`, `DELETE` trên `/diadiem`, `/danhmuc`, `/users`, `/baocao` (phần quản trị) đặt `auth, admin`. Chi tiết chuyến đi chỉ công khai với chuyến OPEN/FULL/ONGOING/COMPLETED; workspace yêu cầu `auth` và là thành viên ACTIVE.

### 4. Chống leo thang đặc quyền và sửa tìm kiếm

Cập nhật hồ sơ chỉ nhận danh sách trường cho phép; đổi vai trò và trạng thái chỉ đi qua endpoint Admin riêng:

```js
const PROFILE_FIELDS = ['HoTen', 'SoDienThoai', 'AnhDaiDien', 'GioiThieu'];
async updateProfile(userId, body) {
  const data = Object.fromEntries(
    Object.entries(body).filter(([k]) => PROFILE_FIELDS.includes(k)));
  await Users.update(data, { where: { id: userId } });
}

// UsersRepository.findAll: gán điều kiện search vào where
const where = search
  ? { [Op.or]: [
      { HoTen: { [Op.like]: `%${search}%` } },
      { Email: { [Op.like]: `%${search}%` } } ] }
  : {};
return Users.findAndCountAll({ where, limit, offset, order: [['created_at', 'DESC']] });
```

### 5. Nghiệp vụ còn thiếu ở service

Tạo chuyến kèm Organizer trong một transaction (BR05, BR06):

```js
async createTrip(userId, data) {
  return sequelize.transaction(async (t) => {
    const trip = await ChuyenDi.create(
      { ...data, MaNguoiTao: userId, TrangThai: 'DRAFT' }, { transaction: t });
    await ThanhVienChuyenDi.create(
      { MaChuyenDi: trip.MaChuyenDi, MaNguoiDung: userId, VaiTroChuyenDi: 'ORGANIZER' },
      { transaction: t });
    return trip;
  });
}
```

Báo cáo đa hình: kiểm tra đối tượng có thật trước khi lưu (BR17) và không cho tự báo cáo mình:

```js
const TARGETS = { USER: Users, POST: BaiViet, TRIP: ChuyenDi, COMMENT: BinhLuan };
async createReport(userId, { loaiDoiTuong, maDoiTuong, lyDo }) {
  const Model = TARGETS[loaiDoiTuong];
  if (!Model) throw httpError(400, 'Loại đối tượng không hợp lệ');
  if (!(await Model.findByPk(maDoiTuong))) throw httpError(404, 'Đối tượng không tồn tại');
  if (loaiDoiTuong === 'USER' && Number(maDoiTuong) === userId) throw httpError(400, 'Không thể tự báo cáo');
  return BaoCao.create({ MaNguoiGui: userId, LoaiDoiTuong: loaiDoiTuong, MaDoiTuong: maDoiTuong, LyDo: lyDo });
}
```

Quyền sửa lịch trình, vật dụng, chi phí (BR22): một hàm dùng chung cho cả ba service.

```js
async function requireActiveMember(tripId, userId, { organizerOnly = false } = {}) {
  const m = await ThanhVienChuyenDi.findOne(
    { where: { MaChuyenDi: tripId, MaNguoiDung: userId, TrangThai: 'ACTIVE' } });
  if (!m) throw httpError(403, 'Bạn không phải thành viên của chuyến này');
  if (organizerOnly && m.VaiTroChuyenDi !== 'ORGANIZER') throw httpError(403, 'Chỉ Organizer được thực hiện');
  return m;
}
```

Lịch trình dùng `organizerOnly: true`; vật dụng và chi phí cho mọi thành viên ACTIVE, nhưng chỉ chủ khoản chi hoặc Organizer được sửa hoặc xóa. Luồng duyệt yêu cầu tham gia xem mục trước.

### 6. Upload ảnh, đổi mật khẩu, thống kê

```js
const upload = multer({
  storage: multer.diskStorage({
    destination: 'uploads/',
    filename: (req, file, cb) => cb(null, Date.now() + path.extname(file.originalname)),
  }),
  limits: { fileSize: 2 * 1024 * 1024 },
  fileFilter: (req, file, cb) => cb(null, /^image\/(jpe?g|png|webp)$/.test(file.mimetype)),
});
app.use('/uploads', express.static('uploads'));
router.post('/upload', auth, upload.single('file'), (req, res) =>
  res.status(201).json({ url: `/uploads/${req.file.filename}` }));

async changePassword(userId, oldPw, newPw) {
  const user = await Users.scope('withPassword').findByPk(userId);
  if (!(await bcrypt.compare(oldPw, user.password))) throw httpError(400, 'Mật khẩu cũ không đúng');
  await user.update({ password: await bcrypt.hash(newPw, 10) });
}
```

Module thống kê (UC17, `GET /admin/thongke`, chỉ Admin) trả về: tổng người dùng theo trạng thái, số chuyến theo trạng thái, số chuyến mới theo tháng, số báo cáo PENDING, top địa điểm theo số chuyến. Tất cả dùng `COUNT` và `GROUP BY`, không cần bảng mới.

## Câu hỏi hội đồng và đồng bộ tài liệu

Đã có sẵn câu trả lời cho những câu hội đồng dễ hỏi nhất sau bổ sung; phần sau liệt kê các chỗ các tài liệu chưa khớp nhau cần sửa cùng lúc.

### Câu hỏi dễ gặp

| Câu hỏi | Trả lời ngắn |
| --- | --- |
| Người dùng kết nối với nhau ở đâu? | Qua chuyến đi (xin tham gia, xét duyệt), bình luận bài viết và bảng tin nội bộ chuyến; chat thời gian thực dùng nhóm ngoài qua `LienKetNhom` |
| Organizer bị khóa thì chuyến đi sao? | Chuyển giao hoặc hủy trong cùng transaction với việc khóa, không có lúc chuyến thiếu người tổ chức |
| Ai chuyển OPEN sang ONGOING, COMPLETED? | Thủ tục `sp_CapNhatTrangThaiChuyenDi` chạy mỗi giờ; Organizer có thể chốt hoàn thành sớm |
| Khôi phục chuyến HIDDEN về trạng thái nào? | Đọc `TrangThaiTruocKhiAn` rồi tính lại theo thời gian; CSDL bắt buộc cột này khi ẩn |
| Chống đánh giá ảo thế nào? | Chỉ người đã đi chuyến COMPLETED tại địa điểm đó, mỗi người một đánh giá, Admin ẩn được |
| Làm sao biết Organizer đáng tin? | Hồ sơ Trekking: số chuyến đã tổ chức, hoàn thành, bị hủy, đã tham gia |
| Hai người cùng được duyệt vào chỗ cuối cùng? | Transaction khóa dòng `ChuyenDi` rồi đếm lại sức chứa trước khi duyệt |

### Chỗ các tài liệu chưa khớp nhau

| Vấn đề | Cần làm |
| --- | --- |
| Tên giảng viên hướng dẫn: Tuần 1–4 ghi ThS. Vũ Xuân Thắng, các file khác ghi TS. Hoàng Quốc Việt | Thống nhất theo tên đúng |
| Tên bảng và khóa chính: báo cáo Tuần 5/6 dùng `NguoiDung`, khóa ghép của `ThanhVienChuyenDi`; Backend dùng `users`, khóa `id` | File `trekkingdb_v2.sql` giữ tên tiếng Việt theo file trong Project (`NguoiDung`, `MaXxx`); chọn một bộ tên rồi đổi model Backend cho khớp |
| UC03 bắt buộc số điện thoại, SQL cho phép NULL | Chọn một: sửa UC03 thành tùy chọn, hoặc đổi cột `SoDienThoai` thành NOT NULL |
| UC06 yêu cầu chi phí > 0 và số người > 1; SQL cũ cho chi phí >= 0 và số người > 0 | SQL v2 đặt số người >= 2 và chi phí >= 0 (chuyến miễn phí vẫn hợp lý); sửa UC06 thành "chi phí >= 0" |
| Đánh số bảng Tuần 6: "Bảng 3.3" gắn nhãn DanhMuc cho bảng NguoiDung; hai bảng cùng là "Bảng 3.8" | Đánh số lại sau khi thêm 3 bảng mới |
| Chương 1 hứa thích, theo dõi, đánh giá chuyến đi, điểm uy tín | Sửa theo mục Kết nối cộng đồng và Chính sách đánh giá |
| UC08 nhắc "chia tiền"; UC09 nói Trưởng đoàn xác nhận Hoàn thành | Bỏ "chia tiền"; đổi UC09 thành "khi chuyến COMPLETED" |

File `trekkingdb_v2.sql` đã được chạy thử trên MariaDB 10.11: tạo đủ 18 bảng và view, các ràng buộc (một Organizer, email xóa mềm, CHECK tọa độ, HIDDEN và CANCELLED, yêu cầu PENDING trùng) và thủ tục tự chuyển trạng thái đều hoạt động đúng. Chưa chạy trên MySQL 8.0 nên chạy lại một lần trên máy của bạn.
