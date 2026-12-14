import Joi from 'joi'

export const createVatdungSchema = Joi.object({
  chuyen_di_id: Joi.number().integer().required(),
  nguoi_chuan_bi_id: Joi.number().integer().allow(null, ''),
  TenVatDung: Joi.string().required(),
  SoLuong: Joi.number().integer(),
  DaChuanBi: Joi.number().integer(),
})

export const updateVatdungSchema = Joi.object({
  chuyen_di_id: Joi.number().integer().allow(null, ''),
  nguoi_chuan_bi_id: Joi.number().integer().allow(null, ''),
  TenVatDung: Joi.string().allow(null, ''),
  SoLuong: Joi.number().integer().allow(null, ''),
  DaChuanBi: Joi.number().integer().allow(null, ''),
}).min(1)

