import { Router } from 'express'
import baivietRouter from '../modules/baiviet/baiviet.route.js'
import baocaoRouter from '../modules/baocao/baocao.route.js'
import chiphiRouter from '../modules/chiphi/chiphi.route.js'
import chuyendiRouter from '../modules/chuyendi/chuyendi.route.js'
import danhgiaRouter from '../modules/danhgia/danhgia.route.js'
import danhmucRouter from '../modules/danhmuc/danhmuc.route.js'
import diadiemRouter from '../modules/diadiem/diadiem.route.js'
import lichtrinhRouter from '../modules/lichtrinh/lichtrinh.route.js'
import thanhvienchuyendiRouter from '../modules/thanhvienchuyendi/thanhvienchuyendi.route.js'
import thongbaoRouter from '../modules/thongbao/thongbao.route.js'
import usersRouter from '../modules/users/users.route.js'
import vatdungRouter from '../modules/vatdung/vatdung.route.js'
import yeucauthamgiaRouter from '../modules/yeucauthamgia/yeucauthamgia.route.js'
import supplementalRouter from '../modules/supplemental/supplemental.route.js'

const router = Router()

router.use('/', supplementalRouter)
router.use('/baiviet', baivietRouter)
router.use('/baocao', baocaoRouter)
router.use('/chiphi', chiphiRouter)
router.use('/chuyendi', chuyendiRouter)
router.use('/danhgia', danhgiaRouter)
router.use('/danhmuc', danhmucRouter)
router.use('/diadiem', diadiemRouter)
router.use('/lichtrinh', lichtrinhRouter)
router.use('/thanhvienchuyendi', thanhvienchuyendiRouter)
router.use('/thongbao', thongbaoRouter)
router.use('/users', usersRouter)
router.use('/vatdung', vatdungRouter)
router.use('/yeucauthamgia', yeucauthamgiaRouter)

export default router
