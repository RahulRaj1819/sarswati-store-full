import { Request, Response } from 'express';

// Mock Payment intent creation
export const createPaymentIntent = async (req: Request, res: Response) => {
    try {
        const { amount, currency = 'usd' } = req.body;

        // Simulate delay
        await new Promise(resolve => setTimeout(resolve, 1000));

        // Return a mock client secret
        res.json({
            clientSecret: `mock_pi_${Math.random().toString(36).substring(7)}_secret_${Math.random().toString(36).substring(7)}`,
            amount,
            currency,
            status: 'requires_payment_method'
        });
    } catch (error) {
        res.status(500).json({ message: 'Payment initiation failed', error });
    }
};
