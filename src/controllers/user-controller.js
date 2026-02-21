import { userServices } from '../services/index-services.js'
import { cartServices } from '../services/index-services.js'

export const getUsers = async (req, res) => {
  try {
    const result = await userServices.getAll()
    res.send({
      status: 'success',
      payload: result,
    })
  } catch (error) {
    res.status(400).send({
      status: 'error',
      message: error.message,
    })
  }
}

export const getUserById = async (req, res) => {
  try {
    const { uid } = req.params
    const result = await userServices.getById(uid)
    res.send({
      status: 'success',
      payload: result,
    })
  } catch (error) {
    res.status(400).send({
      status: 'error',
      message: error.message,
    })
  }
}

export const updateUser = async (req, res) => {
  try {
    const { uid } = req.params
    const dataToUpdate = req.body

    delete dataToUpdate.password

    const updatedUser = await userServices.update(uid, dataToUpdate)

    if (!updatedUser) {
      return res
        .status(404)
        .json({ status: 'error', message: 'User not found' })
    }

    res.status(200).json({ status: 'success', data: new UserDTO(updatedUser) })
  } catch (error) {
    res.status(500).json({ status: 'error', message: error.message })
  }
}

export const deleteUser = async (req, res) => {
  try {
    const { uid } = req.params
    const result = await userServices.delete(uid)

    if (!result) {
      return res
        .status(404)
        .json({ status: 'error', message: 'User not found' })
    }

    res
      .status(200)
      .json({ status: 'success', message: 'User deleted successfully' })
  } catch (error) {
    res.status(500).json({ status: 'error', message: error.message })
  }
}

export const createUser = async (req, res) => {
  try {
    const { first_name, last_name, email, age, password, role } = req.body

    if (!first_name || !email || !password) {
      return res
        .status(400)
        .json({ status: 'error', message: 'Faltan datos obligatorios' })
    }

    const userExists = await userServices.getByEmail(email)
    if (userExists) {
      return res
        .status(400)
        .json({ status: 'error', message: 'El email ya está registrado' })
    }

    const newCart = await cartServices.create({ products: [] })

    const newUser = {
      first_name,
      last_name,
      email,
      age,
      role: role || 'usuario',
      cart: newCart._id,
      password: createHash(password),
    }

    const result = await userServices.create(newUser)

    res.status(201).json({ status: 'success', payload: new UserDTO(result) })
  } catch (error) {
    res.status(500).json({ status: 'error', message: error.message })
  }
}
