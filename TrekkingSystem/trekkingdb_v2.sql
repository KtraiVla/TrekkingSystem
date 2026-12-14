-- TrekkingDB v2: migration from trekkingdb.sql (project schema).
-- Back up the database first. Run once against TrekkingDB_ using MySQL 8.0.16+
-- or MariaDB 10.5+. This migration preserves existing records and uses the
-- table/column naming already used by BE/src/modules.
USE TrekkingDB_;

ALTER TABLE users
  ADD COLUMN GioiThieu TEXT NULL,
  ADD COLUMN LyDoKhoa VARCHAR(500) NULL,
  ADD COLUMN NgayKhoa DATETIME NULL,
  ADD COLUMN KhoaEmail VARCHAR(150) GENERATED ALWAYS AS
    (CASE WHEN deleted_at IS NULL THEN Email ELSE NULL END) STORED,
  ADD UNIQUE KEY UQ_users_Email_Active (KhoaEmail);
ALTER TABLE users DROP INDEX Email;

ALTER TABLE DiaDiem
  ADD COLUMN TinhThanh VARCHAR(100) NULL,
  ADD COLUMN KhuVuc VARCHAR(50) NULL,
  ADD COLUMN YeuCauTheLuc VARCHAR(30) NULL,
  ADD COLUMN DoCaoM INT NULL,
  ADD COLUMN KhoangCachKm DECIMAL(6,1) NULL,
  ADD COLUMN DiemTapKet VARCHAR(255) NULL,
  ADD COLUMN LuuYAnToan TEXT NULL,
  ADD CONSTRAINT CK_DiaDiem_DoKho CHECK (DoKho IS NULL OR DoKho IN ('EASY','MEDIUM','HARD')),
  ADD CONSTRAINT CK_DiaDiem_TheLuc CHECK (YeuCauTheLuc IS NULL OR YeuCauTheLuc IN ('EASY','MEDIUM','HARD')),
  ADD CONSTRAINT CK_DiaDiem_DoCao CHECK (DoCaoM IS NULL OR DoCaoM >= 0),
  ADD CONSTRAINT CK_DiaDiem_KhoangCach CHECK (KhoangCachKm IS NULL OR KhoangCachKm >= 0),
  ADD CONSTRAINT CK_DiaDiem_ViDo CHECK (ViDo IS NULL OR ViDo BETWEEN -90 AND 90),
  ADD CONSTRAINT CK_DiaDiem_KinhDo CHECK (KinhDo IS NULL OR KinhDo BETWEEN -180 AND 180),
  ADD CONSTRAINT CK_DiaDiem_ToaDoCap CHECK ((ViDo IS NULL) = (KinhDo IS NULL));

ALTER TABLE ChuyenDi
  ADD COLUMN MaNguoiTao INT NULL,
  ADD COLUMN TrangThaiTruocKhiAn VARCHAR(30) NULL,
  ADD COLUMN LyDoKiemDuyet VARCHAR(500) NULL,
  ADD COLUMN LyDoHuy VARCHAR(500) NULL,
  ADD COLUMN DiemTapKet VARCHAR(255) NULL,
  ADD COLUMN LuuY TEXT NULL,
  ADD COLUMN LienKetNhom VARCHAR(500) NULL,
  ADD COLUMN AnhBia VARCHAR(500) NULL,
  ADD CONSTRAINT FK_ChuyenDi_NguoiTao FOREIGN KEY (MaNguoiTao) REFERENCES users(id);
-- Preserve the original creator where old membership data identifies an Organizer.
UPDATE ChuyenDi c
JOIN ThanhVienChuyenDi tv ON tv.chuyen_di_id = c.id AND tv.VaiTroChuyenDi = 'ORGANIZER'
SET c.MaNguoiTao = tv.user_id
WHERE c.MaNguoiTao IS NULL;
-- Backfill legacy terminal/admin states before adding the new integrity rules.
UPDATE ChuyenDi SET TrangThaiTruocKhiAn =
  CASE WHEN NgayBatDau > NOW() THEN 'OPEN' ELSE 'ONGOING' END
WHERE TrangThai = 'HIDDEN' AND TrangThaiTruocKhiAn IS NULL;
UPDATE ChuyenDi SET LyDoHuy = 'Lý do hủy trước nâng cấp không được lưu trong CSDL cũ'
WHERE TrangThai = 'CANCELLED' AND LyDoHuy IS NULL;
ALTER TABLE ChuyenDi
  ADD CONSTRAINT CK_ChuyenDi_HiddenPrevious CHECK (
    (TrangThai = 'HIDDEN' AND TrangThaiTruocKhiAn IN ('DRAFT','OPEN','FULL','ONGOING')) OR
    (TrangThai <> 'HIDDEN' AND TrangThaiTruocKhiAn IS NULL)),
  ADD CONSTRAINT CK_ChuyenDi_CancelReason CHECK (TrangThai <> 'CANCELLED' OR LyDoHuy IS NOT NULL);

