import express from "express";
import { AddPayment, GetPayment } from "../Controller/payment.controller.js";

const paymentRouter = express.Router()

paymentRouter.post('/addpayment', AddPayment)
paymentRouter.get('/getpayment', GetPayment)

export default paymentRouter;