import { DataTypes } from 'sequelize'
import { sequelize } from '../../config/database.js'

const Chuyendi = sequelize.define(
  'chuyendi',
  {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    dia_diem_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
    danh_muc_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
    TieuDe: {
      type: DataTypes.STRING,
      allowNull: false,
      validate: { len: [0, 200] },
    },
    MoTa: {
      type: DataTypes.TEXT,
      allowNull: true,
      validate: { len: [0, 65535] },
    },
    NgayBatDau: {
      type: DataTypes.DATE,
      allowNull: false,
    },
    NgayKetThuc: {
      type: DataTypes.DATE,
      allowNull: false,
    },
    SoThanhVienToiDa: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
    ChiPhiDuKien: {
      type: DataTypes.DECIMAL,
      allowNull: false,
    },
    TrangThai: {
      type: DataTypes.STRING,
      allowNull: false,
      validate: { len: [0, 30] },
    },
    MaNguoiTao: { type: DataTypes.INTEGER, allowNull: true },
    TrangThaiTruocKhiAn: { type: DataTypes.STRING(30), allowNull: true },
    LyDoKiemDuyet: { type: DataTypes.STRING(500), allowNull: true },
    LyDoHuy: { type: DataTypes.STRING(500), allowNull: true },
    DiemTapKet: { type: DataTypes.STRING(255), allowNull: true },
    LuuY: { type: DataTypes.TEXT, allowNull: true },
    LienKetNhom: { type: DataTypes.STRING(500), allowNull: true },
    AnhBia: { type: DataTypes.STRING(500), allowNull: true },
    created_at: {
      type: DataTypes.DATE,
      allowNull: false,
    },
    updated_at: {
      type: DataTypes.DATE,
      allowNull: false,
    },
    deleted_at: {
      type: DataTypes.DATE,
      allowNull: true,
    },
  },
  {
    tableName: 'chuyendi',
    timestamps: false,
    underscored: true,
  }
)

export default Chuyendi
