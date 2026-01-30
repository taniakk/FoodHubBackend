import express from 'express'
import AddCategory, { getCategory } from '../Controller/category.controller.js'
const categoryRouter = express.Router()

categoryRouter.post('/', AddCategory)
categoryRouter.get('/getcat',getCategory)

export default categoryRouter