import { Router } from 'express'
import { getAll, getById, create, update, remove } from './lichtrinh.controller.js'
import { authMiddleware } from '../../middleware/auth.middleware.js'

const router = Router()

/**
 * @swagger
 * tags:
 *   name: Lichtrinh
 *   description: Quản lý lichtrinh
 */


/**
 * @swagger
 * /lichtrinh:
 *   get:
 *     tags: [Lichtrinh]
 *     summary: Lấy danh sách lichtrinh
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
 *     tags: [Lichtrinh]
 *     summary: Tạo lichtrinh mới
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
 *               ThoiGian:
 *                 type: string
 *               TenHoatDong:
 *                 type: string
 *               MoTa:
 *                 type: string
 */
router.get('/', authMiddleware, getAll)
router.post('/', authMiddleware, create)

/**
 * @swagger
 * /lichtrinh/{id}:
 *   get:
 *     tags: [Lichtrinh]
 *     summary: Lấy lichtrinh theo ID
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
 *     tags: [Lichtrinh]
 *     summary: Cập nhật lichtrinh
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
 *               ThoiGian:
 *                 type: string
 *               TenHoatDong:
 *                 type: string
 *               MoTa:
 *                 type: string
 *   delete:
 *     tags: [Lichtrinh]
 *     summary: Xóa lichtrinh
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
