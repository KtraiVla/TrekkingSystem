import bcrypt from 'bcryptjs'
import { QueryTypes } from 'sequelize'
import { sequelize } from '../../config/database.js'

const bad = (message, status = 400) => Object.assign(new Error(message), { status })
const select = (sql, replacements = {}, transaction) =>
  sequelize.query(sql, { replacements, transaction, type: QueryTypes.SELECT })
const exec = (sql, replacements = {}, transaction) =>
  sequelize.query(sql, { replacements, transaction })
const one = async (sql, replacements = {}, transaction) =>
  (await select(sql, replacements, transaction))[0] || null

async function notify(userId, title, body, objectType, objectId, path, transaction) {
  await exec(`INSERT INTO ThongBao
    (user_id, LoaiThongBao, TieuDe, NoiDung, DaDoc, LoaiDoiTuong, MaDoiTuong, DuongDan, created_at, updated_at)
    VALUES (:userId, 'SYSTEM', :title, :body, 0, :objectType, :objectId, :path, NOW(), NOW())`,
  { userId, title, body, objectType, objectId, path }, transaction)
}

async function setTripStatus(tripId, next, reason, actorId, transaction) {
  const trip = await one('SELECT id, TrangThai FROM ChuyenDi WHERE id=:tripId FOR UPDATE', { tripId }, transaction)
  if (!trip) throw bad('Không tìm thấy chuyến đi', 404)
  const previous = trip.TrangThai
  await exec('UPDATE ChuyenDi SET TrangThai=:next WHERE id=:tripId', { next, tripId }, transaction)
  await exec(`INSERT INTO LichSuTrangThaiChuyenDi
    (chuyen_di_id, TrangThaiCu, TrangThaiMoi, LyDo, user_id, created_at)
    VALUES (:tripId, :previous, :next, :reason, :actorId, NOW())`,
  { tripId, previous, next, reason, actorId: actorId || null }, transaction)
  return { previous, next }
}

async function requireOrganizer(tripId, userId, transaction) {
  const member = await one(`SELECT id FROM ThanhVienChuyenDi
    WHERE chuyen_di_id=:tripId AND user_id=:userId AND VaiTroChuyenDi='ORGANIZER' AND TrangThai='ACTIVE'
    FOR UPDATE`, { tripId, userId }, transaction)
  if (!member) throw bad('Chỉ Organizer đang hoạt động của chuyến mới được thực hiện', 403)
}

export class SupplementalService {
  async schedulerTick() {
    return sequelize.transaction(async (t) => {
      const trips = await select(`SELECT id,TrangThai,NgayBatDau,NgayKetThuc FROM ChuyenDi
        WHERE (TrangThai IN ('OPEN','FULL') AND NgayBatDau<=NOW())
           OR (TrangThai='ONGOING' AND NgayKetThuc<=NOW()) FOR UPDATE`, {}, t)
      const changes = []
      for (const trip of trips) {
        const next = trip.TrangThai === 'ONGOING' ? 'COMPLETED' : 'ONGOING'
        await setTripStatus(trip.id, next, 'Scheduler cập nhật theo thời gian', null, t)
        changes.push({ tripId: trip.id, previous: trip.TrangThai, next })
      }
      return changes
    })
  }

  async createTrip(userId, body) {
    if (new Date(body.NgayBatDau) <= new Date()) throw bad('Ngày bắt đầu phải ở tương lai')
    if (body.SoThanhVienToiDa < 2) throw bad('Sức chứa tối thiểu là 2 người, gồm Organizer')
    if ((body.ChiPhiDuKien ?? 0) < 0) throw bad('Chi phí dự kiến không được âm')
    return sequelize.transaction(async (t) => {
      const creator = await one('SELECT id FROM users WHERE id=:userId AND TrangThai=\'ACTIVE\' AND deleted_at IS NULL FOR UPDATE', { userId }, t)
      if (!creator) throw bad('Tài khoản không hoạt động', 403)
      await exec(`INSERT INTO ChuyenDi
        (dia_diem_id,danh_muc_id,TieuDe,MoTa,NgayBatDau,NgayKetThuc,SoThanhVienToiDa,ChiPhiDuKien,TrangThai,MaNguoiTao,created_at,updated_at)
        VALUES (:locationId,:categoryId,:title,:description,:startAt,:endAt,:capacity,:cost,'DRAFT',:userId,NOW(),NOW())`, {
        locationId: body.dia_diem_id, categoryId: body.danh_muc_id, title: body.TieuDe,
        description: body.MoTa || null, startAt: body.NgayBatDau, endAt: body.NgayKetThuc,
        capacity: body.SoThanhVienToiDa, cost: body.ChiPhiDuKien ?? 0, userId,
      }, t)
      const created = await one('SELECT LAST_INSERT_ID() AS id', {}, t)
      const tripId = created.id
      await exec(`INSERT INTO ThanhVienChuyenDi(chuyen_di_id,user_id,VaiTroChuyenDi,TrangThai,created_at,updated_at)
        VALUES (:tripId,:userId,'ORGANIZER','ACTIVE',NOW(),NOW())`, { tripId, userId }, t)
      await setTripStatus(tripId, 'OPEN', 'Organizer đăng chuyến', userId, t)
      return one('SELECT * FROM ChuyenDi WHERE id=:tripId', { tripId }, t)
    })
  }

