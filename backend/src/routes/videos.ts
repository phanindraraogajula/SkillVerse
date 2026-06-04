import express, { Request, Response } from 'express';
import VideoPost from '../models/VideoPost';
import { protect } from '../middleware/auth';

const router = express.Router();

// @route   GET /api/videos
// @desc    Get all video posts
// @access  Public
router.get('/', async (req: Request, res: Response): Promise<void> => {
  try {
    const videos = await VideoPost.find()
      .populate('user', 'name photo skill isVerified')
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: videos.length,
      data: videos,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching videos',
      error: error instanceof Error ? error.message : 'Unknown error',
    });
  }
});

// @route   GET /api/videos/:id
// @desc    Get video by ID
// @access  Public
router.get('/:id', async (req: Request, res: Response): Promise<void> => {
  try {
    const video = await VideoPost.findById(req.params.id)
      .populate('user', 'name photo skill isVerified');

    if (!video) {
      res.status(404).json({
        success: false,
        message: 'Video not found',
      });
      return;
    }

    res.status(200).json({
      success: true,
      data: video,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching video',
      error: error instanceof Error ? error.message : 'Unknown error',
    });
  }
});

// @route   POST /api/videos
// @desc    Create a new video post
// @access  Private
router.post('/', protect, async (req: any, res: Response): Promise<void> => {
  try {
    const videoData = {
      ...req.body,
      user: req.user._id,
    };

    const video = await VideoPost.create(videoData);

    res.status(201).json({
      success: true,
      data: video,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error creating video post',
      error: error instanceof Error ? error.message : 'Unknown error',
    });
  }
});

// @route   POST /api/videos/:id/like
// @desc    Like/Unlike a video
// @access  Private
router.post('/:id/like', protect, async (req: any, res: Response): Promise<void> => {
  try {
    const video = await VideoPost.findById(req.params.id);

    if (!video) {
      res.status(404).json({
        success: false,
        message: 'Video not found',
      });
      return;
    }

    const userId = req.user._id;
    const isLiked = video.likedBy.includes(userId);

    if (isLiked) {
      // Unlike
      video.likedBy = video.likedBy.filter(id => id.toString() !== userId.toString());
      video.likes = Math.max(0, video.likes - 1);
    } else {
      // Like
      video.likedBy.push(userId);
      video.likes += 1;
    }

    await video.save();

    res.status(200).json({
      success: true,
      data: video,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error liking video',
      error: error instanceof Error ? error.message : 'Unknown error',
    });
  }
});

// @route   POST /api/videos/:id/save
// @desc    Save/Unsave a video
// @access  Private
router.post('/:id/save', protect, async (req: any, res: Response): Promise<void> => {
  try {
    const video = await VideoPost.findById(req.params.id);

    if (!video) {
      res.status(404).json({
        success: false,
        message: 'Video not found',
      });
      return;
    }

    const userId = req.user._id;
    const isSaved = video.savedBy.includes(userId);

    if (isSaved) {
      // Unsave
      video.savedBy = video.savedBy.filter(id => id.toString() !== userId.toString());
      video.saves = Math.max(0, video.saves - 1);
    } else {
      // Save
      video.savedBy.push(userId);
      video.saves += 1;
    }

    await video.save();

    res.status(200).json({
      success: true,
      data: video,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error saving video',
      error: error instanceof Error ? error.message : 'Unknown error',
    });
  }
});

export default router;
