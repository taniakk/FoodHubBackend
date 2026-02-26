import express from 'express'
import { Delete, getUser, Login, Register } from '../Controller/user.controller.js'
const userRouter = express.Router()

userRouter.post('/',Register)
userRouter.post('/login',Login)
userRouter.get('/getUser', getUser)
userRouter.delete('/delUser/:id', Delete)

export default userRouter