import express from 'express';
import mongoose from 'mongoose';
import cors from 'cors';
import dotenv from 'dotenv';
import helmet from 'helmet';
import rateLimit from 'express-rate-limit';
import productsRouter from './routes/products.js';
import checkoutRouter from './routes/checkout.js';
import authRouter from './routes/auth.js';

dotenv.config();

const app = express();

app.use(helmet({
	crossOriginOpenerPolicy: { policy: 'same-origin-allow-popups' },
}));
// Razorpay webhook must receive raw body for signature validation
app.use('/api/checkout/webhook', express.raw({ type: 'application/json' }));
app.use(express.json({ limit: '100kb' }));
app.use(cors({
	origin: process.env.FRONTEND_ORIGIN || '*',
	methods: ['GET','POST','PUT','DELETE','OPTIONS'],
	credentials: true,
}));
const apiLimiter = rateLimit({ windowMs: 15 * 60 * 1000, max: 300 });
app.use('/api/', apiLimiter);


//CONNECT TO MONGODB
const mongoUri = process.env.MONGODB_URI ;
console.log(mongoUri);
mongoose
	.connect(mongoUri)
	.then(() => {
		console.log('MongoDB connected');
	})
	.catch((err) => {
		console.error('MongoDB connection error:', err);
		process.exit(1);
	});

//HEALTH CHECK 
app.get('/api/health', (req, res) => {
	res.json({ status: 'ok' });
});

//ROUTES
app.use('/api/products', productsRouter);
app.use('/api/checkout', checkoutRouter);
app.use('/api/auth', authRouter);


//PORT
const port = process.env.PORT || 5000;
app.listen(port, () => {
	console.log(`Server listening on port ${port}`);
});
