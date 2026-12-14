import { Router } from 'express'
import { getAll, getById, create, update, remove } from './vatdung.controller.js'
import { authMiddleware } from '../../middleware/auth.middleware.js'

const router = Router()

/**
 * @swagger
 * tags:
 *   name: Vatdung
 *   description: Quản lý vatdung
 */


/**
 * @swagger
 * /vatdung:
 *   get:
 *     tags: [Vatdung]
 *     summary: Lấy danh sách vatdung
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
 *     tags: [Vatdung]
 *     summary: Tạo vatdung mới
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
 *               nguoi_chuan_bi_id:
 *                 type: integer
 *               TenVatDung:
 *                 type: string
 *               SoLuong:
 *                 type: integer
 *               DaChuanBi:
 *                 type: integer
 */
router.get('/', authMiddleware, getAll)
router.post('/', authMiddleware, create)

/**
 * @swagger
 * /vatdung/{id}:
 *   get:
 *     tags: [Vatdung]
 *     summary: Lấy vatdung theo ID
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
 *     tags: [Vatdung]
 *     summary: Cập nhật vatdung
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
 *               nguoi_chuan_bi_id:
 *                 type: integer
 *               TenVatDung:
 *                 type: string
 *               SoLuong:
 *                 type: integer
 *               DaChuanBi:
 *                 type: integer
 *   delete:
 *     tags: [Vatdung]
 *     summary: Xóa vatdung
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
