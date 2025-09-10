import jwt from 'jsonwebtoken';

export default function auth(req, res, next) {
	try {
		const header = req.headers['authorization'] || '';
		const token = header.startsWith('Bearer ') ? header.slice(7) : null;
		if (!token) return res.status(401).json({ message: 'Unauthorized' });
		const secret = process.env.JWT_SECRET || 'dev_secret_change_me';
		const payload = jwt.verify(token, secret);
		req.user = { id: payload.sub, email: payload.email };
		return next();
	} catch (err) {
		return res.status(401).json({ message: 'Invalid or expired token' });
	}
}


