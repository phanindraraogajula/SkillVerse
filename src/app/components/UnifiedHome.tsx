import { useState } from 'react';
import { Search, MapPin, Star, Clock, Briefcase, Users, MessageSquare, Settings, Sparkles, DollarSign, TrendingUp, Video, Navigation, SlidersHorizontal, X, Plus } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { PostJobForm } from './PostJobForm';
import { Job, Worker, WorkerProfile, JobPosting } from '../App';
import logoImage from '../../imports/Screenshot_2026-05-31_at_1.32.18_AM.png';

interface UnifiedHomeProps {
  onOpenChat: () => void;
  onOpenSettings: () => void;
  onJobSelect: (job: Job) => void;
  onWorkerSelect: (worker: Worker) => void;
  onOpenVideoFeed: () => void;
  onPostJob: (job: any) => void;
  workerProfile: WorkerProfile;
  customerJobPostings: JobPosting[];
}

const availableJobs: Job[] = [
  {
    id: '1',
    title: 'Need Plumber for Kitchen Sink',
    description: 'Kitchen sink is leaking, need urgent fix',
    pay: '$80',
    distance: '2.3 mi',
    time: 'Posted 2h ago',
    location: 'Downtown',
    customerName: 'John Smith',
    customerRating: 4.8,
    customerPhoto: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400',
    requiredSkill: 'Plumber',
  },
  {
    id: '2',
    title: 'Full Stack Developer Needed',
    description: 'Build a React + Node.js web application',
    pay: '$120/hr',
    distance: '0.8 mi',
    time: 'Posted 5h ago',
    location: 'Tech District',
    customerName: 'Tech Startup Inc',
    customerRating: 4.9,
    customerPhoto: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=400',
    requiredSkill: 'Software Engineer',
  },
  {
    id: '3',
    title: 'Electrician for Home Wiring',
    description: 'Need to install new light fixtures in 3 rooms',
    pay: '$150',
    distance: '4.1 mi',
    time: 'Posted 1d ago',
    location: 'Suburbs',
    customerName: 'Sarah Johnson',
    customerRating: 4.7,
    customerPhoto: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400',
    requiredSkill: 'Electrician',
  },
  {
    id: '4',
    title: 'Delivery Driver Needed',
    description: 'Food delivery for dinner rush hours',
    pay: '$25/hr',
    distance: '1.5 mi',
    time: 'Posted 3h ago',
    location: 'Midtown',
    customerName: 'QuickBite Restaurant',
    customerRating: 4.6,
    customerPhoto: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=400',
    requiredSkill: 'Delivery Driver',
  },
  {
    id: '5',
    title: 'House Cleaning Service',
    description: '3-bedroom house deep cleaning needed',
    pay: '$120',
    distance: '6.2 mi',
    time: 'Posted 1h ago',
    location: 'North Side',
    customerName: 'Emily Carter',
    customerRating: 4.9,
    customerPhoto: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=400',
    requiredSkill: 'Cleaner',
  },
  {
    id: '6',
    title: 'Professional Chef for Event',
    description: 'Private dinner party for 12 guests',
    pay: '$300',
    distance: '8.7 mi',
    time: 'Posted 6h ago',
    location: 'West End',
    customerName: 'Michael Brown',
    customerRating: 4.8,
    customerPhoto: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400',
    requiredSkill: 'Chef',
  },
  {
    id: '7',
    title: 'Interior Painter Needed',
    description: 'Paint 2 bedrooms and living room',
    pay: '$450',
    distance: '12.3 mi',
    time: 'Posted 2d ago',
    location: 'East Valley',
    customerName: 'Lisa Anderson',
    customerRating: 4.5,
    customerPhoto: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400',
    requiredSkill: 'Painter',
  },
];

interface WorkerWithDistance extends Worker {
  distance: string;
  location: string;
}

