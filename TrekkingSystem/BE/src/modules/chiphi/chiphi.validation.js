import Joi from 'joi'

export const createChiphiSchema = Joi.object({
  chuyen_di_id: Joi.number().integer().required(),
  nguoi_tra_id: Joi.number().integer().required(),
  SoTien: Joi.number().required(),
  GhiChu: Joi.string().allow(null, ''),
  LoaiChiPhi: Joi.string().allow(null, ''),
  NgayChiTieu: Joi.date(),
})

export const updateChiphiSchema = Joi.object({
  chuyen_di_id: Joi.number().integer().allow(null, ''),
  nguoi_tra_id: Joi.number().integer().allow(null, ''),
  SoTien: Joi.number().allow(null, ''),
  GhiChu: Joi.string().allow(null, ''),
  LoaiChiPhi: Joi.string().allow(null, ''),
  NgayChiTieu: Joi.date().allow(null, ''),
}).min(1)

