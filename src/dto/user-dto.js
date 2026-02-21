export default class UserDTO {
  constructor(user) {
    const data = user._doc ? user._doc : user

    this.id = data._id || user.id

    this.first_name = data.first_name
    this.last_name = data.last_name
    this.full_name = `${data.first_name || ''} ${data.last_name || ''}`.trim()

    this.email = data.email
    this.age = data.age
    this.role = data.role || 'usuario'
    this.cart = data.cart?._id || data.cart
  }
}
