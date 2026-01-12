import express from 'express';
import { getProducts, getProductById, createProduct, updateProduct, deleteProduct } from '../controllers/productController';
// import { authenticate, authorizeAdmin } from '../middlewares/authMiddleware'; // TODO: Implement middlewares

const router = express.Router();

router.get('/', getProducts);
router.get('/:id', getProductById);
router.post('/', createProduct); // Protect later
router.put('/:id', updateProduct); // Protect later
router.delete('/:id', deleteProduct); // Protect later

export default router;
