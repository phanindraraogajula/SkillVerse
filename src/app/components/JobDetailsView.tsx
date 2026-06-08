import { useState } from 'react';
import { ArrowLeft, MapPin, Clock, DollarSign, Star, Briefcase, Calendar, Users, Award, CheckCircle, AlertCircle, Send, BookmarkPlus, Bookmark, Share2 } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { Loader2 } from 'lucide-react';
import { jobsAPI } from '../../services/api';
interface JobDetailsViewProps {
  
  job: {
    id: string;
    title: string;
    description: string;
    pay: string;
    distance: string;
    time: string;
    location: string;
    customerName: string;
    customerRating: number;
    customerPhoto: string;
    requiredSkill: string;
  };
  onBack: () => void;
  onApply: () => void;
  onMessage: () => void;
}

interface JobFullDetails {
  fullDescription: string;
  jobType: 'Full-time' | 'Part-time' | 'Contract' | 'Temporary' | 'Volunteer' | 'Internship';
  payType: 'Per Hour' | 'Fixed Price' | 'Per Day' | 'Per Week' | 'Per Month';
  payAmount: string;
  payRange?: string;
  positionsAvailable: number;
  totalApplicants: number;
  experienceRequired: string;
  educationRequired: string;
  certifications: string[];
  qualifications: string[];
  responsibilities: string[];
  benefits: string[];
  skills: string[];
  workSchedule: string;
  startDate: string;
  duration: string;
  isUrgent: boolean;
  isRemote: boolean;
  company?: {
    name: string;
    logo: string;
    size: string;
    industry: string;
  };
  contactPerson: {
    name: string;
    photo: string;
    rating: number;
    responseTime: string;
    jobsPosted: number;
  };
}

