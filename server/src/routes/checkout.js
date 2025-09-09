import { Router } from 'express';
import crypto from 'crypto';
import Razorpay from 'razorpay';
import Order from '../models/Order.js';

const router = Router();

const razorpay = new Razorpay({
	key_id: process.env.RAZORPAY_KEY_ID || '',
	key_secret: process.env.RAZORPAY_KEY_SECRET || '',
});

router.post('/create-order', async (req, res) => {
	try {
		const { items, subtotal, shipping, tax, total, customer } = req.body;
		if (!Array.isArray(items) || items.length === 0) {
			return res.status(400).json({ message: 'No items in order' });
		}

		const order = await Order.create({
			items,
			subtotal,
			shipping,
			tax,
			total,
			customer,
		});

		const options = {
			amount: Math.round(total * 100),
			currency: 'INR',
			receipt: `order_${order._id}`,
		};
		const rpOrder = await razorpay.orders.create(options);
		order.razorpayOrderId = rpOrder.id;
		await order.save();

		res.json({ orderId: order._id, razorpayOrder: rpOrder, keyId: process.env.RAZORPAY_KEY_ID });
	} catch (err) {
		console.error(err);
		res.status(500).json({ message: 'Failed to create order' });
	}
});

router.post('/verify', async (req, res) => {
	try {
		const { orderId, razorpay_order_id, razorpay_payment_id, razorpay_signature } = req.body;
		const order = await Order.findById(orderId);
		if (!order) return res.status(404).json({ message: 'Order not found' });

		const signatureBody = `${razorpay_order_id}|${razorpay_payment_id}`;
		const expectedSignature = crypto
			.createHmac('sha256', process.env.RAZORPAY_KEY_SECRET || '')
			.update(signatureBody)
			.digest('hex');

		if (expectedSignature === razorpay_signature) {
			order.status = 'paid';
			order.razorpayPaymentId = razorpay_payment_id;
			order.razorpaySignature = razorpay_signature;
			await order.save();
			return res.json({ success: true });
		}

		order.status = 'failed';
		await order.save();
		res.status(400).json({ success: false, message: 'Signature mismatch' });
	} catch (err) {
		console.error(err);
		res.status(500).json({ message: 'Verification failed' });
	}
});

export default router;


