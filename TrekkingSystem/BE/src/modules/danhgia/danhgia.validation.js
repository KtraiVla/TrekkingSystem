import Joi from 'joi'

export const createDanhgiaSchema = Joi.object({
  dia_diem_id: Joi.number().integer().required(),
  user_id: Joi.number().integer().required(),
  DiemDanhGia: Joi.number().integer().required(),
  BinhLuan: Joi.string().allow(null, ''),
})

export const updateDanhgiaSchema = Joi.object({
  dia_diem_id: Joi.number().integer().allow(null, ''),
  user_id: Joi.number().integer().allow(null, ''),
  DiemDanhGia: Joi.number().integer().allow(null, ''),
  BinhLuan: Joi.string().allow(null, ''),
}).min(1)

