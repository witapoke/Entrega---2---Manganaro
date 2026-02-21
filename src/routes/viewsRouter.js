import {
  authorization,
  passportAuth,
  publicRoute,
} from '../middlewares/auth.js'
import { Router } from 'express'
import { productServices, cartServices } from '../services/index-services.js'

const viewsRouter = Router()

viewsRouter.get('/', publicRoute, (req, res) => {
  res.render('register')
})

viewsRouter.get('/login', publicRoute, (req, res) => {
  const errorMessage = req.query.error || null
  res.render('login', { error: errorMessage })
})

viewsRouter.get('/profile', passportAuth('current'), (req, res) => {
  res.render('profile', { user: req.user })
})

viewsRouter.get(
  '/admin-dashboard',
  passportAuth('current'),
  authorization(['admin']),
  async (req, res) => {
    try {
      const products = await productServices.getAll()
      res.render('admin-dashboard', {
        user: req.user,
        products: products,
      })
    } catch (error) {
      res.render('error', { message: 'Error al cargar productos' })
    }
  }
)

viewsRouter.get(
  '/products',
  passportAuth('current'),
  authorization(['user', 'admin']),
  async (req, res) => {
    try {
      const products = await productServices.getAll()
      const plainProducts = products.map((p) => (p.toObject ? p.toObject() : p))

      res.render('products', {
        user: req.user,
        products: plainProducts,
      })
    } catch (error) {
      res.render('error', { message: 'Error al cargar el catálogo' })
    }
  }
)

viewsRouter.get(
  '/cart/:cid',
  passportAuth('current'),
  authorization(['user', 'admin']),
  async (req, res) => {
    try {
      const { cid } = req.params

      const cart = await cartServices.getCartById(cid)

      const plainCart = cart.toObject ? cart.toObject() : cart

      const total = plainCart.products.reduce((acc, item) => {
        return acc + item.productInfo.precio * item.quantity
      }, 0)

      res.render('cart', {
        user: req.user,
        cart: plainCart,
        total: total.toFixed(2),
      })
    } catch (error) {
      res.render('error', { message: 'Error al cargar el carrito' })
    }
  }
)

viewsRouter.get('/forgot-password', passportAuth('current'), (req, res) => {
  res.render('forgot-password')
})

viewsRouter.get(
  '/reset-password/:token',
  passportAuth('current'),
  (req, res) => {
    const { token } = req.params
    res.render('reset-password', { token })
  }
)

export default viewsRouter