const availableWorkers: WorkerWithDistance[] = [
  {
    id: '1',
    name: 'Michael Rodriguez',
    skill: 'Plumber',
    rating: 4.9,
    hourlyRate: '$45/hr',
    photo: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=400',
    distance: '1.2 mi',
    location: 'Downtown',
  },
  {
    id: '2',
    name: 'Alex Chen',
    skill: 'Software Engineer',
    rating: 4.8,
    hourlyRate: '$75/hr',
    photo: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=400',
    distance: '3.5 mi',
    location: 'Tech District',
  },
  {
    id: '3',
    name: 'Emma Wilson',
    skill: 'Electrician',
    rating: 4.9,
    hourlyRate: '$50/hr',
    photo: 'https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?w=400',
    distance: '2.8 mi',
    location: 'Midtown',
  },
  {
    id: '4',
    name: 'David Martinez',
    skill: 'Delivery Driver',
    rating: 4.7,
    hourlyRate: '$25/hr',
    photo: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400',
    distance: '0.5 mi',
    location: 'Downtown',
  },
  {
    id: '5',
    name: 'Sarah Thompson',
    skill: 'Cleaner',
    rating: 4.8,
    hourlyRate: '$30/hr',
    photo: 'https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=400',
    distance: '5.1 mi',
    location: 'North Side',
  },
  {
    id: '6',
    name: 'James Cooper',
    skill: 'Chef',
    rating: 4.9,
    hourlyRate: '$60/hr',
    photo: 'https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?w=400',
    distance: '7.3 mi',
    location: 'West End',
  },
  {
    id: '7',
    name: 'Maria Garcia',
    skill: 'Painter',
    rating: 4.6,
    hourlyRate: '$40/hr',
    photo: 'https://images.unsplash.com/photo-1489424731084-a5d8b219a5bb?w=400',
    distance: '9.8 mi',
    location: 'East Valley',
  },
];

const categories = [
  'All',
  'Plumber',
  'Electrician',
  'Software Engineer',
  'Delivery Driver',
  'Chef',
  'Cleaner',
  'Painter',
];

const distanceRanges = [
  { label: 'All', value: 999 },
  { label: 'Within 2 mi', value: 2 },
  { label: 'Within 5 mi', value: 5 },
  { label: 'Within 10 mi', value: 10 },
  { label: 'Within 25 mi', value: 25 },
  { label: 'Within 50 mi', value: 50 },
];