const jobDetailsData: { [key: string]: JobFullDetails } = {
  '1': {
    fullDescription: 'We need an experienced plumber to fix a leaking kitchen sink urgently. The sink has been leaking for 2 days and needs immediate attention. The job includes inspecting the pipes, fixing the leak, and ensuring everything is working properly.',
    jobType: 'Contract',
    payType: 'Fixed Price',
    payAmount: '$80',
    positionsAvailable: 1,
    totalApplicants: 8,
    experienceRequired: '2+ years',
    educationRequired: 'High School or equivalent',
    certifications: ['Licensed Plumber', 'EPA Certification (preferred)'],
    qualifications: [
      'Valid plumbing license',
      'Experience with residential plumbing',
      'Own tools and equipment',
      'Reliable transportation',
    ],
    responsibilities: [
      'Inspect kitchen sink and identify leak source',
      'Fix the leak and replace damaged parts if needed',
      'Test all connections to ensure no future leaks',
      'Clean up work area after completion',
    ],
    benefits: [
      'Same-day payment',
      'Potential for future work',
      'Flexible scheduling',
    ],
    skills: ['Pipe Repair', 'Leak Detection', 'Residential Plumbing'],
    workSchedule: 'ASAP - Today or Tomorrow',
    startDate: 'Immediate',
    duration: '2-3 hours',
    isUrgent: true,
    isRemote: false,
    contactPerson: {
      name: 'John Smith',
      photo: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400',
      rating: 4.8,
      responseTime: '< 30 min',
      jobsPosted: 12,
    },
  },
  '2': {
    fullDescription: 'We are looking for a talented full-stack developer to build a modern web application using React and Node.js. This is a 3-month contract position with possibility of extension. You will work remotely and collaborate with our team to deliver a high-quality product.',
    jobType: 'Contract',
    payType: 'Per Hour',
    payAmount: '$120/hr',
    payRange: '$100-150/hr',
    positionsAvailable: 2,
    totalApplicants: 34,
    experienceRequired: '3+ years',
    educationRequired: "Bachelor's degree in Computer Science or related field",
    certifications: ['AWS Certification (preferred)', 'React Advanced Certification (preferred)'],
    qualifications: [
      'Strong experience with React and Node.js',
      'Experience with MongoDB or PostgreSQL',
      'Knowledge of REST API design',
      'Git version control expertise',
      'Strong problem-solving skills',
      'Excellent communication skills',
    ],
    responsibilities: [
      'Design and develop web application features',
      'Write clean, maintainable code',
      'Collaborate with design and product teams',
      'Participate in code reviews',
      'Deploy and maintain applications',
      'Write technical documentation',
    ],
    benefits: [
      'Remote work',
      'Flexible hours',
      'Professional development opportunities',
      'Modern tech stack',
      'Collaborative team environment',
    ],
    skills: ['React', 'Node.js', 'TypeScript', 'MongoDB', 'AWS', 'REST APIs', 'Git'],
    workSchedule: 'Mon-Fri, 9 AM - 5 PM (Flexible)',
    startDate: 'Within 2 weeks',
    duration: '3 months (with extension possibility)',
    isUrgent: false,
    isRemote: true,
    company: {
      name: 'Tech Startup Inc.',
      logo: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=400',
      size: '50-100 employees',
      industry: 'Technology',
    },
    contactPerson: {
      name: 'Tech Startup Inc',
      photo: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=400',
      rating: 4.9,
      responseTime: '< 1 hour',
      jobsPosted: 23,
    },
  },
  '3': {
    fullDescription: 'Looking for a certified electrician to install new light fixtures in 3 bedrooms. This includes removing old fixtures, installing new LED fixtures, and ensuring all electrical connections are safe and up to code.',
    jobType: 'Part-time',
    payType: 'Fixed Price',
    payAmount: '$150',
    positionsAvailable: 1,
    totalApplicants: 15,
    experienceRequired: '3+ years',
    educationRequired: 'Trade School or Apprenticeship',
    certifications: ['Licensed Electrician (Required)', 'OSHA Safety Certification'],
    qualifications: [
      'Valid electrician license',
      'Experience with residential electrical work',
      'Knowledge of local electrical codes',
      'Own tools and safety equipment',
      'Insurance required',
    ],
    responsibilities: [
      'Remove existing light fixtures safely',
      'Install 3 new LED light fixtures',
      'Test all connections and switches',
      'Ensure compliance with electrical codes',
      'Clean up and dispose of old fixtures',
    ],
    benefits: [
      'Payment upon completion',
      'Flexible scheduling',
      'Additional work opportunities',
    ],
    skills: ['Electrical Installation', 'Lighting', 'Residential Electrical', 'Safety Compliance'],
    workSchedule: 'Weekend preferred',
    startDate: 'This weekend',
    duration: '4-6 hours',
    isUrgent: false,
    isRemote: false,
    contactPerson: {
      name: 'Sarah Johnson',
      photo: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400',
      rating: 4.7,
      responseTime: '< 2 hours',
      jobsPosted: 7,
    },
  },
  '4': {
    fullDescription: 'Busy restaurant needs delivery drivers for dinner rush hours. Must have own vehicle, valid driver license, and clean driving record. Tips included on top of hourly rate.',
    jobType: 'Part-time',
    payType: 'Per Hour',
    payAmount: '$25/hr',
    payRange: '$25-35/hr (with tips)',
    positionsAvailable: 5,
    totalApplicants: 42,
    experienceRequired: '6+ months delivery experience',
    educationRequired: 'None',
    certifications: ["Valid Driver's License (Required)", 'Food Handler Certificate (preferred)'],
    qualifications: [
      'Own reliable vehicle',
      'Valid driver license',
      'Clean driving record',
      'Smartphone for GPS navigation',
      'Professional appearance',
      'Good customer service skills',
    ],
    responsibilities: [
      'Pick up food orders from restaurant',
      'Deliver orders to customers on time',
      'Handle payments and tips',
      'Maintain professional communication',
      'Keep vehicle clean and presentable',
    ],
    benefits: [
      'Flexible scheduling',
      'Keep 100% of tips',
      'Gas allowance',
      'Weekly pay',
      'Meal discounts',
    ],
    skills: ['Driving', 'Customer Service', 'Time Management', 'Navigation'],
    workSchedule: 'Mon-Sun, 5 PM - 10 PM (Choose your days)',
    startDate: 'This week',
    duration: 'Ongoing',
    isUrgent: true,
    isRemote: false,
    company: {
      name: 'QuickBite Restaurant',
      logo: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=400',
      size: '10-20 employees',
      industry: 'Food & Beverage',
    },
    contactPerson: {
      name: 'QuickBite Restaurant',
      photo: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=400',
      rating: 4.6,
      responseTime: '< 1 hour',
      jobsPosted: 18,
    },
  },
};

