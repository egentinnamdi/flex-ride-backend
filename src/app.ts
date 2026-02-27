import express from 'express';
// import itemRoutes from './routes/itemRoutes';
import driverRoutes from './routes/driver';
// import { errorHandler } from './middlewares/errorHandler';
import type { Express } from 'express';
import authRoutes from './routes/auth';
import rideRoutes from './routes/ride';
import { clerkMiddleware } from '@clerk/express';
import dotenv from 'dotenv';
import orderRoutes from './routes/orders';
import { createServer } from 'http';
import { Server } from 'socket.io';
import cors from 'cors';
import deliveryRoutes from './routes/delivery';
import webhooksRoutes from './routes/webhooks';

dotenv.config();

const app: Express = express();

const httpServer = createServer(app);
export const io = new Server(httpServer, {
  /* options */
  cors: {
    origin: 'http://localhost:3001',
    methods: ['GET', 'POST'],
  },
});

app.use(clerkMiddleware());
app.use(express.json());
app.use(
  cors({
    origin: '*', // or ["http://localhost:3000"]
    methods: ['GET', 'POST', 'PUT', 'DELETE'],
    credentials: true,
  })
);

// Routes
// app.use('/api/items', itemRoutes);

// Global error handler (should be after routes)
// app.use(errorHandler);

app.use('/api/v1/drivers', driverRoutes);
app.use('/api/v1/rides', rideRoutes);
app.use('/api/v1/auth', authRoutes);
app.use('/api/v1/orders', orderRoutes);
app.use('/api/v1/deliveries', deliveryRoutes);
app.use('/api/v1/webhooks', webhooksRoutes);

// app.listen(process.env.PORT || 3000, () =>
//   console.log(`Server is running on port ${process.env.PORT || 3000}`)
// );
httpServer.listen(process.env.PORT || 3000, () =>
  console.log(`Socket server is running on port ${process.env.PORT || 3000}`)
);

export default app;
