import express from 'express';
import mongoose from 'mongoose';
import cors from 'cors';
import dotenv from 'dotenv';
import productsRouter from './routes/products.js';
import checkoutRouter from './routes/checkout.js';

dotenv.config();

const app = express();

app.use(express.json());
app.use(cors({
	origin: process.env.FRONTEND_ORIGIN || '*',
}));

const mongoUri = process.env.MONGODB_URI || 'mongodb://localhost:27017/stride_and_style';
mongoose
	.connect(mongoUri)
	.then(() => {
		console.log('MongoDB connected');
	})
	.catch((err) => {
		console.error('MongoDB connection error:', err);
		process.exit(1);
	});

app.get('/api/health', (req, res) => {
	res.json({ status: 'ok' });
});

app.use('/api/products', productsRouter);
app.use('/api/checkout', checkoutRouter);

const port = process.env.PORT || 5000;
app.listen(port, () => {
	console.log(`Server listening on port ${port}`);
});


