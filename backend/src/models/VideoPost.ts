import mongoose, { Document, Schema } from 'mongoose';

export interface IVideoPost extends Document {
  user: mongoose.Types.ObjectId;
  videoUrl: string;
  thumbnailUrl: string;
  duration: string;
  caption: string;
  skills: string[];
  type: 'Skill Showcase' | 'Tutorial Video';

  // Engagement
  likes: number;
  likedBy: mongoose.Types.ObjectId[];
  comments: number;
  shares: number;
  saves: number;
  savedBy: mongoose.Types.ObjectId[];

  // Timestamps
  createdAt: Date;
  updatedAt: Date;
}

const videoPostSchema = new Schema<IVideoPost>({
  user: {
    type: Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  },
  videoUrl: {
    type: String,
    required: [true, 'Please provide a video URL'],
  },
  thumbnailUrl: {
    type: String,
    required: true,
  },
  duration: {
    type: String,
    required: true,
  },
  caption: {
    type: String,
    required: [true, 'Please provide a caption'],
    maxlength: [500, 'Caption cannot exceed 500 characters'],
  },
  skills: [{
    type: String,
    required: true,
  }],
  type: {
    type: String,
    enum: ['Skill Showcase', 'Tutorial Video'],
    required: true,
  },

  likes: {
    type: Number,
    default: 0,
  },
  likedBy: [{
    type: Schema.Types.ObjectId,
    ref: 'User',
  }],
  comments: {
    type: Number,
    default: 0,
  },
  shares: {
    type: Number,
    default: 0,
  },
  saves: {
    type: Number,
    default: 0,
  },
  savedBy: [{
    type: Schema.Types.ObjectId,
    ref: 'User',
  }],
}, {
  timestamps: true,
});

export default mongoose.model<IVideoPost>('VideoPost', videoPostSchema);
