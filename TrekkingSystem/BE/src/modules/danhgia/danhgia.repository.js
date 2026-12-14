import { Op } from 'sequelize'
import Danhgia from './danhgia.model.js'

export class DanhgiaRepository {
  async findAll({ limit, offset, sort, order, search }) {
    const where = {}

    const sortField = sort || 'id'
    const { count, rows } = await Danhgia.findAndCountAll({
      where,
      limit,
      offset,
      order: [[sortField, order || 'DESC']],
    })

    return { total: count, data: rows }
  }

  async findById(id) {
    return Danhgia.findByPk(id)
  }

  async create(data) {
    return Danhgia.create(data)
  }

  async update(id, data) {
    const [affectedRows] = await Danhgia.update(data, { where: { id } })
    if (affectedRows === 0) return null
    return this.findById(id)
  }

  async delete(id) {
    return Danhgia.destroy({ where: { id } })
  }

}
