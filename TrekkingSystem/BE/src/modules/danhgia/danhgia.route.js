import { Router } from 'express'
import { getAll, getById, create, update, remove } from './danhgia.controller.js'
import { authMiddleware } from '../../middleware/auth.middleware.js'

const router = Router()

/**
 * @swagger
 * tags:
 *   name: Danhgia
 *   description: Quản lý danhgia
 */


/**
 * @swagger
 * /danhgia:
 *   get:
 *     tags: [Danhgia]
 *     summary: Lấy danh sách danhgia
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
 *     tags: [Danhgia]
 *     summary: Tạo danhgia mới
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
 *               user_id:
 *                 type: integer
 *               DiemDanhGia:
 *                 type: integer
 *               BinhLuan:
 *                 type: string
 */
router.get('/', authMiddleware, getAll)
router.post('/', authMiddleware, create)

/**
 * @swagger
 * /danhgia/{id}:
 *   get:
 *     tags: [Danhgia]
 *     summary: Lấy danhgia theo ID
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
 *     tags: [Danhgia]
 *     summary: Cập nhật danhgia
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
 *               user_id:
 *                 type: integer
 *               DiemDanhGia:
 *                 type: integer
 *               BinhLuan:
 *                 type: string
 *   delete:
 *     tags: [Danhgia]
 *     summary: Xóa danhgia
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
