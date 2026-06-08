import { useState } from 'react';
import { ArrowLeft, Video, Loader2, CheckCircle } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { videosAPI } from '../../services/api';

interface CreateVideoPostProps {
  onClose: () => void;
  onSubmit: () => void;
}

const skillOptions = ['Plumber', 'Electrician', 'Software Engineer', 'Chef', 'Cleaner', 'Painter', 'Carpenter', 'Mechanic', 'Driver', 'Designer'];

export function CreateVideoPost({ onClose, onSubmit }: CreateVideoPostProps) {
  const { user } = useAuth();
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState('');
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    videoUrl: '',
    thumbnailUrl: '',
    skills: [] as string[],
  });

  const toggleSkill = (skill: string) => {
    setFormData(prev => ({
      ...prev,
      skills: prev.skills.includes(skill)
        ? prev.skills.filter(s => s !== skill)
        : [...prev.skills, skill],
    }));
  };

  const handleSubmit = async () => {
    if (!formData.title.trim()) {
      setError('Title is required');
      return;
    }
    setLoading(true);
    setError('');
    try {
      await videosAPI.create({
        title: formData.title,
        description: formData.description,
        videoUrl: formData.videoUrl || 'https://example.com/video',
        thumbnailUrl: formData.thumbnailUrl,
        skills: formData.skills,
      });
      setSuccess(true);
      setTimeout(() => onSubmit(), 1500);
    } catch (err: any) {
      setError(err.message || 'Failed to post video');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white px-6 py-4 flex items-center gap-4 border-b shadow-sm">
        <button onClick={onClose} className="w-10 h-10 flex items-center justify-center rounded-full hover:bg-gray-100">
          <ArrowLeft className="w-6 h-6 text-gray-600" />
        </button>
        <h2 className="text-xl font-semibold text-gray-900">Post a Video</h2>
      </div>

      <div className="p-6 max-w-md mx-auto space-y-5">
        {/* Preview */}
        <div className="bg-gray-900 rounded-2xl aspect-video flex items-center justify-center">
          <div className="text-center">
            <Video className="w-12 h-12 text-white/30 mx-auto mb-2" />
            <p className="text-white/50 text-sm">Video Preview</p>
          </div>
        </div>

        {error && (
          <div className="p-3 bg-red-50 border border-red-200 rounded-xl text-red-700 text-sm">
            {error}
          </div>
        )}

        {success && (
          <div className="p-3 bg-green-50 border border-green-200 rounded-xl text-green-700 text-sm flex items-center gap-2">
            <CheckCircle className="w-4 h-4" /> Video posted successfully!
          </div>
        )}

        <div>
          <label className="block text-gray-700 font-medium mb-2">
            Title <span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            value={formData.title}
            onChange={e => setFormData({ ...formData, title: e.target.value })}
            className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="e.g. How I fixed a broken pipe in 10 minutes"
          />
        </div>

        <div>
          <label className="block text-gray-700 font-medium mb-2">Description</label>
          <textarea
            value={formData.description}
            onChange={e => setFormData({ ...formData, description: e.target.value })}
            className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500 h-24 resize-none"
            placeholder="Tell people what this video is about..."
          />
        </div>

        <div>
          <label className="block text-gray-700 font-medium mb-2">Video URL</label>
          <input
            type="url"
            value={formData.videoUrl}
            onChange={e => setFormData({ ...formData, videoUrl: e.target.value })}
            className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="https://youtube.com/watch?v=..."
          />
        </div>

        <div>
          <label className="block text-gray-700 font-medium mb-2">Thumbnail URL (optional)</label>
          <input
            type="url"
            value={formData.thumbnailUrl}
            onChange={e => setFormData({ ...formData, thumbnailUrl: e.target.value })}
            className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="https://example.com/thumbnail.jpg"
          />
        </div>

        <div>
          <label className="block text-gray-700 font-medium mb-3">Skills Shown</label>
          <div className="flex flex-wrap gap-2">
            {skillOptions.map(skill => (
              <button
                key={skill}
                onClick={() => toggleSkill(skill)}
                className={`px-3 py-1.5 rounded-full text-sm font-medium transition-colors ${
                  formData.skills.includes(skill)
                    ? 'bg-blue-600 text-white'
                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                }`}
              >
                {skill}
              </button>
            ))}
          </div>
        </div>

        <button
          onClick={handleSubmit}
          disabled={loading || success}
          className="w-full bg-blue-600 text-white py-4 rounded-xl font-semibold hover:bg-blue-700 disabled:opacity-50 flex items-center justify-center gap-2"
        >
          {loading
            ? <><Loader2 className="w-5 h-5 animate-spin" /> Posting...</>
            : success
            ? <><CheckCircle className="w-5 h-5" /> Posted!</>
            : 'Post Video'
          }
        </button>
      </div>
    </div>
  );
}