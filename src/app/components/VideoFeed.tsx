import { useState } from 'react';
import { Heart, MessageCircle, Share2, Bookmark, Play, MoreHorizontal, Send, ThumbsUp, Video, ArrowLeft } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface VideoPost {
  id: string;
  user: {
    name: string;
    photo: string;
    skill: string;
    verified: boolean;
  };
  video: {
    thumbnail: string;
    url: string;
    duration: string;
  };
  caption: string;
  skills: string[];
  likes: number;
  comments: number;
  shares: number;
  timestamp: string;
  isLiked: boolean;
  isSaved: boolean;
}

interface VideoFeedProps {
  onCreatePost: () => void;
  onBack: () => void;
}

const samplePosts: VideoPost[] = [
  {
    id: '1',
    user: {
      name: 'Michael Rodriguez',
      photo: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=400',
      skill: 'Plumber',
      verified: true,
    },
    video: {
      thumbnail: 'https://images.unsplash.com/photo-1581578949510-fa7315c4c350?w=800',
      url: '#',
      duration: '2:45',
    },
    caption: 'Just completed a full bathroom renovation! From pipe installation to fixture setup. Check out the before and after! 💧🔧',
    skills: ['Plumbing', 'Bathroom Renovation', 'Pipe Installation'],
    likes: 234,
    comments: 45,
    shares: 12,
    timestamp: '2 hours ago',
    isLiked: false,
    isSaved: false,
  },
  {
    id: '2',
    user: {
      name: 'Alex Chen',
      photo: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=400',
      skill: 'Software Engineer',
      verified: true,
    },
    video: {
      thumbnail: 'https://images.unsplash.com/photo-1587620962725-abab7fe55159?w=800',
      url: '#',
      duration: '5:12',
    },
    caption: 'Building a full-stack app with React & Node.js! Here\'s a quick tutorial on authentication 🚀💻',
    skills: ['React', 'Node.js', 'Full Stack', 'Authentication'],
    likes: 567,
    comments: 89,
    shares: 34,
    timestamp: '5 hours ago',
    isLiked: true,
    isSaved: false,
  },
  {
    id: '3',
    user: {
      name: 'Emma Wilson',
      photo: 'https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?w=400',
      skill: 'Electrician',
      verified: true,
    },
    video: {
      thumbnail: 'https://images.unsplash.com/photo-1621905251189-08b45d6a269e?w=800',
      url: '#',
      duration: '3:30',
    },
    caption: 'Installing smart home lighting system! Watch how I wire and configure these LED panels ⚡💡',
    skills: ['Electrical', 'Smart Home', 'LED Installation'],
    likes: 445,
    comments: 67,
    shares: 23,
    timestamp: '1 day ago',
    isLiked: false,
    isSaved: true,
  },
  {
    id: '4',
    user: {
      name: 'David Martinez',
      photo: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400',
      skill: 'Chef',
      verified: false,
    },
    video: {
      thumbnail: 'https://images.unsplash.com/photo-1556910103-1c02745aae4d?w=800',
      url: '#',
      duration: '4:20',
    },
    caption: 'Making fresh pasta from scratch! Share this with someone who loves Italian food 🍝👨‍🍳',
    skills: ['Cooking', 'Italian Cuisine', 'Pasta Making'],
    likes: 892,
    comments: 123,
    shares: 56,
    timestamp: '2 days ago',
    isLiked: true,
    isSaved: false,
  },
];

