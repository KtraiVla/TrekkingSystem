import { Router } from 'express'
import { getAll, getById, create, update, remove, login, refresh, getMe, register } from './users.controller.js'
import { authMiddleware, adminMiddleware } from '../../middleware/auth.middleware.js'

const router = Router()

/**
 * @swagger
 * tags:
 *   name: Users
 *   description: Quản lý users
 */

/**
 * @swagger
 * /users/register:
 *   post:
 *     tags: [Users]
 *     summary: Đăng ký tài khoản
 *     security: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [HoTen, Email, password]
 *             properties:
 *               HoTen:
 *                 type: string
 *               Email:
 *                 type: string
 *               password:
 *                 type: string
 *               SoDienThoai:
 *                 type: string
 *               AnhDaiDien:
 *                 type: string
 *     responses:
 *       201:
 *         description: Đăng ký thành công
 */
router.post('/register', register)

/**
 * @swagger
 * /users/login:
 *   post:
 *     tags: [Users]
 *     summary: Đăng nhập
 *     security: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [email, password]
 *             properties:
 *               email:
 *                 type: string
 *               password:
 *                 type: string
 *     responses:
 *       200:
 *         description: Đăng nhập thành công
 */
router.post('/login', login)

/**
 * @swagger
 * /users/refresh:
 *   post:
 *     tags: [Users]
 *     summary: Làm mới Access Token
 *     security: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [refreshToken]
 *             properties:
 *               refreshToken:
 *                 type: string
 *     responses:
 *       200:
 *         description: Thành công
 */
router.post('/refresh', refresh)

/**
 * @swagger
 * /users/me:
 *   get:
 *     tags: [Users]
 *     summary: Lấy thông tin bản thân
 *     responses:
 *       200:
 *         description: Thành công
 */
router.get('/me', authMiddleware, getMe)

/**
 * @swagger
 * /users:
 *   get:
 *     tags: [Users]
 *     summary: Lấy danh sách users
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
 *     tags: [Users]
 *     summary: Tạo users mới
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
 *               HoTen:
 *                 type: string
 *               Email:
 *                 type: string
 *               password:
 *                 type: string
 *               SoDienThoai:
 *                 type: string
 *               AnhDaiDien:
 *                 type: string
 *               LoaiVaiTro:
 *                 type: string
 *               TrangThai:
 *                 type: string
 */
router.get('/', authMiddleware, adminMiddleware, getAll)
router.post('/', authMiddleware, adminMiddleware, create)

/**
 * @swagger
 * /users/{id}:
 *   get:
 *     tags: [Users]
 *     summary: Lấy users theo ID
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
 *     tags: [Users]
 *     summary: Cập nhật users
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
 *               HoTen:
 *                 type: string
 *               Email:
 *                 type: string
 *               password:
 *                 type: string
 *               SoDienThoai:
 *                 type: string
 *               AnhDaiDien:
 *                 type: string
 *               LoaiVaiTro:
 *                 type: string
 *               TrangThai:
 *                 type: string
 *   delete:
 *     tags: [Users]
 *     summary: Xóa users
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
