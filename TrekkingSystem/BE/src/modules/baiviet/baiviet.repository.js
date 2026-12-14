import { Op } from 'sequelize'
import Baiviet from './baiviet.model.js'

export class BaivietRepository {
  async findAll({ limit, offset, sort, order, search }) {
    const where = {}

    const sortField = sort || 'id'
    const { count, rows } = await Baiviet.findAndCountAll({
      where,
      limit,
      offset,
      order: [[sortField, order || 'DESC']],
    })

    return { total: count, data: rows }
  }

  async findById(id) {
    return Baiviet.findByPk(id)
  }

  async create(data) {
    return Baiviet.create(data)
  }

  async update(id, data) {
    const [affectedRows] = await Baiviet.update(data, { where: { id } })
    if (affectedRows === 0) return null
    return this.findById(id)
  }

  async delete(id) {
    return Baiviet.destroy({ where: { id } })
  }

}
