import { Router } from 'express'
import { getAll, getById, create, update, remove } from './diadiem.controller.js'
import { authMiddleware } from '../../middleware/auth.middleware.js'

const router = Router()

/**
 * @swagger
 * tags:
 *   name: Diadiem
 *   description: Quản lý diadiem
 */


/**
 * @swagger
 * /diadiem:
 *   get:
 *     tags: [Diadiem]
 *     summary: Lấy danh sách diadiem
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
 *     tags: [Diadiem]
 *     summary: Tạo diadiem mới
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
 *               TenDiaDiem:
 *                 type: string
 *               MoTa:
 *                 type: string
 *               DoKho:
 *                 type: string
 *               ViDo:
 *                 type: number
 *               KinhDo:
 *                 type: number
 *               AnhDiaDiem:
 *                 type: string
 *               TrangThaiHoatDong:
 *                 type: integer
 */
router.get('/', authMiddleware, getAll)
router.post('/', authMiddleware, create)

/**
 * @swagger
 * /diadiem/{id}:
 *   get:
 *     tags: [Diadiem]
 *     summary: Lấy diadiem theo ID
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
 *     tags: [Diadiem]
 *     summary: Cập nhật diadiem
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
 *               TenDiaDiem:
 *                 type: string
 *               MoTa:
 *                 type: string
 *               DoKho:
 *                 type: string
 *               ViDo:
 *                 type: number
 *               KinhDo:
 *                 type: number
 *               AnhDiaDiem:
 *                 type: string
 *               TrangThaiHoatDong:
 *                 type: integer
 *   delete:
 *     tags: [Diadiem]
 *     summary: Xóa diadiem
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
