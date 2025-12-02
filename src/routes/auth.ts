import express, { Router } from 'express';

const router: Router = express.Router();

router.post('/register', (req, res) => {
  res.send('Driver registered');
});

export default router;
