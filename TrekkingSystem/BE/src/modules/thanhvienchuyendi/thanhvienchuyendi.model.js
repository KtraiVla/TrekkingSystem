import { DataTypes } from 'sequelize'
import { sequelize } from '../../config/database.js'

const Thanhvienchuyendi = sequelize.define(
  'thanhvienchuyendi',
  {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    chuyen_di_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
    user_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
    VaiTroChuyenDi: {
      type: DataTypes.STRING,
      allowNull: false,
      validate: { len: [0, 20] },
    },
    TrangThai: {
      type: DataTypes.STRING,
      allowNull: false,
      validate: { len: [0, 20] },
    },
    NgayRoi: { type: DataTypes.DATE, allowNull: true },
    KhoaToChuc: { type: DataTypes.TINYINT, allowNull: true },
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
    tableName: 'thanhvienchuyendi',
    timestamps: false,
    underscored: true,
  }
)

export default Thanhvienchuyendi
