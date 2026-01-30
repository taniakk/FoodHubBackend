import express from 'express'
import { AddSubcat, GetSubCat } from '../Controller/subcategory.controller.js'
const subcatRouter = express.Router()

subcatRouter.post('/', AddSubcat)
subcatRouter.get('/getSubCat',GetSubCat)

export default subcatRouter