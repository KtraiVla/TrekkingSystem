import { Router } from 'express'
import { getAll, getById, create, update, remove } from './thongbao.controller.js'
import { authMiddleware } from '../../middleware/auth.middleware.js'

const router = Router()

/**
 * @swagger
 * tags:
 *   name: Thongbao
 *   description: Quản lý thongbao
 */


/**
 * @swagger
 * /thongbao:
 *   get:
 *     tags: [Thongbao]
 *     summary: Lấy danh sách thongbao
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
 *     tags: [Thongbao]
 *     summary: Tạo thongbao mới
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
 *               user_id:
 *                 type: integer
 *               LoaiThongBao:
 *                 type: string
 *               TieuDe:
 *                 type: string
 *               NoiDung:
 *                 type: string
 *               DaDoc:
 *                 type: integer
 */
router.get('/', authMiddleware, getAll)
router.post('/', authMiddleware, create)

/**
 * @swagger
 * /thongbao/{id}:
 *   get:
 *     tags: [Thongbao]
 *     summary: Lấy thongbao theo ID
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
 *     tags: [Thongbao]
 *     summary: Cập nhật thongbao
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
 *               user_id:
 *                 type: integer
 *               LoaiThongBao:
 *                 type: string
 *               TieuDe:
 *                 type: string
 *               NoiDung:
 *                 type: string
 *               DaDoc:
 *                 type: integer
 *   delete:
 *     tags: [Thongbao]
 *     summary: Xóa thongbao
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
