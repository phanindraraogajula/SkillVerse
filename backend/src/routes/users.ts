import express, { Request, Response } from 'express';
import User from '../models/User';
import { protect } from '../middleware/auth';

const router = express.Router();

// @route   GET /api/users/workers
// @desc    Get all workers with filtering
// @access  Public
router.get('/workers', async (req: Request, res: Response): Promise<void> => {
  try {
    const { skill, location, maxDistance } = req.query;

    let query: any = { userType: 'worker' };

    if (skill && skill !== 'All') {
      query.skill = skill;
    }

    const workers = await User.find(query)
      .select('-password')
      .sort({ rating: -1, jobsCompleted: -1 });

    res.status(200).json({
      success: true,
      count: workers.length,
      data: workers,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching workers',
      error: error instanceof Error ? error.message : 'Unknown error',
    });
  }
});

// @route   GET /api/users/:id
// @desc    Get user by ID
// @access  Public
router.get('/:id', async (req: Request, res: Response): Promise<void> => {
  try {
    const user = await User.findById(req.params.id).select('-password');

    if (!user) {
      res.status(404).json({
        success: false,
        message: 'User not found',
      });
      return;
    }

    res.status(200).json({
      success: true,
      data: user,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching user',
      error: error instanceof Error ? error.message : 'Unknown error',
    });
  }
});

// @route   PUT /api/users/profile
// @desc    Update user profile
// @access  Private
router.put('/profile', protect, async (req: any, res: Response): Promise<void> => {
  try {
    const updates = req.body;

    // Don't allow updating certain fields
    delete updates.phone;
    delete updates.password;
    delete updates.rating;
    delete updates.totalRatings;

    const user = await User.findByIdAndUpdate(
      req.user._id,
      updates,
      {
        new: true,
        runValidators: true,
      }
    ).select('-password');

    res.status(200).json({
      success: true,
      data: user,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error updating profile',
      error: error instanceof Error ? error.message : 'Unknown error',
    });
  }
});

export default router;
