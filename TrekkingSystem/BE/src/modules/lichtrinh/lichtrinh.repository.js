import { Op } from 'sequelize'
import Lichtrinh from './lichtrinh.model.js'

export class LichtrinhRepository {
  async findAll({ limit, offset, sort, order, search }) {
    const where = {}

    const sortField = sort || 'id'
    const { count, rows } = await Lichtrinh.findAndCountAll({
      where,
      limit,
      offset,
      order: [[sortField, order || 'DESC']],
    })

    return { total: count, data: rows }
  }

  async findById(id) {
    return Lichtrinh.findByPk(id)
  }

  async create(data) {
    return Lichtrinh.create(data)
  }

  async update(id, data) {
    const [affectedRows] = await Lichtrinh.update(data, { where: { id } })
    if (affectedRows === 0) return null
    return this.findById(id)
  }

  async delete(id) {
    return Lichtrinh.destroy({ where: { id } })
  }

}
