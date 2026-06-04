import { ArrowLeft, MapPin, Calendar, Clock, Star, DollarSign } from 'lucide-react';
import { Job } from '../App';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface JobDetailsScreenProps {
  job: Job;
  onAccept: () => void;
  onDecline: () => void;
  onBack: () => void;
}

export function JobDetailsScreen({ job, onAccept, onDecline, onBack }: JobDetailsScreenProps) {
  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-white px-6 py-4 flex items-center gap-4 border-b">
        <button onClick={onBack} className="w-10 h-10 flex items-center justify-center">
          <ArrowLeft className="w-6 h-6 text-gray-600" />
        </button>
        <h2 className="text-xl text-gray-900">Job Details</h2>
      </div>

      <div className="p-6 space-y-6">
        {/* Customer Info */}
        <div className="bg-white rounded-2xl p-5">
          <div className="flex items-center gap-4 mb-4">
            <ImageWithFallback
              src={job.customerPhoto}
              alt={job.customerName}
              className="w-16 h-16 rounded-full object-cover"
            />
            <div className="flex-1">
              <div className="text-gray-900 mb-1">{job.customerName}</div>
              <div className="flex items-center gap-1 text-sm text-gray-600">
                <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                <span>{job.customerRating}</span>
              </div>
            </div>
          </div>

          <div className="border-t pt-4">
            <h3 className="text-xl text-gray-900 mb-4">{job.title}</h3>
            
            <div className="space-y-3 mb-4">
              <div className="flex items-start gap-3">
                <DollarSign className="w-5 h-5 text-green-600 mt-0.5" />
                <div>
                  <div className="text-sm text-gray-600">Budget</div>
                  <div className="text-gray-900">{job.pay}</div>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Clock className="w-5 h-5 text-orange-600 mt-0.5" />
                <div>
                  <div className="text-sm text-gray-600">Time & Date</div>
                  <div className="text-gray-900">{job.time}</div>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-blue-600 mt-0.5" />
                <div>
                  <div className="text-sm text-gray-600">Location</div>
                  <div className="text-gray-900">{job.location}</div>
                  <div className="text-sm text-gray-500">{job.distance} away</div>
                </div>
              </div>
            </div>

            <div className="border-t pt-4">
              <div className="text-sm text-gray-600 mb-2">Description</div>
              <p className="text-gray-900">{job.description}</p>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="space-y-3">
          <button
            onClick={onAccept}
            className="w-full bg-blue-600 text-white py-4 px-6 rounded-xl hover:bg-blue-700 transition-colors"
          >
            Accept Job
          </button>
          <button
            onClick={onDecline}
            className="w-full bg-white text-gray-700 py-4 px-6 rounded-xl border border-gray-300 hover:bg-gray-50 transition-colors"
          >
            Decline
          </button>
        </div>
      </div>
    </div>
  );
}
