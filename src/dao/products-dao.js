import ProductsModel from '../dao/models/productsModel.js'
import MongoDao from './mongo-dao.js'

class ProductsDao extends MongoDao {
  constructor(model) {
    super(model)
  }
}

export const productsDao = new ProductsDao(ProductsModel)
