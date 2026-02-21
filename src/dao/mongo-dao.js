export default class MongoDao {
  constructor(model) {
    this.model = model
  }

  create = async (body) => {
    try {
      return await this.model.create(body)
    } catch (error) {
      throw new Error(error)
    }
  }

  getAll = async () => {
    try {
      return await this.model.find({})
    } catch (error) {
      throw new Error(error)
    }
  }

  getBy = async (params) => {
    try {
      return await this.model.findOne(params)
    } catch (error) {
      throw new Error(error)
    }
  }

  update = async (id, body) => {
    try {
      return await this.model.findByIdAndUpdate(
        id,
        { $set: body },
        { new: true },
      )
    } catch (error) {
      throw new Error(error)
    }
  }

  delete = async (id) => {
    try {
      return await this.model.findByIdAndDelete(id)
    } catch (error) {
      throw new Error(error)
    }
  }
}
