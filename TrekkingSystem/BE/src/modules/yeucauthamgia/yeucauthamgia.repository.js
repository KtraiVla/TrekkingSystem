import { Op } from 'sequelize'
import Yeucauthamgia from './yeucauthamgia.model.js'

export class YeucauthamgiaRepository {
  async findAll({ limit, offset, sort, order, search }) {
    const where = {}

    const sortField = sort || 'id'
    const { count, rows } = await Yeucauthamgia.findAndCountAll({
      where,
      limit,
      offset,
      order: [[sortField, order || 'DESC']],
    })

    return { total: count, data: rows }
  }

  async findById(id) {
    return Yeucauthamgia.findByPk(id)
  }

  async create(data) {
    return Yeucauthamgia.create(data)
  }

  async update(id, data) {
    const [affectedRows] = await Yeucauthamgia.update(data, { where: { id } })
    if (affectedRows === 0) return null
    return this.findById(id)
  }

  async delete(id) {
    return Yeucauthamgia.destroy({ where: { id } })
  }

}
