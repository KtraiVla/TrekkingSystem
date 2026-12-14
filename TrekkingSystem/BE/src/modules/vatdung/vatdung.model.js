import { DataTypes } from 'sequelize'
import { sequelize } from '../../config/database.js'

const Vatdung = sequelize.define(
  'vatdung',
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
    nguoi_chuan_bi_id: {
      type: DataTypes.INTEGER,
      allowNull: true,
    },
    TenVatDung: {
      type: DataTypes.STRING,
      allowNull: false,
      validate: { len: [0, 150] },
    },
    SoLuong: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
    DaChuanBi: {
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
    tableName: 'vatdung',
    timestamps: false,
    underscored: true,
  }
)

export default Vatdung
