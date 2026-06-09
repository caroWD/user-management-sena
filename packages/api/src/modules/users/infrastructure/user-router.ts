import { Router } from 'express'
import { UserController } from './UserController'

const userController = new UserController()

export const userRouter: Router = Router()

userRouter.post('/', userController.add)
userRouter.post('/login', userController.auth)
userRouter.post('/logout', userController.logout)
userRouter.put('/', userController.edit)
userRouter.patch('/', userController.toggleArchive)
userRouter.patch('/change-password', userController.changePassword)
userRouter.delete('/', userController.remove)
userRouter.get('/', userController.findAll)
userRouter.get('/:id', userController.findOne)
