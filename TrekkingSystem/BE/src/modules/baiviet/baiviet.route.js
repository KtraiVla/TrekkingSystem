import { Router } from 'express'
import { getAll, getById, create, update, remove } from './baiviet.controller.js'
import { authMiddleware } from '../../middleware/auth.middleware.js'

const router = Router()

/**
 * @swagger
 * tags:
 *   name: Baiviet
 *   description: Quản lý baiviet
 */


/**
 * @swagger
 * /baiviet:
 *   get:
 *     tags: [Baiviet]
 *     summary: Lấy danh sách baiviet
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
 *     tags: [Baiviet]
 *     summary: Tạo baiviet mới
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
 *               tac_gia_id:
 *                 type: integer
 *               NoiDung:
 *                 type: string
 *               AnhDinhKem:
 *                 type: string
 *               TrangThai:
 *                 type: string
 */
router.get('/', authMiddleware, getAll)
router.post('/', authMiddleware, create)

/**
 * @swagger
 * /baiviet/{id}:
 *   get:
 *     tags: [Baiviet]
 *     summary: Lấy baiviet theo ID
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
 *     tags: [Baiviet]
 *     summary: Cập nhật baiviet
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
 *               tac_gia_id:
 *                 type: integer
 *               NoiDung:
 *                 type: string
 *               AnhDinhKem:
 *                 type: string
 *               TrangThai:
 *                 type: string
 *   delete:
 *     tags: [Baiviet]
 *     summary: Xóa baiviet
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