export function UnifiedHome({
  onOpenChat,
  onOpenSettings,
  onJobSelect,
  onWorkerSelect,
  onOpenVideoFeed,
  onPostJob,
  workerProfile,
  customerJobPostings,
}: UnifiedHomeProps) {
  const [activeTab, setActiveTab] = useState<'jobs' | 'workers' | 'videos'>('jobs');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedDistance, setSelectedDistance] = useState(999);
  const [showLocationFilter, setShowLocationFilter] = useState(false);
  const [showPostJobForm, setShowPostJobForm] = useState(false);
  const [userLocation, setUserLocation] = useState('Downtown'); // Mock user location

  const parseDistance = (distanceStr: string): number => {
    const match = distanceStr.match(/(\d+\.?\d*)/);
    return match ? parseFloat(match[0]) : 999;
  };

  const filteredJobs = availableJobs.filter((job) => {
    const matchesCategory = selectedCategory === 'All' || job.requiredSkill === selectedCategory;
    const matchesSearch =
      searchQuery === '' ||
      job.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      job.description.toLowerCase().includes(searchQuery.toLowerCase());
    const jobDistance = parseDistance(job.distance);
    const matchesDistance = selectedDistance === 999 || jobDistance <= selectedDistance;
    return matchesCategory && matchesSearch && matchesDistance;
  });

  const filteredWorkers = availableWorkers.filter((worker) => {
    const matchesCategory = selectedCategory === 'All' || worker.skill === selectedCategory;
    const matchesSearch =
      searchQuery === '' ||
      worker.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      worker.skill.toLowerCase().includes(searchQuery.toLowerCase());
    const workerDistance = parseDistance(worker.distance);
    const matchesDistance = selectedDistance === 999 || workerDistance <= selectedDistance;
    return matchesCategory && matchesSearch && matchesDistance;
  });

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-600 to-purple-600 px-6 py-6">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            {/* Mini Logo */}
            <div className="w-12 h-12 bg-white rounded-xl p-1.5 shadow-lg">
              <ImageWithFallback
                src={logoImage}
                alt="Skillverse"
                className="w-full h-full object-contain"
              />
            </div>
            <div>
              <h1 className="text-2xl text-white mb-1">Skillverse</h1>
              <p className="text-sm text-blue-100">Find skills. Find work.</p>
            </div>
          </div>
          <div className="flex gap-3">
            {/* Messages Button */}
            <button
              onClick={onOpenChat}
              className="relative w-12 h-12 bg-white bg-opacity-20 backdrop-blur-sm rounded-2xl flex flex-col items-center justify-center hover:bg-opacity-30 transition-all hover:scale-105 shadow-lg"
            >
              <MessageSquare className="w-6 h-6 text-white mb-0.5" strokeWidth={2.5} />
              <span className="text-[9px] text-white opacity-90">Messages</span>
              {/* Notification badge */}
              <span className="absolute -top-1.5 -right-1.5 min-w-[20px] h-5 bg-gradient-to-r from-red-500 to-red-600 text-white text-xs rounded-full flex items-center justify-center px-1.5 font-bold shadow-md animate-pulse">
                3
              </span>
            </button>

            {/* Settings Button */}
            <button
              onClick={onOpenSettings}
              className="relative w-12 h-12 bg-white bg-opacity-20 backdrop-blur-sm rounded-2xl flex flex-col items-center justify-center hover:bg-opacity-30 transition-all hover:scale-105 shadow-lg"
            >
              <Settings className="w-6 h-6 text-white mb-0.5" strokeWidth={2.5} />
              <span className="text-[9px] text-white opacity-90">Settings</span>
            </button>
          </div>
        </div>

        {/* Search Bar with Location */}
        <div className="space-y-3">
          <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="text"
              placeholder="Search jobs or workers..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-12 pr-4 py-3 rounded-xl bg-white focus:outline-none focus:ring-2 focus:ring-blue-400"
            />
          </div>

          {/* Location & Distance Filter */}
          <div className="flex gap-2">
            <div className="flex-1 flex items-center gap-2 bg-white bg-opacity-20 px-4 py-2 rounded-xl">
              <Navigation className="w-4 h-4 text-white" />
              <span className="text-sm text-white">{userLocation}</span>
            </div>
            <button
              onClick={() => setShowLocationFilter(!showLocationFilter)}
              className={`flex items-center gap-2 px-4 py-2 rounded-xl transition-colors ${
                selectedDistance !== 999
                  ? 'bg-white text-blue-600'
                  : 'bg-white bg-opacity-20 text-white'
              }`}
            >
              <SlidersHorizontal className="w-4 h-4" />
              <span className="text-sm">
                {selectedDistance === 999 ? 'Distance' : `${selectedDistance} mi`}
              </span>
            </button>
          </div>

          {/* Distance Range Selector */}
          {showLocationFilter && (
            <div className="bg-white rounded-xl p-4 shadow-lg">
              <div className="flex items-center justify-between mb-3">
                <h3 className="text-sm text-gray-900">Filter by Distance</h3>
                <button
                  onClick={() => setShowLocationFilter(false)}
                  className="w-6 h-6 flex items-center justify-center"
                >
                  <X className="w-4 h-4 text-gray-400" />
                </button>
              </div>
              <div className="space-y-2">
                {distanceRanges.map((range) => (
                  <button
                    key={range.value}
                    onClick={() => {
                      setSelectedDistance(range.value);
                      setShowLocationFilter(false);
                    }}
                    className={`w-full text-left px-4 py-2 rounded-lg transition-colors ${
                      selectedDistance === range.value
                        ? 'bg-blue-100 text-blue-600'
                        : 'hover:bg-gray-50 text-gray-700'
                    }`}
                  >
                    {range.label}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Stats Cards */}
      <div className="px-6 -mt-6 mb-6">
        <div className="grid grid-cols-3 gap-3">
          <div className="bg-white rounded-xl p-4 shadow-sm">
            <div className="flex items-center gap-2 mb-1">
              <Briefcase className="w-4 h-4 text-blue-600" />
              <span className="text-xs text-gray-600">Jobs</span>
            </div>
            <div className="text-xl text-gray-900">89</div>
          </div>
          <div className="bg-white rounded-xl p-4 shadow-sm">
            <div className="flex items-center gap-2 mb-1">
              <Users className="w-4 h-4 text-purple-600" />
              <span className="text-xs text-gray-600">Workers</span>
            </div>
            <div className="text-xl text-gray-900">1.2K</div>
          </div>
          <div className="bg-white rounded-xl p-4 shadow-sm">
            <div className="flex items-center gap-2 mb-1">
              <TrendingUp className="w-4 h-4 text-green-600" />
              <span className="text-xs text-gray-600">Active</span>
            </div>
            <div className="text-xl text-gray-900">456</div>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="px-6 mb-4">
        <div className="bg-white rounded-xl p-1 shadow-sm grid grid-cols-3">
          <button
            onClick={() => setActiveTab('jobs')}
            className={`py-3 rounded-lg transition-colors ${
              activeTab === 'jobs'
                ? 'bg-blue-600 text-white'
                : 'text-gray-600'
            }`}
          >
            Company
          </button>
          <button
            onClick={() => setActiveTab('workers')}
            className={`py-3 rounded-lg transition-colors ${
              activeTab === 'workers'
                ? 'bg-purple-600 text-white'
                : 'text-gray-600'
            }`}
          >
            People
          </button>
          <button
            onClick={onOpenVideoFeed}
            className="py-3 rounded-lg transition-colors text-gray-600 flex items-center justify-center gap-2"
          >
            <Video className="w-4 h-4" />
            Post
          </button>
        </div>
      </div>

      {/* Categories */}
      <div className="px-6 mb-4">
        <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`px-4 py-2 rounded-full whitespace-nowrap transition-colors ${
                selectedCategory === category
                  ? 'bg-blue-600 text-white'
                  : 'bg-white text-gray-600 border border-gray-200'
              }`}
            >
              {category}
            </button>
          ))}
        </div>
      </div>

      {/* Content */}
      <div className="px-6 pb-6">
        {activeTab === 'jobs' ? (
          <div className="space-y-4">
            <div className="flex items-center justify-between mb-3">
              <h2 className="text-gray-900">Company Jobs ({filteredJobs.length})</h2>
              <button
                onClick={() => setShowPostJobForm(true)}
                className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-xl hover:bg-blue-700 transition-colors"
              >
                <Plus className="w-4 h-4" />
                <span>Post Job</span>
              </button>
            </div>
            {filteredJobs.map((job) => (
              <div
                key={job.id}
                onClick={() => onJobSelect(job)}
                className="bg-white rounded-2xl p-5 border-2 border-gray-100 hover:border-blue-300 transition-all cursor-pointer"
              >
                <div className="flex items-start gap-4 mb-3">
                  <ImageWithFallback
                    src={job.customerPhoto}
                    alt={job.customerName}
                    className="w-12 h-12 rounded-full object-cover"
                  />
                  <div className="flex-1">
                    <h3 className="text-gray-900 mb-1">{job.title}</h3>
                    <p className="text-sm text-gray-600 mb-2">{job.description}</p>
                    <div className="flex items-center gap-2 text-xs text-gray-500">
                      <span>{job.customerName}</span>
                      <span>•</span>
                      <div className="flex items-center gap-1">
                        <Star className="w-3 h-3 text-yellow-500 fill-yellow-500" />
                        <span>{job.customerRating}</span>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="flex items-center justify-between pt-3 border-t">
                  <div className="flex items-center gap-4 text-sm text-gray-600">
                    <div className="flex items-center gap-1">
                      <DollarSign className="w-4 h-4 text-green-600" />
                      <span className="text-green-600">{job.pay}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <MapPin className="w-4 h-4" />
                      <span>{job.distance}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Clock className="w-4 h-4" />
                      <span>{job.time}</span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="space-y-4">
            <div className="flex items-center justify-between mb-3">
              <h2 className="text-gray-900">Skilled Workers ({filteredWorkers.length})</h2>
              <button
                onClick={() => setShowPostJobForm(true)}
                className="flex items-center gap-2 bg-purple-600 text-white px-4 py-2 rounded-xl hover:bg-purple-700 transition-colors"
              >
                <Plus className="w-4 h-4" />
                <span>Hire Worker</span>
              </button>
            </div>
            {filteredWorkers.map((worker) => (
              <div
                key={worker.id}
                onClick={() => onWorkerSelect(worker)}
                className="bg-white rounded-2xl p-5 border-2 border-gray-100 hover:border-purple-300 transition-all cursor-pointer"
              >
                <div className="flex items-start gap-4">
                  <ImageWithFallback
                    src={worker.photo}
                    alt={worker.name}
                    className="w-16 h-16 rounded-full object-cover"
                  />
                  <div className="flex-1">
                    <h3 className="text-gray-900 mb-1">{worker.name}</h3>
                    <p className="text-sm text-purple-600 mb-2">{worker.skill}</p>
                    <div className="flex items-center gap-3 text-sm flex-wrap">
                      <div className="flex items-center gap-1 text-gray-600">
                        <Star className="w-4 h-4 text-yellow-500 fill-yellow-500" />
                        <span>{worker.rating}</span>
                      </div>
                      <div className="flex items-center gap-1 text-green-600">
                        <DollarSign className="w-4 h-4" />
                        <span>{worker.hourlyRate}</span>
                      </div>
                      <div className="flex items-center gap-1 text-blue-600">
                        <MapPin className="w-3 h-3" />
                        <span className="text-xs">{worker.distance}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Post Job Form Modal */}
      {showPostJobForm && (
        <PostJobForm
          onClose={() => setShowPostJobForm(false)}
          onSubmit={(job) => {
            onPostJob(job);
            setShowPostJobForm(false);
          }}
        />
      )}
    </div>
  );
}
