import { Router } from 'express'
import {
  getCartById,
  addProductToCart,
  removeProductFromCart,
  updateProductQty,
  removeAllProducts,
  finishPurchase,
  createCart,
} from '../controllers/cart-controller.js'
import { passportAuth } from '../middlewares/auth.js'
import { authorization } from '../middlewares/auth.js'

const cartRouter = Router()

cartRouter.get('/:cid', getCartById)
cartRouter.post(
  '/:cid/product/:pid',
  passportAuth('current'),
  authorization(['user', 'admin']),
  addProductToCart
)
cartRouter.delete(
  '/:cid/product/:pid',
  passportAuth('current'),
  authorization(['user', 'admin']),
  removeProductFromCart
)
cartRouter.put(
  '/:cid/product/:pid',
  passportAuth('current'),
  authorization(['user', 'admin']),
  updateProductQty
)
cartRouter.delete(
  '/:cid',
  passportAuth('current'),
  authorization(['user', 'admin']),
  removeAllProducts
)
cartRouter.post(
  '/:cid/purchase',
  passportAuth('current'),
  authorization(['user', 'admin']),
  finishPurchase
)
cartRouter.post('/', createCart)

export default cartRouter
