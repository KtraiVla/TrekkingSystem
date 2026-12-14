import { DataTypes } from 'sequelize'
import { sequelize } from '../../config/database.js'

const Lichtrinh = sequelize.define(
  'lichtrinh',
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
    ThoiGian: {
      type: DataTypes.DATE,
      allowNull: false,
    },
    TenHoatDong: {
      type: DataTypes.STRING,
      allowNull: false,
      validate: { len: [0, 200] },
    },
    MoTa: {
      type: DataTypes.TEXT,
      allowNull: true,
      validate: { len: [0, 65535] },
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
    tableName: 'lichtrinh',
    timestamps: false,
    underscored: true,
  }
)

export default Lichtrinh
