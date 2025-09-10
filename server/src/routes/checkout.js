import 'dotenv/config';
import { Router } from 'express';
import crypto from 'crypto';
import Razorpay from 'razorpay';
import Order from '../models/Order.js';
import auth from '../middleware/auth.js';
import Product from '../models/Product.js';

const router = Router();

const razorpay = new Razorpay({
	key_id: process.env.RAZORPAY_KEY_ID || '',
	key_secret: process.env.RAZORPAY_KEY_SECRET || '',
});

router.post('/create-order', auth, async (req, res) => {
	try {
		const { items, subtotal, shipping, tax, total, customer } = req.body;
		if (!Array.isArray(items) || items.length === 0) {
			return res.status(400).json({ message: 'No items in order' });
		}

		// Validate totals server-side from DB
		const productIds = items.map(i => i.productId);
		const products = await Product.find({ _id: { $in: productIds } });
		const productMap = new Map(products.map(p => [String(p._id), p]));
		let computedSubtotal = 0;
		for (const item of items) {
			const p = productMap.get(String(item.productId));
			if (!p) return res.status(400).json({ message: 'Invalid product in cart' });
			if (Number(item.price) !== Number(p.price)) {
				return res.status(400).json({ message: 'Price mismatch detected' });
			}
			computedSubtotal += Number(p.price) * Number(item.quantity || 1);
		}
		computedSubtotal = Math.round(computedSubtotal * 100) / 100;
		if (Math.abs(computedSubtotal - Number(subtotal)) > 0.01) {
			return res.status(400).json({ message: 'Subtotal mismatch' });
		}
		const computedTotal = Math.round((computedSubtotal + Number(shipping || 0) + Number(tax || 0)) * 100) / 100;
		if (Math.abs(computedTotal - Number(total)) > 0.01) {
			return res.status(400).json({ message: 'Total mismatch' });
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

router.post('/verify', auth, async (req, res) => {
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

// Razorpay webhook (no auth, uses signature verification)
router.post('/webhook', express.raw({ type: 'application/json' }), async (req, res) => {
	try {
		const signature = req.headers['x-razorpay-signature'];
		const secret = process.env.RAZORPAY_WEBHOOK_SECRET || '';
		const body = req.body; // raw buffer due to express.raw
		const expected = crypto.createHmac('sha256', secret).update(body).digest('hex');
		if (signature !== expected) {
			return res.status(400).send('Invalid signature');
		}
		const event = JSON.parse(body.toString());
		if (event.event === 'payment.captured') {
			const rpOrderId = event.payload.payment.entity.order_id;
			const rpPaymentId = event.payload.payment.entity.id;
			const order = await Order.findOne({ razorpayOrderId: rpOrderId });
			if (order && order.status !== 'paid') {
				order.status = 'paid';
				order.razorpayPaymentId = rpPaymentId;
				await order.save();
			}
		}
		return res.json({ received: true });
	} catch (err) {
		console.error('Webhook error', err);
		return res.status(500).send('Server error');
	}
});

export default router;


