import { Op } from 'sequelize'
import Chiphi from './chiphi.model.js'

export class ChiphiRepository {
  async findAll({ limit, offset, sort, order, search }) {
    const where = {}

    const sortField = sort || 'id'
    const { count, rows } = await Chiphi.findAndCountAll({
      where,
      limit,
      offset,
      order: [[sortField, order || 'DESC']],
    })

    return { total: count, data: rows }
  }

  async findById(id) {
    return Chiphi.findByPk(id)
  }

  async create(data) {
    return Chiphi.create(data)
  }

  async update(id, data) {
    const [affectedRows] = await Chiphi.update(data, { where: { id } })
    if (affectedRows === 0) return null
    return this.findById(id)
  }

  async delete(id) {
    return Chiphi.destroy({ where: { id } })
  }

}