  async approveJoin(requestId, organizerId) {
    return sequelize.transaction(async (t) => {
      const request = await one('SELECT * FROM YeuCauThamGia WHERE id=:requestId FOR UPDATE', { requestId }, t)
      if (!request) throw bad('Không tìm thấy yêu cầu tham gia', 404)
      const trip = await one('SELECT * FROM ChuyenDi WHERE id=:tripId FOR UPDATE', { tripId: request.chuyen_di_id }, t)
      if (!trip) throw bad('Không tìm thấy chuyến đi', 404)
      await requireOrganizer(trip.id, organizerId, t)
      if (trip.TrangThai !== 'OPEN' || request.TrangThai !== 'PENDING') throw bad('Chuyến không mở hoặc yêu cầu đã được xử lý', 409)
      const count = await one("SELECT COUNT(*) AS total FROM ThanhVienChuyenDi WHERE chuyen_di_id=:tripId AND TrangThai='ACTIVE'", { tripId: trip.id }, t)
      if (Number(count.total) >= Number(trip.SoThanhVienToiDa)) throw bad('Chuyến đã đủ chỗ', 409)
      await exec(`INSERT INTO ThanhVienChuyenDi(chuyen_di_id,user_id,VaiTroChuyenDi,TrangThai,created_at,updated_at)
        VALUES (:tripId,:userId,'PARTICIPANT','ACTIVE',NOW(),NOW())
        ON DUPLICATE KEY UPDATE VaiTroChuyenDi='PARTICIPANT', TrangThai='ACTIVE', NgayRoi=NULL, updated_at=NOW()`,
      { tripId: trip.id, userId: request.user_id }, t)
      await exec("UPDATE YeuCauThamGia SET TrangThai='APPROVED', NgayPhanHoi=NOW() WHERE id=:requestId", { requestId }, t)
      if (Number(count.total) + 1 >= Number(trip.SoThanhVienToiDa)) await setTripStatus(trip.id, 'FULL', 'Đủ sức chứa', organizerId, t)
      await notify(request.user_id, 'Yêu cầu tham gia được duyệt', `Bạn đã được duyệt tham gia chuyến ${trip.TieuDe}.`, 'TRIP', trip.id, `/trips/${trip.id}`, t)
      return { requestId: Number(requestId), tripId: trip.id, status: 'APPROVED' }
    })
  }

  async transferOrganizer(tripId, actorId, targetId) {
    return sequelize.transaction(async (t) => {
      const trip = await one('SELECT * FROM ChuyenDi WHERE id=:tripId FOR UPDATE', { tripId }, t)
      if (!trip) throw bad('Không tìm thấy chuyến đi', 404)
      await requireOrganizer(tripId, actorId, t)
      if (!['DRAFT','OPEN','FULL','ONGOING'].includes(trip.TrangThai)) throw bad('Không thể chuyển giao ở trạng thái hiện tại', 409)
      const target = await one(`SELECT tv.id FROM ThanhVienChuyenDi tv JOIN users u ON u.id=tv.user_id
        WHERE tv.chuyen_di_id=:tripId AND tv.user_id=:targetId AND tv.TrangThai='ACTIVE'
          AND tv.VaiTroChuyenDi='PARTICIPANT' AND u.TrangThai='ACTIVE' AND u.deleted_at IS NULL FOR UPDATE`, { tripId, targetId }, t)
      if (!target) throw bad('Người nhận phải là Participant ACTIVE có tài khoản hoạt động', 409)
      await exec("UPDATE ThanhVienChuyenDi SET VaiTroChuyenDi='PARTICIPANT', updated_at=NOW() WHERE chuyen_di_id=:tripId AND user_id=:actorId AND TrangThai='ACTIVE'", { tripId, actorId }, t)
      await exec("UPDATE ThanhVienChuyenDi SET VaiTroChuyenDi='ORGANIZER', updated_at=NOW() WHERE id=:memberId", { memberId: target.id }, t)
      await exec(`INSERT INTO LichSuTrangThaiChuyenDi(chuyen_di_id,TrangThaiCu,TrangThaiMoi,LyDo,user_id,created_at)
        VALUES (:tripId,:status,:status,'Chuyển giao Organizer',:actorId,NOW())`, { tripId, status: trip.TrangThai, actorId }, t)
      const members = await select("SELECT user_id FROM ThanhVienChuyenDi WHERE chuyen_di_id=:tripId AND TrangThai='ACTIVE'", { tripId }, t)
      for (const member of members) await notify(member.user_id, 'Đã chuyển giao Organizer', `Quyền tổ chức chuyến ${trip.TieuDe} đã được chuyển giao.`, 'TRIP', tripId, `/trips/${tripId}`, t)
      return { tripId: Number(tripId), organizerId: Number(targetId) }
    })
  }

