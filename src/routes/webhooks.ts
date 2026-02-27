import express, { Router } from 'express';
import { Webhook } from 'svix';
import type { WebhookEvent } from '@clerk/clerk-sdk-node';
import { prisma } from '../lib/prisma';

const router: Router = express.Router();

router.post('/clerk', async (req, res) => {
  try {
    // verify the webhook signature
    const webhookSecret = process.env.CLERK_WEBHOOK_SECRET;

    if (!webhookSecret) {
      return res.status(500).send('Missing Clerk webhook secret');
    }

    const wh = new Webhook(webhookSecret);

    // Headers Clerk sends
    const svix_id = req.headers['svix-id'] as string;
    const svix_timestamp = req.headers['svix-timestamp'] as string;
    const svix_signature = req.headers['svix-signature'] as string;

    if (!svix_id || !svix_timestamp || !svix_signature) {
      return res.status(400).send('Missing Svix headers');
    }
    const event = (await wh.verify(JSON.stringify(req.body), {
      'svix-id': svix_id,
      'svix-timestamp': svix_timestamp,
      'svix-signature': svix_signature,
    })) as WebhookEvent;

    // handle event type
    if (event.type === 'user.created') {
      // Sync Db with clerk
      await prisma.driver.create({
        data: {
          id: event.data.id,
          firstName: event.data.first_name ?? '',
          lastName: event.data.last_name ?? '',
          username: event.data.username ?? '',
          email:
            (event.data.email_addresses.at(0)?.email_address as string) ?? '',
          //   phoneNumber: event.data.phone_numbers.at(0)?.phone_number as string,
          createdAt: new Date(event.data.created_at),
        },
      });
    }

    res.status(200).send();
  } catch (error) {
    console.error('Webhook verification failed:', error);
    res.status(400).send('Invalid request');
  }
});

export default router;
