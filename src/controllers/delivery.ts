import { Request, Response } from 'express';
import { prisma } from '../lib/prisma';
import { getAuth } from '@clerk/express';

const deliveryController = {
  create: async (req: Request, res: Response) => {
    try {
      // Get Driver and ensure that driver is authenticated
      const auth = getAuth(req);

      if (!auth.isAuthenticated) {
        return res.status(401).send('User not authenticated');
      }

      const driverId = auth.userId;

      const newDelivery = await prisma.delivery.create({
        data: {
          orderId: +req.body.orderId,
          driverId,
          status: req.body.status,
          assignedAt: new Date(),
        },
      });

      res.status(201).json({
        status: 'success',
        message: 'Delivery created',
        delivery: newDelivery,
      });
    } catch (error) {
      // TODO: Implement Error Handling
      console.log(error);
      res.status(500).json({
        status: 'error',
        message: 'Internal server error',
      });
    }
  },
  getDeliveryByDriverId: async (req: Request, res: Response) => {
    // Check if Driver is authenticated
    const auth = getAuth(req);
    if (!auth.isAuthenticated) {
      return res.status(401).send('User not authenticated');
    }
    const driverId = auth.userId;

    const delivery = await prisma.delivery.findFirst({
      where: {
        driverId,
      },
    });

    // Check if Delivery exists
    if (!delivery) {
      return res.status(404).json({
        status: 'error',
        message: 'Delivery not found',
      });
    }

    res.status(200).json({
      status: 'success',
      message: 'Delivery fetched',
      delivery,
    });
  },
};

export default deliveryController;