  async finishTrip(tripId, actorId) {
    return sequelize.transaction(async (t) => {
      const trip = await one('SELECT * FROM ChuyenDi WHERE id=:tripId FOR UPDATE', { tripId }, t)
      if (!trip) throw bad('Không tìm thấy chuyến đi', 404)
      await requireOrganizer(tripId, actorId, t)
      if (!['ONGOING','OPEN','FULL'].includes(trip.TrangThai)) throw bad('Không thể hoàn thành chuyến ở trạng thái này', 409)
      await setTripStatus(tripId, 'COMPLETED', 'Organizer chốt hoàn thành', actorId, t)
      return { tripId: Number(tripId), status: 'COMPLETED' }
    })
  }

  async cancelTrip(tripId, actorId, reason, isAdmin = false) {
    if (!reason?.trim()) throw bad('Bắt buộc nhập lý do hủy')
    return sequelize.transaction(async (t) => {
      const trip = await one('SELECT * FROM ChuyenDi WHERE id=:tripId FOR UPDATE', { tripId }, t)
      if (!trip) throw bad('Không tìm thấy chuyến đi', 404)
      if (!isAdmin) await requireOrganizer(tripId, actorId, t)
      if (!['DRAFT','OPEN','FULL','ONGOING'].includes(trip.TrangThai)) throw bad('Không thể hủy chuyến ở trạng thái này', 409)
      await exec('UPDATE ChuyenDi SET LyDoHuy=:reason WHERE id=:tripId', { tripId, reason }, t)
      await exec("UPDATE YeuCauThamGia SET TrangThai='CANCELLED', NgayPhanHoi=NOW() WHERE chuyen_di_id=:tripId AND TrangThai='PENDING'", { tripId }, t)
      await setTripStatus(tripId, 'CANCELLED', reason, actorId, t)
      const members = await select("SELECT user_id FROM ThanhVienChuyenDi WHERE chuyen_di_id=:tripId AND TrangThai='ACTIVE'", { tripId }, t)
      for (const m of members) await notify(m.user_id, 'Chuyến đi đã bị hủy', reason, 'TRIP', tripId, `/trips/${tripId}`, t)
      return { tripId: Number(tripId), status: 'CANCELLED' }
    })
  }

  async leaveTrip(tripId, userId) {
    return sequelize.transaction(async (t) => {
      const trip = await one('SELECT * FROM ChuyenDi WHERE id=:tripId FOR UPDATE', { tripId }, t)
      if (!trip) throw bad('Không tìm thấy chuyến đi', 404)
      const member = await one("SELECT * FROM ThanhVienChuyenDi WHERE chuyen_di_id=:tripId AND user_id=:userId AND TrangThai='ACTIVE' FOR UPDATE", { tripId, userId }, t)
      if (!member) throw bad('Bạn không phải thành viên ACTIVE của chuyến', 404)
      if (member.VaiTroChuyenDi === 'ORGANIZER') throw bad('Hãy chuyển giao quyền tổ chức hoặc hủy chuyến', 409)
      if (!['OPEN','FULL'].includes(trip.TrangThai)) throw bad('Không thể rời chuyến ở trạng thái này', 409)
      await exec("UPDATE ThanhVienChuyenDi SET TrangThai='LEFT',NgayRoi=NOW(),updated_at=NOW() WHERE id=:id", { id: member.id }, t)
      if (trip.TrangThai === 'FULL') await setTripStatus(tripId, 'OPEN', 'Thành viên rời chuyến, còn chỗ', userId, t)
      return { tripId: Number(tripId), status: 'LEFT' }
    })
  }