export function JobDetailsView({ job, onBack, onApply, onMessage }: JobDetailsViewProps) {
  const [isSaved, setIsSaved] = useState(false);
  const [activeTab, setActiveTab] = useState<'details' | 'company' | 'applicants'>('details');

  const details = jobDetailsData[job.id] || jobDetailsData['1'];

  const getJobTypeColor = (type: string) => {
    switch (type) {
      case 'Full-time':
        return 'bg-green-100 text-green-700';
      case 'Part-time':
        return 'bg-blue-100 text-blue-700';
      case 'Contract':
        return 'bg-purple-100 text-purple-700';
      case 'Temporary':
        return 'bg-orange-100 text-orange-700';
      case 'Volunteer':
        return 'bg-pink-100 text-pink-700';
      default:
        return 'bg-gray-100 text-gray-700';
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="sticky top-0 bg-white px-6 py-4 flex items-center justify-between border-b z-10 shadow-sm">
        <div className="flex items-center gap-4">
          <button
            onClick={onBack}
            className="w-11 h-11 flex items-center justify-center bg-gray-100 rounded-xl hover:bg-gray-200 transition-all hover:scale-105"
            title="Back"
          >
            <ArrowLeft className="w-6 h-6 text-gray-700" strokeWidth={2.5} />
          </button>
          <h1 className="text-xl text-gray-900">💼 Job Details</h1>
        </div>
        <button
          onClick={() => setIsSaved(!isSaved)}
          className="w-11 h-11 flex items-center justify-center bg-gray-100 rounded-xl hover:bg-gray-200 transition-all hover:scale-105"
          title={isSaved ? 'Saved' : 'Save Job'}
        >
          {isSaved ? (
            <Bookmark className="w-6 h-6 text-blue-600" fill="currentColor" strokeWidth={2.5} />
          ) : (
            <BookmarkPlus className="w-6 h-6 text-gray-600" strokeWidth={2.5} />
          )}
        </button>
      </div>

      {/* Job Header */}
      <div className="bg-white px-6 py-6 border-b">
        {details.isUrgent && (
          <div className="flex items-center gap-2 bg-red-50 border border-red-200 px-3 py-2 rounded-lg mb-4">
            <AlertCircle className="w-4 h-4 text-red-600" />
            <span className="text-sm text-red-600">Urgent Hiring</span>
          </div>
        )}

        <h2 className="text-2xl text-gray-900 mb-3">{job.title}</h2>

        {/* Job Type & Pay */}
        <div className="flex flex-wrap gap-2 mb-4">
          <span className={`px-3 py-1 rounded-full text-sm ${getJobTypeColor(details.jobType)}`}>
            {details.jobType}
          </span>
          <span className="px-3 py-1 bg-green-50 text-green-700 rounded-full text-sm flex items-center gap-1">
            <DollarSign className="w-4 h-4" />
            {details.payAmount} {details.payType}
          </span>
          {details.isRemote && (
            <span className="px-3 py-1 bg-blue-50 text-blue-700 rounded-full text-sm">
              Remote
            </span>
          )}
        </div>

        {/* Location & Posted Time */}
        <div className="flex items-center gap-4 text-sm text-gray-600 mb-4">
          <div className="flex items-center gap-1">
            <MapPin className="w-4 h-4" />
            <span>{job.location} • {job.distance}</span>
          </div>
          <div className="flex items-center gap-1">
            <Clock className="w-4 h-4" />
            <span>{job.time}</span>
          </div>
        </div>

        {/* Positions & Applicants */}
        <div className="grid grid-cols-2 gap-4 mb-4">
          <div className="bg-blue-50 rounded-xl p-4">
            <div className="flex items-center gap-2 mb-1">
              <Users className="w-5 h-5 text-blue-600" />
              <span className="text-sm text-gray-600">Positions</span>
            </div>
            <div className="text-2xl text-gray-900">{details.positionsAvailable}</div>
            <div className="text-xs text-gray-500">Available</div>
          </div>
          <div className="bg-purple-50 rounded-xl p-4">
            <div className="flex items-center gap-2 mb-1">
              <Briefcase className="w-5 h-5 text-purple-600" />
              <span className="text-sm text-gray-600">Applicants</span>
            </div>
            <div className="text-2xl text-gray-900">{details.totalApplicants}</div>
            <div className="text-xs text-gray-500">Applied</div>
          </div>
        </div>

        {/* Contact Person */}
        <div className="flex items-center gap-3 bg-gray-50 rounded-xl p-4">
          <ImageWithFallback
            src={details.contactPerson.photo}
            alt={details.contactPerson.name}
            className="w-12 h-12 rounded-full object-cover"
          />
          <div className="flex-1">
            <h3 className="text-gray-900">{details.contactPerson.name}</h3>
            <div className="flex items-center gap-3 text-sm text-gray-600">
              <div className="flex items-center gap-1">
                <Star className="w-3 h-3 text-yellow-500 fill-yellow-500" />
                <span>{details.contactPerson.rating}</span>
              </div>
              <span>•</span>
              <span>{details.contactPerson.jobsPosted} jobs posted</span>
            </div>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="bg-white border-b sticky top-[73px] z-10">
        <div className="flex">
          <button
            onClick={() => setActiveTab('details')}
            className={`flex-1 py-4 transition-colors ${
              activeTab === 'details'
                ? 'text-blue-600 border-b-2 border-blue-600'
                : 'text-gray-600'
            }`}
          >
            Job Details
          </button>
          {details.company && (
            <button
              onClick={() => setActiveTab('company')}
              className={`flex-1 py-4 transition-colors ${
                activeTab === 'company'
                  ? 'text-blue-600 border-b-2 border-blue-600'
                  : 'text-gray-600'
              }`}
            >
              Company
            </button>
          )}
        </div>
      </div>

      {/* Content */}
      <div className="p-6 pb-32">
        {activeTab === 'details' && (
          <div className="space-y-6">
            {/* Description */}
            <div className="bg-white rounded-2xl p-5">
              <h3 className="text-lg text-gray-900 mb-3">Job Description</h3>
              <p className="text-gray-600">{details.fullDescription}</p>
            </div>

            {/* Key Information */}
            <div className="bg-white rounded-2xl p-5">
              <h3 className="text-lg text-gray-900 mb-4">Key Information</h3>
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <Calendar className="w-5 h-5 text-gray-400 mt-0.5" />
                  <div className="flex-1">
                    <div className="text-sm text-gray-500">Start Date</div>
                    <div className="text-gray-900">{details.startDate}</div>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Clock className="w-5 h-5 text-gray-400 mt-0.5" />
                  <div className="flex-1">
                    <div className="text-sm text-gray-500">Duration</div>
                    <div className="text-gray-900">{details.duration}</div>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Briefcase className="w-5 h-5 text-gray-400 mt-0.5" />
                  <div className="flex-1">
                    <div className="text-sm text-gray-500">Work Schedule</div>
                    <div className="text-gray-900">{details.workSchedule}</div>
                  </div>
                </div>
                {details.payRange && (
                  <div className="flex items-start gap-3">
                    <DollarSign className="w-5 h-5 text-gray-400 mt-0.5" />
                    <div className="flex-1">
                      <div className="text-sm text-gray-500">Pay Range</div>
                      <div className="text-gray-900">{details.payRange}</div>
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Requirements */}
            <div className="bg-white rounded-2xl p-5">
              <h3 className="text-lg text-gray-900 mb-4">Requirements</h3>
              <div className="space-y-4">
                <div>
                  <div className="text-sm text-gray-500 mb-2">Experience Required</div>
                  <div className="text-gray-900">{details.experienceRequired}</div>
                </div>
                <div>
                  <div className="text-sm text-gray-500 mb-2">Education Required</div>
                  <div className="text-gray-900">{details.educationRequired}</div>
                </div>
              </div>
            </div>

            {/* Certifications */}
            {details.certifications.length > 0 && (
              <div className="bg-white rounded-2xl p-5">
                <h3 className="text-lg text-gray-900 mb-3 flex items-center gap-2">
                  <Award className="w-5 h-5 text-blue-600" />
                  Required Certifications
                </h3>
                <div className="space-y-2">
                  {details.certifications.map((cert, idx) => (
                    <div key={idx} className="flex items-start gap-2">
                      <CheckCircle className="w-4 h-4 text-blue-600 mt-0.5 flex-shrink-0" />
                      <span className="text-gray-700">{cert}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Qualifications */}
            <div className="bg-white rounded-2xl p-5">
              <h3 className="text-lg text-gray-900 mb-3">Qualifications</h3>
              <div className="space-y-2">
                {details.qualifications.map((qual, idx) => (
                  <div key={idx} className="flex items-start gap-2">
                    <CheckCircle className="w-4 h-4 text-green-600 mt-0.5 flex-shrink-0" />
                    <span className="text-gray-700">{qual}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Responsibilities */}
            <div className="bg-white rounded-2xl p-5">
              <h3 className="text-lg text-gray-900 mb-3">Responsibilities</h3>
              <div className="space-y-2">
                {details.responsibilities.map((resp, idx) => (
                  <div key={idx} className="flex items-start gap-2">
                    <div className="w-1.5 h-1.5 bg-gray-400 rounded-full mt-2 flex-shrink-0" />
                    <span className="text-gray-700">{resp}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Benefits */}
            {details.benefits.length > 0 && (
              <div className="bg-white rounded-2xl p-5">
                <h3 className="text-lg text-gray-900 mb-3">Benefits</h3>
                <div className="flex flex-wrap gap-2">
                  {details.benefits.map((benefit, idx) => (
                    <span
                      key={idx}
                      className="px-3 py-2 bg-green-50 text-green-700 rounded-lg text-sm"
                    >
                      {benefit}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {/* Required Skills */}
            <div className="bg-white rounded-2xl p-5">
              <h3 className="text-lg text-gray-900 mb-3">Required Skills</h3>
              <div className="flex flex-wrap gap-2">
                {details.skills.map((skill, idx) => (
                  <span
                    key={idx}
                    className="px-3 py-2 bg-blue-50 text-blue-600 rounded-full text-sm"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </div>
        )}

        {activeTab === 'company' && details.company && (
          <div className="space-y-6">
            <div className="bg-white rounded-2xl p-5">
              <div className="flex items-start gap-4 mb-4">
                <ImageWithFallback
                  src={details.company.logo}
                  alt={details.company.name}
                  className="w-16 h-16 rounded-xl object-cover"
                />
                <div className="flex-1">
                  <h3 className="text-xl text-gray-900 mb-1">{details.company.name}</h3>
                  <p className="text-sm text-gray-600">{details.company.industry}</p>
                </div>
              </div>
              <div className="space-y-3">
                <div className="flex items-center gap-2">
                  <Users className="w-4 h-4 text-gray-400" />
                  <span className="text-gray-700">{details.company.size}</span>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Bottom Action Bar */}
      <div className="fixed bottom-0 left-0 right-0 bg-white border-t px-6 py-4 flex gap-3">
        <button
          onClick={onMessage}
          className="flex-1 border-2 border-blue-600 text-blue-600 py-4 px-6 rounded-xl hover:bg-blue-50 transition-colors flex items-center justify-center gap-2"
        >
          <Send className="w-5 h-5" />
          <span>Message</span>
        </button>
        <button
          onClick={onApply}
          className="flex-1 bg-blue-600 text-white py-4 px-6 rounded-xl hover:bg-blue-700 transition-colors flex items-center justify-center gap-2"
        >
          <Briefcase className="w-5 h-5" />
          <span>Apply Now</span>
        </button>
      </div>
    </div>
  );
}
