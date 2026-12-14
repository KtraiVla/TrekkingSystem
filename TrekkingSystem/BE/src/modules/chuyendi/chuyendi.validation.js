import Joi from 'joi'

export const createChuyendiSchema = Joi.object({
  dia_diem_id: Joi.number().integer().required(),
  danh_muc_id: Joi.number().integer().required(),
  TieuDe: Joi.string().required(),
  MoTa: Joi.string().allow(null, ''),
  NgayBatDau: Joi.date().required(),
  NgayKetThuc: Joi.date().required(),
  SoThanhVienToiDa: Joi.number().integer().required(),
  ChiPhiDuKien: Joi.number(),
  TrangThai: Joi.string(),
})

export const updateChuyendiSchema = Joi.object({
  dia_diem_id: Joi.number().integer().allow(null, ''),
  danh_muc_id: Joi.number().integer().allow(null, ''),
  TieuDe: Joi.string().allow(null, ''),
  MoTa: Joi.string().allow(null, ''),
  NgayBatDau: Joi.date().allow(null, ''),
  NgayKetThuc: Joi.date().allow(null, ''),
  SoThanhVienToiDa: Joi.number().integer().allow(null, ''),
  ChiPhiDuKien: Joi.number().allow(null, ''),
  TrangThai: Joi.string().allow(null, ''),
}).min(1)

