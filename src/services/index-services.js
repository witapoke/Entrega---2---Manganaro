import CartRepository from '../repository/cart-repository.js'
import TicketRepository from '../repository/ticket-repository.js'
import ProductRepository from '../repository/product-repository.js'
import UserRepository from '../repository/user-repository.js'
import { productsDao } from '../dao/products-dao.js'
import { ticketDao } from '../dao/ticket-dao.js'
import { cartDao } from '../dao/cart-dao.js'
import { userDao } from '../dao/user-dao.js'

export const cartServices = new CartRepository(cartDao)
export const ticketServices = new TicketRepository(ticketDao)
export const userServices = new UserRepository(userDao)
export const productServices = new ProductRepository(productsDao)
