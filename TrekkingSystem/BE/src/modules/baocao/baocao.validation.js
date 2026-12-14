import Joi from 'joi'

export const createBaocaoSchema = Joi.object({
  nguoi_gui_id: Joi.number().integer().required(),
  MaDoiTuong: Joi.number().integer().required(),
  LoaiDoiTuong: Joi.string().required(),
  LyDo: Joi.string().required(),
  TrangThai: Joi.string(),
})

export const updateBaocaoSchema = Joi.object({
  nguoi_gui_id: Joi.number().integer().allow(null, ''),
  MaDoiTuong: Joi.number().integer().allow(null, ''),
  LoaiDoiTuong: Joi.string().allow(null, ''),
  LyDo: Joi.string().allow(null, ''),
  TrangThai: Joi.string().allow(null, ''),
}).min(1)

