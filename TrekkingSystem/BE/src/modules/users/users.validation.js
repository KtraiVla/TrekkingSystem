import Joi from 'joi'

export const createUsersSchema = Joi.object({
  HoTen: Joi.string().required(),
  Email: Joi.string().required(),
  password: Joi.string().required(),
  SoDienThoai: Joi.string().allow(null, ''),
  AnhDaiDien: Joi.string().allow(null, ''),
  LoaiVaiTro: Joi.string(),
  TrangThai: Joi.string(),
})

export const updateUsersSchema = Joi.object({
  HoTen: Joi.string().allow(null, ''),
  Email: Joi.string().allow(null, ''),
  password: Joi.string().allow(null, ''),
  SoDienThoai: Joi.string().allow(null, ''),
  AnhDaiDien: Joi.string().allow(null, ''),
  LoaiVaiTro: Joi.string().allow(null, ''),
  TrangThai: Joi.string().allow(null, ''),
}).min(1)

export const loginSchema = Joi.object({
  email: Joi.string().email().required(),
  password: Joi.string().min(6).required(),
})
