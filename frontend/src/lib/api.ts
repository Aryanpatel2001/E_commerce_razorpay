export const API_BASE = import.meta.env.VITE_API_BASE || 'http://localhost:5000';

export async function fetchProducts() {
	const res = await fetch(`${API_BASE}/api/products`);
	if (!res.ok) throw new Error('Failed to load products');
	return res.json();
}

export async function createOrder(payload: any) {
	const res = await fetch(`${API_BASE}/api/checkout/create-order`, {
		method: 'POST',
		headers: { 'Content-Type': 'application/json' },
		body: JSON.stringify(payload),
	});
	if (!res.ok) throw new Error('Failed to create order');
	return res.json();
}

export async function verifyOrder(payload: any) {
	const res = await fetch(`${API_BASE}/api/checkout/verify`, {
		method: 'POST',
		headers: { 'Content-Type': 'application/json' },
		body: JSON.stringify(payload),
	});
	if (!res.ok) throw new Error('Order verification failed');
	return res.json();
}

export function loadRazorpayScript(): Promise<void> {
	return new Promise((resolve, reject) => {
		if ((window as any).Razorpay) return resolve();
		const script = document.createElement('script');
		script.src = 'https://checkout.razorpay.com/v1/checkout.js';
		script.onload = () => resolve();
		script.onerror = () => reject(new Error('Failed to load Razorpay script'));
		document.body.appendChild(script);
	});
}