ALTER TABLE ThanhVienChuyenDi
  ADD COLUMN NgayRoi DATETIME NULL,
  ADD COLUMN KhoaToChuc TINYINT GENERATED ALWAYS AS
    (CASE WHEN VaiTroChuyenDi = 'ORGANIZER' AND TrangThai = 'ACTIVE' THEN 1 ELSE NULL END) STORED;
-- If legacy data contains multiple active Organizers, retain the oldest one.
UPDATE ThanhVienChuyenDi old_member
JOIN ThanhVienChuyenDi keeper ON keeper.chuyen_di_id=old_member.chuyen_di_id
  AND keeper.VaiTroChuyenDi='ORGANIZER' AND keeper.TrangThai='ACTIVE'
  AND keeper.id=(SELECT MIN(id) FROM ThanhVienChuyenDi x
    WHERE x.chuyen_di_id=old_member.chuyen_di_id AND x.VaiTroChuyenDi='ORGANIZER' AND x.TrangThai='ACTIVE')
SET old_member.VaiTroChuyenDi='PARTICIPANT',old_member.updated_at=NOW()
WHERE old_member.VaiTroChuyenDi='ORGANIZER' AND old_member.TrangThai='ACTIVE' AND old_member.id<>keeper.id;
ALTER TABLE ThanhVienChuyenDi ADD UNIQUE KEY UQ_TVCD_One_Active_Organizer (chuyen_di_id, KhoaToChuc);
UPDATE YeuCauThamGia older
JOIN YeuCauThamGia newer ON newer.chuyen_di_id=older.chuyen_di_id AND newer.user_id=older.user_id
  AND newer.TrangThai='PENDING' AND older.TrangThai='PENDING' AND newer.id>older.id
SET older.TrangThai='CANCELLED',older.NgayPhanHoi=NOW(),older.updated_at=NOW();
ALTER TABLE YeuCauThamGia
  ADD COLUMN LyDoTuChoi VARCHAR(500) NULL,
  ADD COLUMN KhoaCho TINYINT GENERATED ALWAYS AS (CASE WHEN TrangThai = 'PENDING' THEN 1 ELSE NULL END) STORED,
  ADD UNIQUE KEY UQ_YCTG_One_Pending (chuyen_di_id, user_id, KhoaCho);

ALTER TABLE BaiViet ADD COLUMN TieuDe VARCHAR(200) NULL, ADD COLUMN NgayCapNhat DATETIME NULL;
ALTER TABLE ChiPhi ADD COLUMN TenKhoanChi VARCHAR(150) NULL;
ALTER TABLE DanhGia
  ADD COLUMN MaChuyenDi INT NULL,
  ADD COLUMN TrangThai VARCHAR(20) NOT NULL DEFAULT 'VISIBLE',
  ADD COLUMN NgayXoa DATETIME NULL,
  ADD COLUMN KhoaHoatDong TINYINT GENERATED ALWAYS AS
    (CASE WHEN deleted_at IS NULL AND TrangThai <> 'HIDDEN' THEN 1 ELSE NULL END) STORED,
  ADD CONSTRAINT FK_DanhGia_ChuyenDi FOREIGN KEY (MaChuyenDi) REFERENCES ChuyenDi(id),
  ADD CONSTRAINT CK_DanhGia_TrangThai CHECK (TrangThai IN ('VISIBLE','HIDDEN'));
ALTER TABLE DanhGia DROP INDEX UQ_DanhGia_users_DiaDiem;
ALTER TABLE DanhGia ADD UNIQUE KEY UQ_DanhGia_Active (user_id, dia_diem_id, KhoaHoatDong);

ALTER TABLE BaoCao
  ADD COLUMN MaNguoiXuLy INT NULL,
  ADD COLUMN KetLuan TEXT NULL,
  ADD COLUMN HanhDongXuLy VARCHAR(20) NULL,
  ADD COLUMN NgayXuLy DATETIME NULL,
  ADD CONSTRAINT FK_BaoCao_NguoiXuLy FOREIGN KEY (MaNguoiXuLy) REFERENCES users(id),
  ADD CONSTRAINT CK_BaoCao_HanhDong CHECK (HanhDongXuLy IS NULL OR HanhDongXuLy IN ('NONE','WARN','HIDE','DELETE','LOCK_USER')),
  ADD CONSTRAINT CK_BaoCao_DaXuLy CHECK (TrangThai IN ('PENDING','REVIEWING') OR (MaNguoiXuLy IS NOT NULL AND NgayXuLy IS NOT NULL));
ALTER TABLE BaoCao DROP CHECK CK_BaoCao_LoaiDoiTuong;
ALTER TABLE BaoCao ADD CONSTRAINT CK_BaoCao_LoaiDoiTuong
  CHECK (LoaiDoiTuong IN ('USER','POST','TRIP','COMMENT'));
ALTER TABLE ThongBao
  ADD COLUMN LoaiDoiTuong VARCHAR(30) NULL,
  ADD COLUMN MaDoiTuong INT NULL,
  ADD COLUMN DuongDan VARCHAR(500) NULL;

