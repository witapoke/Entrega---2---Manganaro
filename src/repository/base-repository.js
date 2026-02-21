export default class BaseRepository {
  constructor(dao) {
    this.dao = dao
  }

  getAll = async () => {
    try {
      return await this.dao.getAll()
    } catch (error) {
      throw new Error(error)
    }
  }

  getById = async (id) => {
    try {
      return await this.dao.getBy({ _id: id })
    } catch (error) {
      throw new Error(error)
    }
  }

  create = async (data) => {
    try {
      return await this.dao.create(data)
    } catch (error) {
      throw error
    }
  }

  update = async (id, data) => {
    try {
      return await this.dao.update(id, data)
    } catch (error) {
      throw new Error(error)
    }
  }

  delete = async (id) => {
    try {
      return await this.dao.delete(id)
    } catch (error) {
      throw new Error(error)
    }
  }
}
