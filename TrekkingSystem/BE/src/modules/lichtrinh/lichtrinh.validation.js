import Joi from 'joi'

export const createLichtrinhSchema = Joi.object({
  chuyen_di_id: Joi.number().integer().required(),
  ThoiGian: Joi.date().required(),
  TenHoatDong: Joi.string().required(),
  MoTa: Joi.string().allow(null, ''),
})

export const updateLichtrinhSchema = Joi.object({
  chuyen_di_id: Joi.number().integer().allow(null, ''),
  ThoiGian: Joi.date().allow(null, ''),
  TenHoatDong: Joi.string().allow(null, ''),
  MoTa: Joi.string().allow(null, ''),
}).min(1)

