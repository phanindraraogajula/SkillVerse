import { useState } from 'react';
import { X, DollarSign, MapPin, Calendar, Clock, Briefcase, Award } from 'lucide-react';

interface PostJobFormProps {
  onClose: () => void;
  onSubmit: (job: any) => void;
}

const jobTypes = ['Full-time', 'Part-time', 'Contract', 'Temporary', 'Volunteer', 'Internship'];
const payTypes = ['Per Hour', 'Fixed Price', 'Per Day', 'Per Week', 'Per Month'];
const skillCategories = [
  'Plumber',
  'Electrician',
  'Software Engineer',
  'Delivery Driver',
  'Chef',
  'Cleaner',
  'Painter',
  'Carpenter',
  'Mechanic',
  'Teacher',
  'Designer',
  'Writer',
];

export function PostJobForm({ onClose, onSubmit }: PostJobFormProps) {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    jobType: 'Full-time',
    payType: 'Per Hour',
    payAmount: '',
    positionsAvailable: 1,
    skillRequired: '',
    location: '',
    isRemote: false,
    experienceRequired: '',
    certifications: '',
    qualifications: '',
    workSchedule: '',
    startDate: '',
    duration: '',
    isUrgent: false,
  });

  const handleChange = (field: string, value: any) => {
    setFormData({ ...formData, [field]: value });
  };

  const handleSubmit = () => {
    onSubmit(formData);
    onClose();
  };

  const canProceed = () => {
    if (step === 1) {
      return formData.title && formData.skillRequired && formData.description;
    }
    if (step === 2) {
      return formData.payAmount && formData.location;
    }
    return true;
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
      <div className="bg-white w-full max-w-2xl rounded-3xl flex flex-col max-h-[90vh]">
        {/* Header */}
        <div className="px-6 py-4 border-b flex items-center justify-between">
          <h2 className="text-xl text-gray-900">Post a Job</h2>
          <button
            onClick={onClose}
            className="w-8 h-8 bg-gray-100 rounded-full flex items-center justify-center hover:bg-gray-200 transition-colors"
          >
            <X className="w-5 h-5 text-gray-600" />
          </button>
        </div>

        {/* Progress Steps */}
        <div className="px-6 py-4 border-b">
          <div className="flex items-center justify-between">
            {[1, 2, 3].map((s) => (
              <div key={s} className="flex items-center flex-1">
                <div
                  className={`w-8 h-8 rounded-full flex items-center justify-center ${
                    step >= s
                      ? 'bg-blue-600 text-white'
                      : 'bg-gray-200 text-gray-600'
                  }`}
                >
                  {s}
                </div>
                {s < 3 && (
                  <div
                    className={`flex-1 h-1 mx-2 ${
                      step > s ? 'bg-blue-600' : 'bg-gray-200'
                    }`}
                  />
                )}
              </div>
            ))}
          </div>
          <div className="flex justify-between mt-2 text-sm text-gray-600">
            <span>Basic Info</span>
            <span>Details</span>
            <span>Requirements</span>
          </div>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-6">
          {step === 1 && (
            <div className="space-y-5">
              <div>
                <label className="block text-gray-700 mb-2">Job Title *</label>
                <input
                  type="text"
                  value={formData.title}
                  onChange={(e) => handleChange('title', e.target.value)}
                  placeholder="e.g., Experienced Plumber Needed"
                  className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-600"
                />
              </div>

              <div>
                <label className="block text-gray-700 mb-2">Skill Category *</label>
                <select
                  value={formData.skillRequired}
                  onChange={(e) => handleChange('skillRequired', e.target.value)}
                  className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-600"
                >
                  <option value="">Select a category</option>
                  {skillCategories.map((cat) => (
                    <option key={cat} value={cat}>
                      {cat}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-gray-700 mb-2">Job Description *</label>
                <textarea
                  value={formData.description}
                  onChange={(e) => handleChange('description', e.target.value)}
                  placeholder="Describe what needs to be done, include important details..."
                  className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-600 resize-none"
                  rows={5}
                />
              </div>

              <div>
                <label className="block text-gray-700 mb-2">Job Type</label>
                <div className="grid grid-cols-3 gap-2">
                  {jobTypes.map((type) => (
                    <button
                      key={type}
                      onClick={() => handleChange('jobType', type)}
                      className={`px-3 py-2 rounded-lg transition-colors ${
                        formData.jobType === type
                          ? 'bg-blue-600 text-white'
                          : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                      }`}
                    >
                      {type}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="space-y-5">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-gray-700 mb-2">Pay Type *</label>
                  <select
                    value={formData.payType}
                    onChange={(e) => handleChange('payType', e.target.value)}
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-600"
                  >
                    {payTypes.map((type) => (
                      <option key={type} value={type}>
                        {type}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-gray-700 mb-2">Pay Amount *</label>
                  <div className="relative">
                    <DollarSign className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                    <input
                      type="text"
                      value={formData.payAmount}
                      onChange={(e) => handleChange('payAmount', e.target.value)}
                      placeholder="100"
                      className="w-full pl-12 pr-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-600"
                    />
                  </div>
                </div>
              </div>

              <div>
                <label className="block text-gray-700 mb-2">Location *</label>
                <div className="relative">
                  <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <input
                    type="text"
                    value={formData.location}
                    onChange={(e) => handleChange('location', e.target.value)}
                    placeholder="e.g., Downtown, New York"
                    className="w-full pl-12 pr-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-600"
                  />
                </div>
                <label className="flex items-center gap-2 mt-2">
                  <input
                    type="checkbox"
                    checked={formData.isRemote}
                    onChange={(e) => handleChange('isRemote', e.target.checked)}
                    className="w-4 h-4 text-blue-600 rounded"
                  />
                  <span className="text-sm text-gray-600">This is a remote job</span>
                </label>
              </div>

              <div>
                <label className="block text-gray-700 mb-2">Positions Available</label>
                <input
                  type="number"
                  min="1"
                  value={formData.positionsAvailable}
                  onChange={(e) => handleChange('positionsAvailable', parseInt(e.target.value))}
                  className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-600"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-gray-700 mb-2">Start Date</label>
                  <input
                    type="text"
                    value={formData.startDate}
                    onChange={(e) => handleChange('startDate', e.target.value)}
                    placeholder="e.g., Immediate, Next week"
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-600"
                  />
                </div>
                <div>
                  <label className="block text-gray-700 mb-2">Duration</label>
                  <input
                    type="text"
                    value={formData.duration}
                    onChange={(e) => handleChange('duration', e.target.value)}
                    placeholder="e.g., 3 months, Ongoing"
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-600"
                  />
                </div>
              </div>

              <div>
                <label className="block text-gray-700 mb-2">Work Schedule</label>
                <input
                  type="text"
                  value={formData.workSchedule}
                  onChange={(e) => handleChange('workSchedule', e.target.value)}
                  placeholder="e.g., Mon-Fri, 9 AM - 5 PM"
                  className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-600"
                />
              </div>

              <label className="flex items-center gap-2">
                <input
                  type="checkbox"
                  checked={formData.isUrgent}
                  onChange={(e) => handleChange('isUrgent', e.target.checked)}
                  className="w-4 h-4 text-red-600 rounded"
                />
                <span className="text-sm text-gray-700">Mark as urgent hiring</span>
              </label>
            </div>
          )}

          {step === 3 && (
            <div className="space-y-5">
              <div>
                <label className="block text-gray-700 mb-2">Experience Required</label>
                <input
                  type="text"
                  value={formData.experienceRequired}
                  onChange={(e) => handleChange('experienceRequired', e.target.value)}
                  placeholder="e.g., 2+ years, Entry level"
                  className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-600"
                />
              </div>

              <div>
                <label className="block text-gray-700 mb-2">Required Certifications</label>
                <textarea
                  value={formData.certifications}
                  onChange={(e) => handleChange('certifications', e.target.value)}
                  placeholder="List required certifications, one per line..."
                  className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-600 resize-none"
                  rows={3}
                />
              </div>

              <div>
                <label className="block text-gray-700 mb-2">Qualifications</label>
                <textarea
                  value={formData.qualifications}
                  onChange={(e) => handleChange('qualifications', e.target.value)}
                  placeholder="List required qualifications, one per line..."
                  className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-600 resize-none"
                  rows={4}
                />
              </div>

              <div className="bg-blue-50 border border-blue-200 rounded-xl p-4">
                <h4 className="text-sm text-blue-900 mb-2">Pro Tips:</h4>
                <ul className="text-xs text-blue-700 space-y-1">
                  <li>• Be clear about your requirements to attract the right candidates</li>
                  <li>• Include specific skills and tools needed for the job</li>
                  <li>• Mention any benefits or perks to make your job more attractive</li>
                  <li>• Respond to applicants quickly to show professionalism</li>
                </ul>
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="px-6 py-4 border-t flex gap-3">
          {step > 1 && (
            <button
              onClick={() => setStep(step - 1)}
              className="flex-1 px-6 py-3 border border-gray-300 rounded-xl text-gray-700 hover:bg-gray-50 transition-colors"
            >
              Back
            </button>
          )}
          {step < 3 ? (
            <button
              onClick={() => setStep(step + 1)}
              disabled={!canProceed()}
              className="flex-1 px-6 py-3 bg-blue-600 text-white rounded-xl hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Next
            </button>
          ) : (
            <button
              onClick={handleSubmit}
              className="flex-1 px-6 py-3 bg-blue-600 text-white rounded-xl hover:bg-blue-700 transition-colors"
            >
              Post Job
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
