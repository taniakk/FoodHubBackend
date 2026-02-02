import express from 'express';
import { AddCart } from '../Controller/cart.controller.js';

const cartRouter = express.Router();

cartRouter.post('/add', AddCart)

export default cartRouter;