  async lockUser(userId, adminId, reason, replacements = []) {
    if (!reason?.trim()) throw bad('Bắt buộc nhập lý do khóa tài khoản')
    return sequelize.transaction(async (t) => {
      const target = await one('SELECT id,TrangThai FROM users WHERE id=:userId AND deleted_at IS NULL FOR UPDATE', { userId }, t)
      if (!target) throw bad('Không tìm thấy tài khoản', 404)
      if (Number(userId) === Number(adminId)) throw bad('Admin không thể tự khóa tài khoản đang sử dụng', 409)
      const trips = await select(`SELECT c.* FROM ChuyenDi c JOIN ThanhVienChuyenDi tv ON tv.chuyen_di_id=c.id
        WHERE tv.user_id=:userId AND tv.VaiTroChuyenDi='ORGANIZER' AND tv.TrangThai='ACTIVE'
          AND c.TrangThai IN ('DRAFT','OPEN','FULL','ONGOING') FOR UPDATE`, { userId }, t)
      const choices = new Map(replacements.map((x) => [Number(x.chuyenDiId), Number(x.maNguoiNhan)]))
      for (const trip of trips) {
        const candidate = choices.get(Number(trip.id))
          ? await one(`SELECT tv.id,tv.user_id FROM ThanhVienChuyenDi tv JOIN users u ON u.id=tv.user_id
             WHERE tv.chuyen_di_id=:tripId AND tv.user_id=:targetId AND tv.VaiTroChuyenDi='PARTICIPANT'
               AND tv.TrangThai='ACTIVE' AND u.TrangThai='ACTIVE' AND u.deleted_at IS NULL FOR UPDATE`,
          { tripId: trip.id, targetId: choices.get(Number(trip.id)) }, t)
          : await one(`SELECT tv.id,tv.user_id FROM ThanhVienChuyenDi tv JOIN users u ON u.id=tv.user_id
             WHERE tv.chuyen_di_id=:tripId AND tv.VaiTroChuyenDi='PARTICIPANT'
               AND tv.TrangThai='ACTIVE' AND u.TrangThai='ACTIVE' AND u.deleted_at IS NULL
             ORDER BY tv.created_at ASC LIMIT 1 FOR UPDATE`, { tripId: trip.id }, t)
        if (trip.TrangThai === 'DRAFT') {
          await this.cancelTripInTransaction(trip, adminId, `Hủy do khóa Organizer: ${reason}`, t)
        } else if (candidate) {
          await exec("UPDATE ThanhVienChuyenDi SET VaiTroChuyenDi='PARTICIPANT',updated_at=NOW() WHERE chuyen_di_id=:tripId AND user_id=:userId AND TrangThai='ACTIVE'", { tripId: trip.id, userId }, t)
          await exec("UPDATE ThanhVienChuyenDi SET VaiTroChuyenDi='ORGANIZER',updated_at=NOW() WHERE id=:id", { id: candidate.id }, t)
          await exec("UPDATE ThanhVienChuyenDi SET TrangThai='REMOVED',NgayRoi=NOW(),updated_at=NOW() WHERE chuyen_di_id=:tripId AND user_id=:userId", { tripId: trip.id, userId }, t)
          await exec(`INSERT INTO LichSuTrangThaiChuyenDi(chuyen_di_id,TrangThaiCu,TrangThaiMoi,LyDo,user_id,created_at)
            VALUES (:tripId,:status,:status,'Chuyển giao do khóa tài khoản',:adminId,NOW())`, { tripId: trip.id, status: trip.TrangThai, adminId }, t)
          await notify(candidate.user_id, 'Bạn được chuyển giao Organizer', `Bạn là Organizer mới của chuyến ${trip.TieuDe}.`, 'TRIP', trip.id, `/trips/${trip.id}`, t)
        } else if (trip.TrangThai === 'ONGOING') {
          await notify(adminId, 'Cần xử lý Organizer chuyến đang đi', `Chuyến ${trip.TieuDe} chưa có Participant ACTIVE để nhận chuyển giao. Chuyến được giữ nguyên đến khi kết thúc.`, 'TRIP', trip.id, `/admin/trips/${trip.id}`, t)
        } else {
          await this.cancelTripInTransaction(trip, adminId, `Hủy do khóa Organizer: ${reason}`, t)
        }
      }
      await exec("UPDATE YeuCauThamGia SET TrangThai='CANCELLED',NgayPhanHoi=NOW() WHERE user_id=:userId AND TrangThai='PENDING'", { userId }, t)
      await exec("UPDATE ThanhVienChuyenDi tv JOIN ChuyenDi c ON c.id=tv.chuyen_di_id SET tv.TrangThai='REMOVED',tv.NgayRoi=NOW(),tv.updated_at=NOW() WHERE tv.user_id=:userId AND tv.VaiTroChuyenDi='PARTICIPANT' AND tv.TrangThai='ACTIVE' AND c.TrangThai IN ('OPEN','FULL')", { userId }, t)
      await exec("UPDATE users SET TrangThai='LOCKED',LyDoKhoa=:reason,NgayKhoa=NOW(),updated_at=NOW() WHERE id=:userId", { userId, reason }, t)
      return { userId: Number(userId), status: 'LOCKED' }
    })
  }

