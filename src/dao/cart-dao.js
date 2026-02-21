import MongoDao from './mongo-dao.js'
import CartModel from '../dao/models/cartModel.js'

class CartDao extends MongoDao {
  constructor(model) {
    super(model)
  }

  async getCartById(id) {
    return await this.model.findById(id).populate('products.productInfo').lean()
  }

  async updateCartProducts(cartId, products) {
    return await this.model.findByIdAndUpdate(
      cartId,
      { $set: { products: products } },
      { new: true }
    )
  }
}

export const cartDao = new CartDao(CartModel)
