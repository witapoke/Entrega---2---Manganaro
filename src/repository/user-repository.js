import BaseRepository from '../repository/base-repository.js'
import jwt from 'jsonwebtoken'
import { isValidPassword, createHash } from '../utils/hashPassword.js'

export default class UserRepository extends BaseRepository {
  constructor(dao) {
    super(dao)
  }

  getByEmail = async (email) => {
    try {
      return await this.dao.getUserByEmail(email)
    } catch (error) {
      throw new Error(error.message)
    }
  }

  getById = async (id) => {
    try {
      return await this.dao.getBy({ _id: id })
    } catch (error) {
      throw error
    }
  }

  async generateResetToken(email) {
    const user = await this.dao.getUserByEmail(email)
    if (!user) throw new Error('Usuario no encontrado')

    const token = jwt.sign({ email: user.email }, 'firmasecretajwt', {
      expiresIn: '1h',
    })

    return token
  }

  async resetPassword(token, newPassword) {
    try {
      const decoded = jwt.verify(token, 'firmasecretajwt')
      const email = decoded.email

      const user = await this.dao.getUserByEmail(email)
      if (!user) throw new Error('Usuario no encontrado')

      if (isValidPassword(user, newPassword)) {
        throw new Error('No puedes usar la misma contraseña que ya tienes')
      }

      const hashedPassword = createHash(newPassword)
      await this.dao.update(user._id, { password: hashedPassword })
    } catch (error) {
      if (error.name === 'TokenExpiredError') {
        throw new Error(
          'El enlace de recuperación ha expirado. Por favor, solicita uno nuevo.'
        )
      }
      if (error.name === 'JsonWebTokenError') {
        throw new Error('El enlace de recuperación es inválido.')
      }
      throw error
    }
  }
}
