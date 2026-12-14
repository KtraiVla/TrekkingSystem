import { Router } from 'express'
import { getAll, getById, create, update, remove } from './danhmuc.controller.js'
import { authMiddleware } from '../../middleware/auth.middleware.js'

const router = Router()

/**
 * @swagger
 * tags:
 *   name: Danhmuc
 *   description: Quản lý danhmuc
 */


/**
 * @swagger
 * /danhmuc:
 *   get:
 *     tags: [Danhmuc]
 *     summary: Lấy danh sách danhmuc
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
 *     tags: [Danhmuc]
 *     summary: Tạo danhmuc mới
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
 *               TenDanhMuc:
 *                 type: string
 *               MoTa:
 *                 type: string
 *               TrangThaiHoatDong:
 *                 type: integer
 */
router.get('/', authMiddleware, getAll)
router.post('/', authMiddleware, create)

/**
 * @swagger
 * /danhmuc/{id}:
 *   get:
 *     tags: [Danhmuc]
 *     summary: Lấy danhmuc theo ID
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
 *     tags: [Danhmuc]
 *     summary: Cập nhật danhmuc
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
 *               TenDanhMuc:
 *                 type: string
 *               MoTa:
 *                 type: string
 *               TrangThaiHoatDong:
 *                 type: integer
 *   delete:
 *     tags: [Danhmuc]
 *     summary: Xóa danhmuc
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
