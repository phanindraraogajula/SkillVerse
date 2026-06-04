import express, { Request, Response } from 'express';
import Message from '../models/Message';
import { protect } from '../middleware/auth';

const router = express.Router();

// @route   GET /api/messages/:conversationId
// @desc    Get messages by conversation ID
// @access  Private
router.get('/:conversationId', protect, async (req: any, res: Response): Promise<void> => {
  try {
    const messages = await Message.find({ conversationId: req.params.conversationId })
      .populate('sender', 'name photo')
      .populate('receiver', 'name photo')
      .sort({ createdAt: 1 });

    res.status(200).json({
      success: true,
      count: messages.length,
      data: messages,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching messages',
      error: error instanceof Error ? error.message : 'Unknown error',
    });
  }
});

// @route   GET /api/messages/conversations/list
// @desc    Get all conversations for a user
// @access  Private
router.get('/conversations/list', protect, async (req: any, res: Response): Promise<void> => {
  try {
    const userId = req.user._id;

    // Get unique conversation IDs
    const conversations = await Message.aggregate([
      {
        $match: {
          $or: [
            { sender: userId },
            { receiver: userId },
          ],
        },
      },
      {
        $sort: { createdAt: -1 },
      },
      {
        $group: {
          _id: '$conversationId',
          lastMessage: { $first: '$$ROOT' },
          unreadCount: {
            $sum: {
              $cond: [
                { $and: [
                  { $eq: ['$receiver', userId] },
                  { $eq: ['$isRead', false] },
                ]},
                1,
                0,
              ],
            },
          },
        },
      },
      {
        $lookup: {
          from: 'users',
          localField: 'lastMessage.sender',
          foreignField: '_id',
          as: 'senderInfo',
        },
      },
      {
        $lookup: {
          from: 'users',
          localField: 'lastMessage.receiver',
          foreignField: '_id',
          as: 'receiverInfo',
        },
      },
    ]);

    res.status(200).json({
      success: true,
      count: conversations.length,
      data: conversations,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching conversations',
      error: error instanceof Error ? error.message : 'Unknown error',
    });
  }
});

// @route   POST /api/messages
// @desc    Send a message
// @access  Private
router.post('/', protect, async (req: any, res: Response): Promise<void> => {
  try {
    const { receiver, message, conversationId } = req.body;

    const newMessage = await Message.create({
      conversationId,
      sender: req.user._id,
      receiver,
      message,
    });

    const populatedMessage = await Message.findById(newMessage._id)
      .populate('sender', 'name photo')
      .populate('receiver', 'name photo');

    res.status(201).json({
      success: true,
      data: populatedMessage,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error sending message',
      error: error instanceof Error ? error.message : 'Unknown error',
    });
  }
});

// @route   PUT /api/messages/:id/read
// @desc    Mark message as read
// @access  Private
router.put('/:id/read', protect, async (req: any, res: Response): Promise<void> => {
  try {
    const message = await Message.findByIdAndUpdate(
      req.params.id,
      { isRead: true },
      { new: true }
    );

    if (!message) {
      res.status(404).json({
        success: false,
        message: 'Message not found',
      });
      return;
    }

    res.status(200).json({
      success: true,
      data: message,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error updating message',
      error: error instanceof Error ? error.message : 'Unknown error',
    });
  }
});

export default router;