export function VideoFeed({ onCreatePost, onBack }: VideoFeedProps) {
  const [posts, setPosts] = useState<VideoPost[]>(samplePosts);
  const [activeComment, setActiveComment] = useState<string | null>(null);
  const [commentText, setCommentText] = useState('');

  const toggleLike = (postId: string) => {
    setPosts(posts.map(post => {
      if (post.id === postId) {
        return {
          ...post,
          isLiked: !post.isLiked,
          likes: post.isLiked ? post.likes - 1 : post.likes + 1,
        };
      }
      return post;
    }));
  };

  const toggleSave = (postId: string) => {
    setPosts(posts.map(post => {
      if (post.id === postId) {
        return { ...post, isSaved: !post.isSaved };
      }
      return post;
    }));
  };

  const handleComment = (postId: string) => {
    if (!commentText.trim()) return;

    setPosts(posts.map(post => {
      if (post.id === postId) {
        return { ...post, comments: post.comments + 1 };
      }
      return post;
    }));

    setCommentText('');
    setActiveComment(null);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header with Back Button */}
      <div className="sticky top-0 bg-gradient-to-r from-blue-600 to-purple-600 px-6 py-4 flex items-center gap-4 z-10 shadow-md">
        <button
          onClick={onBack}
          className="w-11 h-11 bg-white bg-opacity-20 backdrop-blur-sm rounded-2xl flex items-center justify-center hover:bg-opacity-30 transition-all hover:scale-105 shadow-lg"
          title="Back to Home"
        >
          <ArrowLeft className="w-6 h-6 text-white" strokeWidth={2.5} />
        </button>
        <h1 className="text-xl text-white flex-1">📹 Skill Videos</h1>
        <button
          onClick={onCreatePost}
          className="flex items-center gap-2 bg-white text-blue-600 px-5 py-2.5 rounded-xl hover:bg-opacity-90 transition-all hover:scale-105 shadow-lg font-medium"
        >
          <Video className="w-5 h-5" strokeWidth={2.5} />
          <span className="hidden sm:inline">Create Video</span>
          <span className="sm:hidden">Create</span>
        </button>
      </div>

      {/* Video Feed */}
      <div className="px-6 py-6 space-y-6 max-w-2xl mx-auto">
        {posts.map((post) => (
          <div key={post.id} className="bg-white rounded-2xl overflow-hidden shadow-sm">
            {/* User Header */}
            <div className="p-4 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <ImageWithFallback
                  src={post.user.photo}
                  alt={post.user.name}
                  className="w-12 h-12 rounded-full object-cover"
                />
                <div>
                  <div className="flex items-center gap-2">
                    <h3 className="text-gray-900">{post.user.name}</h3>
                    {post.user.verified && (
                      <div className="w-4 h-4 bg-blue-500 rounded-full flex items-center justify-center">
                        <span className="text-white text-xs">✓</span>
                      </div>
                    )}
                  </div>
                  <p className="text-sm text-gray-500">{post.user.skill} • {post.timestamp}</p>
                </div>
              </div>
              <button className="w-8 h-8 flex items-center justify-center">
                <MoreHorizontal className="w-5 h-5 text-gray-400" />
              </button>
            </div>

            {/* Video Thumbnail */}
            <div className="relative bg-black">
              <ImageWithFallback
                src={post.video.thumbnail}
                alt="Video thumbnail"
                className="w-full aspect-video object-cover"
              />
              <div className="absolute inset-0 bg-black bg-opacity-30 flex items-center justify-center">
                <button className="w-16 h-16 bg-white bg-opacity-90 rounded-full flex items-center justify-center hover:bg-opacity-100 transition-all">
                  <Play className="w-8 h-8 text-blue-600 ml-1" fill="currentColor" />
                </button>
              </div>
              <div className="absolute bottom-3 right-3 bg-black bg-opacity-75 text-white text-xs px-2 py-1 rounded">
                {post.video.duration}
              </div>
            </div>

            {/* Caption */}
            <div className="p-4">
              <p className="text-gray-900 mb-3">{post.caption}</p>

              {/* Skills Tags */}
              <div className="flex flex-wrap gap-2 mb-4">
                {post.skills.map((skill, idx) => (
                  <span
                    key={idx}
                    className="px-3 py-1 bg-blue-50 text-blue-600 rounded-full text-xs"
                  >
                    #{skill.replace(/\s+/g, '')}
                  </span>
                ))}
              </div>

              {/* Engagement Stats */}
              <div className="flex items-center gap-4 text-sm text-gray-500 pb-3 border-b">
                <span>{post.likes} likes</span>
                <span>{post.comments} comments</span>
                <span>{post.shares} shares</span>
              </div>

              {/* Action Buttons */}
              <div className="flex items-center justify-around pt-3">
                <button
                  onClick={() => toggleLike(post.id)}
                  className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-colors ${
                    post.isLiked
                      ? 'text-blue-600'
                      : 'text-gray-600 hover:bg-gray-50'
                  }`}
                >
                  <ThumbsUp
                    className="w-5 h-5"
                    fill={post.isLiked ? 'currentColor' : 'none'}
                  />
                  <span>Like</span>
                </button>
                <button
                  onClick={() => setActiveComment(activeComment === post.id ? null : post.id)}
                  className="flex items-center gap-2 px-4 py-2 rounded-lg text-gray-600 hover:bg-gray-50 transition-colors"
                >
                  <MessageCircle className="w-5 h-5" />
                  <span>Comment</span>
                </button>
                <button className="flex items-center gap-2 px-4 py-2 rounded-lg text-gray-600 hover:bg-gray-50 transition-colors">
                  <Share2 className="w-5 h-5" />
                  <span>Share</span>
                </button>
                <button
                  onClick={() => toggleSave(post.id)}
                  className={`flex items-center justify-center w-10 h-10 rounded-lg transition-colors ${
                    post.isSaved
                      ? 'text-purple-600'
                      : 'text-gray-600 hover:bg-gray-50'
                  }`}
                >
                  <Bookmark
                    className="w-5 h-5"
                    fill={post.isSaved ? 'currentColor' : 'none'}
                  />
                </button>
              </div>

              {/* Comment Input */}
              {activeComment === post.id && (
                <div className="mt-4 pt-4 border-t">
                  <div className="flex gap-3">
                    <ImageWithFallback
                      src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400"
                      alt="Your profile"
                      className="w-8 h-8 rounded-full object-cover"
                    />
                    <div className="flex-1 flex gap-2">
                      <input
                        type="text"
                        value={commentText}
                        onChange={(e) => setCommentText(e.target.value)}
                        onKeyPress={(e) => e.key === 'Enter' && handleComment(post.id)}
                        placeholder="Write a comment..."
                        className="flex-1 px-4 py-2 border border-gray-300 rounded-full focus:outline-none focus:ring-2 focus:ring-blue-600"
                      />
                      <button
                        onClick={() => handleComment(post.id)}
                        disabled={!commentText.trim()}
                        className="w-10 h-10 bg-blue-600 text-white rounded-full flex items-center justify-center hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                      >
                        <Send className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
