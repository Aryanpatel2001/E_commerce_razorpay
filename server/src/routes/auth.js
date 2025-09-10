import 'dotenv/config';
import { Router } from 'express';
import jwt from 'jsonwebtoken';
import nodemailer from 'nodemailer';
import crypto from 'crypto';
import User from '../models/User.js';
import auth from '../middleware/auth.js';

const router = Router();

const OTP_TTL_MS = 5 * 60 * 1000; // 5 minutes

function generateOtp() {
  // 6-digit numeric OTP
  return (Math.floor(100000 + Math.random() * 900000)).toString();
}

function createJwt(userId, email) {
  const secret = process.env.JWT_SECRET || 'dev_secret_change_me';
  return jwt.sign({ sub: userId, email }, secret, { expiresIn: '7d' });
}

function createTransport() {
  if (process.env.SMTP_HOST) {
    return nodemailer.createTransport({
      host: process.env.SMTP_HOST,
      port: Number(process.env.SMTP_PORT || 587),
      secure: process.env.SMTP_SECURE === 'true',
      auth: process.env.SMTP_USER && process.env.SMTP_PASS ? {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS,
      } : undefined,
    });
  }

  // Fallback to Ethereal if no SMTP provided in dev
  return nodemailer.createTransport({
    host: 'smtp.ethereal.email',
    port: 587,
    auth: {
      user: process.env.ETHEREAL_USER || undefined,
      pass: process.env.ETHEREAL_PASS || undefined,
    },
  });
}

router.post('/request-otp', async (req, res) => {
  try {
    const { email } = req.body;
    if (!email) return res.status(400).json({ message: 'Email is required' });

    const normalizedEmail = String(email).toLowerCase();
    console.log('Looking for user with email:', normalizedEmail);
    
    let user = await User.findOne({ email: normalizedEmail });
    console.log('Found user:', user ? 'Yes' : 'No');
    
    if (!user) {
      console.log('Creating new user for email:', normalizedEmail);
      user = await User.create({ email: normalizedEmail });
      console.log('Created user:', user._id);
    }

    const otp = generateOtp();
    console.log('Generated OTP:', otp);
    user.setOtp(otp, OTP_TTL_MS);
    await user.save();
    console.log('Saved user with OTP');

    const transporter = createTransport();
    const from = process.env.EMAIL_FROM || 'no-reply@example.com';
    const appName = process.env.APP_NAME || 'Stride & Style';
    const mail = await transporter.sendMail({
      from,
      to: normalizedEmail,
      subject: `${appName} Login OTP`,
      text: `Your OTP is ${otp}. It expires in 5 minutes.`,
      html: `<p>Your OTP is <b>${otp}</b>. It expires in 5 minutes.</p>`,
    });

    console.log('Email sent:', mail.messageId);
    res.json({ message: 'OTP sent' });
  } catch (err) {
    console.error('Error in request-otp:', err);
    res.status(500).json({ message: 'Failed to send OTP', error: err.message });
  }
});

router.post('/verify-otp', async (req, res) => {
  try {
    const { email, otp } = req.body;
    if (!email || !otp) return res.status(400).json({ message: 'Email and OTP are required' });

    const normalizedEmail = String(email).toLowerCase();
    console.log('Verifying OTP for email:', normalizedEmail, 'OTP:', otp);
    
    const user = await User.findOne({ email: normalizedEmail });
    console.log('User found for verification:', user ? 'Yes' : 'No');
    
    if (!user || !user.otpCode || !user.otpExpiresAt) {
      return res.status(400).json({ message: 'Invalid or expired OTP' });
    }

    const now = Date.now();
    console.log('OTP check - stored:', user.otpCode, 'provided:', otp, 'expires:', user.otpExpiresAt);
    
    if (user.otpCode !== String(otp) || user.otpExpiresAt.getTime() < now) {
      return res.status(400).json({ message: 'Invalid or expired OTP' });
    }

    user.isVerified = true;
    user.clearOtp();
    await user.save();
    console.log('User verified and OTP cleared');

    const token = createJwt(user.id, user.email);
    res.json({ token, user: { id: user.id, email: user.email } });
  } catch (err) {
    console.error('Error in verify-otp:', err);
    res.status(500).json({ message: 'Failed to verify OTP', error: err.message });
  }
});

// Debug route to see all users in database
router.get('/users', async (req, res) => {
  try {
    const users = await User.find({}).select('-otpCode'); // Don't expose OTP codes
    console.log('All users in database:', users.length);
    res.json({ users, count: users.length });
  } catch (err) {
    console.error('Error fetching users:', err);
    res.status(500).json({ message: 'Failed to fetch users', error: err.message });
  }
});

export default router;

// Minimal profile endpoint
router.get('/me', auth, async (req, res) => {
  return res.json({ user: { id: req.user.id, email: req.user.email } });
});


