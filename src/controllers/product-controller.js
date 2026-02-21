import { productServices } from '../services/index-services.js'

export const getAllProducts = async (req, res) => {
  try {
    const products = await productServices.getAll()
    res.status(200).json(products)
  } catch (error) {
    res.status(500).json({ error: 'Error al obtener los productos' })
  }
}

export const getProductById = async (req, res) => {
  try {
    const { id } = req.params
    const product = await productServices.getById(id)
    if (!product) {
      return res.status(404).json({ message: 'Producto no encontrado' })
    }
    res.status(200).json(product)
  } catch (error) {
    res.status(500).json({ error: 'Error al obtener el producto' })
  }
}

export const createProduct = async (req, res) => {
  try {
    const productData = req.body

    if (
      !productData.nombre ||
      !productData.precio ||
      !productData.descripcion ||
      !productData.stock ||
      !productData.categoria ||
      !productData.codigo
    ) {
      return res
        .status(400)
        .json({ error: 'Todos los campos son obligatorios' })
    }
    const newProduct = await productServices.createProduct(productData)
    res.status(200).json(newProduct)
  } catch (error) {
    res.status(500).json({ error: 'Error al crear el producto' })
  }
}

export const updateProduct = async (req, res) => {
  try {
    const updatedProduct = await productServices.update(
      req.params.pid,
      req.body
    )
    if (!updatedProduct) {
      return res
        .status(404)
        .json({ message: 'Producto no encontrado para actualizar' })
    }
    res.status(200).json(updatedProduct)
  } catch (error) {
    res.status(400).json({ error: 'Error al actualizar el producto' })
  }
}

export const deleteProduct = async (req, res) => {
  try {
    const { pid } = req.params
    const deletedProduct = await productServices.delete(pid)
    if (!deletedProduct) {
      return res.status(404).json({ message: 'Producto no encontrado' })
    }
    res.status(200).json({ message: 'Producto eliminado correctamente' })
  } catch (error) {
    res.status(500).json({ error: 'Error al eliminar el producto' })
  }
}
