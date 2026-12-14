import jwt from 'jsonwebtoken'
import Users from '../modules/users/users.model.js'
import { sendError } from '../utils/response.js'

async function loadActiveUser(req) {
  const header = req.headers.authorization || ''
  if (!header.startsWith('Bearer ')) return null
  const payload = jwt.verify(header.slice(7), process.env.JWT_ACCESS_SECRET)
  const user = await Users.findByPk(payload.id)
  if (!user || user.deleted_at || user.TrangThai !== 'ACTIVE') return null
  return { id: user.id, role: user.LoaiVaiTro, email: user.Email }
}

export const authMiddleware = async (req, res, next) => {
  try {
    const user = await loadActiveUser(req)
    if (!user) return sendError(res, 'Chưa đăng nhập hoặc tài khoản đã bị khóa', 401)
    req.user = user
    return next()
  } catch (error) {
    if (error.name === 'SequelizeDatabaseError' || error.name === 'SequelizeConnectionError') return next(error)
    return sendError(res, error.name === 'TokenExpiredError' ? 'Token đã hết hạn' : 'Token không hợp lệ', 401)
  }
}

export const optionalAuthMiddleware = async (req, _res, next) => {
  try {
    req.user = await loadActiveUser(req) || undefined
  } catch {
    req.user = undefined
  }
  next()
}

export const adminMiddleware = (req, res, next) =>
  req.user?.role === 'ADMIN' ? next() : sendError(res, 'Cần quyền Admin', 403)
