import mongoose from 'mongoose'

const userSchema = mongoose.Schema({
  first_name: {
    type: String,
    required: true,
  },
  last_name: {
    type: String,
    required: true,
  },
  email: {
    type: String,
    unique: true,
    required: true,
    lowercase: true,
  },
  age: {
    type: Number,
    required: true,
  },
  cart: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Cart',
  },
  password: {
    type: String,
    required: true,
  },
  role: { type: String, default: 'usuario' },
  // resetPasswordToken: { type: String },
  // resetPasswordExpires: { type: Date },
})

const UserModel = mongoose.model('usuarios', userSchema)

export default UserModel
