import { Op } from 'sequelize'
import Users from './users.model.js'

export class UsersRepository {
  async findAll({ limit, offset, sort, order, search }) {
    const where = search ? { [Op.or]: [
      { HoTen: { [Op.like]: `%${search}%` } },
      { Email: { [Op.like]: `%${search}%` } },
    ] } : {}

    const sortable = ['id', 'HoTen', 'Email', 'createdAt']
    const sortField = sortable.includes(sort) ? sort : 'id'
    const { count, rows } = await Users.findAndCountAll({
      where,
      limit,
      offset,
      order: [[sortField, ['ASC', 'DESC'].includes(String(order).toUpperCase()) ? String(order).toUpperCase() : 'DESC']],
      attributes: { exclude: ['password'] },
    })

    return { total: count, data: rows }
  }

  async findById(id) {
    return Users.findByPk(id)
  }

  async create(data) {
    return Users.create(data)
  }

  async update(id, data) {
    const [affectedRows] = await Users.update(data, { where: { id } })
    if (affectedRows === 0) return null
    return this.findById(id)
  }

  async delete(id) {
    return Users.destroy({ where: { id } })
  }

  async findByEmail(email, includePassword = false) {
    const model = includePassword ? Users.unscoped() : Users
    return model.findOne({ where: Users.sequelize.where(
      Users.sequelize.fn('LOWER', Users.sequelize.col('Email')), String(email).trim().toLowerCase()
    ) })
  }
}
