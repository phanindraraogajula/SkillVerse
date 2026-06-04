import { useState } from 'react';
import { X, Upload, Video, Image as ImageIcon, FileVideo, Sparkles } from 'lucide-react';

interface CreateVideoPostProps {
  onClose: () => void;
  onSubmit: (post: any) => void;
}

const skillCategories = [
  'Plumbing',
  'Electrical',
  'Software Engineering',
  'Cooking',
  'Cleaning',
  'Delivery',
  'Construction',
  'Painting',
  'Carpentry',
  'Auto Repair',
  'Photography',
  'Graphic Design',
  'Teaching',
  'Healthcare',
  'Beauty & Wellness',
];

export function CreateVideoPost({ onClose, onSubmit }: CreateVideoPostProps) {
  const [uploadType, setUploadType] = useState<'video' | 'tutorial' | null>(null);
  const [caption, setCaption] = useState('');
  const [selectedSkills, setSelectedSkills] = useState<string[]>([]);
  const [videoFile, setVideoFile] = useState<File | null>(null);
  const [thumbnailPreview, setThumbnailPreview] = useState<string | null>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setVideoFile(file);
      // Create thumbnail preview
      const reader = new FileReader();
      reader.onloadend = () => {
        setThumbnailPreview(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const toggleSkill = (skill: string) => {
    if (selectedSkills.includes(skill)) {
      setSelectedSkills(selectedSkills.filter(s => s !== skill));
    } else {
      setSelectedSkills([...selectedSkills, skill]);
    }
  };

  const handleSubmit = () => {
    if (!caption || selectedSkills.length === 0 || !videoFile) return;

    onSubmit({
      caption,
      skills: selectedSkills,
      videoFile,
    });
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
      <div className="bg-white w-full max-w-2xl rounded-3xl flex flex-col max-h-[90vh]">
        {/* Header */}
        <div className="px-6 py-4 border-b flex items-center justify-between">
          <h2 className="text-xl text-gray-900">Create Skill Video</h2>
          <button
            onClick={onClose}
            className="w-8 h-8 bg-gray-100 rounded-full flex items-center justify-center hover:bg-gray-200 transition-colors"
          >
            <X className="w-5 h-5 text-gray-600" />
          </button>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-6">
          {!uploadType ? (
            <div className="space-y-4">
              <p className="text-gray-600 mb-6">Choose what type of content you want to share:</p>

              <button
                onClick={() => setUploadType('video')}
                className="w-full p-6 bg-gradient-to-r from-blue-50 to-blue-100 border-2 border-blue-200 rounded-2xl hover:border-blue-400 transition-all"
              >
                <div className="flex items-center gap-4">
                  <div className="w-14 h-14 bg-blue-600 rounded-full flex items-center justify-center">
                    <Video className="w-7 h-7 text-white" />
                  </div>
                  <div className="text-left flex-1">
                    <h3 className="text-lg text-gray-900 mb-1">Skill Showcase</h3>
                    <p className="text-sm text-gray-600">Share your completed work or demonstrate your skills</p>
                  </div>
                </div>
              </button>

              <button
                onClick={() => setUploadType('tutorial')}
                className="w-full p-6 bg-gradient-to-r from-purple-50 to-purple-100 border-2 border-purple-200 rounded-2xl hover:border-purple-400 transition-all"
              >
                <div className="flex items-center gap-4">
                  <div className="w-14 h-14 bg-purple-600 rounded-full flex items-center justify-center">
                    <Sparkles className="w-7 h-7 text-white" />
                  </div>
                  <div className="text-left flex-1">
                    <h3 className="text-lg text-gray-900 mb-1">Tutorial Video</h3>
                    <p className="text-sm text-gray-600">Teach others and share your expertise</p>
                  </div>
                </div>
              </button>
            </div>
          ) : (
            <div className="space-y-6">
              {/* Upload Area */}
              <div>
                <label className="block text-gray-700 mb-2">Upload Video</label>
                {!videoFile ? (
                  <label className="border-2 border-dashed border-gray-300 rounded-2xl p-8 flex flex-col items-center justify-center cursor-pointer hover:border-blue-400 transition-colors">
                    <input
                      type="file"
                      accept="video/*"
                      onChange={handleFileChange}
                      className="hidden"
                    />
                    <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mb-4">
                      <FileVideo className="w-8 h-8 text-blue-600" />
                    </div>
                    <p className="text-gray-900 mb-1">Click to upload video</p>
                    <p className="text-sm text-gray-500">MP4, MOV, AVI (max 500MB)</p>
                  </label>
                ) : (
                  <div className="relative border-2 border-blue-300 rounded-2xl p-4 bg-blue-50">
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 bg-blue-600 rounded-lg flex items-center justify-center">
                        <FileVideo className="w-6 h-6 text-white" />
                      </div>
                      <div className="flex-1">
                        <p className="text-gray-900">{videoFile.name}</p>
                        <p className="text-sm text-gray-500">{(videoFile.size / 1024 / 1024).toFixed(2)} MB</p>
                      </div>
                      <button
                        onClick={() => {
                          setVideoFile(null);
                          setThumbnailPreview(null);
                        }}
                        className="w-8 h-8 bg-red-100 text-red-600 rounded-full flex items-center justify-center hover:bg-red-200 transition-colors"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                )}
              </div>

              {/* Caption */}
              <div>
                <label className="block text-gray-700 mb-2">Caption</label>
                <textarea
                  value={caption}
                  onChange={(e) => setCaption(e.target.value)}
                  placeholder="Write something about your video... What skills are you showcasing?"
                  className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-600 resize-none"
                  rows={4}
                />
              </div>

              {/* Skills Selection */}
              <div>
                <label className="block text-gray-700 mb-3">Tag Skills (Select up to 5)</label>
                <div className="flex flex-wrap gap-2">
                  {skillCategories.map((skill) => (
                    <button
                      key={skill}
                      onClick={() => toggleSkill(skill)}
                      disabled={!selectedSkills.includes(skill) && selectedSkills.length >= 5}
                      className={`px-4 py-2 rounded-full transition-colors ${
                        selectedSkills.includes(skill)
                          ? 'bg-blue-600 text-white'
                          : 'bg-gray-100 text-gray-600 hover:bg-gray-200 disabled:opacity-50 disabled:cursor-not-allowed'
                      }`}
                    >
                      {skill}
                    </button>
                  ))}
                </div>
                {selectedSkills.length > 0 && (
                  <p className="text-sm text-gray-500 mt-2">
                    {selectedSkills.length} of 5 skills selected
                  </p>
                )}
              </div>

              {/* Tips */}
              <div className="bg-purple-50 border border-purple-200 rounded-xl p-4">
                <div className="flex items-start gap-3">
                  <Sparkles className="w-5 h-5 text-purple-600 mt-0.5" />
                  <div>
                    <h4 className="text-sm text-purple-900 mb-1">Pro Tips:</h4>
                    <ul className="text-xs text-purple-700 space-y-1">
                      <li>• Keep videos under 5 minutes for better engagement</li>
                      <li>• Show before and after results</li>
                      <li>• Add clear audio explaining your process</li>
                      <li>• Use good lighting and steady camera work</li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        {uploadType && (
          <div className="px-6 py-4 border-t flex gap-3">
            <button
              onClick={() => {
                setUploadType(null);
                setVideoFile(null);
                setThumbnailPreview(null);
                setCaption('');
                setSelectedSkills([]);
              }}
              className="flex-1 px-6 py-3 border border-gray-300 rounded-xl text-gray-700 hover:bg-gray-50 transition-colors"
            >
              Back
            </button>
            <button
              onClick={handleSubmit}
              disabled={!caption || selectedSkills.length === 0 || !videoFile}
              className="flex-1 px-6 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-xl hover:shadow-lg transition-all disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Post Video
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
