import { DataTypes } from 'sequelize'
import { sequelize } from '../../config/database.js'

const Danhmuc = sequelize.define(
  'danhmuc',
  {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    TenDanhMuc: {
      type: DataTypes.STRING,
      allowNull: false,
      validate: { len: [0, 100] },
    },
    MoTa: {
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
    tableName: 'danhmuc',
    timestamps: false,
    underscored: true,
  }
)

export default Danhmuc
