-- =========================================================
-- CƠ SỞ DỮ LIỆU: NỀN TẢNG KẾT NỐI CỘNG ĐỒNG
-- VÀ LẬP KẾ HOẠCH CHO CÁC HOẠT ĐỘNG TREKKING, DÃ NGOẠI
-- =========================================================

-- Tạo cơ sở dữ liệu
CREATE DATABASE IF NOT EXISTS TrekkingDB_
CHARACTER SET utf8mb4
COLLATE utf8mb4_unicode_ci;

USE TrekkingDB_;


-- =========================================================
-- 1. BẢNG NGƯỜI DÙNG (users)
-- =========================================================

CREATE TABLE users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    HoTen VARCHAR(100) NOT NULL,
    Email VARCHAR(150) NOT NULL UNIQUE,
    password VARCHAR(255) NOT NULL,
    SoDienThoai VARCHAR(20),
    AnhDaiDien VARCHAR(500),
    LoaiVaiTro VARCHAR(20) NOT NULL DEFAULT 'MEMBER',
    TrangThai VARCHAR(20) NOT NULL DEFAULT 'ACTIVE',
    created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    deleted_at DATETIME NULL,

    CONSTRAINT CK_users_VaiTro
        CHECK (LoaiVaiTro IN ('MEMBER', 'ADMIN')),

    CONSTRAINT CK_users_TrangThai
        CHECK (TrangThai IN ('ACTIVE', 'LOCKED'))
);


-- =========================================================
-- 2. BẢNG DANH MỤC
-- =========================================================

CREATE TABLE DanhMuc (
    id INT AUTO_INCREMENT PRIMARY KEY,
    TenDanhMuc VARCHAR(100) NOT NULL UNIQUE,
    MoTa VARCHAR(500),
    TrangThaiHoatDong BOOLEAN NOT NULL DEFAULT TRUE,
    created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    deleted_at DATETIME NULL
);


-- =========================================================
-- 3. BẢNG ĐỊA ĐIỂM
-- =========================================================

CREATE TABLE DiaDiem (
    id INT AUTO_INCREMENT PRIMARY KEY,
    TenDiaDiem VARCHAR(150) NOT NULL,
    MoTa TEXT,
    DoKho VARCHAR(30),
    ViDo DECIMAL(10,7),
    KinhDo DECIMAL(10,7),
    AnhDiaDiem VARCHAR(500),
    TrangThaiHoatDong BOOLEAN NOT NULL DEFAULT TRUE,
    created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    deleted_at DATETIME NULL
);


-- =========================================================
-- 4. BẢNG CHUYẾN ĐI
-- =========================================================

CREATE TABLE ChuyenDi (
    id INT AUTO_INCREMENT PRIMARY KEY,
    dia_diem_id INT NOT NULL,
    danh_muc_id INT NOT NULL,
    TieuDe VARCHAR(200) NOT NULL,
    MoTa TEXT,
    NgayBatDau DATETIME NOT NULL,
    NgayKetThuc DATETIME NOT NULL,
    SoThanhVienToiDa INT NOT NULL,
    ChiPhiDuKien DECIMAL(12,2) NOT NULL DEFAULT 0,
    TrangThai VARCHAR(30) NOT NULL DEFAULT 'DRAFT',
    created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    deleted_at DATETIME NULL,

    CONSTRAINT FK_ChuyenDi_DiaDiem
        FOREIGN KEY (dia_diem_id)
        REFERENCES DiaDiem(id),

    CONSTRAINT FK_ChuyenDi_DanhMuc
        FOREIGN KEY (danh_muc_id)
        REFERENCES DanhMuc(id),

    CONSTRAINT CK_ChuyenDi_SoThanhVien
        CHECK (SoThanhVienToiDa > 0),

    CONSTRAINT CK_ChuyenDi_ChiPhi
        CHECK (ChiPhiDuKien >= 0),

    CONSTRAINT CK_ChuyenDi_ThoiGian
        CHECK (NgayKetThuc > NgayBatDau),

    CONSTRAINT CK_ChuyenDi_TrangThai
        CHECK (
            TrangThai IN (
                'DRAFT',
                'OPEN',
                'FULL',
                'ONGOING',
                'COMPLETED',
                'CANCELLED',
                'HIDDEN'
            )
        )
);


-- =========================================================
-- 5. BẢNG THÀNH VIÊN CHUYẾN ĐI
-- =========================================================

CREATE TABLE ThanhVienChuyenDi (
    id INT AUTO_INCREMENT PRIMARY KEY,
    chuyen_di_id INT NOT NULL,
    user_id INT NOT NULL,
    VaiTroChuyenDi VARCHAR(20) NOT NULL DEFAULT 'PARTICIPANT',
    TrangThai VARCHAR(20) NOT NULL DEFAULT 'ACTIVE',
    created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    deleted_at DATETIME NULL,

    CONSTRAINT UQ_TVCD_ChuyenDi_NguoiDung
        UNIQUE (chuyen_di_id, user_id),

    CONSTRAINT FK_TVCD_ChuyenDi
        FOREIGN KEY (chuyen_di_id)
        REFERENCES ChuyenDi(id)
        ON DELETE CASCADE,

    CONSTRAINT FK_TVCD_users
        FOREIGN KEY (user_id)
        REFERENCES users(id),

    CONSTRAINT CK_TVCD_VaiTro
        CHECK (
            VaiTroChuyenDi IN (
                'ORGANIZER',
                'PARTICIPANT'
            )
        ),

    CONSTRAINT CK_TVCD_TrangThai
        CHECK (
            TrangThai IN (
                'ACTIVE',
                'LEFT',
                'REMOVED'
            )
        )
);


