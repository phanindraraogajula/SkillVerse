import { useState, useEffect } from 'react';
import { ArrowLeft, MapPin, Clock, DollarSign, Star, CheckCircle, Briefcase, Calendar, Users, Heart, MessageCircle, Share2, Play, UserPlus, UserCheck, Loader2 } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { ReviewModal } from './ReviewModal';
import { reviewsAPI } from '../../services/api';

interface WorkerProfileViewProps {
  worker: {
    id: string;
    name: string;
    skill: string;
    rating: number;
    hourlyRate: string;
    photo: string;
    distance: string;
    location: string;
  };
  onBack: () => void;
  onMessage: () => void;
}

interface WorkerDetails {
  bio: string;
  availability: string;
  hoursPerWeek: string;
  jobsCompleted: number;
  jobsSolvedLastMonth: number;
  workType: 'Company' | 'Independent' | 'Homemaker';
  companyName?: string;
  memberSince: string;
  experienceYears: number;
  followers: number;
  following: number;
  totalReviews: number;
  ratingBreakdown: {
    fiveStars: number;
    fourStars: number;
    threeStars: number;
    twoStars: number;
    oneStars: number;
  };
  skills: string[];
  certifications: string[];
  languages: string[];
  responseTime: string;
  completionRate: number;
  videos: {
    id: string;
    thumbnail: string;
    duration: string;
    likes: number;
    views: number;
    title: string;
  }[];
  reviews: {
    id: string;
    customerName: string;
    customerPhoto: string;
    rating: number;
    comment: string;
    date: string;
    jobTitle: string;
  }[];
}

const workerDetailsData: { [key: string]: WorkerDetails } = {
  '1': {
    bio: 'Professional plumber with 8+ years of experience. Specialized in residential and commercial plumbing. Available for emergency repairs, installations, and maintenance.',
    availability: 'Mon-Sat, 8 AM - 6 PM',
    hoursPerWeek: '40-50 hrs/week',
    jobsCompleted: 487,
    jobsSolvedLastMonth: 23,
    workType: 'Independent',
    memberSince: 'Jan 2020',
    experienceYears: 8,
    followers: 1234,
    following: 345,
    totalReviews: 289,
    ratingBreakdown: {
      fiveStars: 245,
      fourStars: 32,
      threeStars: 8,
      twoStars: 3,
      oneStars: 1,
    },
    skills: ['Pipe Installation', 'Leak Repair', 'Drain Cleaning', 'Water Heater', 'Emergency Repairs'],
    certifications: ['Licensed Plumber', 'EPA Certified', 'OSHA Safety'],
    languages: ['English', 'Spanish'],
    responseTime: '< 1 hour',
    completionRate: 98,
    videos: [
      {
        id: 'v1',
        thumbnail: 'https://images.unsplash.com/photo-1581578949510-fa7315c4c350?w=800',
        duration: '2:45',
        likes: 234,
        views: 1200,
        title: 'How to fix a leaky faucet',
      },
      {
        id: 'v2',
        thumbnail: 'https://images.unsplash.com/photo-1585704032915-c3400ca199e7?w=800',
        duration: '4:12',
        likes: 189,
        views: 890,
        title: 'Installing a new sink',
      },
      {
        id: 'v3',
        thumbnail: 'https://images.unsplash.com/photo-1607472586893-edb57bdc0e39?w=800',
        duration: '3:20',
        likes: 345,
        views: 1500,
        title: 'Bathroom renovation tips',
      },
      {
        id: 'v4',
        thumbnail: 'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?w=800',
        duration: '5:30',
        likes: 567,
        views: 2300,
        title: 'Water heater maintenance',
      },
    ],
    reviews: [
      {
        id: 'r1',
        customerName: 'Sarah Johnson',
        customerPhoto: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400',
        rating: 5,
        comment: 'Michael did an amazing job fixing our kitchen sink! Very professional and quick. Highly recommend!',
        date: '2 days ago',
        jobTitle: 'Kitchen Sink Repair',
      },
      {
        id: 'r2',
        customerName: 'John Smith',
        customerPhoto: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400',
        rating: 5,
        comment: 'Excellent work! Fixed the leak and explained everything clearly. Will hire again.',
        date: '1 week ago',
        jobTitle: 'Bathroom Leak Fix',
      },
      {
        id: 'r3',
        customerName: 'Emily Davis',
        customerPhoto: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=400',
        rating: 4,
        comment: 'Great service, came on time and finished the job professionally.',
        date: '2 weeks ago',
        jobTitle: 'Pipe Installation',
      },
    ],
  },
  '2': {
    bio: 'Full-stack developer specializing in React, Node.js, and cloud technologies. Passionate about building scalable web applications and mentoring junior developers.',
    availability: 'Mon-Fri, 9 AM - 5 PM (Remote)',
    hoursPerWeek: '30-40 hrs/week',
    jobsCompleted: 156,
    jobsSolvedLastMonth: 8,
    workType: 'Company',
    companyName: 'Tech Solutions Inc.',
    memberSince: 'Mar 2021',
    experienceYears: 6,
    followers: 2456,
    following: 678,
    totalReviews: 124,
    ratingBreakdown: {
      fiveStars: 105,
      fourStars: 15,
      threeStars: 3,
      twoStars: 1,
      oneStars: 0,
    },
    skills: ['React', 'Node.js', 'TypeScript', 'MongoDB', 'AWS', 'Docker'],
    certifications: ['AWS Certified', 'React Advanced', 'Scrum Master'],
    languages: ['English', 'Mandarin'],
    responseTime: '< 2 hours',
    completionRate: 96,
    videos: [
      {
        id: 'v1',
        thumbnail: 'https://images.unsplash.com/photo-1587620962725-abab7fe55159?w=800',
        duration: '5:12',
        likes: 567,
        views: 3400,
        title: 'React Hooks Tutorial',
      },
      {
        id: 'v2',
        thumbnail: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=800',
        duration: '8:45',
        likes: 892,
        views: 5200,
        title: 'Building REST APIs',
      },
      {
        id: 'v3',
        thumbnail: 'https://images.unsplash.com/photo-1516116216624-53e697fedbea?w=800',
        duration: '6:30',
        likes: 423,
        views: 2100,
        title: 'TypeScript Best Practices',
      },
    ],
    reviews: [
      {
        id: 'r1',
        customerName: 'Tech Startup Inc',
        customerPhoto: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=400',
        rating: 5,
        comment: 'Outstanding developer! Built our entire platform from scratch. Professional and skilled.',
        date: '1 week ago',
        jobTitle: 'Full Stack Development',
      },
    ],
  },
};

