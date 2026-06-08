import express, { Request, Response } from 'express';
import Job from '../models/Job';
import { protect } from '../middleware/auth';

const router = express.Router();

// @route   GET /api/jobs
// @desc    Get all jobs with filtering
// @access  Public
router.get('/', async (req: Request, res: Response): Promise<void> => {
  try {
    const { category, location, status } = req.query;

    let query: any = {};

    if (category && category !== 'All') {
      query.requiredSkill = category;
    }

    if (status) {
      query.status = status;
    } else {
      query.status = 'Open';
    }

    const jobs = await Job.find(query)
      .populate('postedBy', 'name photo rating')
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: jobs.length,
      data: jobs,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching jobs',
      error: error instanceof Error ? error.message : 'Unknown error',
    });
  }
});

// @route   GET /api/jobs/:id
// @desc    Get job by ID
// @access  Public
router.get('/:id', async (req: Request, res: Response): Promise<void> => {
  try {
    const job = await Job.findById(req.params.id)
      .populate('postedBy', 'name photo rating companyName');

    if (!job) {
      res.status(404).json({
        success: false,
        message: 'Job not found',
      });
      return;
    }

    res.status(200).json({
      success: true,
      data: job,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching job',
      error: error instanceof Error ? error.message : 'Unknown error',
    });
  }
});

// @route   POST /api/jobs
// @desc    Create a new job
// @access  Private
router.post('/', protect, async (req: any, res: Response): Promise<void> => {
  try {
    const jobData = {
      ...req.body,
      postedBy: req.user._id,
      customerName: req.user.name,
      customerPhoto: req.user.photo,
      customerRating: req.user.rating,
      companyName: req.user.companyName,
    };

    const job = await Job.create(jobData);

    res.status(201).json({
      success: true,
      data: job,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error creating job',
      error: error instanceof Error ? error.message : 'Unknown error',
    });
  }
});

// @route   PUT /api/jobs/:id
// @desc    Update job
// @access  Private
router.put('/:id', protect, async (req: any, res: Response): Promise<void> => {
  try {
    let job = await Job.findById(req.params.id);

    if (!job) {
      res.status(404).json({
        success: false,
        message: 'Job not found',
      });
      return;
    }

    // Check if user is the job owner
    if (job.postedBy.toString() !== req.user._id.toString()) {
      res.status(403).json({
        success: false,
        message: 'Not authorized to update this job',
      });
      return;
    }

    job = await Job.findByIdAndUpdate(
      req.params.id,
      req.body,
      {
        new: true,
        runValidators: true,
      }
    );

    res.status(200).json({
      success: true,
      data: job,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error updating job',
      error: error instanceof Error ? error.message : 'Unknown error',
    });
  }
});


// @route   DELETE /api/jobs/:id
// @desc    Delete job
// @access  Private
router.delete('/:id', protect, async (req: any, res: Response): Promise<void> => {
  try {
    const job = await Job.findById(req.params.id);

    if (!job) {
      res.status(404).json({
        success: false,
        message: 'Job not found',
      });
      return;
    }

    // Check if user is the job owner
    if (job.postedBy.toString() !== req.user._id.toString()) {
      res.status(403).json({
        success: false,
        message: 'Not authorized to delete this job',
      });
      return;
    }

    await job.deleteOne();

    res.status(200).json({
      success: true,
      message: 'Job deleted successfully',
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error deleting job',
      error: error instanceof Error ? error.message : 'Unknown error',
    });
  }
});
// Apply for a job
router.post('/:id/apply', protect, async (req: any, res: Response): Promise<void> => {
  try {
    const job = await Job.findById(req.params.id);
    if (!job) {
      res.status(404).json({ success: false, message: 'Job not found' });
      return;
    }
    job.totalApplicants = (job.totalApplicants || 0) + 1;
    await job.save();
    res.status(200).json({ success: true, message: 'Applied successfully!' });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Failed to apply' });
  }
});

export default router;
