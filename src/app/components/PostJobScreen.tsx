import { ArrowLeft, MapPin, DollarSign, Calendar, AlertCircle } from 'lucide-react';
import { useState } from 'react';
import { JobPosting } from '../App';

interface PostJobScreenProps {
  onSubmit: (jobPosting: JobPosting) => void;
  onBack: () => void;
}

export function PostJobScreen({ onSubmit, onBack }: PostJobScreenProps) {
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    skillRequired: '',
    budget: '',
    location: '',
    duration: '',
    urgency: 'medium',
  });

  const [errors, setErrors] = useState<{ [key: string]: string }>({});

  const skillCategories = [
    'Software Engineer',
    'Web Developer',
    'Mobile App Developer',
    'IT Support',
    'Fast Food Worker',
    'Restaurant Server',
    'Barista',
    'Chef/Cook',
    'Delivery Driver',
    'Uber/Lyft Driver',
    'Pharmacy Technician',
    'Medical Store Assistant',
    'Nursing Assistant',
    'Retail Sales Associate',
    'Cashier',
    'Customer Service',
    'Administrative Assistant',
    'Data Entry Clerk',
    'Office Manager',
    'Electrician',
    'Plumber',
    'Carpenter',
    'Painter',
    'HVAC Technician',
    'Mechanic',
    'Cleaner/Housekeeper',
    'Gardener/Landscaper',
    'Security Guard',
    'Warehouse Worker',
  ];

  const validateForm = () => {
    const newErrors: { [key: string]: string } = {};

    if (!formData.title.trim()) {
      newErrors.title = 'Job title is required';
    }
    if (!formData.description.trim()) {
      newErrors.description = 'Job description is required';
    }
    if (!formData.skillRequired) {
      newErrors.skillRequired = 'Please select a skill category';
    }
    if (!formData.budget.trim()) {
      newErrors.budget = 'Budget is required';
    }
    if (!formData.location.trim()) {
      newErrors.location = 'Location is required';
    }
    if (!formData.duration.trim()) {
      newErrors.duration = 'Duration is required';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (validateForm()) {
      const jobPosting: JobPosting = {
        id: Date.now().toString(),
        title: formData.title,
        description: formData.description,
        skillRequired: formData.skillRequired,
        budget: formData.budget,
        location: formData.location,
        duration: formData.duration,
        urgency: formData.urgency,
        postedBy: 'Customer', // In real app, this would be the logged-in user
        postedDate: new Date().toISOString(),
      };
      
      onSubmit(jobPosting);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white px-6 py-4 flex items-center gap-3 border-b sticky top-0 z-10">
        <button onClick={onBack} className="w-10 h-10 flex items-center justify-center">
          <ArrowLeft className="w-6 h-6 text-gray-600" />
        </button>
        <h1 className="text-xl text-gray-900">Post a Job Request</h1>
      </div>

      <div className="p-6">
        <div className="max-w-2xl mx-auto">
          <div className="bg-blue-50 border border-blue-200 rounded-2xl p-4 mb-6">
            <p className="text-sm text-blue-900">
              Post your job request and skilled workers will see it and can apply to work for you!
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Job Title */}
            <div className="bg-white rounded-2xl p-6 space-y-4">
              <div>
                <label className="block text-gray-900 mb-2">Job Title *</label>
                <input
                  type="text"
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  placeholder="e.g., Need a Painter for Bedroom"
                  className={`w-full px-4 py-3 rounded-xl border ${
                    errors.title ? 'border-red-500' : 'border-gray-300'
                  } focus:outline-none focus:ring-2 focus:ring-blue-600`}
                />
                {errors.title && (
                  <p className="text-red-500 text-sm mt-1 flex items-center gap-1">
                    <AlertCircle className="w-4 h-4" />
                    {errors.title}
                  </p>
                )}
              </div>

              <div>
                <label className="block text-gray-900 mb-2">Description *</label>
                <textarea
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  placeholder="Describe the job in detail..."
                  rows={4}
                  className={`w-full px-4 py-3 rounded-xl border ${
                    errors.description ? 'border-red-500' : 'border-gray-300'
                  } focus:outline-none focus:ring-2 focus:ring-blue-600 resize-none`}
                />
                {errors.description && (
                  <p className="text-red-500 text-sm mt-1 flex items-center gap-1">
                    <AlertCircle className="w-4 h-4" />
                    {errors.description}
                  </p>
                )}
              </div>
            </div>

            {/* Skill Required */}
            <div className="bg-white rounded-2xl p-6">
              <label className="block text-gray-900 mb-2">Skill Required *</label>
              <select
                value={formData.skillRequired}
                onChange={(e) => setFormData({ ...formData, skillRequired: e.target.value })}
                className={`w-full px-4 py-3 rounded-xl border ${
                  errors.skillRequired ? 'border-red-500' : 'border-gray-300'
                } focus:outline-none focus:ring-2 focus:ring-blue-600`}
              >
                <option value="">Select a skill category</option>
                {skillCategories.map((skill) => (
                  <option key={skill} value={skill}>
                    {skill}
                  </option>
                ))}
              </select>
              {errors.skillRequired && (
                <p className="text-red-500 text-sm mt-1 flex items-center gap-1">
                  <AlertCircle className="w-4 h-4" />
                  {errors.skillRequired}
                </p>
              )}
            </div>

            {/* Budget & Location */}
            <div className="bg-white rounded-2xl p-6 space-y-4">
              <div>
                <label className="block text-gray-900 mb-2">Budget *</label>
                <div className="relative">
                  <DollarSign className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <input
                    type="text"
                    value={formData.budget}
                    onChange={(e) => setFormData({ ...formData, budget: e.target.value })}
                    placeholder="e.g., $200 or $25/hour"
                    className={`w-full pl-12 pr-4 py-3 rounded-xl border ${
                      errors.budget ? 'border-red-500' : 'border-gray-300'
                    } focus:outline-none focus:ring-2 focus:ring-blue-600`}
                  />
                </div>
                {errors.budget && (
                  <p className="text-red-500 text-sm mt-1 flex items-center gap-1">
                    <AlertCircle className="w-4 h-4" />
                    {errors.budget}
                  </p>
                )}
              </div>

              <div>
                <label className="block text-gray-900 mb-2">Location *</label>
                <div className="relative">
                  <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <input
                    type="text"
                    value={formData.location}
                    onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                    placeholder="Enter job location"
                    className={`w-full pl-12 pr-4 py-3 rounded-xl border ${
                      errors.location ? 'border-red-500' : 'border-gray-300'
                    } focus:outline-none focus:ring-2 focus:ring-blue-600`}
                  />
                </div>
                {errors.location && (
                  <p className="text-red-500 text-sm mt-1 flex items-center gap-1">
                    <AlertCircle className="w-4 h-4" />
                    {errors.location}
                  </p>
                )}
              </div>
            </div>

            {/* Duration & Urgency */}
            <div className="bg-white rounded-2xl p-6 space-y-4">
              <div>
                <label className="block text-gray-900 mb-2">Duration/Timeline *</label>
                <div className="relative">
                  <Calendar className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <input
                    type="text"
                    value={formData.duration}
                    onChange={(e) => setFormData({ ...formData, duration: e.target.value })}
                    placeholder="e.g., 2 days, 1 week, Today"
                    className={`w-full pl-12 pr-4 py-3 rounded-xl border ${
                      errors.duration ? 'border-red-500' : 'border-gray-300'
                    } focus:outline-none focus:ring-2 focus:ring-blue-600`}
                  />
                </div>
                {errors.duration && (
                  <p className="text-red-500 text-sm mt-1 flex items-center gap-1">
                    <AlertCircle className="w-4 h-4" />
                    {errors.duration}
                  </p>
                )}
              </div>

              <div>
                <label className="block text-gray-900 mb-2">Urgency</label>
                <select
                  value={formData.urgency}
                  onChange={(e) => setFormData({ ...formData, urgency: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-600"
                >
                  <option value="low">Low - Flexible timing</option>
                  <option value="medium">Medium - Within a week</option>
                  <option value="high">High - ASAP</option>
                </select>
              </div>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              className="w-full bg-blue-600 text-white py-4 px-6 rounded-xl hover:bg-blue-700 transition-colors shadow-lg"
            >
              Post Job Request
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}