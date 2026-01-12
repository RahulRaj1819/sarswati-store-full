import express from 'express';
import { createOrder, getOrders } from '../controllers/orderController';

const router = express.Router();

router.post('/', createOrder);
router.get('/', getOrders); // Protect: Admin only

export default router;