CREATE TABLE BinhLuan (
  id INT AUTO_INCREMENT PRIMARY KEY,
  baiviet_id INT NOT NULL,
  user_id INT NOT NULL,
  NoiDung VARCHAR(1000) NOT NULL,
  TrangThai VARCHAR(20) NOT NULL DEFAULT 'VISIBLE',
  created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  deleted_at DATETIME NULL,
  CONSTRAINT FK_BinhLuan_BaiViet FOREIGN KEY (baiviet_id) REFERENCES BaiViet(id),
  CONSTRAINT FK_BinhLuan_User FOREIGN KEY (user_id) REFERENCES users(id),
  CONSTRAINT CK_BinhLuan_TrangThai CHECK (TrangThai IN ('VISIBLE','HIDDEN','DELETED')),
  INDEX IX_BinhLuan_BaiViet (baiviet_id, TrangThai, created_at)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE BangTinChuyenDi (
  id INT AUTO_INCREMENT PRIMARY KEY,
  chuyen_di_id INT NOT NULL,
  user_id INT NOT NULL,
  MaBangTinCha INT NULL,
  NoiDung VARCHAR(1000) NOT NULL,
  LaGhim BOOLEAN NOT NULL DEFAULT FALSE,
  created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  CONSTRAINT FK_BangTin_Chuyen FOREIGN KEY (chuyen_di_id) REFERENCES ChuyenDi(id),
  CONSTRAINT FK_BangTin_User FOREIGN KEY (user_id) REFERENCES users(id),
  CONSTRAINT FK_BangTin_Cha FOREIGN KEY (MaBangTinCha) REFERENCES BangTinChuyenDi(id),
  INDEX IX_BangTin_Chuyen (chuyen_di_id, created_at)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE LichSuTrangThaiChuyenDi (
  id INT AUTO_INCREMENT PRIMARY KEY,
  chuyen_di_id INT NOT NULL,
  TrangThaiCu VARCHAR(30) NULL,
  TrangThaiMoi VARCHAR(30) NOT NULL,
  LyDo VARCHAR(500) NULL,
  user_id INT NULL,
  created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT FK_LichSu_Chuyen FOREIGN KEY (chuyen_di_id) REFERENCES ChuyenDi(id),
  CONSTRAINT FK_LichSu_User FOREIGN KEY (user_id) REFERENCES users(id),
  INDEX IX_LichSu_Chuyen (chuyen_di_id, created_at)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE OR REPLACE VIEW HoSoTrekking AS
SELECT u.id AS user_id,
  (SELECT COUNT(*) FROM ChuyenDi c WHERE c.MaNguoiTao=u.id AND c.TrangThai <> 'DRAFT') AS SoChuyenToChuc,
  (SELECT COUNT(*) FROM ChuyenDi c WHERE c.MaNguoiTao=u.id AND c.TrangThai='COMPLETED') AS SoChuyenHoanThanh,
  (SELECT COUNT(*) FROM ChuyenDi c WHERE c.MaNguoiTao=u.id AND c.TrangThai='CANCELLED') AS SoChuyenHuy,
  (SELECT COUNT(*) FROM ThanhVienChuyenDi tv JOIN ChuyenDi c ON c.id=tv.chuyen_di_id
   WHERE tv.user_id=u.id AND tv.TrangThai='ACTIVE' AND c.TrangThai='COMPLETED') AS SoChuyenThamGia
FROM users u WHERE u.deleted_at IS NULL;

DELIMITER $$
CREATE PROCEDURE sp_CapNhatTrangThaiChuyenDi()
BEGIN
  DECLARE done INT DEFAULT 0;
  DECLARE v_id INT;
  DECLARE v_old VARCHAR(30);
  DECLARE v_new VARCHAR(30);
  DECLARE cur CURSOR FOR
    SELECT id, TrangThai,
      CASE WHEN TrangThai='ONGOING' AND NgayKetThuc <= NOW() THEN 'COMPLETED'
           WHEN TrangThai IN ('OPEN','FULL') AND NgayBatDau <= NOW() THEN 'ONGOING' END
    FROM ChuyenDi
    WHERE (TrangThai='ONGOING' AND NgayKetThuc <= NOW())
       OR (TrangThai IN ('OPEN','FULL') AND NgayBatDau <= NOW());
  DECLARE CONTINUE HANDLER FOR NOT FOUND SET done=1;
  OPEN cur;
  loop_status: LOOP
    FETCH cur INTO v_id,v_old,v_new;
    IF done=1 THEN LEAVE loop_status; END IF;
    UPDATE ChuyenDi SET TrangThai=v_new WHERE id=v_id AND TrangThai=v_old;
    INSERT INTO LichSuTrangThaiChuyenDi(chuyen_di_id,TrangThaiCu,TrangThaiMoi,LyDo)
      VALUES(v_id,v_old,v_new,'Tự động cập nhật theo lịch');
  END LOOP;
  CLOSE cur;
END$$
DELIMITER ;

-- Start the API scheduler after deploying the matching backend version.
