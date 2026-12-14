import { DataTypes } from 'sequelize'
import { sequelize } from '../../config/database.js'

const Baiviet = sequelize.define(
  'baiviet',
  {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    tac_gia_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
    NoiDung: {
      type: DataTypes.TEXT,
      allowNull: false,
      validate: { len: [0, 65535] },
    },
    TieuDe: { type: DataTypes.STRING(200), allowNull: true },
    AnhDinhKem: {
      type: DataTypes.STRING,
      allowNull: true,
      validate: { len: [0, 500] },
    },
    TrangThai: {
      type: DataTypes.STRING,
      allowNull: false,
      validate: { len: [0, 20] },
    },
    NgayCapNhat: { type: DataTypes.DATE, allowNull: true },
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
    tableName: 'baiviet',
    timestamps: false,
    underscored: true,
  }
)

export default Baiviet
