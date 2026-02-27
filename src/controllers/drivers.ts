import { clerkClient, getAuth } from '@clerk/express';
import { Request, Response } from 'express';
import { prisma } from '../lib/prisma';
const driverController = {
  register: async (req: Request, res: Response) => {
    // Create User on clerk then sync with Neon db
    const { id, firstName, lastName, emailAddresses } =
      await clerkClient.users.createUser({
        createdAt: new Date(),
        firstName: req.body.firstName,
        lastName: req.body.lastName,
        username: req.body.username,
        emailAddress: [req.body.email],
        password: req.body.password,
      });

    // Create Driver On Neon
    // const driver = await prisma.driver.create({
    //   data: {
    //     id,
    //     name: `${firstName} ${lastName}`,
    //     email: (emailAddresses.at(0)?.emailAddress as string) ?? '',
    //     phoneNumber: req.body.phone,
    //   },
    // });

    // console.log(driver);

    res.status(201).json({
      status: 'success',
      message: 'Driver registered',
      // driver,
    });
  },
  // getDriver: async (req: Request, res: Response) => {
  //   const driver = getAuth(req).userId;
  //   res.send(driver);
  // },
  // sendOrderRequests: async (req: Request, res: Response) => {
  //   res.send('there are currently three orders');
  // },
};

export default driverController;
