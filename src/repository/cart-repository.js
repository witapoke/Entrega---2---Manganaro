import BaseRepository from './base-repository.js'
import { productsDao } from '../dao/products-dao.js'
import { ticketServices } from '../services/index-services.js'

export default class CartRepository extends BaseRepository {
  constructor(dao) {
    super(dao)
  }

  getCartById = async (id) => {
    return await this.dao.getCartById({ _id: id })
  }

  updateCartProducts = async (cartId, products) => {
    return await this.dao.updateCartProducts(cartId, products)
  }

  addProduct = async (cartId, productId) => {
    const cart = await this.dao.getBy({ _id: cartId })
    if (!cart) throw new Error('Cart not found')

    const productIndex = cart.products.findIndex(
      (p) => p.productInfo.toString() === productId
    )

    if (productIndex !== -1) {
      cart.products[productIndex].quantity += 1
    } else {
      cart.products.push({ productInfo: productId, quantity: 1 })
    }

    return await this.dao.updateCartProducts(cartId, cart.products)
  }

  removeProduct = async (cartId, productId) => {
    const cart = await this.dao.getBy({ _id: cartId })
    if (!cart) throw new Error('Cart not found')

    const productIndex = cart.products.findIndex(
      (p) => p.productInfo.toString() === productId
    )

    if (productIndex !== -1) {
      if (cart.products[productIndex].quantity > 1) {
        cart.products[productIndex].quantity -= 1
      } else {
        cart.products.splice(productIndex, 1)
      }
    } else {
      throw new Error('Product not found in cart')
    }

    return await this.dao.updateCartProducts(cartId, cart.products)
  }

  updateProductQty = async (cartId, productId, quantity) => {
    const cart = await this.dao.getBy({ _id: cartId })
    if (!cart) throw new Error('Cart not found')

    const productIndex = cart.products.findIndex(
      (p) => p.productInfo.toString() === productId
    )

    if (productIndex !== -1) {
      cart.products[productIndex].quantity = quantity
    } else {
      throw new Error('Product not found in cart')
    }

    return await this.dao.updateCartProducts(cartId, cart.products)
  }

  removeAllProducts = async (cartId) => {
    const result = await this.dao.updateCartProducts(cartId, [])

    if (!result) throw new Error('Cart not found or could not be cleared')

    return result
  }

  purchase = async (cartId, userEmail) => {
    const cart = await this.dao.getCartById(cartId)
    if (!cart) throw new Error('Cart not found')

    const outOfStock = []
    let totalAmount = 0

    for (const item of cart.products) {
      const product = item.productInfo

      if (product.stock >= item.quantity) {
        const newStock = product.stock - item.quantity
        await productsDao.update(product._id, { stock: newStock })

        totalAmount += product.precio * item.quantity
      } else {
        outOfStock.push(item)
      }
    }

    let ticket = null
    if (totalAmount > 0) {
      ticket = await ticketServices.create({
        code: Math.random().toString(36).substring(2, 9).toUpperCase(),
        amount: totalAmount,
        purchaser: userEmail,
        purchase_datetime: new Date(),
      })
    }

    await this.dao.updateCartProducts(cartId, outOfStock)

    return { ticket, notProcessed: outOfStock.map((p) => p.productInfo._id) }
  }
}
