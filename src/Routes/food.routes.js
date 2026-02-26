import express from "express";
import { AddFood, DeleteFood, getFood } from "../Controller/food.controller.js";

const foodRouter = express.Router()

foodRouter.post('/addFood', AddFood)
foodRouter.get('/getFood', getFood)
foodRouter.delete('/deleteFood/:id', DeleteFood)

export default foodRouter;