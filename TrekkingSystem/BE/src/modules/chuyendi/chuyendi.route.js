import { Router } from 'express'
import { getAll, getById, create, update, remove } from './chuyendi.controller.js'
import { authMiddleware } from '../../middleware/auth.middleware.js'

const router = Router()

/**
 * @swagger
 * tags:
 *   name: Chuyendi
 *   description: Quản lý chuyendi
 */


/**
 * @swagger
 * /chuyendi:
 *   get:
 *     tags: [Chuyendi]
 *     summary: Lấy danh sách chuyendi
 *     parameters:
 *       - in: query
 *         name: page
 *         schema:
 *           type: integer
 *       - in: query
 *         name: limit
 *         schema:
 *           type: integer
 *       - in: query
 *         name: search
 *         schema:
 *           type: string
 *       - in: query
 *         name: sort
 *         schema:
 *           type: string
 *       - in: query
 *         name: order
 *         schema:
 *           type: string
 *           enum: [ASC, DESC]
 *     responses:
 *       200:
 *         description: Thành công
 *   post:
 *     tags: [Chuyendi]
 *     summary: Tạo chuyendi mới
 *     responses:
 *       201:
 *         description: Đã tạo thành công
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               dia_diem_id:
 *                 type: integer
 *               danh_muc_id:
 *                 type: integer
 *               TieuDe:
 *                 type: string
 *               MoTa:
 *                 type: string
 *               NgayBatDau:
 *                 type: string
 *               NgayKetThuc:
 *                 type: string
 *               SoThanhVienToiDa:
 *                 type: integer
 *               ChiPhiDuKien:
 *                 type: number
 *               TrangThai:
 *                 type: string
 */
router.get('/', authMiddleware, getAll)
router.post('/', authMiddleware, create)

/**
 * @swagger
 * /chuyendi/{id}:
 *   get:
 *     tags: [Chuyendi]
 *     summary: Lấy chuyendi theo ID
 *     responses:
 *       200:
 *         description: Thành công
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *   put:
 *     tags: [Chuyendi]
 *     summary: Cập nhật chuyendi
 *     responses:
 *       200:
 *         description: Thành công
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               dia_diem_id:
 *                 type: integer
 *               danh_muc_id:
 *                 type: integer
 *               TieuDe:
 *                 type: string
 *               MoTa:
 *                 type: string
 *               NgayBatDau:
 *                 type: string
 *               NgayKetThuc:
 *                 type: string
 *               SoThanhVienToiDa:
 *                 type: integer
 *               ChiPhiDuKien:
 *                 type: number
 *               TrangThai:
 *                 type: string
 *   delete:
 *     tags: [Chuyendi]
 *     summary: Xóa chuyendi
 *     responses:
 *       200:
 *         description: Thành công
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 */
router.get('/:id', authMiddleware, getById)
router.put('/:id', authMiddleware, update)
router.delete('/:id', authMiddleware, remove)

export default router
