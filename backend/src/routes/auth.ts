import express, { Request, Response } from 'express';
import { body, validationResult } from 'express-validator';
import User from '../models/User';
import { generateToken } from '../utils/jwt';

const router = express.Router();

// In-memory OTP storage (use Redis in production)
const otpStore = new Map<string, { otp: string; expiresAt: number }>();

// Generate random 6-digit OTP
const generateOTP = (): string => {
  return Math.floor(100000 + Math.random() * 900000).toString();
};

// @route   POST /api/auth/send-otp
// @desc    Send OTP to phone number
// @access  Public
router.post(
  '/send-otp',
  [
    body('phone').notEmpty().withMessage('Phone number is required'),
  ],
  async (req: Request, res: Response): Promise<void> => {
    try {
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        res.status(400).json({
          success: false,
          errors: errors.array(),
        });
        return;
      }

      const { phone } = req.body;

      // Generate OTP
      const otp = generateOTP();

      // Store OTP (expires in 5 minutes)
      otpStore.set(phone, {
        otp,
        expiresAt: Date.now() + 5 * 60 * 1000,
      });

      // TODO: Send OTP via Twilio SMS
      // For development, we'll just log it
      console.log(`📱 OTP for ${phone}: ${otp}`);

      res.status(200).json({
        success: true,
        message: 'OTP sent successfully',
        // Send OTP in development only
        ...(process.env.NODE_ENV === 'development' && { otp }),
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: 'Error sending OTP',
        error: error instanceof Error ? error.message : 'Unknown error',
      });
    }
  }
);

// @route   POST /api/auth/verify-otp
// @desc    Verify OTP and login/register
// @access  Public
router.post(
  '/verify-otp',
  [
    body('phone').notEmpty().withMessage('Phone number is required'),
    body('otp').notEmpty().withMessage('OTP is required'),
  ],
  async (req: Request, res: Response): Promise<void> => {
    try {
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        res.status(400).json({
          success: false,
          errors: errors.array(),
        });
        return;
      }

      const { phone, otp, name, userType } = req.body;

      // Verify OTP
      const storedOTP = otpStore.get(phone);

      if (!storedOTP) {
        res.status(400).json({
          success: false,
          message: 'OTP not found or expired',
        });
        return;
      }

      if (storedOTP.expiresAt < Date.now()) {
        otpStore.delete(phone);
        res.status(400).json({
          success: false,
          message: 'OTP expired',
        });
        return;
      }

      if (storedOTP.otp !== otp) {
        res.status(400).json({
          success: false,
          message: 'Invalid OTP',
        });
        return;
      }

      // OTP is valid, delete it
      otpStore.delete(phone);

      // Check if user exists
      let user = await User.findOne({ phone });

      if (!user) {
        // Create new user
        if (!name || !userType) {
          res.status(400).json({
            success: false,
            message: 'Name and user type are required for registration',
          });
          return;
        }

        user = await User.create({
          name,
          phone,
          userType,
          isPhoneVerified: true,
        });
      } else {
        // Update phone verification
        user.isPhoneVerified = true;
        await user.save();
      }

      // Generate JWT token
      const token = generateToken({
        userId: user._id.toString(),
        phone: user.phone,
      });

      res.status(200).json({
        success: true,
        message: 'Login successful',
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
      res.status(500).json({
        success: false,
        message: 'Error verifying OTP',
        error: error instanceof Error ? error.message : 'Unknown error',
      });
    }
  }
);

// @route   GET /api/auth/me
// @desc    Get current logged in user
// @access  Private
import { protect } from '../middleware/auth';

router.get('/me', protect, async (req: any, res: Response): Promise<void> => {
  try {
    const user = await User.findById(req.user._id).select('-password');

    res.status(200).json({
      success: true,
      user,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching user',
      error: error instanceof Error ? error.message : 'Unknown error',
    });
  }
});

export default router;
