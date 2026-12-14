import { DataTypes } from 'sequelize'
import { sequelize } from '../../config/database.js'

const Yeucauthamgia = sequelize.define(
  'yeucauthamgia',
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
    LoiNhan: {
      type: DataTypes.STRING,
      allowNull: true,
      validate: { len: [0, 500] },
    },
    TrangThai: {
      type: DataTypes.STRING,
      allowNull: false,
      validate: { len: [0, 20] },
    },
    NgayPhanHoi: {
      type: DataTypes.DATE,
      allowNull: true,
    },
    LyDoTuChoi: { type: DataTypes.STRING(500), allowNull: true },
    KhoaCho: { type: DataTypes.TINYINT, allowNull: true },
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
    tableName: 'yeucauthamgia',
    timestamps: false,
    underscored: true,
  }
)

export default Yeucauthamgia
