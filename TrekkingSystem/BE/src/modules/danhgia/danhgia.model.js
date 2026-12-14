import { DataTypes } from 'sequelize'
import { sequelize } from '../../config/database.js'

const Danhgia = sequelize.define(
  'danhgia',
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
    user_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
    MaChuyenDi: { type: DataTypes.INTEGER, allowNull: true },
    DiemDanhGia: {
      type: DataTypes.TINYINT,
      allowNull: false,
    },
    BinhLuan: {
      type: DataTypes.TEXT,
      allowNull: true,
      validate: { len: [0, 65535] },
    },
    TrangThai: { type: DataTypes.STRING(20), allowNull: false, defaultValue: 'VISIBLE' },
    KhoaHoatDong: { type: DataTypes.TINYINT, allowNull: true },
    NgayXoa: { type: DataTypes.DATE, allowNull: true },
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
    tableName: 'danhgia',
    timestamps: false,
    underscored: true,
  }
)

export default Danhgia
