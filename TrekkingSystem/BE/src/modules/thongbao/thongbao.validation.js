import Joi from 'joi'

export const createThongbaoSchema = Joi.object({
  user_id: Joi.number().integer().required(),
  LoaiThongBao: Joi.string().required(),
  TieuDe: Joi.string().required(),
  NoiDung: Joi.string().required(),
  DaDoc: Joi.number().integer(),
})

export const updateThongbaoSchema = Joi.object({
  user_id: Joi.number().integer().allow(null, ''),
  LoaiThongBao: Joi.string().allow(null, ''),
  TieuDe: Joi.string().allow(null, ''),
  NoiDung: Joi.string().allow(null, ''),
  DaDoc: Joi.number().integer().allow(null, ''),
}).min(1)

