import { DataTypes } from 'sequelize'
import { sequelize } from '../../config/database.js'

const Baocao = sequelize.define(
  'baocao',
  {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    nguoi_gui_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
    MaDoiTuong: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
    LoaiDoiTuong: {
      type: DataTypes.STRING,
      allowNull: false,
      validate: { len: [0, 30] },
    },
    LyDo: {
      type: DataTypes.STRING,
      allowNull: false,
      validate: { len: [0, 500] },
    },
    TrangThai: {
      type: DataTypes.STRING,
      allowNull: false,
      validate: { len: [0, 20] },
    },
    MaNguoiXuLy: { type: DataTypes.INTEGER, allowNull: true },
    KetLuan: { type: DataTypes.TEXT, allowNull: true },
    HanhDongXuLy: { type: DataTypes.STRING(20), allowNull: true },
    NgayXuLy: { type: DataTypes.DATE, allowNull: true },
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
    tableName: 'baocao',
    timestamps: false,
    underscored: true,
  }
)

export default Baocao
