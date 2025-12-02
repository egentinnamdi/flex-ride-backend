import express, { Router } from 'express';

const router: Router = express.Router();

router.post('/register', (req, res) => {
  res.send('Driver registered');
});

router.post('/login', (req, res) => {
  res.send('Driver logged in');
});

export default router;
