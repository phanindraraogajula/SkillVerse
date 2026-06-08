import express, { Request, Response } from 'express';
import { body, validationResult } from 'express-validator';
import User from '../models/User';
import { generateToken } from '../utils/jwt';
import { protect } from '../middleware/auth';

const router = express.Router();

// In-memory OTP store (use Redis in production)
const otpStore = new Map<string, { otp: string; expiresAt: number }>();
const generateOTP = () => Math.floor(100000 + Math.random() * 900000).toString();

// ─── Register ─────────────────────────────────────────────────
router.post('/register', [
  body('name').notEmpty().withMessage('Name is required'),
  body('phone').notEmpty().withMessage('Phone is required'),
  body('password').isLength({ min: 6 }).withMessage('Password must be at least 6 characters'),
  body('userType').isIn(['worker', 'customer']).withMessage('Invalid user type'),
], async (req: Request, res: Response): Promise<void> => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      res.status(400).json({ success: false, errors: errors.array() });
      return;
    }

    const { name, phone, email, password, userType } = req.body;

    const existing = await User.findOne({
      $or: [{ phone }, ...(email ? [{ email }] : [])]
    });
    if (existing) {
      res.status(400).json({
        success: false,
        message: 'User already exists with this phone or email'
      });
      return;
    }

    const user = await User.create({
      name, phone, email, password, userType, isPhoneVerified: false
    });

    const token = generateToken({
      userId: user._id.toString(),
      phone: user.phone
    });

    res.status(201).json({
      success: true,
      token,
      user: {
        id: user._id,
        name: user.name,
        phone: user.phone,
        email: user.email,
        userType: user.userType,
        photo: user.photo,
        isVerified: user.isVerified,
      },
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Registration failed',
      error: error instanceof Error ? error.message : 'Unknown error'
    });
  }
});

// ─── Login ────────────────────────────────────────────────────
router.post('/login', [
  body('password').notEmpty().withMessage('Password is required'),
], async (req: Request, res: Response): Promise<void> => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      res.status(400).json({ success: false, errors: errors.array() });
      return;
    }

    const { email, phone, password } = req.body;

    if (!email && !phone) {
      res.status(400).json({
        success: false,
        message: 'Email or phone is required'
      });
      return;
    }

    const query = email ? { email } : { phone };
    const user = await User.findOne(query).select('+password');

    if (!user) {
      res.status(401).json({ success: false, message: 'Invalid credentials' });
      return;
    }

    const isMatch = await user.comparePassword(password);
    if (!isMatch) {
      res.status(401).json({ success: false, message: 'Invalid credentials' });
      return;
    }

    const token = generateToken({
      userId: user._id.toString(),
      phone: user.phone
    });

    res.status(200).json({
      success: true,
      token,
      user: {
        id: user._id,
        name: user.name,
        phone: user.phone,
        email: user.email,
        userType: user.userType,
        photo: user.photo,
        isVerified: user.isVerified,
        skill: user.skill,
        skills: user.skills,
        hourlyRate: user.hourlyRate,
        rating: user.rating,
        availability: user.availability,
      },
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Login failed',
      error: error instanceof Error ? error.message : 'Unknown error'
    });
  }
});

// ─── Send OTP ─────────────────────────────────────────────────
router.post('/send-otp', [
  body('phone').notEmpty().withMessage('Phone number is required'),
], async (req: Request, res: Response): Promise<void> => {
  try {
    const { phone } = req.body;
    const otp = generateOTP();
    otpStore.set(phone, { otp, expiresAt: Date.now() + 5 * 60 * 1000 });
    console.log(`📱 OTP for ${phone}: ${otp}`);
    res.status(200).json({
      success: true,
      message: 'OTP sent successfully',
      ...(process.env.NODE_ENV === 'development' && { otp }),
    });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Error sending OTP' });
  }
});

// ─── Verify OTP ───────────────────────────────────────────────
router.post('/verify-otp', [
  body('phone').notEmpty(),
  body('otp').notEmpty(),
], async (req: Request, res: Response): Promise<void> => {
  try {
    const { phone, otp, name, userType } = req.body;
    const stored = otpStore.get(phone);

    if (!stored || stored.expiresAt < Date.now()) {
      otpStore.delete(phone);
      res.status(400).json({ success: false, message: 'OTP expired or not found' });
      return;
    }

    if (stored.otp !== otp) {
      res.status(400).json({ success: false, message: 'Invalid OTP' });
      return;
    }

    otpStore.delete(phone);

    let user = await User.findOne({ phone });
    if (!user) {
      if (!name || !userType) {
        res.status(400).json({
          success: false,
          message: 'Name and user type required for new users'
        });
        return;
      }
      user = await User.create({ name, phone, userType, isPhoneVerified: true });
    } else {
      user.isPhoneVerified = true;
      await user.save();
    }

    const token = generateToken({
      userId: user._id.toString(),
      phone: user.phone
    });

    res.status(200).json({
      success: true,
      token,
      user: {
        id: user._id,
        name: user.name,
        phone: user.phone,
        userType: user.userType,
        photo: user.photo,
        isVerified: user.isVerified,
      },
    });
  } catch (error) {
    res.status(500).json({ success: false, message: 'OTP verification failed' });
  }
});

// ─── Me ───────────────────────────────────────────────────────
router.get('/me', protect, async (req: any, res: Response): Promise<void> => {
  try {
    const user = await User.findById(req.user._id).select('-password');
    res.status(200).json({ success: true, user });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Error fetching user' });
  }
});

export default router;