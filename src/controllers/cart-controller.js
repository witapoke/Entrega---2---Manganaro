import { cartServices } from '../services/index-services.js'

export const createCart = async (req, res) => {
  try {
    const newCart = await cartServices.create()
    res.status(201).json({ status: 'success', data: newCart })
  } catch (error) {
    res.status(500).json({ status: 'error', message: error.message })
  }
}

export const getCartById = async (req, res) => {
  try {
    const { cid } = req.params
    const cart = await cartServices.getCartById(cid)

    if (!cart) {
      return res
        .status(404)
        .json({ status: 'error', message: 'Cart not found' })
    }

    const plainCart = cart.toObject ? cart.toObject() : cart

    res.json({ status: 'success', data: plainCart })
  } catch (error) {
    res.status(500).json({ status: 'error', message: error.message })
  }
}

export const addProductToCart = async (req, res) => {
  try {
    const { cid, pid } = req.params
    const updatedCart = await cartServices.addProduct(cid, pid)
    res.json({ status: 'success', data: updatedCart })
  } catch (error) {
    res.status(400).json({ status: 'error', message: error.message })
  }
}

export const removeProductFromCart = async (req, res) => {
  try {
    const { cid, pid } = req.params
    const updatedCart = await cartServices.removeProduct(cid, pid)
    res.json({ status: 'success', data: updatedCart })
  } catch (error) {
    res.status(400).json({ status: 'error', message: error.message })
  }
}

export const updateProductQty = async (req, res) => {
  try {
    const { cid, pid } = req.params
    const { quantity } = req.body
    const updatedCart = await cartServices.updateProductQty(cid, pid, quantity)
    res.json({ status: 'success', data: updatedCart })
  } catch (error) {
    res.status(400).json({ status: 'error', message: error.message })
  }
}

export const removeAllProducts = async (req, res) => {
  try {
    const { cid } = req.params
    const updatedCart = await cartServices.removeAllProducts(cid)
    res.json({ status: 'success', data: updatedCart })
  } catch (error) {
    res.status(400).json({ status: 'error', message: error.message })
  }
}

export const finishPurchase = async (req, res) => {
  try {
    const { cid } = req.params

    const email = req.user.email

    const result = await cartServices.purchase(cid, email)

    if (result.ticket) {
      res.status(200).json({ status: 'success', data: result })
    } else {
      res.status(400).json({
        status: 'error',
        message: 'No se pudo procesar ningún producto (sin stock)',
        data: result,
      })
    }
  } catch (error) {
    res.status(500).json({ status: 'error', message: error.message })
  }
}
