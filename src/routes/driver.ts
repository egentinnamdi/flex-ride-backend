import express, { Router } from 'express';
import driverController from '../controllers/drivers';
const router: Router = express.Router();

// Routes

router.post('/register', driverController.register);
// router.post('/login', driverController.getDriver);

export default router;