export function WorkerProfileView({ worker, onBack, onMessage }: WorkerProfileViewProps) {
  const [activeTab, setActiveTab] = useState<'about' | 'videos' | 'reviews'>('about');
  const [isFollowing, setIsFollowing] = useState(false);

  const details = workerDetailsData[worker.id] || workerDetailsData['1'];

  const getRatingPercentage = (stars: number) => {
    return ((stars / details.totalReviews) * 100).toFixed(0);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="sticky top-0 bg-white px-6 py-4 flex items-center gap-4 border-b z-10 shadow-sm">
        <button
          onClick={onBack}
          className="w-11 h-11 flex items-center justify-center bg-gray-100 rounded-xl hover:bg-gray-200 transition-all hover:scale-105"
          title="Back"
        >
          <ArrowLeft className="w-6 h-6 text-gray-700" strokeWidth={2.5} />
        </button>
        <h1 className="text-xl text-gray-900">👤 Worker Profile</h1>
      </div>

      {/* Profile Header */}
      <div className="bg-white px-6 py-6 border-b">
        <div className="flex items-start gap-4 mb-4">
          <ImageWithFallback
            src={worker.photo}
            alt={worker.name}
            className="w-24 h-24 rounded-full object-cover border-4 border-blue-100"
          />
          <div className="flex-1">
            <h2 className="text-2xl text-gray-900 mb-1">{worker.name}</h2>
            <p className="text-lg text-blue-600 mb-2">{worker.skill}</p>
            <div className="flex items-center gap-4 text-sm text-gray-600 mb-3">
              <div className="flex items-center gap-1">
                <MapPin className="w-4 h-4" />
                <span>{worker.location} • {worker.distance}</span>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <div className="flex items-center gap-1 bg-yellow-50 px-3 py-1 rounded-full">
                <Star className="w-4 h-4 text-yellow-500 fill-yellow-500" />
                <span className="text-sm text-gray-900">{worker.rating}</span>
                <span className="text-sm text-gray-500">({details.totalReviews})</span>
              </div>
              <div className="flex items-center gap-1 bg-green-50 px-3 py-1 rounded-full">
                <DollarSign className="w-4 h-4 text-green-600" />
                <span className="text-sm text-green-600">{worker.hourlyRate}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-4 mb-4">
          <div className="text-center">
            <div className="text-xl text-gray-900">{details.jobsCompleted}</div>
            <div className="text-xs text-gray-500">Jobs Done</div>
          </div>
          <div className="text-center">
            <div className="text-xl text-gray-900">{details.followers}</div>
            <div className="text-xs text-gray-500">Followers</div>
          </div>
          <div className="text-center">
            <div className="text-xl text-gray-900">{details.following}</div>
            <div className="text-xs text-gray-500">Following</div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex gap-3">
          <button
            onClick={onMessage}
            className="flex-1 bg-blue-600 text-white py-3 px-6 rounded-xl hover:bg-blue-700 transition-colors flex items-center justify-center gap-2"
          >
            <MessageCircle className="w-5 h-5" />
            <span>Message</span>
          </button>
          <button
            onClick={() => setIsFollowing(!isFollowing)}
            className={`flex-1 py-3 px-6 rounded-xl transition-colors flex items-center justify-center gap-2 ${
              isFollowing
                ? 'bg-gray-200 text-gray-700'
                : 'bg-purple-600 text-white hover:bg-purple-700'
            }`}
          >
            {isFollowing ? <UserCheck className="w-5 h-5" /> : <UserPlus className="w-5 h-5" />}
            <span>{isFollowing ? 'Following' : 'Follow'}</span>
          </button>
        </div>
      </div>

      {/* Tabs */}
      <div className="bg-white border-b sticky top-[73px] z-10">
        <div className="flex">
          <button
            onClick={() => setActiveTab('about')}
            className={`flex-1 py-4 transition-colors ${
              activeTab === 'about'
                ? 'text-blue-600 border-b-2 border-blue-600'
                : 'text-gray-600'
            }`}
          >
            About
          </button>
          <button
            onClick={() => setActiveTab('videos')}
            className={`flex-1 py-4 transition-colors ${
              activeTab === 'videos'
                ? 'text-blue-600 border-b-2 border-blue-600'
                : 'text-gray-600'
            }`}
          >
            Videos ({details.videos.length})
          </button>
          <button
            onClick={() => setActiveTab('reviews')}
            className={`flex-1 py-4 transition-colors ${
              activeTab === 'reviews'
                ? 'text-blue-600 border-b-2 border-blue-600'
                : 'text-gray-600'
            }`}
          >
            Reviews
          </button>
        </div>
      </div>

      {/* Content */}
      <div className="p-6">
        {activeTab === 'about' && (
          <div className="space-y-6">
            {/* Bio */}
            <div className="bg-white rounded-2xl p-5">
              <h3 className="text-lg text-gray-900 mb-3">About</h3>
              <p className="text-gray-600">{details.bio}</p>
            </div>

            {/* Key Stats */}
            <div className="bg-white rounded-2xl p-5">
              <h3 className="text-lg text-gray-900 mb-4">Key Statistics</h3>
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                      <CheckCircle className="w-5 h-5 text-blue-600" />
                    </div>
                    <div>
                      <div className="text-sm text-gray-500">Jobs This Month</div>
                      <div className="text-lg text-gray-900">{details.jobsSolvedLastMonth} solved</div>
                    </div>
                  </div>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
                      <Clock className="w-5 h-5 text-green-600" />
                    </div>
                    <div>
                      <div className="text-sm text-gray-500">Response Time</div>
                      <div className="text-lg text-gray-900">{details.responseTime}</div>
                    </div>
                  </div>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-purple-100 rounded-full flex items-center justify-center">
                      <Star className="w-5 h-5 text-purple-600" />
                    </div>
                    <div>
                      <div className="text-sm text-gray-500">Completion Rate</div>
                      <div className="text-lg text-gray-900">{details.completionRate}%</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Availability & Work Info */}
            <div className="bg-white rounded-2xl p-5">
              <h3 className="text-lg text-gray-900 mb-4">Work Details</h3>
              <div className="space-y-3">
                <div className="flex items-start gap-3">
                  <Clock className="w-5 h-5 text-gray-400 mt-0.5" />
                  <div>
                    <div className="text-sm text-gray-500">Availability</div>
                    <div className="text-gray-900">{details.availability}</div>
                    <div className="text-sm text-gray-600">{details.hoursPerWeek}</div>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Briefcase className="w-5 h-5 text-gray-400 mt-0.5" />
                  <div>
                    <div className="text-sm text-gray-500">Work Type</div>
                    <div className="text-gray-900">{details.workType}</div>
                    {details.companyName && (
                      <div className="text-sm text-gray-600">{details.companyName}</div>
                    )}
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Calendar className="w-5 h-5 text-gray-400 mt-0.5" />
                  <div>
                    <div className="text-sm text-gray-500">Member Since</div>
                    <div className="text-gray-900">{details.memberSince}</div>
                    <div className="text-sm text-gray-600">{details.experienceYears} years experience</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Skills */}
            <div className="bg-white rounded-2xl p-5">
              <h3 className="text-lg text-gray-900 mb-3">Skills</h3>
              <div className="flex flex-wrap gap-2">
                {details.skills.map((skill, idx) => (
                  <span
                    key={idx}
                    className="px-3 py-1 bg-blue-50 text-blue-600 rounded-full text-sm"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            {/* Certifications */}
            <div className="bg-white rounded-2xl p-5">
              <h3 className="text-lg text-gray-900 mb-3">Certifications</h3>
              <div className="space-y-2">
                {details.certifications.map((cert, idx) => (
                  <div key={idx} className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-green-600" />
                    <span className="text-gray-700">{cert}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Languages */}
            <div className="bg-white rounded-2xl p-5">
              <h3 className="text-lg text-gray-900 mb-3">Languages</h3>
              <div className="flex gap-2">
                {details.languages.map((lang, idx) => (
                  <span
                    key={idx}
                    className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-sm"
                  >
                    {lang}
                  </span>
                ))}
              </div>
            </div>
          </div>
        )}

        {activeTab === 'videos' && (
          <div>
            <div className="grid grid-cols-2 gap-2 mb-6">
              {details.videos.map((video) => (
                <div
                  key={video.id}
                  className="relative aspect-square bg-black rounded-xl overflow-hidden cursor-pointer group"
                >
                  <ImageWithFallback
                    src={video.thumbnail}
                    alt={video.title}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-40 transition-all flex items-center justify-center">
                    <Play className="w-12 h-12 text-white opacity-0 group-hover:opacity-100 transition-all" fill="white" />
                  </div>
                  <div className="absolute bottom-2 right-2 bg-black bg-opacity-75 text-white text-xs px-2 py-1 rounded">
                    {video.duration}
                  </div>
                  <div className="absolute top-2 left-2 right-2 flex items-center justify-between opacity-0 group-hover:opacity-100 transition-all">
                    <div className="flex items-center gap-1 bg-black bg-opacity-75 text-white text-xs px-2 py-1 rounded">
                      <Heart className="w-3 h-3" />
                      <span>{video.likes}</span>
                    </div>
                    <div className="flex items-center gap-1 bg-black bg-opacity-75 text-white text-xs px-2 py-1 rounded">
                      <Users className="w-3 h-3" />
                      <span>{video.views}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'reviews' && (
          <div className="space-y-6">
            {/* Rating Overview */}
            <div className="bg-white rounded-2xl p-5">
              <div className="flex items-start gap-6 mb-4">
                <div className="text-center">
                  <div className="text-4xl text-gray-900 mb-1">{worker.rating}</div>
                  <div className="flex items-center gap-1 mb-1">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className="w-4 h-4 text-yellow-500 fill-yellow-500"
                      />
                    ))}
                  </div>
                  <div className="text-sm text-gray-500">{details.totalReviews} reviews</div>
                </div>
                <div className="flex-1 space-y-2">
                  {[5, 4, 3, 2, 1].map((stars) => {
                    const count = details.ratingBreakdown[`${stars === 5 ? 'five' : stars === 4 ? 'four' : stars === 3 ? 'three' : stars === 2 ? 'two' : 'one'}Stars` as keyof typeof details.ratingBreakdown];
                    return (
                      <div key={stars} className="flex items-center gap-2">
                        <span className="text-sm text-gray-600 w-8">{stars}★</span>
                        <div className="flex-1 h-2 bg-gray-200 rounded-full overflow-hidden">
                          <div
                            className="h-full bg-yellow-500"
                            style={{ width: `${getRatingPercentage(count)}%` }}
                          />
                        </div>
                        <span className="text-sm text-gray-500 w-12 text-right">
                          {getRatingPercentage(count)}%
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Individual Reviews */}
            <div className="space-y-4">
              {details.reviews.map((review) => (
                <div key={review.id} className="bg-white rounded-2xl p-5">
                  <div className="flex items-start gap-3 mb-3">
                    <ImageWithFallback
                      src={review.customerPhoto}
                      alt={review.customerName}
                      className="w-12 h-12 rounded-full object-cover"
                    />
                    <div className="flex-1">
                      <h4 className="text-gray-900">{review.customerName}</h4>
                      <div className="flex items-center gap-2 mb-1">
                        <div className="flex items-center gap-1">
                          {[...Array(5)].map((_, i) => (
                            <Star
                              key={i}
                              className={`w-3 h-3 ${
                                i < review.rating
                                  ? 'text-yellow-500 fill-yellow-500'
                                  : 'text-gray-300'
                              }`}
                            />
                          ))}
                        </div>
                        <span className="text-sm text-gray-500">{review.date}</span>
                      </div>
                      <p className="text-sm text-blue-600 mb-2">{review.jobTitle}</p>
                      <p className="text-gray-600">{review.comment}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
