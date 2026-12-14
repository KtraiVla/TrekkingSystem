import { Op } from 'sequelize'
import Danhmuc from './danhmuc.model.js'

export class DanhmucRepository {
  async findAll({ limit, offset, sort, order, search }) {
    const where = {}

    const sortField = sort || 'id'
    const { count, rows } = await Danhmuc.findAndCountAll({
      where,
      limit,
      offset,
      order: [[sortField, order || 'DESC']],
    })

    return { total: count, data: rows }
  }

  async findById(id) {
    return Danhmuc.findByPk(id)
  }

  async create(data) {
    return Danhmuc.create(data)
  }

  async update(id, data) {
    const [affectedRows] = await Danhmuc.update(data, { where: { id } })
    if (affectedRows === 0) return null
    return this.findById(id)
  }

  async delete(id) {
    return Danhmuc.destroy({ where: { id } })
  }

}
