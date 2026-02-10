import express from 'express'
import Addorder, { GetOrder } from '../Controller/order.controller.js'
const orderRouter = express.Router()

orderRouter.post('/addorder', Addorder)
orderRouter.get('/getorder', GetOrder)

export default orderRouter