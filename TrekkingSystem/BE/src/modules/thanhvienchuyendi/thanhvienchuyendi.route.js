import { Router } from 'express'
import { getAll, getById, create, update, remove } from './thanhvienchuyendi.controller.js'
import { authMiddleware } from '../../middleware/auth.middleware.js'

const router = Router()

/**
 * @swagger
 * tags:
 *   name: Thanhvienchuyendi
 *   description: Quản lý thanhvienchuyendi
 */


/**
 * @swagger
 * /thanhvienchuyendi:
 *   get:
 *     tags: [Thanhvienchuyendi]
 *     summary: Lấy danh sách thanhvienchuyendi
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
 *     tags: [Thanhvienchuyendi]
 *     summary: Tạo thanhvienchuyendi mới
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
 *               user_id:
 *                 type: integer
 *               VaiTroChuyenDi:
 *                 type: string
 *               TrangThai:
 *                 type: string
 */
router.get('/', authMiddleware, getAll)
router.post('/', authMiddleware, create)

/**
 * @swagger
 * /thanhvienchuyendi/{id}:
 *   get:
 *     tags: [Thanhvienchuyendi]
 *     summary: Lấy thanhvienchuyendi theo ID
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
 *     tags: [Thanhvienchuyendi]
 *     summary: Cập nhật thanhvienchuyendi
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
 *               user_id:
 *                 type: integer
 *               VaiTroChuyenDi:
 *                 type: string
 *               TrangThai:
 *                 type: string
 *   delete:
 *     tags: [Thanhvienchuyendi]
 *     summary: Xóa thanhvienchuyendi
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
