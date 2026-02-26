import express from 'express'
import { createProduct, deleteProduct, getProducts, updateProduct } from '../controller/porductController.js';

const productRouter = express.Router();

productRouter.get("/",getProducts)
productRouter.post("/",createProduct)
productRouter.put("/:id",updateProduct)
productRouter.delete("/:id",deleteProduct)

export default productRouter
