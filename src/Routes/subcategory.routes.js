import express from 'express'
import { AddSubcat, DeleteSubcat, GetSubCat } from '../Controller/subcategory.controller.js'
const subcatRouter = express.Router()

subcatRouter.post('/:catId', AddSubcat)
subcatRouter.get('/getSubCat',GetSubCat)
subcatRouter.delete('deleteSubCat/:id', DeleteSubcat)

export default subcatRouter