import { Op } from 'sequelize'
import Vatdung from './vatdung.model.js'

export class VatdungRepository {
  async findAll({ limit, offset, sort, order, search }) {
    const where = {}

    const sortField = sort || 'id'
    const { count, rows } = await Vatdung.findAndCountAll({
      where,
      limit,
      offset,
      order: [[sortField, order || 'DESC']],
    })

    return { total: count, data: rows }
  }

  async findById(id) {
    return Vatdung.findByPk(id)
  }

  async create(data) {
    return Vatdung.create(data)
  }

  async update(id, data) {
    const [affectedRows] = await Vatdung.update(data, { where: { id } })
    if (affectedRows === 0) return null
    return this.findById(id)
  }

  async delete(id) {
    return Vatdung.destroy({ where: { id } })
  }

}
