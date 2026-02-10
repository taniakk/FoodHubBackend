import express from 'express';
import { AddCart, GetCart } from '../Controller/cart.controller.js';

const cartRouter = express.Router();

cartRouter.post('/add', AddCart)
cartRouter.get('/getCart', GetCart)

export default cartRouter;