-- =========================================================
-- 6. BẢNG YÊU CẦU THAM GIA
-- =========================================================

CREATE TABLE YeuCauThamGia (
    id INT AUTO_INCREMENT PRIMARY KEY,
    chuyen_di_id INT NOT NULL,
    user_id INT NOT NULL,
    LoiNhan VARCHAR(500),
    TrangThai VARCHAR(20) NOT NULL DEFAULT 'PENDING',
    NgayPhanHoi DATETIME,
    created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    deleted_at DATETIME NULL,

    CONSTRAINT FK_YCTG_ChuyenDi
        FOREIGN KEY (chuyen_di_id)
        REFERENCES ChuyenDi(id)
        ON DELETE CASCADE,

    CONSTRAINT FK_YCTG_users
        FOREIGN KEY (user_id)
        REFERENCES users(id),

    CONSTRAINT CK_YCTG_TrangThai
        CHECK (
            TrangThai IN (
                'PENDING',
                'APPROVED',
                'REJECTED',
                'CANCELLED'
            )
        )
);


-- =========================================================
-- 7. BẢNG LỊCH TRÌNH
-- =========================================================

CREATE TABLE LichTrinh (
    id INT AUTO_INCREMENT PRIMARY KEY,
    chuyen_di_id INT NOT NULL,
    ThoiGian DATETIME NOT NULL,
    TenHoatDong VARCHAR(200) NOT NULL,
    MoTa TEXT,
    created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    deleted_at DATETIME NULL,

    CONSTRAINT FK_LichTrinh_ChuyenDi
        FOREIGN KEY (chuyen_di_id)
        REFERENCES ChuyenDi(id)
        ON DELETE CASCADE
);


-- =========================================================
-- 8. BẢNG VẬT DỤNG
-- =========================================================

CREATE TABLE VatDung (
    id INT AUTO_INCREMENT PRIMARY KEY,
    chuyen_di_id INT NOT NULL,
    nguoi_chuan_bi_id INT NULL,
    TenVatDung VARCHAR(150) NOT NULL,
    SoLuong INT NOT NULL DEFAULT 1,
    DaChuanBi BOOLEAN NOT NULL DEFAULT FALSE,
    created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    deleted_at DATETIME NULL,

    CONSTRAINT FK_VatDung_ChuyenDi
        FOREIGN KEY (chuyen_di_id)
        REFERENCES ChuyenDi(id)
        ON DELETE CASCADE,

    CONSTRAINT FK_VatDung_NguoiChuanBi
        FOREIGN KEY (nguoi_chuan_bi_id)
        REFERENCES users(id),

    CONSTRAINT CK_VatDung_SoLuong
        CHECK (SoLuong > 0)
);


-- =========================================================
-- 9. BẢNG CHI PHÍ
-- =========================================================

CREATE TABLE ChiPhi (
    id INT AUTO_INCREMENT PRIMARY KEY,
    chuyen_di_id INT NOT NULL,
    nguoi_tra_id INT NOT NULL,
    SoTien DECIMAL(12,2) NOT NULL,
    GhiChu VARCHAR(500),
    LoaiChiPhi VARCHAR(50),
    NgayChiTieu DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    deleted_at DATETIME NULL,

    CONSTRAINT FK_ChiPhi_ChuyenDi
        FOREIGN KEY (chuyen_di_id)
        REFERENCES ChuyenDi(id)
        ON DELETE CASCADE,

    CONSTRAINT FK_ChiPhi_NguoiTra
        FOREIGN KEY (nguoi_tra_id)
        REFERENCES users(id),

    CONSTRAINT CK_ChiPhi_SoTien
        CHECK (SoTien > 0)
);


-- =========================================================
-- 10. BẢNG BÀI VIẾT
-- =========================================================

CREATE TABLE BaiViet (
    id INT AUTO_INCREMENT PRIMARY KEY,
    tac_gia_id INT NOT NULL,
    NoiDung TEXT NOT NULL,
    AnhDinhKem VARCHAR(500),
    TrangThai VARCHAR(20) NOT NULL DEFAULT 'VISIBLE',
    created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    deleted_at DATETIME NULL,

    CONSTRAINT FK_BaiViet_TacGia
        FOREIGN KEY (tac_gia_id)
        REFERENCES users(id),

    CONSTRAINT CK_BaiViet_TrangThai
        CHECK (
            TrangThai IN (
                'VISIBLE',
                'HIDDEN',
                'DELETED'
            )
        )
);


