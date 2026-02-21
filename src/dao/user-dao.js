import MongoDao from '../dao/mongo-dao.js'
import UserModel from '../dao/models/userModel.js'
export default class UserDao extends MongoDao {
  constructor(model) {
    super(model)
  }

  async getUserByEmail(email) {
    return await this.model.findOne({ email }).populate('cart').lean()
  }

  getBy = async (params) => {
    return await this.model.findOne(params).lean()
  }
}

export const userDao = new UserDao(UserModel)
