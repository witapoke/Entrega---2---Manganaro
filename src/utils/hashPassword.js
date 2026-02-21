import bcrypt from 'bcrypt'

export function createHash(password) {
  const hashedPassword = bcrypt.hashSync(password, bcrypt.genSaltSync(10))
  return hashedPassword
}

export function isValidPassword(user, password) {
  if (!user || !user.password) return false
  return bcrypt.compareSync(password, user.password)
}
