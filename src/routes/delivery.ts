import express from 'express';
import deliveryController from '../controllers/delivery';
import { Router } from 'express';

const deliveryRoutes: Router = express.Router();

// Routes
deliveryRoutes.post('/create', deliveryController.create);
deliveryRoutes.get(
  '/driver/:driverId',
  deliveryController.getDeliveryByDriverId
);

export default deliveryRoutes;