  async unlockUser(userId) {
    const [, metadata] = await exec("UPDATE users SET TrangThai='ACTIVE',LyDoKhoa=NULL,NgayKhoa=NULL,updated_at=NOW() WHERE id=:userId AND deleted_at IS NULL", { userId })
    if (!metadata?.affectedRows) throw bad('Không tìm thấy tài khoản', 404)
    return { userId: Number(userId), status: 'ACTIVE', organizerRoleRestored: false }
  }

  async cancelTripInTransaction(trip, adminId, reason, t) {
    await exec('UPDATE ChuyenDi SET LyDoHuy=:reason WHERE id=:tripId', { tripId: trip.id, reason }, t)
    await exec("UPDATE YeuCauThamGia SET TrangThai='CANCELLED',NgayPhanHoi=NOW() WHERE chuyen_di_id=:tripId AND TrangThai='PENDING'", { tripId: trip.id }, t)
    await setTripStatus(trip.id, 'CANCELLED', reason, adminId, t)
    const members = await select("SELECT user_id FROM ThanhVienChuyenDi WHERE chuyen_di_id=:tripId AND TrangThai='ACTIVE'", { tripId: trip.id }, t)
    for (const member of members) await notify(member.user_id, 'Chuyến đi đã bị hủy', reason, 'TRIP', trip.id, `/trips/${trip.id}`, t)
  }

  async createReport(userId, body) {
    const type = body.LoaiDoiTuong || body.loaiDoiTuong
    const targetId = body.MaDoiTuong || body.maDoiTuong
    const reason = body.LyDo || body.lyDo
    const targetTables = { USER: 'users', POST: 'BaiViet', TRIP: 'ChuyenDi', COMMENT: 'BinhLuan' }
    const table = targetTables[type]
    if (!table) throw bad('Loại đối tượng báo cáo không hợp lệ')
    const target = await one(`SELECT id FROM \`${table}\` WHERE id=:targetId`, { targetId })
    if (!target) throw bad('Đối tượng báo cáo không tồn tại', 404)
    if (type === 'USER' && Number(target.id) === Number(userId)) throw bad('Không thể tự báo cáo tài khoản của mình')
    if (!reason?.trim()) throw bad('Cần nhập lý do báo cáo')
    await exec("INSERT INTO BaoCao(nguoi_gui_id,MaDoiTuong,LoaiDoiTuong,LyDo,TrangThai,created_at,updated_at) VALUES (:userId,:targetId,:type,:reason,'PENDING',NOW(),NOW())",
      { userId, targetId, type, reason })
    return one('SELECT LAST_INSERT_ID() AS id')
  }

  async moderateComment(id, adminId, action) {
    if (!['HIDE','DELETE'].includes(action)) throw bad('Hành động bình luận không hợp lệ')
    const comment = await one('SELECT id FROM BinhLuan WHERE id=:id', { id })
    if (!comment) throw bad('Không tìm thấy bình luận', 404)
    await exec("UPDATE BinhLuan SET TrangThai=:status,deleted_at=CASE WHEN :status='DELETED' THEN NOW() ELSE deleted_at END,updated_at=NOW() WHERE id=:id",
      { id, status: action === 'DELETE' ? 'DELETED' : 'HIDDEN' })
    return { id: Number(id), action, processedBy: adminId }
  }

  async hideTrip(tripId, adminId, reason) {
    if (!reason?.trim()) throw bad('Cần nhập lý do kiểm duyệt')
    return sequelize.transaction(async (t) => {
      const trip = await one('SELECT * FROM ChuyenDi WHERE id=:tripId FOR UPDATE', { tripId }, t)
      if (!trip) throw bad('Không tìm thấy chuyến đi', 404)
      if (!['DRAFT','OPEN','FULL','ONGOING'].includes(trip.TrangThai)) throw bad('Chỉ có thể ẩn chuyến đang hoạt động', 409)
      await exec("UPDATE ChuyenDi SET TrangThai='HIDDEN',TrangThaiTruocKhiAn=:previous,LyDoKiemDuyet=:reason WHERE id=:tripId",
        { tripId, previous: trip.TrangThai, reason }, t)
      await exec(`INSERT INTO LichSuTrangThaiChuyenDi(chuyen_di_id,TrangThaiCu,TrangThaiMoi,LyDo,user_id,created_at)
        VALUES (:tripId,:previous,'HIDDEN',:reason,:adminId,NOW())`, { tripId, previous: trip.TrangThai, reason, adminId }, t)
      return { tripId: Number(tripId), status: 'HIDDEN' }
    })
  }

