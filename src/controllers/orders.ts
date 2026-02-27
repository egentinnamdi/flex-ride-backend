import { Request, Response } from 'express';
import { io } from '../app';
import { prisma } from '../lib/prisma';

const ordersController = {
  create: async (req: Request, res: Response) => {
    // const user =
    // Create A new Order
    io.on('connection', (socket) => {
      // socket.emit('order-created', newOrder);
      socket.join('orders');
    });

    const newOrder = await prisma.order.create({
      data: {
        pickupAddress: req.body.pickupAddress,
        deliveryAddress: req.body.deliveryAddress,
        itemType: req.body.itemType,
        quantity: req.body.quantity,
        type: req.body.type,
        whoPays: req.body.whoPays,
        description: req.body.description,
        price: req.body.price,
        recipientName: req.body.recipientName,
        recipientPhone: req.body.recipientPhone,
        orderImage: req.body.orderImage,
        method: req.body.method,
        userId: req.body.userId,
      },
    });
    io.to('orders').emit('order-created', newOrder);

    console.log(req.body);
    res.send('Driver registered');
  },
  getOrders: async (req: Request, res: Response) => {
    // TODO Implement Auth to Check if rider ia authenticated

    // Get All Orders
    const orders = await prisma.order.findMany();

    console.log(orders);
    res.status(200).json({
      status: 'success',
      message: 'Orders fetched',
      orders,
    });
  },
  getOrderById: async (req: Request, res: Response) => {
    try {
      const orderId = req.params.id;
      // TODO Implement Auth to Check if rider ia authenticated

      // Get Order By ID
      const order = await prisma.order.findUnique({
        where: {
          id: Number(orderId),
        },
      });

      if (!order) throw new Error('Order not found');

      // console.log(order);
      res.status(200).json({
        status: 'success',
        message: 'Order fetched',
        order,
      });
    } catch (error) {
      if (error instanceof Error) {
        res.status(400).json({
          status: 'error',
          message: error.message,
        });
      }
    }
  },
  updateOrder: async (req: Request, res: Response) => {
    try {
      const orderId = req.params.id;
      // TODO Implement Auth to Check if rider ia authenticated

      // Update Order By ID
      const order = await prisma.order.update({
        where: {
          id: Number(orderId),
        },
        data: {
          status: req.body.status,
        },
      });

      if (!order) throw new Error('Order not found');

      // console.log(order);
      res.status(200).json({
        status: 'success',
        message: 'Order updated',
        order,
      });
    } catch (error) {
      if (error instanceof Error) {
        res.status(400).json({
          status: 'error',
          message: error.message,
        });
      }
    }
  },
};

export default ordersController;
