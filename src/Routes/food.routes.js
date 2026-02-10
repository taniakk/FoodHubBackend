import express from "express";
import AddFood from "../Controller/food.controller.js";

const foodRouter = express.Router()

foodRouter.post('/addFood', AddFood)

export default foodRouter;