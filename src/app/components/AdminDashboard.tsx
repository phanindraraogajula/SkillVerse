import { useState, useEffect } from 'react';
import { LayoutDashboard, Users, Briefcase, Video, Star, Loader2, RefreshCw } from 'lucide-react';
import { jobsAPI, usersAPI, videosAPI } from '../../services/api';
import { useAuth } from '../../context/AuthContext';

export function AdminDashboard() {
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState<'overview' | 'users' | 'jobs' | 'videos'>('overview');
  const [stats, setStats] = useState({ users: 0, jobs: 0, videos: 0, reviews: 0 });
  const [users, setUsers] = useState<any[]>([]);
  const [jobs, setJobs] = useState<any[]>([]);
  const [videos, setVideos] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchAll = async () => {
    setLoading(true);
    try {
      const [usersRes, jobsRes, videosRes] = await Promise.all([
        usersAPI.getWorkers(),
        jobsAPI.getAll(),
        videosAPI.getAll(),
      ]);
      const u = usersRes.data || [];
      const j = jobsRes.data || [];
      const v = videosRes.data || [];
      setUsers(u);
      setJobs(j);
      setVideos(v);
      setStats({ users: u.length, jobs: j.length, videos: v.length, reviews: 0 });
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchAll(); }, []);

  function timeAgo(date: string) {
    const diff = Date.now() - new Date(date).getTime();
    const mins = Math.floor(diff / 60000);
    if (mins < 60) return `${mins}m ago`;
    const hrs = Math.floor(mins / 60);
    if (hrs < 24) return `${hrs}h ago`;
    return `${Math.floor(hrs / 24)}d ago`;
  }

  const tabs = [
    { id: 'overview', label: 'Overview', icon: LayoutDashboard },
    { id: 'users', label: 'Users', icon: Users },
    { id: 'jobs', label: 'Jobs', icon: Briefcase },
    { id: 'videos', label: 'Videos', icon: Video },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-600 to-purple-600 px-6 py-6 text-white">
        <h1 className="text-2xl font-bold">Admin Dashboard</h1>
        <p className="text-blue-100 text-sm mt-1">SkillVerse Platform Management</p>
      </div>

      {/* Tabs */}
      <div className="bg-white border-b sticky top-0 z-10">
        <div className="flex overflow-x-auto">
          {tabs.map(({ id, label, icon: Icon }) => (
            <button
              key={id}
              onClick={() => setActiveTab(id as any)}
              className={`flex items-center gap-2 px-5 py-4 text-sm font-medium whitespace-nowrap border-b-2 transition-colors ${
                activeTab === id
                  ? 'border-blue-600 text-blue-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700'
              }`}
            >
              <Icon className="w-4 h-4" />
              {label}
            </button>
          ))}
        </div>
      </div>

      <div className="p-4">
        {loading && (
          <div className="flex justify-center py-16">
            <Loader2 className="w-8 h-8 animate-spin text-blue-600" />
          </div>
        )}

        {/* Overview */}
        {!loading && activeTab === 'overview' && (
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              {[
                { label: 'Total Users', value: stats.users, icon: Users, color: 'bg-blue-500' },
                { label: 'Total Jobs', value: stats.jobs, icon: Briefcase, color: 'bg-purple-500' },
                { label: 'Total Videos', value: stats.videos, icon: Video, color: 'bg-green-500' },
                { label: 'Reviews', value: stats.reviews, icon: Star, color: 'bg-amber-500' },
              ].map(({ label, value, icon: Icon, color }) => (
                <div key={label} className="bg-white rounded-2xl p-5 shadow-sm">
                  <div className={`w-10 h-10 ${color} rounded-xl flex items-center justify-center mb-3`}>
                    <Icon className="w-5 h-5 text-white" />
                  </div>
                  <p className="text-3xl font-bold text-gray-900">{value}</p>
                  <p className="text-gray-500 text-sm mt-1">{label}</p>
                </div>
              ))}
            </div>

            <div className="bg-white rounded-2xl p-5 shadow-sm">
              <h3 className="font-bold text-gray-900 mb-4">Recent Jobs</h3>
              {jobs.slice(0, 5).map(job => (
                <div key={job._id} className="flex items-center gap-3 py-3 border-b border-gray-100 last:border-0">
                  <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center">
                    <Briefcase className="w-4 h-4 text-blue-600" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-medium text-gray-900 text-sm truncate">{job.title}</p>
                    <p className="text-xs text-gray-500">{timeAgo(job.createdAt)}</p>
                  </div>
                  <span className="text-green-600 font-semibold text-sm">${job.payAmount}</span>
                </div>
              ))}
              {jobs.length === 0 && (
                <p className="text-gray-400 text-sm text-center py-4">No jobs yet</p>
              )}
            </div>

            <div className="bg-white rounded-2xl p-5 shadow-sm">
              <h3 className="font-bold text-gray-900 mb-4">Recent Users</h3>
              {users.slice(0, 5).map(u => (
                <div key={u._id} className="flex items-center gap-3 py-3 border-b border-gray-100 last:border-0">
                  <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center text-white text-sm font-bold">
                    {u.name?.[0]?.toUpperCase()}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-medium text-gray-900 text-sm truncate">{u.name}</p>
                    <p className="text-xs text-gray-500 truncate">{u.email || u.phone}</p>
                  </div>
                  <p className="text-xs text-gray-400">{timeAgo(u.createdAt)}</p>
                </div>
              ))}
              {users.length === 0 && (
                <p className="text-gray-400 text-sm text-center py-4">No users yet</p>
              )}
            </div>
          </div>
        )}

        {/* Users Tab */}
        {!loading && activeTab === 'users' && (
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <h2 className="font-bold text-gray-900">All Users ({users.length})</h2>
              <button onClick={fetchAll} className="text-blue-600"><RefreshCw className="w-4 h-4" /></button>
            </div>
            {users.length === 0 && (
              <div className="text-center py-12 bg-white rounded-2xl">
                <Users className="w-12 h-12 text-gray-200 mx-auto mb-2" />
                <p className="text-gray-500">No users yet</p>
              </div>
            )}
            {users.map(u => (
              <div key={u._id} className="bg-white rounded-2xl p-4 shadow-sm flex items-center gap-3">
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center text-white font-bold flex-shrink-0">
                  {u.name?.[0]?.toUpperCase()}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-semibold text-gray-900 truncate">{u.name}</p>
                  <p className="text-xs text-gray-500 truncate">{u.email || u.phone}</p>
                  <div className="flex items-center gap-2 mt-1 flex-wrap">
                    {u.skills?.slice(0, 2).map((s: string) => (
                      <span key={s} className="text-xs bg-blue-50 text-blue-600 px-2 py-0.5 rounded-full">{s}</span>
                    ))}
                    {u.availability && (
                      <span className={`text-xs px-2 py-0.5 rounded-full ${
                        u.availability === 'Available'
                          ? 'bg-green-100 text-green-600'
                          : 'bg-gray-100 text-gray-500'
                      }`}>{u.availability}</span>
                    )}
                  </div>
                </div>
                <div className="text-right">
                  {u.rating > 0 && (
                    <div className="flex items-center gap-1 text-amber-500 text-sm justify-end">
                      <Star className="w-3 h-3 fill-current" /> {u.rating}
                    </div>
                  )}
                  <p className="text-xs text-gray-400 mt-1">{timeAgo(u.createdAt)}</p>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Jobs Tab */}
        {!loading && activeTab === 'jobs' && (
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <h2 className="font-bold text-gray-900">All Jobs ({jobs.length})</h2>
              <button onClick={fetchAll} className="text-blue-600"><RefreshCw className="w-4 h-4" /></button>
            </div>
            {jobs.length === 0 && (
              <div className="text-center py-12 bg-white rounded-2xl">
                <Briefcase className="w-12 h-12 text-gray-200 mx-auto mb-2" />
                <p className="text-gray-500">No jobs yet</p>
              </div>
            )}
            {jobs.map(job => (
              <div key={job._id} className="bg-white rounded-2xl p-4 shadow-sm">
                <div className="flex items-start justify-between mb-2">
                  <div className="flex-1">
                    <h3 className="font-semibold text-gray-900">{job.title}</h3>
                    <p className="text-xs text-gray-500 mt-0.5 line-clamp-1">{job.description}</p>
                  </div>
                  <span className="text-green-600 font-bold ml-3">${job.payAmount}</span>
                </div>
                <div className="flex items-center gap-3 text-xs text-gray-500 flex-wrap">
                  <span className="bg-blue-100 text-blue-600 px-2 py-0.5 rounded-full">{job.requiredSkill}</span>
                  <span>{job.location?.city || 'Remote'}</span>
                  <span>{timeAgo(job.createdAt)}</span>
                  <span>{job.totalApplicants || 0} applicants</span>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Videos Tab */}
        {!loading && activeTab === 'videos' && (
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <h2 className="font-bold text-gray-900">All Videos ({videos.length})</h2>
              <button onClick={fetchAll} className="text-blue-600"><RefreshCw className="w-4 h-4" /></button>
            </div>
            {videos.length === 0 && (
              <div className="text-center py-12 bg-white rounded-2xl">
                <Video className="w-12 h-12 text-gray-200 mx-auto mb-2" />
                <p className="text-gray-500">No videos yet</p>
              </div>
            )}
            {videos.map(video => (
              <div key={video._id} className="bg-white rounded-2xl p-4 shadow-sm flex items-center gap-3">
                <div className="w-16 h-12 bg-gray-900 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Video className="w-5 h-5 text-white/50" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-semibold text-gray-900 text-sm truncate">{video.title}</p>
                  <p className="text-xs text-gray-500">{video.user?.name} • {timeAgo(video.createdAt)}</p>
                  <div className="flex items-center gap-2 mt-1 text-xs text-gray-400">
                    <span>❤️ {video.likes || 0}</span>
                    <span>💬 {video.comments || 0}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}