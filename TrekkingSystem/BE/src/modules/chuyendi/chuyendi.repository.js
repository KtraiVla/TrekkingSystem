import { Op } from 'sequelize'
import Chuyendi from './chuyendi.model.js'

export class ChuyendiRepository {
  async findAll({ limit, offset, sort, order, search }) {
    const where = {}

    const sortField = sort || 'id'
    const { count, rows } = await Chuyendi.findAndCountAll({
      where,
      limit,
      offset,
      order: [[sortField, order || 'DESC']],
    })

    return { total: count, data: rows }
  }

  async findById(id) {
    return Chuyendi.findByPk(id)
  }

  async create(data) {
    return Chuyendi.create(data)
  }

  async update(id, data) {
    const [affectedRows] = await Chuyendi.update(data, { where: { id } })
    if (affectedRows === 0) return null
    return this.findById(id)
  }

  async delete(id) {
    return Chuyendi.destroy({ where: { id } })
  }

}
