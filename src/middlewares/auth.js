import passport from 'passport'

export const publicRoute = (req, res, next) => {
  if (req.signedCookies.currentUser) {
    return res.redirect('/profile')
  }
  next()
}

export const passportAuth = (strategy) => {
  return async (req, res, next) => {
    passport.authenticate(strategy, { session: false }, (err, user, info) => {
      if (err) return next(err)
      if (!user) {
        return res.redirect(
          '/login?error=Debes iniciar sesión para ver esta página'
        )
      }
      req.user = user
      next()
    })(req, res, next)
  }
}

export const authorization = (roles) => {
  return async (req, res, next) => {
    if (!req.user)
      return res.status(401).json({ status: 'error', error: 'No autorizado' })

    if (!roles.includes(req.user.role)) {
      return res.status(403).render('error', {
        message: 'No tienes los permisos necesarios para entrar aquí.',
        errorDetail: `Se requiere rol: [${roles}] - Tu rol actual: ${req.user.role}`,
      })
    }

    next()
  }
}
