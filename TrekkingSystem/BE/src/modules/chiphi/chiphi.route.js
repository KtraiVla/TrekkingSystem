import { Router } from 'express'
import { getAll, getById, create, update, remove } from './chiphi.controller.js'
import { authMiddleware } from '../../middleware/auth.middleware.js'

const router = Router()

/**
 * @swagger
 * tags:
 *   name: Chiphi
 *   description: Quản lý chiphi
 */


/**
 * @swagger
 * /chiphi:
 *   get:
 *     tags: [Chiphi]
 *     summary: Lấy danh sách chiphi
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
 *     tags: [Chiphi]
 *     summary: Tạo chiphi mới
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
 *               chuyen_di_id:
 *                 type: integer
 *               nguoi_tra_id:
 *                 type: integer
 *               SoTien:
 *                 type: number
 *               GhiChu:
 *                 type: string
 *               LoaiChiPhi:
 *                 type: string
 *               NgayChiTieu:
 *                 type: string
 */
router.get('/', authMiddleware, getAll)
router.post('/', authMiddleware, create)

/**
 * @swagger
 * /chiphi/{id}:
 *   get:
 *     tags: [Chiphi]
 *     summary: Lấy chiphi theo ID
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
 *     tags: [Chiphi]
 *     summary: Cập nhật chiphi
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
 *               chuyen_di_id:
 *                 type: integer
 *               nguoi_tra_id:
 *                 type: integer
 *               SoTien:
 *                 type: number
 *               GhiChu:
 *                 type: string
 *               LoaiChiPhi:
 *                 type: string
 *               NgayChiTieu:
 *                 type: string
 *   delete:
 *     tags: [Chiphi]
 *     summary: Xóa chiphi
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
