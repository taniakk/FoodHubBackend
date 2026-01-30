import express from 'express'
import { getUser, Login, Register } from '../Controller/user.controller.js'
const userRouter = express.Router()

userRouter.post('/',Register)
userRouter.post('/login',Login)
userRouter.get('/getUser', getUser)

export default userRouter