import { Op } from 'sequelize'
import Thongbao from './thongbao.model.js'

export class ThongbaoRepository {
  async findAll({ limit, offset, sort, order, search }) {
    const where = {}

    const sortField = sort || 'id'
    const { count, rows } = await Thongbao.findAndCountAll({
      where,
      limit,
      offset,
      order: [[sortField, order || 'DESC']],
    })

    return { total: count, data: rows }
  }

  async findById(id) {
    return Thongbao.findByPk(id)
  }

  async create(data) {
    return Thongbao.create(data)
  }

  async update(id, data) {
    const [affectedRows] = await Thongbao.update(data, { where: { id } })
    if (affectedRows === 0) return null
    return this.findById(id)
  }

  async delete(id) {
    return Thongbao.destroy({ where: { id } })
  }

}