  async restoreTrip(tripId, adminId) {
    return sequelize.transaction(async (t) => {
      const trip = await one('SELECT * FROM ChuyenDi WHERE id=:tripId FOR UPDATE', { tripId }, t)
      if (!trip || trip.TrangThai !== 'HIDDEN') throw bad('Không tìm thấy chuyến ẩn', 404)
      const previous = trip.TrangThaiTruocKhiAn
      if (!previous) throw bad('Chuyến ẩn thiếu trạng thái trước đó', 409)
      let next = previous
      if (new Date(trip.NgayKetThuc) <= new Date()) next = 'COMPLETED'
      else if (new Date(trip.NgayBatDau) <= new Date()) next = 'ONGOING'
      else if (previous === 'FULL') {
        const count = await one("SELECT COUNT(*) AS total FROM ThanhVienChuyenDi WHERE chuyen_di_id=:tripId AND TrangThai='ACTIVE'", { tripId }, t)
        next = Number(count.total) >= Number(trip.SoThanhVienToiDa) ? 'FULL' : 'OPEN'
      }
      await exec('UPDATE ChuyenDi SET TrangThai=:next,TrangThaiTruocKhiAn=NULL WHERE id=:tripId', { tripId, next }, t)
      await exec(`INSERT INTO LichSuTrangThaiChuyenDi(chuyen_di_id,TrangThaiCu,TrangThaiMoi,LyDo,user_id,created_at)
        VALUES (:tripId,'HIDDEN',:next,'Admin khôi phục chuyến',:adminId,NOW())`, { tripId, next, adminId }, t)
      return { tripId: Number(tripId), status: next }
    })
  }

  async profile(userId) {
    const profile = await one(`SELECT u.id,u.HoTen,u.AnhDaiDien,u.GioiThieu,h.SoChuyenToChuc,h.SoChuyenHoanThanh,
      h.SoChuyenHuy,h.SoChuyenThamGia,
      CASE WHEN h.SoChuyenHoanThanh+h.SoChuyenHuy=0 THEN NULL
        ELSE ROUND(h.SoChuyenHoanThanh/(h.SoChuyenHoanThanh+h.SoChuyenHuy)*100,1) END AS TiLeHoanThanh
      FROM HoSoTrekking h JOIN users u ON u.id=h.user_id WHERE u.id=:userId`, { userId })
    if (!profile) throw bad('Không tìm thấy hồ sơ', 404)
    return profile
  }

  async createRating(userId, locationId, score, comment) {
    if (!Number.isInteger(Number(score)) || score < 1 || score > 5) throw bad('Điểm đánh giá từ 1 đến 5')
    const trip = await one(`SELECT c.id FROM ThanhVienChuyenDi tv JOIN ChuyenDi c ON c.id=tv.chuyen_di_id
      WHERE tv.user_id=:userId AND tv.TrangThai='ACTIVE' AND c.dia_diem_id=:locationId AND c.TrangThai='COMPLETED'
      ORDER BY c.NgayKetThuc DESC LIMIT 1`, { userId, locationId })
    if (!trip) throw bad('Chỉ thành viên chuyến đã COMPLETED tại địa điểm này mới được đánh giá', 403)
    return sequelize.transaction(async (t) => {
      const old = await one(`SELECT id FROM DanhGia WHERE user_id=:userId AND dia_diem_id=:locationId AND deleted_at IS NULL`, { userId, locationId }, t)
      if (old) throw bad('Bạn đã có đánh giá đang hiển thị cho địa điểm này', 409)
      await exec(`INSERT INTO DanhGia(dia_diem_id,user_id,MaChuyenDi,DiemDanhGia,BinhLuan,TrangThai,created_at,updated_at)
        VALUES (:locationId,:userId,:tripId,:score,:comment,'VISIBLE',NOW(),NOW())`,
      { locationId, userId, tripId: trip.id, score, comment: comment || null }, t)
      return one('SELECT LAST_INSERT_ID() AS id', {}, t)
    })
  }

  async listComments(postId) {
    const post = await one("SELECT id FROM BaiViet WHERE id=:postId AND TrangThai='VISIBLE' AND deleted_at IS NULL", { postId })
    if (!post) throw bad('Không tìm thấy bài viết công khai', 404)
    return select(`SELECT c.id,c.baiviet_id,c.user_id,c.NoiDung,c.created_at,u.HoTen,u.AnhDaiDien
      FROM BinhLuan c JOIN users u ON u.id=c.user_id WHERE c.baiviet_id=:postId AND c.TrangThai='VISIBLE'
      ORDER BY c.created_at`, { postId })
  }

  async addComment(postId, userId, content) {
    if (!content?.trim() || content.length > 1000) throw bad('Bình luận phải từ 1 đến 1000 ký tự')
    const post = await one("SELECT id,tac_gia_id FROM BaiViet WHERE id=:postId AND TrangThai='VISIBLE' AND deleted_at IS NULL", { postId })
    if (!post) throw bad('Bài viết không nhận bình luận', 409)
    await exec("INSERT INTO BinhLuan(baiviet_id,user_id,NoiDung,TrangThai,created_at,updated_at) VALUES (:postId,:userId,:content,'VISIBLE',NOW(),NOW())", { postId, userId, content })
    const result = await one('SELECT LAST_INSERT_ID() AS id')
    if (post.tac_gia_id !== userId) await notify(post.tac_gia_id, 'Bình luận mới', 'Bài viết của bạn có bình luận mới.', 'COMMENT', result.id, `/community/posts/${postId}`)
    return result
  }

