import { Router } from 'express'
import { getAll, getById, create, update, remove } from './yeucauthamgia.controller.js'
import { authMiddleware } from '../../middleware/auth.middleware.js'

const router = Router()

/**
 * @swagger
 * tags:
 *   name: Yeucauthamgia
 *   description: Quản lý yeucauthamgia
 */


/**
 * @swagger
 * /yeucauthamgia:
 *   get:
 *     tags: [Yeucauthamgia]
 *     summary: Lấy danh sách yeucauthamgia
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
 *     tags: [Yeucauthamgia]
 *     summary: Tạo yeucauthamgia mới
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
 *               LoiNhan:
 *                 type: string
 *               TrangThai:
 *                 type: string
 *               NgayPhanHoi:
 *                 type: string
 */
router.get('/', authMiddleware, getAll)
router.post('/', authMiddleware, create)

/**
 * @swagger
 * /yeucauthamgia/{id}:
 *   get:
 *     tags: [Yeucauthamgia]
 *     summary: Lấy yeucauthamgia theo ID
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
 *     tags: [Yeucauthamgia]
 *     summary: Cập nhật yeucauthamgia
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
 *               LoiNhan:
 *                 type: string
 *               TrangThai:
 *                 type: string
 *               NgayPhanHoi:
 *                 type: string
 *   delete:
 *     tags: [Yeucauthamgia]
 *     summary: Xóa yeucauthamgia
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
