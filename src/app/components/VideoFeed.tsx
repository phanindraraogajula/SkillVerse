import { useState, useEffect } from 'react';
import { Heart, MessageCircle, Share2, Play, ArrowLeft, Plus, Loader2, RefreshCw, Video } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { videosAPI } from '../../services/api';

interface VideoFeedProps {
  onCreatePost: () => void;
  onBack: () => void;
}

export function VideoFeed({ onCreatePost, onBack }: VideoFeedProps) {
  const { user } = useAuth();
  const [videos, setVideos] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const fetchVideos = async () => {
    setLoading(true);
    setError('');
    try {
      const res = await videosAPI.getAll();
      setVideos(res.data || []);
    } catch {
      setError('Could not load videos');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchVideos(); }, []);

  const handleLike = async (id: string) => {
    try {
      await videosAPI.like(id);
      setVideos(prev => prev.map(v =>
        v._id === id
          ? { ...v, likes: v.isLiked ? v.likes - 1 : v.likes + 1, isLiked: !v.isLiked }
          : v
      ));
    } catch {}
  };

  function timeAgo(date: string) {
    const diff = Date.now() - new Date(date).getTime();
    const mins = Math.floor(diff / 60000);
    if (mins < 60) return `${mins}m ago`;
    const hrs = Math.floor(mins / 60);
    if (hrs < 24) return `${hrs}h ago`;
    return `${Math.floor(hrs / 24)}d ago`;
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white px-6 py-4 flex items-center justify-between border-b shadow-sm sticky top-0 z-10">
        <div className="flex items-center gap-3">
          <button onClick={onBack} className="w-10 h-10 flex items-center justify-center rounded-full hover:bg-gray-100">
            <ArrowLeft className="w-6 h-6 text-gray-600" />
          </button>
          <div>
            <h1 className="text-xl font-bold text-gray-900">Skill Videos</h1>
            <p className="text-xs text-gray-500">See workers in action</p>
          </div>
        </div>
        <button
          onClick={onCreatePost}
          className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-xl hover:bg-blue-700 transition-colors text-sm font-semibold"
        >
          <Plus className="w-4 h-4" /> Post Video
        </button>
      </div>

      <div className="p-4 space-y-4 pb-8">
        {loading && (
          <div className="flex justify-center py-16">
            <div className="text-center">
              <Loader2 className="w-8 h-8 animate-spin text-blue-600 mx-auto mb-2" />
              <p className="text-gray-500 text-sm">Loading videos...</p>
            </div>
          </div>
        )}

        {error && !loading && (
          <div className="text-center py-8">
            <p className="text-red-500 text-sm mb-2">{error}</p>
            <button onClick={fetchVideos} className="text-blue-600 text-sm underline">Try again</button>
          </div>
        )}

        {!loading && videos.length === 0 && (
          <div className="text-center py-16">
            <Video className="w-16 h-16 text-gray-200 mx-auto mb-4" />
            <h3 className="text-gray-500 font-semibold text-lg mb-1">No videos yet</h3>
            <p className="text-gray-400 text-sm mb-4">Be the first to showcase your skills!</p>
            <button
              onClick={onCreatePost}
              className="bg-blue-600 text-white px-6 py-3 rounded-xl font-semibold hover:bg-blue-700"
            >
              Post Your First Video
            </button>
          </div>
        )}

        {!loading && videos.map(video => (
          <div key={video._id} className="bg-white rounded-2xl overflow-hidden shadow-sm border border-gray-100">
            <div className="px-4 py-3 flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center text-white font-bold flex-shrink-0">
                {video.user?.name?.[0]?.toUpperCase() || 'U'}
              </div>
              <div className="flex-1">
                <p className="font-semibold text-gray-900 text-sm">{video.user?.name || 'Unknown'}</p>
                <p className="text-xs text-blue-600">{video.user?.skill || 'Worker'}</p>
              </div>
              <span className="text-xs text-gray-400">{timeAgo(video.createdAt)}</span>
            </div>

            <div className="relative bg-gray-900 aspect-video flex items-center justify-center">
              {video.thumbnailUrl ? (
                <img src={video.thumbnailUrl} alt={video.title} className="w-full h-full object-cover" />
              ) : (
                <div className="w-full h-full bg-gradient-to-br from-blue-900 to-purple-900 flex items-center justify-center">
                  <Video className="w-16 h-16 text-white/30" />
                </div>
              )}
              <button className="absolute inset-0 flex items-center justify-center">
                <div className="w-14 h-14 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center border-2 border-white/50">
                  <Play className="w-6 h-6 text-white fill-white ml-1" />
                </div>
              </button>
            </div>

            <div className="px-4 py-3">
              <p className="text-gray-800 text-sm font-medium">{video.title}</p>
              {video.description && (
                <p className="text-gray-500 text-xs mt-1">{video.description}</p>
              )}
              {video.skills?.length > 0 && (
                <div className="flex flex-wrap gap-1 mt-2">
                  {video.skills.map((s: string) => (
                    <span key={s} className="text-xs bg-blue-50 text-blue-600 px-2 py-0.5 rounded-full">#{s}</span>
                  ))}
                </div>
              )}
            </div>

            <div className="px-4 pb-4 flex items-center gap-5 border-t border-gray-100 pt-3">
              <button
                onClick={() => handleLike(video._id)}
                className={`flex items-center gap-1.5 text-sm font-medium transition-colors ${
                  video.isLiked ? 'text-red-500' : 'text-gray-500 hover:text-red-400'
                }`}
              >
                <Heart className={`w-5 h-5 ${video.isLiked ? 'fill-current' : ''}`} />
                {video.likes || 0}
              </button>
              <button className="flex items-center gap-1.5 text-sm text-gray-500 hover:text-blue-500">
                <MessageCircle className="w-5 h-5" />
                {video.comments || 0}
              </button>
              <button className="flex items-center gap-1.5 text-sm text-gray-500 hover:text-green-500">
                <Share2 className="w-5 h-5" />
                Share
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}