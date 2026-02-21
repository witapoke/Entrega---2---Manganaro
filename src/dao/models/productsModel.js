import mongoose from 'mongoose'

const productSchema = mongoose.Schema({
  nombre: {
    type: String,
    required: true,
  },
  descripcion: {
    type: String,
    required: true,
  },
  precio: {
    type: Number,
    required: true,
  },
  stock: {
    type: Number,
    required: true,
  },
  categoria: {
    type: String,
    required: true,
    index: true,
  },
  codigo: {
    type: String,
    required: true,
    unique: true,
  },
})

const ProductsModel = mongoose.model('products', productSchema)

export default ProductsModel