-- =========================================================
-- 11. BẢNG ĐÁNH GIÁ
-- =========================================================

CREATE TABLE DanhGia (
    id INT AUTO_INCREMENT PRIMARY KEY,
    dia_diem_id INT NOT NULL,
    user_id INT NOT NULL,
    DiemDanhGia TINYINT NOT NULL,
    BinhLuan TEXT,
    created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    deleted_at DATETIME NULL,

    CONSTRAINT FK_DanhGia_DiaDiem
        FOREIGN KEY (dia_diem_id)
        REFERENCES DiaDiem(id)
        ON DELETE CASCADE,

    CONSTRAINT FK_DanhGia_users
        FOREIGN KEY (user_id)
        REFERENCES users(id),

    CONSTRAINT CK_DanhGia_Diem
        CHECK (DiemDanhGia BETWEEN 1 AND 5),

    CONSTRAINT UQ_DanhGia_users_DiaDiem
        UNIQUE (user_id, dia_diem_id)
);


-- =========================================================
-- 12. BẢNG BÁO CÁO
-- =========================================================

CREATE TABLE BaoCao (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nguoi_gui_id INT NOT NULL,
    MaDoiTuong INT NOT NULL,
    LoaiDoiTuong VARCHAR(30) NOT NULL,
    LyDo VARCHAR(500) NOT NULL,
    TrangThai VARCHAR(20) NOT NULL DEFAULT 'PENDING',
    created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    deleted_at DATETIME NULL,

    CONSTRAINT FK_BaoCao_NguoiGui
        FOREIGN KEY (nguoi_gui_id)
        REFERENCES users(id),

    CONSTRAINT CK_BaoCao_LoaiDoiTuong
        CHECK (
            LoaiDoiTuong IN (
                'USER',
                'POST',
                'TRIP'
            )
        ),

    CONSTRAINT CK_BaoCao_TrangThai
        CHECK (
            TrangThai IN (
                'PENDING',
                'REVIEWING',
                'RESOLVED',
                'REJECTED'
            )
        )
);


-- =========================================================
-- 13. BẢNG THÔNG BÁO
-- =========================================================

CREATE TABLE ThongBao (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT NOT NULL,
    LoaiThongBao VARCHAR(50) NOT NULL,
    TieuDe VARCHAR(200) NOT NULL,
    NoiDung TEXT NOT NULL,
    DaDoc BOOLEAN NOT NULL DEFAULT FALSE,
    created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    deleted_at DATETIME NULL,

    CONSTRAINT FK_ThongBao_users
        FOREIGN KEY (user_id)
        REFERENCES users(id)
        ON DELETE CASCADE
);


-- =========================================================
-- TẠO INDEX HỖ TRỢ TÌM KIẾM VÀ TRUY VẤN
-- =========================================================

-- CREATE INDEX IDX_ChuyenDi_dia_diem_id ON ChuyenDi(dia_diem_id);
-- CREATE INDEX IDX_ChuyenDi_danh_muc_id ON ChuyenDi(danh_muc_id);
-- CREATE INDEX IDX_ChuyenDi_TrangThai ON ChuyenDi(TrangThai);
-- CREATE INDEX IDX_ChuyenDi_NgayBatDau ON ChuyenDi(NgayBatDau);
-- CREATE INDEX IDX_TVCD_user_id ON ThanhVienChuyenDi(user_id);
-- CREATE INDEX IDX_YCTG_chuyen_di_id ON YeuCauThamGia(chuyen_di_id);
-- CREATE INDEX IDX_YCTG_user_id ON YeuCauThamGia(user_id);
-- CREATE INDEX IDX_YCTG_TrangThai ON YeuCauThamGia(TrangThai);
-- CREATE INDEX IDX_LichTrinh_chuyen_di_id ON LichTrinh(chuyen_di_id);
-- CREATE INDEX IDX_VatDung_chuyen_di_id ON VatDung(chuyen_di_id);
-- CREATE INDEX IDX_VatDung_nguoi_chuan_bi_id ON VatDung(nguoi_chuan_bi_id);
-- CREATE INDEX IDX_ChiPhi_chuyen_di_id ON ChiPhi(chuyen_di_id);
-- CREATE INDEX IDX_ChiPhi_nguoi_tra_id ON ChiPhi(nguoi_tra_id);
-- CREATE INDEX IDX_BaiViet_tac_gia_id ON BaiViet(tac_gia_id);
-- CREATE INDEX IDX_DanhGia_dia_diem_id ON DanhGia(dia_diem_id);
-- CREATE INDEX IDX_DanhGia_user_id ON DanhGia(user_id);
-- CREATE INDEX IDX_BaoCao_nguoi_gui_id ON BaoCao(nguoi_gui_id);
-- CREATE INDEX IDX_BaoCao_LoaiDoiTuong_MaDoiTuong ON BaoCao(LoaiDoiTuong, MaDoiTuong);
-- CREATE INDEX IDX_ThongBao_user_id ON ThongBao(user_id);
-- CREATE INDEX IDX_ThongBao_DaDoc ON ThongBao(DaDoc);
