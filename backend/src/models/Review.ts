import mongoose, { Document, Schema } from 'mongoose';

export interface IReview extends Document {
  worker: mongoose.Types.ObjectId;
  customer: mongoose.Types.ObjectId;
  job?: mongoose.Types.ObjectId;
  rating: number;
  comment: string;
  createdAt: Date;
  updatedAt: Date;
}

const reviewSchema = new Schema<IReview>({
  worker: {
    type: Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  },
  customer: {
    type: Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  },
  job: {
    type: Schema.Types.ObjectId,
    ref: 'Job',
  },
  rating: {
    type: Number,
    required: [true, 'Please provide a rating'],
    min: [1, 'Rating must be at least 1'],
    max: [5, 'Rating cannot exceed 5'],
  },
  comment: {
    type: String,
    required: [true, 'Please provide a comment'],
    maxlength: [500, 'Comment cannot exceed 500 characters'],
  },
}, {
  timestamps: true,
});

// Update worker's average rating when a review is created
reviewSchema.post('save', async function() {
  const User = mongoose.model('User');

  const stats = await this.model('Review').aggregate([
    { $match: { worker: this.worker } },
    {
      $group: {
        _id: '$worker',
        averageRating: { $avg: '$rating' },
        totalRatings: { $sum: 1 },
      },
    },
  ]);

  if (stats.length > 0) {
    await User.findByIdAndUpdate(this.worker, {
      rating: Math.round(stats[0].averageRating * 10) / 10,
      totalRatings: stats[0].totalRatings,
    });
  }
});

export default mongoose.model<IReview>('Review', reviewSchema);
