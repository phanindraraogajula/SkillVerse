import { useState } from 'react';
import { X, Star, Loader2, CheckCircle } from 'lucide-react';
import { reviewsAPI } from '../../services/api';

interface ReviewModalProps {
  workerId: string;
  workerName: string;
  jobId?: string;
  onClose: () => void;
  onSuccess: () => void;
}

export function ReviewModal({ workerId, workerName, jobId, onClose, onSuccess }: ReviewModalProps) {
  const [rating, setRating] = useState(0);
  const [hovered, setHovered] = useState(0);
  const [comment, setComment] = useState('');
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState('');

  const ratingLabels = ['', 'Poor', 'Fair', 'Good', 'Very Good', 'Excellent'];

  const handleSubmit = async () => {
    if (rating === 0) { setError('Please select a rating'); return; }
    if (!comment.trim()) { setError('Please write a comment'); return; }
    setLoading(true);
    setError('');
    try {
      await reviewsAPI.create({ workerId, rating, comment, jobId });
      setSuccess(true);
      setTimeout(() => onSuccess(), 1500);
    } catch (err: any) {
      setError(err.message || 'Failed to submit review');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/50 z-50 flex items-end">
      <div className="bg-white w-full rounded-t-3xl p-6">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-xl font-bold text-gray-900">Rate Worker</h2>
            <p className="text-gray-500 text-sm">{workerName}</p>
          </div>
          <button onClick={onClose} className="w-10 h-10 flex items-center justify-center rounded-full hover:bg-gray-100">
            <X className="w-6 h-6 text-gray-600" />
          </button>
        </div>

        {success ? (
          <div className="text-center py-8">
            <CheckCircle className="w-16 h-16 text-green-500 mx-auto mb-3" />
            <h3 className="text-xl font-bold text-gray-900">Review Submitted!</h3>
            <p className="text-gray-500 mt-1">Thank you for your feedback</p>
          </div>
        ) : (
          <>
            <div className="flex justify-center gap-3 mb-2">
              {[1, 2, 3, 4, 5].map(star => (
                <button
                  key={star}
                  onClick={() => setRating(star)}
                  onMouseEnter={() => setHovered(star)}
                  onMouseLeave={() => setHovered(0)}
                  className="transition-transform hover:scale-110"
                >
                  <Star className={`w-10 h-10 transition-colors ${
                    star <= (hovered || rating) ? 'text-amber-400 fill-amber-400' : 'text-gray-300'
                  }`} />
                </button>
              ))}
            </div>

            <p className="text-center text-amber-500 font-semibold mb-6 h-6">
              {ratingLabels[hovered || rating]}
            </p>

            <div className="mb-4">
              <label className="block text-gray-700 font-medium mb-2">Your Review</label>
              <textarea
                value={comment}
                onChange={e => setComment(e.target.value)}
                className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500 h-28 resize-none"
                placeholder="Share your experience working with this person..."
                maxLength={500}
              />
              <p className="text-xs text-gray-400 text-right mt-1">{comment.length}/500</p>
            </div>

            {error && <p className="text-red-500 text-sm mb-4">{error}</p>}

            <button
              onClick={handleSubmit}
              disabled={loading}
              className="w-full bg-blue-600 text-white py-4 rounded-xl font-semibold hover:bg-blue-700 disabled:opacity-50 flex items-center justify-center gap-2"
            >
              {loading
                ? <><Loader2 className="w-5 h-5 animate-spin" /> Submitting...</>
                : 'Submit Review'
              }
            </button>
          </>
        )}
      </div>
    </div>
  );
}