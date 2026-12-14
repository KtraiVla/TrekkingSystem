import { DataTypes } from 'sequelize'
import { sequelize } from '../../config/database.js'

const Chiphi = sequelize.define(
  'chiphi',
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
    nguoi_tra_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
    SoTien: {
      type: DataTypes.DECIMAL,
      allowNull: false,
    },
    TenKhoanChi: { type: DataTypes.STRING(150), allowNull: true },
    GhiChu: {
      type: DataTypes.STRING,
      allowNull: true,
      validate: { len: [0, 500] },
    },
    LoaiChiPhi: {
      type: DataTypes.STRING,
      allowNull: true,
      validate: { len: [0, 50] },
    },
    NgayChiTieu: {
      type: DataTypes.DATE,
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
    tableName: 'chiphi',
    timestamps: false,
    underscored: true,
  }
)

export default Chiphi
