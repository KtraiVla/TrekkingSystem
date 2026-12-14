import Joi from 'joi'

export const createThanhvienchuyendiSchema = Joi.object({
  chuyen_di_id: Joi.number().integer().required(),
  user_id: Joi.number().integer().required(),
  VaiTroChuyenDi: Joi.string(),
  TrangThai: Joi.string(),
})

export const updateThanhvienchuyendiSchema = Joi.object({
  chuyen_di_id: Joi.number().integer().allow(null, ''),
  user_id: Joi.number().integer().allow(null, ''),
  VaiTroChuyenDi: Joi.string().allow(null, ''),
  TrangThai: Joi.string().allow(null, ''),
}).min(1)

