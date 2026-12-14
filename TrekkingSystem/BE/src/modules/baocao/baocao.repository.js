import { Op } from 'sequelize'
import Baocao from './baocao.model.js'

export class BaocaoRepository {
  async findAll({ limit, offset, sort, order, search }) {
    const where = {}

    const sortField = sort || 'id'
    const { count, rows } = await Baocao.findAndCountAll({
      where,
      limit,
      offset,
      order: [[sortField, order || 'DESC']],
    })

    return { total: count, data: rows }
  }

  async findById(id) {
    return Baocao.findByPk(id)
  }

  async create(data) {
    return Baocao.create(data)
  }

  async update(id, data) {
    const [affectedRows] = await Baocao.update(data, { where: { id } })
    if (affectedRows === 0) return null
    return this.findById(id)
  }

  async delete(id) {
    return Baocao.destroy({ where: { id } })
  }

}
