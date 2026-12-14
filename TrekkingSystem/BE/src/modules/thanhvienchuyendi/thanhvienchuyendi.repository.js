import { Op } from 'sequelize'
import Thanhvienchuyendi from './thanhvienchuyendi.model.js'

export class ThanhvienchuyendiRepository {
  async findAll({ limit, offset, sort, order, search }) {
    const where = {}

    const sortField = sort || 'id'
    const { count, rows } = await Thanhvienchuyendi.findAndCountAll({
      where,
      limit,
      offset,
      order: [[sortField, order || 'DESC']],
    })

    return { total: count, data: rows }
  }

  async findById(id) {
    return Thanhvienchuyendi.findByPk(id)
  }

  async create(data) {
    return Thanhvienchuyendi.create(data)
  }

  async update(id, data) {
    const [affectedRows] = await Thanhvienchuyendi.update(data, { where: { id } })
    if (affectedRows === 0) return null
    return this.findById(id)
  }

  async delete(id) {
    return Thanhvienchuyendi.destroy({ where: { id } })
  }

}
