import mongoose from 'mongoose'

const cartSchema = new mongoose.Schema({
  products: [
    {
      productInfo: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'products',
        required: true,
      },
      quantity: {
        type: Number,
        required: true,
        default: 1,
      },
      _id: false,
    },
  ],
})

const Cart = mongoose.model('Cart', cartSchema)

export default Cart
