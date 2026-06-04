import express, { Request, Response } from 'express';
import Review from '../models/Review';
import { protect } from '../middleware/auth';

const router = express.Router();

// @route   GET /api/reviews/worker/:workerId
// @desc    Get all reviews for a worker
// @access  Public
router.get('/worker/:workerId', async (req: Request, res: Response): Promise<void> => {
  try {
    const reviews = await Review.find({ worker: req.params.workerId })
      .populate('customer', 'name photo')
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: reviews.length,
      data: reviews,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching reviews',
      error: error instanceof Error ? error.message : 'Unknown error',
    });
  }
});

// @route   POST /api/reviews
// @desc    Create a review
// @access  Private
router.post('/', protect, async (req: any, res: Response): Promise<void> => {
  try {
    const reviewData = {
      ...req.body,
      customer: req.user._id,
    };

    // Check if user already reviewed this worker for this job
    if (req.body.job) {
      const existingReview = await Review.findOne({
        worker: req.body.worker,
        customer: req.user._id,
        job: req.body.job,
      });

      if (existingReview) {
        res.status(400).json({
          success: false,
          message: 'You have already reviewed this worker for this job',
        });
        return;
      }
    }

    const review = await Review.create(reviewData);

    const populatedReview = await Review.findById(review._id)
      .populate('customer', 'name photo')
      .populate('worker', 'name photo skill');

    res.status(201).json({
      success: true,
      data: populatedReview,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error creating review',
      error: error instanceof Error ? error.message : 'Unknown error',
    });
  }
});

// @route   PUT /api/reviews/:id
// @desc    Update a review
// @access  Private
router.put('/:id', protect, async (req: any, res: Response): Promise<void> => {
  try {
    let review = await Review.findById(req.params.id);

    if (!review) {
      res.status(404).json({
        success: false,
        message: 'Review not found',
      });
      return;
    }

    // Check if user is the review owner
    if (review.customer.toString() !== req.user._id.toString()) {
      res.status(403).json({
        success: false,
        message: 'Not authorized to update this review',
      });
      return;
    }

    review = await Review.findByIdAndUpdate(
      req.params.id,
      req.body,
      {
        new: true,
        runValidators: true,
      }
    );

    res.status(200).json({
      success: true,
      data: review,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error updating review',
      error: error instanceof Error ? error.message : 'Unknown error',
    });
  }
});

// @route   DELETE /api/reviews/:id
// @desc    Delete a review
// @access  Private
router.delete('/:id', protect, async (req: any, res: Response): Promise<void> => {
  try {
    const review = await Review.findById(req.params.id);

    if (!review) {
      res.status(404).json({
        success: false,
        message: 'Review not found',
      });
      return;
    }

    // Check if user is the review owner
    if (review.customer.toString() !== req.user._id.toString()) {
      res.status(403).json({
        success: false,
        message: 'Not authorized to delete this review',
      });
      return;
    }

    await review.deleteOne();

    res.status(200).json({
      success: true,
      message: 'Review deleted successfully',
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error deleting review',
      error: error instanceof Error ? error.message : 'Unknown error',
    });
  }
});

export default router;
