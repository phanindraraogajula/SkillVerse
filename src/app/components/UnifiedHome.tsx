import { useState, useEffect } from 'react';
import { Search, MapPin, Star, Clock, Briefcase, Users, MessageSquare, Settings, Sparkles, DollarSign, TrendingUp, Video, Plus, Loader2, RefreshCw, AlertCircle } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { PostJobForm } from './PostJobForm';
import { WorkersScreen } from './WorkersScreen';
import { Job, Worker, WorkerProfile, JobPosting } from '../App';
import { useAuth } from '../../context/AuthContext';
import { jobsAPI } from '../../services/api';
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

const categories = ['All', 'Plumber', 'Electrician', 'Software Engineer', 'Delivery Driver', 'Chef', 'Cleaner', 'Painter', 'Carpenter', 'Mechanic'];

function timeAgo(date: string) {
  const diff = Date.now() - new Date(date).getTime();
  const mins = Math.floor(diff / 60000);
  if (mins < 60) return `${mins}m ago`;
  const hrs = Math.floor(mins / 60);
  if (hrs < 24) return `${hrs}h ago`;
  return `${Math.floor(hrs / 24)}d ago`;
}

export function UnifiedHome({
  onOpenChat, onOpenSettings, onJobSelect, onWorkerSelect,
  onOpenVideoFeed, onPostJob, workerProfile, customerJobPostings,
}: UnifiedHomeProps) {
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState<'jobs' | 'workers'>('jobs');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [showPostJob, setShowPostJob] = useState(false);
  const [jobs, setJobs] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const fetchJobs = async () => {
    setLoading(true);
    setError('');
    try {
      const res = await jobsAPI.getAll(
        selectedCategory !== 'All' ? { category: selectedCategory } : undefined
      );
      setJobs(res.data || []);
    } catch (err: any) {
      setError('Could not load jobs. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchJobs(); }, [selectedCategory]);

  const filteredJobs = jobs.filter(job =>
    !searchQuery ||
    job.title?.toLowerCase().includes(searchQuery.toLowerCase()) ||
    job.requiredSkill?.toLowerCase().includes(searchQuery.toLowerCase()) ||
    job.location?.address?.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handlePostJob = async (jobData: any) => {
    try {
      await jobsAPI.create({
        ...jobData,
        category: jobData.skillRequired,
        requiredSkill: jobData.skillRequired,
        location: { address: jobData.location, city: jobData.location },
        payAmount: parseFloat(jobData.payAmount) || 0,
      });
      setShowPostJob(false);
      fetchJobs();
    } catch (err: any) {
      alert('Failed to post job: ' + err.message);
    }
  };

  const isCustomer = true;
  const isWorker = true;

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white px-6 py-4 border-b shadow-sm sticky top-0 z-30">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-blue-100 to-purple-100 rounded-xl p-1.5">
              <ImageWithFallback src={logoImage} alt="Skillverse" className="w-full h-full object-contain" />
            </div>
            <div>
              <h1 className="text-lg font-bold text-gray-900">SkillVerse</h1>
              <p className="text-xs text-gray-500">Hi, {user?.name?.split(' ')[0]} 👋</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <button onClick={onOpenVideoFeed} className="w-9 h-9 flex items-center justify-center rounded-full hover:bg-gray-100">
              <Video className="w-5 h-5 text-gray-600" />
            </button>
            <button onClick={onOpenChat} className="w-9 h-9 flex items-center justify-center rounded-full hover:bg-gray-100">
              <MessageSquare className="w-5 h-5 text-gray-600" />
            </button>
            <button onClick={onOpenSettings} className="w-9 h-9 flex items-center justify-center rounded-full hover:bg-gray-100">
              <Settings className="w-5 h-5 text-gray-600" />
            </button>
          </div>
        </div>

        {/* Search */}
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search jobs, skills, locations..."
            className="w-full pl-10 pr-4 py-2.5 bg-gray-100 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
      </div>

      {/* Stats Banner */}
      <div className="bg-gradient-to-r from-blue-600 to-purple-600 px-6 py-4 text-white">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-blue-100 text-sm">Available Jobs</p>
            <p className="text-3xl font-bold">{jobs.length}</p>
          </div>
          <div className="text-right">
            <p className="text-blue-100 text-sm">Welcome</p>
            <p className="text-lg font-semibold">{user?.name?.split(' ')[0]}</p>
          </div>
          <button
            onClick={() => setShowPostJob(true)}
            className="bg-white text-blue-600 px-4 py-2 rounded-xl font-semibold text-sm flex items-center gap-2 hover:bg-blue-50 transition-colors"
          >
            <Plus className="w-4 h-4" /> Post Job
          </button>
        </div>
      </div>

      {/* Tab Switcher */}
      <div className="bg-white px-4 pt-3 border-b">
        <div className="flex gap-1 bg-gray-100 rounded-xl p-1 mb-3">
          <button
            onClick={() => setActiveTab('jobs')}
            className={`flex-1 flex items-center justify-center gap-2 py-2.5 rounded-lg text-sm font-semibold transition-all ${
              activeTab === 'jobs' ? 'bg-white text-blue-600 shadow-sm' : 'text-gray-500'
            }`}
          >
            <Briefcase className="w-4 h-4" /> Find Jobs
          </button>
          <button
            onClick={() => setActiveTab('workers')}
            className={`flex-1 flex items-center justify-center gap-2 py-2.5 rounded-lg text-sm font-semibold transition-all ${
              activeTab === 'workers' ? 'bg-white text-purple-600 shadow-sm' : 'text-gray-500'
            }`}
          >
            <Users className="w-4 h-4" /> Find Workers
          </button>
        </div>
      </div>

      {/* Categories - jobs tab only */}
      {activeTab === 'jobs' && (
        <div className="px-4 py-3 overflow-x-auto flex gap-2 bg-white border-b">
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-4 py-1.5 rounded-full text-sm font-medium whitespace-nowrap transition-colors ${
                selectedCategory === cat
                  ? 'bg-blue-600 text-white'
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      )}

      {/* Workers Tab */}
      {activeTab === 'workers' && (
        <WorkersScreen onWorkerSelect={onWorkerSelect} />
      )}

      {/* Jobs List */}
      {activeTab === 'jobs' && (
        <div className="p-4 space-y-4 pb-24">
          <div className="flex items-center justify-between">
            <h2 className="font-bold text-gray-900 text-lg">
              {selectedCategory === 'All' ? 'All Jobs' : selectedCategory}
              {!loading && <span className="text-gray-400 font-normal text-sm ml-2">({filteredJobs.length})</span>}
            </h2>
            <button onClick={fetchJobs} className="text-blue-600 hover:text-blue-700">
              <RefreshCw className="w-4 h-4" />
            </button>
          </div>

          {loading && (
            <div className="flex items-center justify-center py-16">
              <div className="text-center">
                <Loader2 className="w-8 h-8 animate-spin text-blue-600 mx-auto mb-2" />
                <p className="text-gray-500 text-sm">Loading jobs...</p>
              </div>
            </div>
          )}

          {error && !loading && (
            <div className="bg-red-50 border border-red-200 rounded-xl p-4 flex items-center gap-3">
              <AlertCircle className="w-5 h-5 text-red-500 flex-shrink-0" />
              <div>
                <p className="text-red-700 text-sm font-medium">{error}</p>
                <button onClick={fetchJobs} className="text-red-600 text-xs underline mt-1">Try again</button>
              </div>
            </div>
          )}

          {!loading && !error && filteredJobs.length === 0 && (
            <div className="text-center py-16">
              <Briefcase className="w-12 h-12 text-gray-300 mx-auto mb-3" />
              <h3 className="text-gray-500 font-medium">No jobs found</h3>
              <p className="text-gray-400 text-sm mt-1">Be the first to post a job!</p>
              <button
                onClick={() => setShowPostJob(true)}
                className="mt-4 bg-blue-600 text-white px-6 py-2 rounded-xl font-medium hover:bg-blue-700"
              >
                Post a Job
              </button>
            </div>
          )}

          {!loading && filteredJobs.map((job) => (
            <button
              key={job._id}
              onClick={() => onJobSelect({
                id: job._id,
                title: job.title,
                description: job.description,
                pay: `$${job.payAmount} ${job.payType}`,
                distance: '2.3 mi',
                time: timeAgo(job.createdAt),
                location: job.location?.address || job.location?.city || 'Remote',
                customerName: job.customerName || 'Anonymous',
                customerRating: job.customerRating || 4.5,
                customerPhoto: job.customerPhoto || '',
                requiredSkill: job.requiredSkill,
              })}
              className="w-full bg-white rounded-2xl p-4 shadow-sm border border-gray-100 text-left hover:shadow-md transition-all hover:border-blue-200"
            >
              <div className="flex items-start justify-between mb-3">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    {job.isUrgent && (
                      <span className="bg-red-100 text-red-600 text-xs px-2 py-0.5 rounded-full font-medium">Urgent</span>
                    )}
                    <span className="bg-blue-100 text-blue-600 text-xs px-2 py-0.5 rounded-full">{job.requiredSkill}</span>
                  </div>
                  <h3 className="font-bold text-gray-900 text-base">{job.title}</h3>
                  <p className="text-gray-500 text-sm mt-1 line-clamp-2">{job.description}</p>
                </div>
                <div className="ml-3 text-right">
                  <p className="font-bold text-green-600">${job.payAmount}</p>
                  <p className="text-xs text-gray-400">{job.payType}</p>
                </div>
              </div>

              <div className="flex items-center gap-4 text-xs text-gray-500">
                <span className="flex items-center gap-1">
                  <MapPin className="w-3 h-3" />
                  {job.location?.address || job.location?.city || 'Remote'}
                </span>
                <span className="flex items-center gap-1">
                  <Clock className="w-3 h-3" />
                  {timeAgo(job.createdAt)}
                </span>
                <span className="flex items-center gap-1">
                  <Users className="w-3 h-3" />
                  {job.totalApplicants || 0} applied
                </span>
              </div>

              <div className="mt-3 pt-3 border-t border-gray-100 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-6 h-6 bg-gray-200 rounded-full overflow-hidden">
                    {job.customerPhoto ? (
                      <img src={job.customerPhoto} alt={job.customerName} className="w-full h-full object-cover" />
                    ) : (
                      <div className="w-full h-full bg-blue-100 flex items-center justify-center text-blue-600 text-xs font-bold">
                        {job.customerName?.[0] || 'U'}
                      </div>
                    )}
                  </div>
                  <span className="text-xs text-gray-600">{job.customerName}</span>
                  {job.customerRating && (
                    <span className="flex items-center gap-0.5 text-xs text-amber-500">
                      <Star className="w-3 h-3 fill-current" /> {job.customerRating}
                    </span>
                  )}
                </div>
                <span className={`text-xs px-2 py-0.5 rounded-full ${
                  job.jobType === 'Full-time' ? 'bg-green-100 text-green-600' :
                  job.jobType === 'Part-time' ? 'bg-yellow-100 text-yellow-600' :
                  'bg-purple-100 text-purple-600'
                }`}>{job.jobType}</span>
              </div>
            </button>
          ))}
        </div>
      )}

      {/* Post Job Modal */}
      {showPostJob && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-end">
          <div className="bg-white w-full rounded-t-3xl max-h-[90vh] overflow-y-auto">
            <PostJobForm onClose={() => setShowPostJob(false)} onSubmit={handlePostJob} />
          </div>
        </div>
      )}
    </div>
  );
}