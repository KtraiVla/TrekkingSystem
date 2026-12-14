import Joi from 'joi'

export const createBaivietSchema = Joi.object({
  tac_gia_id: Joi.number().integer().required(),
  NoiDung: Joi.string().required(),
  AnhDinhKem: Joi.string().allow(null, ''),
  TrangThai: Joi.string(),
})

export const updateBaivietSchema = Joi.object({
  tac_gia_id: Joi.number().integer().allow(null, ''),
  NoiDung: Joi.string().allow(null, ''),
  AnhDinhKem: Joi.string().allow(null, ''),
  TrangThai: Joi.string().allow(null, ''),
}).min(1)

