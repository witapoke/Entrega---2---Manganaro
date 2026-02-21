import jwt from 'jsonwebtoken'
import UserDTO from '../dto/user-dto.js'

export const PRIVATE_KEY = process.env.PRIVATE_KEY

export const generateToken = (user) => {
  const userPayload = new UserDTO(user)
  return jwt.sign({ user: userPayload }, PRIVATE_KEY, { expiresIn: '24h' })
}
