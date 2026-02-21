import { Router } from 'express'

import {
  getAllProducts,
  getProductById,
  createProduct,
  updateProduct,
  deleteProduct,
} from '../controllers/product-controller.js'
import { authorization, passportAuth } from '../middlewares/auth.js'

const productRouter = Router()

productRouter.get(
  '/',
  passportAuth('current'),
  authorization(['admin', 'usuario']),
  getAllProducts
)
productRouter.get(
  '/:pid',
  passportAuth('current'),
  authorization(['admin', 'usuario']),
  getProductById
)
productRouter.post(
  '/',
  passportAuth('current'),
  authorization(['admin']),
  createProduct
)
productRouter.put(
  '/:pid',
  passportAuth('current'),
  authorization(['admin']),
  updateProduct
)
productRouter.delete(
  '/:pid',
  passportAuth('current'),
  authorization(['admin']),
  deleteProduct
)

export default productRouter
