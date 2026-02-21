import { Router } from 'express'
import passport from 'passport'
import { generateToken } from '../utils/generateToken.js'
import { passportAuth } from '../middlewares/auth.js'
import { userServices } from '../services/index-services.js'
import { sendResetEmail } from '../utils/emailService.js'
import UserDTO from '../dto/user-dto.js'

const sessionRouter = Router()

sessionRouter.post('/register', (req, res, next) => {
  passport.authenticate('register', { session: false }, (err, user, info) => {
    if (err) return next(err)
    if (!user)
      return res.status(400).json({
        status: 'error',
        message: info.message || 'Ocurrió un error al registrarte',
      })

    const token = generateToken(user)

    res.cookie('currentUser', token, {
      httpOnly: true,
      signed: true,
      maxAge: 24 * 60 * 60 * 1000,
    })

    res.redirect('/profile')
  })(req, res, next)
})

sessionRouter.post('/login', (req, res, next) => {
  passport.authenticate('login', { session: false }, (err, user, info) => {
    if (err) return next(err)

    if (!user)
      return res.status(401).json({
        status: 'error',
        message: info.message || 'La autenticacion fallo',
      })

    const token = generateToken(user)

    res.cookie('currentUser', token, {
      httpOnly: true,
      signed: true,
      maxAge: 24 * 60 * 60 * 1000,
    })

    res.redirect('/profile')
  })(req, res, next)
})

sessionRouter.get('/logout', async (req, res) => {
  res.clearCookie('currentUser')

  res.redirect('/login')
})

sessionRouter.get('/request-reset', (req, res) => {
  res.render('forgot-password')
})

sessionRouter.post('/request-reset', async (req, res) => {
  try {
    const { email } = req.body
    const token = await userServices.generateResetToken(email)

    const resetLink = `http://localhost:8080/api/sessions/reset-password/${token}`
    await sendResetEmail(email, resetLink)

    res.json({ status: 'success', message: 'Correo de recuperación enviado' })
  } catch (error) {
    res.status(500).json({ status: 'error', message: error.message })
  }
})

sessionRouter.get('/reset-password/:token', (req, res) => {
  const { token } = req.params
  res.render('reset-password', { token })
})

sessionRouter.post('/reset-password', async (req, res) => {
  try {
    const { token, password } = req.body

    await userServices.resetPassword(token, password)

    res.render('login', { message: '¡Contraseña actualizada con éxito!' })
  } catch (error) {
    if (error.message.includes('expirado')) {
      return res.render('forgot-password', { error: error.message })
    }

    res.render('reset-password', {
      token: req.body.token,
      error: error.message,
    })
  }
})

sessionRouter.get('/current', passportAuth('current'), async (req, res) => {
  try {
    const currentUser = await userServices.getById(req.user.id || req.user._id)

    if (!currentUser)
      return res
        .status(404)
        .send({ status: 'error', error: 'Usuario no encontrado' })

    const userSafe = JSON.parse(JSON.stringify(new UserDTO(currentUser)))
    res.render('current', { user: userSafe })
  } catch (error) {
    res.status(500).send({ status: 'error', error: error.message })
  }
})

export default sessionRouter