  async editComment(id, user, content, remove = false) {
    const comment = await one('SELECT * FROM BinhLuan WHERE id=:id', { id })
    if (!comment) throw bad('Không tìm thấy bình luận', 404)
    if (comment.user_id !== user.id && user.role !== 'ADMIN') throw bad('Không có quyền sửa bình luận này', 403)
    await exec(remove ? "UPDATE BinhLuan SET TrangThai='DELETED',deleted_at=NOW(),updated_at=NOW() WHERE id=:id" :
      "UPDATE BinhLuan SET NoiDung=:content,updated_at=NOW() WHERE id=:id AND user_id=:userId",
    { id, content, userId: user.id })
    return { id: Number(id), deleted: remove }
  }

  async postTripBoard(tripId, userId, content, parentId, pin = false) {
    if (!content?.trim() || content.length > 1000) throw bad('Nội dung phải từ 1 đến 1000 ký tự')
    return sequelize.transaction(async (t) => {
      const trip = await one('SELECT * FROM ChuyenDi WHERE id=:tripId FOR UPDATE', { tripId }, t)
      if (!trip) throw bad('Không tìm thấy chuyến đi', 404)
      const member = await one("SELECT VaiTroChuyenDi FROM ThanhVienChuyenDi WHERE chuyen_di_id=:tripId AND user_id=:userId AND TrangThai='ACTIVE'", { tripId, userId }, t)
      if (!member) throw bad('Chỉ thành viên ACTIVE mới xem hoặc phản hồi bảng tin', 403)
      if (['COMPLETED','CANCELLED'].includes(trip.TrangThai)) throw bad('Bảng tin chuyến đã chuyển sang chỉ đọc', 409)
      if (parentId && pin) throw bad('Chỉ thông báo gốc mới được ghim')
      if (!parentId && member.VaiTroChuyenDi !== 'ORGANIZER') throw bad('Chỉ Organizer được đăng thông báo gốc', 403)
      if (parentId) {
        const parent = await one('SELECT id FROM BangTinChuyenDi WHERE id=:parentId AND chuyen_di_id=:tripId AND MaBangTinCha IS NULL', { parentId, tripId }, t)
        if (!parent) throw bad('Thông báo gốc không tồn tại trong chuyến', 404)
      }
      await exec(`INSERT INTO BangTinChuyenDi(chuyen_di_id,user_id,MaBangTinCha,NoiDung,LaGhim,created_at,updated_at)
        VALUES (:tripId,:userId,:parentId,:content,:pin,NOW(),NOW())`, { tripId, userId, parentId: parentId || null, content, pin: Boolean(pin) }, t)
      const result = await one('SELECT LAST_INSERT_ID() AS id', {}, t)
      if (!parentId) {
        const members = await select("SELECT user_id FROM ThanhVienChuyenDi WHERE chuyen_di_id=:tripId AND TrangThai='ACTIVE' AND user_id<>:userId", { tripId, userId }, t)
        for (const m of members) await notify(m.user_id, 'Thông báo chuyến đi', content, 'TRIP', tripId, `/workspace/${tripId}`, t)
      }
      return result
    })
  }

  async getTripBoard(tripId, userId) {
    const member = await one("SELECT id FROM ThanhVienChuyenDi WHERE chuyen_di_id=:tripId AND user_id=:userId AND TrangThai='ACTIVE'", { tripId, userId })
    if (!member) throw bad('Chỉ thành viên ACTIVE mới xem bảng tin', 403)
    return select('SELECT * FROM BangTinChuyenDi WHERE chuyen_di_id=:tripId ORDER BY LaGhim DESC,created_at ASC', { tripId })
  }

  async changePassword(userId, oldPassword, newPassword) {
    if (typeof oldPassword !== 'string' || typeof newPassword !== 'string' || newPassword.length < 8) {
      throw bad('Mật khẩu mới tối thiểu 8 ký tự')
    }
    const user = await one('SELECT id,password FROM users WHERE id=:userId AND deleted_at IS NULL', { userId })
    if (!user || !(await bcrypt.compare(oldPassword, user.password))) throw bad('Mật khẩu cũ không đúng', 400)
    await exec('UPDATE users SET password=:hash,updated_at=NOW() WHERE id=:userId', { userId, hash: await bcrypt.hash(newPassword, 10) })
    return { changed: true }
  }

