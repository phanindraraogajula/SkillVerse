import mongoose, { Document, Schema } from 'mongoose';
import bcrypt from 'bcryptjs';

export interface IUser extends Document {
  name: string;
  phone: string;
  email?: string;
  password?: string;
  userType: 'worker' | 'customer' | 'company';
  photo?: string;
  bio?: string;
  location: {
    address: string;
    city: string;
    coordinates: {
      lat: number;
      lng: number;
    };
  };

  // Worker-specific fields
  skill?: string;
  skills?: string[];
  hourlyRate?: number;
  rating?: number;
  totalRatings?: number;
  jobsCompleted?: number;
  jobsSolvedLastMonth?: number;
  availability?: 'Available' | 'Busy' | 'Offline';
  hoursPerWeek?: string;
  responseTime?: string;
  completionRate?: number;
  workType?: 'Company' | 'Independent' | 'Homemaker';
  certifications?: string[];
  languages?: string[];
  experience?: string;
  education?: string;

  // Company-specific fields
  companyName?: string;
  companySize?: string;
  industry?: string;

  // Social
  followers?: number;
  following?: number;

  // Verification
  isVerified: boolean;
  isPhoneVerified: boolean;

  // Timestamps
  createdAt: Date;
  updatedAt: Date;

  // Methods
  comparePassword(candidatePassword: string): Promise<boolean>;
}

const userSchema = new Schema<IUser>({
  name: {
    type: String,
    required: [true, 'Please provide a name'],
    trim: true,
  },
  phone: {
    type: String,
    required: [true, 'Please provide a phone number'],
    unique: true,
  },
  email: {
    type: String,
    trim: true,
    lowercase: true,
  },
  password: {
    type: String,
    select: false,
  },
  userType: {
    type: String,
    enum: ['worker', 'customer', 'company'],
    required: true,
  },
  photo: String,
  bio: String,
  location: {
    address: String,
    city: String,
    coordinates: {
      lat: Number,
      lng: Number,
    },
  },

  // Worker fields
  skill: String,
  skills: [String],
  hourlyRate: Number,
  rating: {
    type: Number,
    default: 0,
  },
  totalRatings: {
    type: Number,
    default: 0,
  },
  jobsCompleted: {
    type: Number,
    default: 0,
  },
  jobsSolvedLastMonth: {
    type: Number,
    default: 0,
  },
  availability: {
    type: String,
    enum: ['Available', 'Busy', 'Offline'],
    default: 'Available',
  },
  hoursPerWeek: String,
  responseTime: String,
  completionRate: {
    type: Number,
    default: 100,
  },
  workType: {
    type: String,
    enum: ['Company', 'Independent', 'Homemaker'],
  },
  certifications: [String],
  languages: [String],
  experience: String,
  education: String,

  // Company fields
  companyName: String,
  companySize: String,
  industry: String,

  // Social
  followers: {
    type: Number,
    default: 0,
  },
  following: {
    type: Number,
    default: 0,
  },

  // Verification
  isVerified: {
    type: Boolean,
    default: false,
  },
  isPhoneVerified: {
    type: Boolean,
    default: false,
  },
}, {
  timestamps: true,
});

// Hash password before saving
userSchema.pre('save', async function(next) {
  if (!this.isModified('password') || !this.password) {
    return next();
  }

  const salt = await bcrypt.genSalt(10);
  this.password = await bcrypt.hash(this.password, salt);
  next();
});

// Compare password method
userSchema.methods.comparePassword = async function(candidatePassword: string): Promise<boolean> {
  if (!this.password) return false;
  return await bcrypt.compare(candidatePassword, this.password);
};

export default mongoose.model<IUser>('User', userSchema);
