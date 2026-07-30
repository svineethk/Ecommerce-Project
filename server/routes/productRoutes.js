import express from 'express'
import {
    getProducts,
    addProduct,
    updateProduct,
    deleteProduct
} from '../controllers/productController.js'

const router = express.Router()

router.get('/', getProducts) // GET   /api/products
router.post('/', addProduct) //POST   /api/products
router.put('/', updateProduct) //PUT   /api/products
router.delete('/:id', deleteProduct)  //DELETE   /api/products/:id

export default router