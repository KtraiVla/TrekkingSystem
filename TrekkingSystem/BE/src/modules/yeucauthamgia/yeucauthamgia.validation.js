import Joi from 'joi'

export const createYeucauthamgiaSchema = Joi.object({
  chuyen_di_id: Joi.number().integer().required(),
  user_id: Joi.number().integer().required(),
  LoiNhan: Joi.string().allow(null, ''),
  TrangThai: Joi.string(),
  NgayPhanHoi: Joi.date().allow(null, ''),
})

export const updateYeucauthamgiaSchema = Joi.object({
  chuyen_di_id: Joi.number().integer().allow(null, ''),
  user_id: Joi.number().integer().allow(null, ''),
  LoiNhan: Joi.string().allow(null, ''),
  TrangThai: Joi.string().allow(null, ''),
  NgayPhanHoi: Joi.date().allow(null, ''),
}).min(1)

