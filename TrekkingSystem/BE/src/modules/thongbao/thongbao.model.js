import { DataTypes } from 'sequelize'
import { sequelize } from '../../config/database.js'

const Thongbao = sequelize.define(
  'thongbao',
  {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    user_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
    LoaiThongBao: {
      type: DataTypes.STRING,
      allowNull: false,
      validate: { len: [0, 50] },
    },
    TieuDe: {
      type: DataTypes.STRING,
      allowNull: false,
      validate: { len: [0, 200] },
    },
    NoiDung: {
      type: DataTypes.TEXT,
      allowNull: false,
      validate: { len: [0, 65535] },
    },
    DaDoc: {
      type: DataTypes.TINYINT,
      allowNull: false,
    },
    LoaiDoiTuong: { type: DataTypes.STRING(30), allowNull: true },
    MaDoiTuong: { type: DataTypes.INTEGER, allowNull: true },
    DuongDan: { type: DataTypes.STRING(500), allowNull: true },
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
    tableName: 'thongbao',
    timestamps: false,
    underscored: true,
  }
)

export default Thongbao
