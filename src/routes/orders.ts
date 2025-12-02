import express, { Router } from 'express';
import ordersController from '../controllers/orders';
import { requireAuth } from '@clerk/express';

const router: Router = express.Router();

router.post('/create', ordersController.create);

router.get('/', ordersController.getOrders);
router.get('/:id', ordersController.getOrderById);

export default router;
