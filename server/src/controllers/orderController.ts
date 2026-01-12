import { Request, Response } from 'express';
import { PrismaClient } from '@prisma/client';
import { z } from 'zod';

const prisma = new PrismaClient();

const orderItemSchema = z.object({
    productId: z.string(),
    quantity: z.number().int().positive(),
});

const orderSchema = z.object({
    userId: z.string(), // In real app, get from token
    items: z.array(orderItemSchema),
    totalAmount: z.number().positive(),
    paymentMethod: z.string(),
});

export const createOrder = async (req: Request, res: Response) => {
    try {
        const { userId, items, totalAmount, paymentMethod } = orderSchema.parse(req.body);

        // TODO: Remove this in production and use real auth
        let finalUserId = userId;
        if (userId === 'test-user-id') {
            const testUser = await prisma.user.upsert({
                where: { email: 'test@example.com' },
                update: {},
                create: {
                    email: 'test@example.com',
                    name: 'Test User',
                    password: 'password', // Dummy
                }
            });
            finalUserId = testUser.id;
        }

        const order = await prisma.order.create({
            data: {
                userId: finalUserId,
                totalAmount,
                paymentMethod,
                items: {
                    create: items.map(item => ({
                        productId: item.productId,
                        quantity: item.quantity,
                        unitPrice: 0, // Should fetch real price from DB
                    })),
                },
            },
            include: { items: true },
        });

        res.status(201).json(order);
    } catch (error) {
        res.status(400).json({ message: 'Invalid data', error });
    }
};

export const getOrders = async (req: Request, res: Response): Promise<void> => {
    try {
        const { userId } = req.query;
        const whereClause = userId ? { userId: String(userId) } : {};

        const orders = await prisma.order.findMany({
            where: whereClause,
            include: { items: true, user: { select: { name: true, email: true } } },
            orderBy: { createdAt: 'desc' }
        });
        res.json(orders);
    } catch (error) {
        res.status(500).json({ message: 'Error fetching orders', error });
    }
};
