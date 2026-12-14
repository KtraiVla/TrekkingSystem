import { DataTypes } from 'sequelize'
import { sequelize } from '../../config/database.js'

const Diadiem = sequelize.define(
  'diadiem',
  {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    TenDiaDiem: {
      type: DataTypes.STRING,
      allowNull: false,
      validate: { len: [0, 150] },
    },
    MoTa: {
      type: DataTypes.TEXT,
      allowNull: true,
      validate: { len: [0, 65535] },
    },
    DoKho: {
      type: DataTypes.STRING,
      allowNull: true,
      validate: { len: [0, 30] },
    },
    TinhThanh: { type: DataTypes.STRING(100), allowNull: true },
    KhuVuc: { type: DataTypes.STRING(50), allowNull: true },
    YeuCauTheLuc: { type: DataTypes.STRING(30), allowNull: true },
    DoCaoM: { type: DataTypes.INTEGER, allowNull: true },
    KhoangCachKm: { type: DataTypes.DECIMAL(6, 1), allowNull: true },
    DiemTapKet: { type: DataTypes.STRING(255), allowNull: true },
    LuuYAnToan: { type: DataTypes.TEXT, allowNull: true },
    ViDo: {
      type: DataTypes.DECIMAL,
      allowNull: true,
    },
    KinhDo: {
      type: DataTypes.DECIMAL,
      allowNull: true,
    },
    AnhDiaDiem: {
      type: DataTypes.STRING,
      allowNull: true,
      validate: { len: [0, 500] },
    },
    TrangThaiHoatDong: {
      type: DataTypes.TINYINT,
      allowNull: false,
    },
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
    tableName: 'diadiem',
    timestamps: false,
    underscored: true,
  }
)

export default Diadiem
