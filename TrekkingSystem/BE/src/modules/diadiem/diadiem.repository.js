import { Op } from 'sequelize'
import Diadiem from './diadiem.model.js'

export class DiadiemRepository {
  async findAll({ limit, offset, sort, order, search }) {
    const where = {}

    const sortField = sort || 'id'
    const { count, rows } = await Diadiem.findAndCountAll({
      where,
      limit,
      offset,
      order: [[sortField, order || 'DESC']],
    })

    return { total: count, data: rows }
  }

  async findById(id) {
    return Diadiem.findByPk(id)
  }

  async create(data) {
    return Diadiem.create(data)
  }

  async update(id, data) {
    const [affectedRows] = await Diadiem.update(data, { where: { id } })
    if (affectedRows === 0) return null
    return this.findById(id)
  }

  async delete(id) {
    return Diadiem.destroy({ where: { id } })
  }

}
