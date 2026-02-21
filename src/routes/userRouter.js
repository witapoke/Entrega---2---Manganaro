import { Router } from 'express'
import {
  getUsers,
  getUserById,
  updateUser,
  deleteUser,
  createUser,
} from '../controllers/user-controller.js'

const userRouter = Router()

userRouter.get('/', getUsers)
userRouter.get('/:uid', getUserById)
userRouter.put('/:uid', updateUser)
userRouter.delete('/:uid', deleteUser)
userRouter.post('/', createUser)

export default userRouter
