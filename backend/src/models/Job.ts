import mongoose, { Document, Schema } from 'mongoose';

export interface IJob extends Document {
  title: string;
  description: string;
  category: string;
  requiredSkill: string;

  // Job details
  jobType: 'Full-time' | 'Part-time' | 'Contract' | 'Temporary' | 'Volunteer' | 'Internship';
  payType: 'Per Hour' | 'Fixed Price' | 'Per Day' | 'Per Week' | 'Per Month';
  payAmount: number;

  // Location
  location: {
    address: string;
    city: string;
    coordinates: {
      lat: number;
      lng: number;
    };
  };

  // Job requirements
  experienceRequired?: string;
  educationRequired?: string;
  certifications?: string[];
  qualifications?: string[];

  // Additional details
  responsibilities?: string[];
  benefits?: string[];
  schedule?: string;
  startDate?: Date;
  endDate?: Date;
  isUrgent: boolean;
  positionsAvailable: number;
  totalApplicants: number;

  // Posted by
  postedBy: mongoose.Types.ObjectId;
  customerName: string;
  customerPhoto?: string;
  customerRating?: number;
  companyName?: string;

  // Status
  status: 'Open' | 'Closed' | 'In Progress' | 'Completed';

  // Timestamps
  createdAt: Date;
  updatedAt: Date;
}

const jobSchema = new Schema<IJob>({
  title: {
    type: String,
    required: [true, 'Please provide a job title'],
    trim: true,
  },
  description: {
    type: String,
    required: [true, 'Please provide a job description'],
  },
  category: {
    type: String,
    required: true,
  },
  requiredSkill: {
    type: String,
    required: true,
  },

  jobType: {
    type: String,
    enum: ['Full-time', 'Part-time', 'Contract', 'Temporary', 'Volunteer', 'Internship'],
    required: true,
  },
  payType: {
    type: String,
    enum: ['Per Hour', 'Fixed Price', 'Per Day', 'Per Week', 'Per Month'],
    required: true,
  },
  payAmount: {
    type: Number,
    required: true,
  },

  location: {
    address: {
      type: String,
      required: true,
    },
    city: String,
    coordinates: {
      lat: Number,
      lng: Number,
    },
  },

  experienceRequired: String,
  educationRequired: String,
  certifications: [String],
  qualifications: [String],

  responsibilities: [String],
  benefits: [String],
  schedule: String,
  startDate: Date,
  endDate: Date,
  isUrgent: {
    type: Boolean,
    default: false,
  },
  positionsAvailable: {
    type: Number,
    default: 1,
  },
  totalApplicants: {
    type: Number,
    default: 0,
  },

  postedBy: {
    type: Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  },
  customerName: {
    type: String,
    required: true,
  },
  customerPhoto: String,
  customerRating: Number,
  companyName: String,

  status: {
    type: String,
    enum: ['Open', 'Closed', 'In Progress', 'Completed'],
    default: 'Open',
  },
}, {
  timestamps: true,
});

// Index for location-based queries
jobSchema.index({ 'location.coordinates': '2dsphere' });

export default mongoose.model<IJob>('Job', jobSchema);
