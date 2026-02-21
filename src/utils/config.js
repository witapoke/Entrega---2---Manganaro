import passport from 'passport'
import passportLocal from 'passport-local'
import User from '../dao/models/userModel.js'
import Cart from '../dao/models/cartModel.js'
import { PRIVATE_KEY } from './generateToken.js'
import { createHash } from './hashPassword.js'
import { isValidPassword } from './hashPassword.js'
import { ExtractJwt, Strategy as JWTStrategy } from 'passport-jwt'
import { cartServices, userServices } from '../services/index-services.js'
import UserDTO from '../dto/user-dto.js'

const LocalStrategy = passportLocal.Strategy

const cookieExtractor = (req) => {
  let token = null
  if (req && req.signedCookies) {
    token = req.signedCookies['currentUser']
  }
  return token
}

const initializePassport = () => {
  passport.use(
    'register',
    new LocalStrategy(
      { passReqToCallback: true, usernameField: 'email' },
      async (req, username, password, done) => {
        const { first_name, last_name, email, age } = req.body

        try {
          let user = await userServices.getByEmail(email)

          if (user) {
            done(null, false, { message: 'El usuario ya existe' })
          }

          const newCart = await cartServices.create({ products: [] })

          const newUser = {
            first_name,
            last_name,
            email,
            age,
            password: createHash(password),
            cart: newCart._id,
          }

          let result = await userServices.create(newUser)
          const userPayload = new UserDTO(result)
          return done(null, userPayload)
        } catch (error) {
          return done(error)
        }
      }
    )
  )

  passport.use(
    'login',
    new LocalStrategy(
      { passReqToCallback: true, usernameField: 'email' },
      async (req, email, password, done) => {
        try {
          if (!email || !password) {
            return done(null, false, {
              message: 'Todos los campos son requeridos',
            })
          }

          const user = await userServices.getByEmail(email)

          if (!user) {
            return done(null, false, { message: 'Usuario no encontrado' })
          }

          if (!isValidPassword(user, password)) {
            return done(null, false, { message: 'Credenciales incorrectas' })
          }

          const userPayload = new UserDTO(user)

          return done(null, userPayload)
        } catch (error) {
          return done(error)
        }
      }
    )
  )

  passport.use(
    'current',
    new JWTStrategy(
      {
        jwtFromRequest: ExtractJwt.fromExtractors([cookieExtractor]),
        secretOrKey: process.env.PRIVATE_KEY || PRIVATE_KEY,
      },
      async (jwt_payload, done) => {
        try {
          return done(null, jwt_payload.user)
        } catch (error) {
          return done(error)
        }
      }
    )
  )
}

export default initializePassport
