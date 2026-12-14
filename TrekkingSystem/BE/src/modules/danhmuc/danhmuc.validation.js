import Joi from 'joi'

export const createDanhmucSchema = Joi.object({
  TenDanhMuc: Joi.string().required(),
  MoTa: Joi.string().allow(null, ''),
  TrangThaiHoatDong: Joi.number().integer(),
})

export const updateDanhmucSchema = Joi.object({
  TenDanhMuc: Joi.string().allow(null, ''),
  MoTa: Joi.string().allow(null, ''),
  TrangThaiHoatDong: Joi.number().integer().allow(null, ''),
}).min(1)

