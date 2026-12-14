import { Router } from 'express'
import multer from 'multer'
import path from 'node:path'
import { randomUUID } from 'node:crypto'
import { mkdirSync } from 'node:fs'
import { authMiddleware, adminMiddleware, optionalAuthMiddleware } from '../../middleware/auth.middleware.js'
import { sendCreated, sendError, sendSuccess } from '../../utils/response.js'
import { supplementalService as service } from './supplemental.service.js'

const router = Router()
const uploadsDir = path.resolve(process.cwd(), 'uploads')
mkdirSync(uploadsDir, { recursive: true })
const upload = multer({
  storage: multer.diskStorage({
    destination: (_req, _file, callback) => callback(null, uploadsDir),
    filename: (_req, file, callback) => callback(null, `${randomUUID()}${path.extname(file.originalname).toLowerCase()}`),
  }),
  limits: { fileSize: 2 * 1024 * 1024, files: 1 },
  fileFilter: (_req, file, callback) => callback(null, /^image\/(jpeg|png|webp)$/.test(file.mimetype)),
})

const endpoint = (handler, status = 200) => async (req, res, next) => {
  try {
    const result = await handler(req)
    return (status === 201 ? sendCreated : sendSuccess)(res, 'Thành công', result)
  } catch (error) { return next(error) }
}

// Trip lifecycle, membership and organizer ownership.
router.patch('/chuyendi/:id/organizer', authMiddleware, endpoint((req) =>
  service.transferOrganizer(req.params.id, req.user.id, Number(req.body.maNguoiNhan))))
router.post('/chuyendi/:id/ket-thuc', authMiddleware, endpoint((req) => service.finishTrip(req.params.id, req.user.id)))
router.post('/chuyendi/:id/huy', authMiddleware, endpoint((req) => service.cancelTrip(req.params.id, req.user.id, req.body.LyDoHuy)))
router.post('/chuyendi/:id/leave', authMiddleware, endpoint((req) => service.leaveTrip(req.params.id, req.user.id)))
router.post('/chuyendi/:id/an', authMiddleware, adminMiddleware, endpoint((req) => service.hideTrip(req.params.id, req.user.id, req.body.LyDoKiemDuyet)))
router.post('/chuyendi/:id/khoi-phuc', authMiddleware, adminMiddleware, endpoint((req) => service.restoreTrip(req.params.id, req.user.id)))
router.post('/yeucauthamgia/:id/approve', authMiddleware, endpoint((req) => service.approveJoin(req.params.id, req.user.id)))
router.post('/chuyendi', authMiddleware, endpoint((req) => service.createTrip(req.user.id, req.body), 201))

// Discussion channels.
router.get('/baiviet/:id/binhluan', optionalAuthMiddleware, endpoint((req) => service.listComments(req.params.id)))
router.post('/baiviet/:id/binhluan', authMiddleware, endpoint((req) => service.addComment(req.params.id, req.user.id, req.body.NoiDung), 201))
router.put('/binhluan/:id', authMiddleware, endpoint((req) => service.editComment(req.params.id, req.user, req.body.NoiDung)))
router.delete('/binhluan/:id', authMiddleware, endpoint((req) => service.editComment(req.params.id, req.user, null, true)))
router.post('/admin/binhluan/:id/kiemduyet', authMiddleware, adminMiddleware, endpoint((req) => service.moderateComment(req.params.id, req.user.id, req.body.HanhDong)))
router.get('/chuyendi/:id/bangtin', authMiddleware, endpoint((req) => service.getTripBoard(req.params.id, req.user.id)))
router.post('/chuyendi/:id/bangtin', authMiddleware, endpoint((req) => service.postTripBoard(
  req.params.id, req.user.id, req.body.NoiDung, req.body.MaBangTinCha, req.body.LaGhim), 201))

// Ratings, profiles and account settings.
router.post('/diadiem/:id/danhgia', authMiddleware, endpoint((req) => service.createRating(
  req.user.id, req.params.id, req.body.DiemDanhGia, req.body.BinhLuan), 201))
router.get('/users/:id/trekking-profile', optionalAuthMiddleware, endpoint((req) => service.profile(req.params.id)))
router.put('/users/me/profile', authMiddleware, endpoint((req) => service.updateProfile(req.user.id, req.body)))
router.put('/users/me/password', authMiddleware, endpoint((req) => service.changePassword(
  req.user.id, req.body.oldPassword || req.body.oldPw, req.body.newPassword || req.body.newPw)))

// Reports, administration and image uploads.
router.post('/baocao', authMiddleware, endpoint((req) => service.createReport(req.user.id, req.body), 201))
router.post('/admin/baocao/:id/xu-ly', authMiddleware, adminMiddleware, endpoint((req) => service.resolveReport(req.params.id, req.user.id, req.body)))
router.post('/admin/users/:id/khoa', authMiddleware, adminMiddleware, endpoint((req) =>
  service.lockUser(req.params.id, req.user.id, req.body.LyDoKhoa, req.body.chuyenDi || [])))
router.post('/admin/users/:id/mo-khoa', authMiddleware, adminMiddleware, endpoint((req) => service.unlockUser(req.params.id)))
router.get('/admin/thongke', authMiddleware, adminMiddleware, endpoint(() => service.adminStats()))
router.post('/upload', authMiddleware, (req, res, next) => upload.single('file')(req, res, (error) => {
  if (error) return next(error)
  if (!req.file) return sendError(res, 'Chỉ nhận ảnh JPEG, PNG hoặc WEBP tối đa 2 MB', 400)
  return sendCreated(res, 'Tải ảnh thành công', { url: `/uploads/${req.file.filename}` })
}))

export default router
