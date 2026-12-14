import { DataTypes } from 'sequelize'
import { sequelize } from '../../config/database.js'

const Users = sequelize.define(
  'users',
  {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    HoTen: {
      type: DataTypes.STRING,
      allowNull: false,
      validate: { len: [0, 100] },
    },
    Email: {
      type: DataTypes.STRING,
      allowNull: false,
      validate: { len: [0, 150] },
    },
    password: {
      type: DataTypes.STRING,
      allowNull: false,
      validate: { len: [0, 255] },
    },
    SoDienThoai: {
      type: DataTypes.STRING,
      allowNull: true,
      validate: { len: [0, 20] },
    },
    AnhDaiDien: {
      type: DataTypes.STRING,
      allowNull: true,
      validate: { len: [0, 500] },
    },
    GioiThieu: { type: DataTypes.TEXT, allowNull: true },
    LyDoKhoa: { type: DataTypes.STRING(500), allowNull: true },
    NgayKhoa: { type: DataTypes.DATE, allowNull: true },
    LoaiVaiTro: {
      type: DataTypes.STRING,
      allowNull: false,
      validate: { len: [0, 20] },
    },
    TrangThai: {
      type: DataTypes.STRING,
      allowNull: false,
      validate: { len: [0, 20] },
    },
  },
  {
    tableName: 'users',
    timestamps: true,
    underscored: true,
    paranoid: true,
    deletedAt: 'deleted_at',
    defaultScope: { attributes: { exclude: ['password'] } },
    scopes: { withPassword: { attributes: { include: ['password'] } } },
  }
)

export default Users
