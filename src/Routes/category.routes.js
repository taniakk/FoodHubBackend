import express from 'express'
import {AddCategory,  DeleteCat, getCategory } from '../Controller/category.controller.js'
const categoryRouter = express.Router()

categoryRouter.post('/', AddCategory)
categoryRouter.get('/getcat',getCategory)
categoryRouter.delete('/delcat/:id', DeleteCat)

export default categoryRouter;