import { Router } from 'express'
import { getAll, getById, create, update, remove } from './baocao.controller.js'
import { authMiddleware, adminMiddleware } from '../../middleware/auth.middleware.js'

const router = Router()

/**
 * @swagger
 * tags:
 *   name: Baocao
 *   description: Quản lý baocao
 */


/**
 * @swagger
 * /baocao:
 *   get:
 *     tags: [Baocao]
 *     summary: Lấy danh sách baocao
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
 *     tags: [Baocao]
 *     summary: Tạo baocao mới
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
 *               nguoi_gui_id:
 *                 type: integer
 *               MaDoiTuong:
 *                 type: integer
 *               LoaiDoiTuong:
 *                 type: string
 *               LyDo:
 *                 type: string
 *               TrangThai:
 *                 type: string
 */
router.get('/', authMiddleware, adminMiddleware, getAll)
router.post('/', authMiddleware, adminMiddleware, create)

/**
 * @swagger
 * /baocao/{id}:
 *   get:
 *     tags: [Baocao]
 *     summary: Lấy baocao theo ID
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
 *     tags: [Baocao]
 *     summary: Cập nhật baocao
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
 *               nguoi_gui_id:
 *                 type: integer
 *               MaDoiTuong:
 *                 type: integer
 *               LoaiDoiTuong:
 *                 type: string
 *               LyDo:
 *                 type: string
 *               TrangThai:
 *                 type: string
 *   delete:
 *     tags: [Baocao]
 *     summary: Xóa baocao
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
router.get('/:id', authMiddleware, adminMiddleware, getById)
router.put('/:id', authMiddleware, adminMiddleware, update)
router.delete('/:id', authMiddleware, adminMiddleware, remove)

export default router