  async updateProfile(userId, body) {
    const fields = ['HoTen','SoDienThoai','AnhDaiDien','GioiThieu']
    const selected = Object.fromEntries(Object.entries(body).filter(([key]) => fields.includes(key)))
    const keys = Object.keys(selected)
    if (!keys.length) throw bad('Không có trường hồ sơ hợp lệ')
    const assignments = keys.map((key) => `\`${key}\`=:${key}`).join(', ')
    await exec(`UPDATE users SET ${assignments},updated_at=NOW() WHERE id=:userId AND deleted_at IS NULL`, { ...selected, userId })
    return one('SELECT id,HoTen,Email,SoDienThoai,AnhDaiDien,GioiThieu FROM users WHERE id=:userId', { userId })
  }

  async resolveReport(reportId, adminId, body) {
    if (!body.KetLuan?.trim() || !['NONE','WARN','HIDE','DELETE','LOCK_USER'].includes(body.HanhDongXuLy)) throw bad('Cần kết luận và hành động xử lý hợp lệ')
    const report = await one('SELECT * FROM BaoCao WHERE id=:reportId', { reportId })
    if (!report) throw bad('Không tìm thấy báo cáo', 404)
    if (!['PENDING','REVIEWING'].includes(report.TrangThai)) throw bad('Báo cáo đã được xử lý', 409)
    if (body.HanhDongXuLy === 'LOCK_USER') {
      if (report.LoaiDoiTuong !== 'USER') throw bad('LOCK_USER chỉ áp dụng cho báo cáo USER')
      await this.lockUser(report.MaDoiTuong, adminId, body.KetLuan)
    } else if (body.HanhDongXuLy === 'HIDE') {
      if (report.LoaiDoiTuong === 'POST') await exec("UPDATE BaiViet SET TrangThai='HIDDEN',updated_at=NOW() WHERE id=:id", { id: report.MaDoiTuong })
      else if (report.LoaiDoiTuong === 'COMMENT') await this.moderateComment(report.MaDoiTuong, adminId, 'HIDE')
      else if (report.LoaiDoiTuong === 'TRIP') await this.hideTrip(report.MaDoiTuong, adminId, body.KetLuan)
      else throw bad('Không thể ẩn đối tượng USER')
    } else if (body.HanhDongXuLy === 'DELETE') {
      if (report.LoaiDoiTuong === 'POST') await exec("UPDATE BaiViet SET TrangThai='DELETED',deleted_at=NOW(),updated_at=NOW() WHERE id=:id", { id: report.MaDoiTuong })
      else if (report.LoaiDoiTuong === 'COMMENT') await this.moderateComment(report.MaDoiTuong, adminId, 'DELETE')
      else if (report.LoaiDoiTuong === 'TRIP') await this.cancelTrip(report.MaDoiTuong, adminId, body.KetLuan, true)
      else if (report.LoaiDoiTuong === 'USER') await exec('UPDATE users SET deleted_at=NOW(),updated_at=NOW() WHERE id=:id', { id: report.MaDoiTuong })
    } else if (body.HanhDongXuLy === 'WARN' && report.LoaiDoiTuong === 'USER') {
      await notify(report.MaDoiTuong, 'Cảnh báo từ quản trị viên', body.KetLuan, 'USER', report.MaDoiTuong, '/profile')
    }
    await exec(`UPDATE BaoCao SET TrangThai='RESOLVED',KetLuan=:conclusion,HanhDongXuLy=:action,
      MaNguoiXuLy=:adminId,NgayXuLy=NOW(),updated_at=NOW() WHERE id=:reportId`,
    { reportId, conclusion: body.KetLuan, action: body.HanhDongXuLy, adminId })
    return { reportId: Number(reportId), status: 'RESOLVED' }
  }

  async adminStats() {
    const [users, trips, monthlyTrips, reports, topLocations] = await Promise.all([
      select('SELECT TrangThai,COUNT(*) AS total FROM users WHERE deleted_at IS NULL GROUP BY TrangThai'),
      select('SELECT TrangThai,COUNT(*) AS total FROM ChuyenDi GROUP BY TrangThai'),
      select("SELECT DATE_FORMAT(created_at,'%Y-%m') AS month,COUNT(*) AS total FROM ChuyenDi WHERE created_at >= DATE_SUB(CURDATE(),INTERVAL 12 MONTH) GROUP BY month ORDER BY month"),
      one("SELECT COUNT(*) AS total FROM BaoCao WHERE TrangThai='PENDING'"),
      select('SELECT d.id,d.TenDiaDiem,COUNT(c.id) AS soChuyen FROM DiaDiem d LEFT JOIN ChuyenDi c ON c.dia_diem_id=d.id GROUP BY d.id,d.TenDiaDiem ORDER BY soChuyen DESC LIMIT 10'),
    ])
    return { users, trips, monthlyTrips, pendingReports: Number(reports.total), topLocations }
  }
}

export const supplementalService = new SupplementalService()
