import Joi from 'joi'

export const createDiadiemSchema = Joi.object({
  TenDiaDiem: Joi.string().required(),
  MoTa: Joi.string().allow(null, ''),
  DoKho: Joi.string().allow(null, ''),
  ViDo: Joi.number().allow(null, ''),
  KinhDo: Joi.number().allow(null, ''),
  AnhDiaDiem: Joi.string().allow(null, ''),
  TrangThaiHoatDong: Joi.number().integer(),
})

export const updateDiadiemSchema = Joi.object({
  TenDiaDiem: Joi.string().allow(null, ''),
  MoTa: Joi.string().allow(null, ''),
  DoKho: Joi.string().allow(null, ''),
  ViDo: Joi.number().allow(null, ''),
  KinhDo: Joi.number().allow(null, ''),
  AnhDiaDiem: Joi.string().allow(null, ''),
  TrangThaiHoatDong: Joi.number().integer().allow(null, ''),
}).min(1)

