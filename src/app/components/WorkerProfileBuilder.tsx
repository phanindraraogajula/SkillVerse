import { useState } from 'react';
import { Upload, Calendar, Plus, X, ArrowLeft } from 'lucide-react';
import { WorkerProfile } from '../App';

interface WorkerProfileBuilderProps {
  onSave: (profile: WorkerProfile) => void;
  initialProfile?: WorkerProfile;
  onBack?: () => void;
}

export function WorkerProfileBuilder({ onSave, initialProfile, onBack }: WorkerProfileBuilderProps) {
  const [formData, setFormData] = useState({
    fullName: '',
    skills: initialProfile?.skills || [] as string[],
    customSkills: initialProfile?.customSkills || [] as string[],
    experience: initialProfile?.experience || '',
    hourlyRate: initialProfile?.hourlyRate || '',
    availability: initialProfile?.availability || '',
    bio: '',
  });
  const [customSkillInput, setCustomSkillInput] = useState('');

  const skillCategories = {
    'Food Service': [
      'Fast Food (McDonalds, KFC)',
      'Pizza Delivery (Dominos)',
      'Restaurant Server',
      'Barista (Starbucks, Cafe)',
      'Chef/Cook',
      'Food Preparation',
    ],
    'IT & Technology': [
      'Software Engineer',
      'Web Developer',
      'Mobile App Developer',
      'IT Support',
      'Network Administrator',
      'Data Analyst',
      'Cybersecurity',
    ],
    'Healthcare & Medical': [
      'Medical Store Assistant',
      'Pharmacy Technician',
      'Nursing Assistant',
      'Dental Assistant',
      'Medical Receptionist',
    ],
    'Retail & Sales': [
      'Retail Sales Associate',
      'Cashier',
      'Stock Clerk',
      'Customer Service Rep',
      'Store Manager',
    ],
    'Transportation & Delivery': [
      'Delivery Driver',
      'Uber/Lyft Driver',
      'Truck Driver',
      'Food Delivery',
      'Courier',
    ],
    'Office & Administration': [
      'Administrative Assistant',
      'Data Entry Clerk',
      'Receptionist',
      'Office Manager',
      'Virtual Assistant',
    ],
    'Trade & Skilled Labor': [
      'Electrician',
      'Plumber',
      'Carpenter',
      'Painter',
      'HVAC Technician',
      'Mechanic',
    ],
    'Services': [
      'Cleaner/Housekeeper',
      'Gardener/Landscaper',
      'Security Guard',
      'Warehouse Worker',
      'Event Staff',
    ],
  };

  const toggleSkill = (skill: string) => {
    setFormData({
      ...formData,
      skills: formData.skills.includes(skill)
        ? formData.skills.filter((s) => s !== skill)
        : [...formData.skills, skill],
    });
  };

  const addCustomSkill = () => {
    if (customSkillInput.trim() && !formData.customSkills.includes(customSkillInput.trim())) {
      setFormData({
        ...formData,
        customSkills: [...formData.customSkills, customSkillInput.trim()],
      });
      setCustomSkillInput('');
    }
  };

  const removeCustomSkill = (skill: string) => {
    setFormData({
      ...formData,
      customSkills: formData.customSkills.filter((s) => s !== skill),
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave({
      skills: formData.skills,
      customSkills: formData.customSkills,
      experience: formData.experience,
      hourlyRate: formData.hourlyRate,
      availability: formData.availability,
    });
  };

  const totalSkills = formData.skills.length + formData.customSkills.length;

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header with Back Button */}
      <div className="bg-white px-6 py-4 flex items-center gap-3 border-b sticky top-0 z-10">
        {onBack && (
          <button onClick={onBack} className="w-10 h-10 flex items-center justify-center">
            <ArrowLeft className="w-6 h-6 text-gray-600" />
          </button>
        )}
        <div>
          <h1 className="text-xl text-gray-900">Build Your Profile</h1>
          <p className="text-sm text-gray-600">Add your skills to get hired</p>
        </div>
      </div>

      <div className="p-6 pb-24">
        <div className="max-w-2xl mx-auto">

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Photo Upload */}
          <div className="bg-white rounded-2xl p-6">
            <h3 className="text-lg text-gray-900 mb-4">Profile Photo</h3>
            <div className="flex justify-center">
              <div className="relative">
                <div className="w-32 h-32 bg-gray-200 rounded-full flex items-center justify-center">
                  <Upload className="w-8 h-8 text-gray-400" />
                </div>
                <input
                  type="file"
                  className="absolute inset-0 opacity-0 cursor-pointer"
                  accept="image/*"
                />
              </div>
            </div>
          </div>

          {/* Basic Info */}
          <div className="bg-white rounded-2xl p-6 space-y-4">
            <h3 className="text-lg text-gray-900 mb-4">Basic Information</h3>
            
            <div>
              <label className="block text-gray-700 mb-2">Full Name *</label>
              <input
                type="text"
                value={formData.fullName}
                onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-600"
                placeholder="Enter your full name"
                required
              />
            </div>

            <div>
              <label className="block text-gray-700 mb-2">Bio/Introduction</label>
              <textarea
                value={formData.bio}
                onChange={(e) => setFormData({ ...formData, bio: e.target.value })}
                className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-600 min-h-24 resize-none"
                placeholder="Tell employers about yourself and your experience..."
              />
            </div>
          </div>

          {/* Skills - Most Important Section */}
          <div className="bg-white rounded-2xl p-6">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h3 className="text-lg text-gray-900">Your Skills *</h3>
                <p className="text-sm text-gray-600">Select all skills you have experience with</p>
              </div>
              <div className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-sm">
                {totalSkills} selected
              </div>
            </div>

            <div className="space-y-6">
              {Object.entries(skillCategories).map(([category, skills]) => (
                <div key={category}>
                  <h4 className="text-gray-900 mb-3">{category}</h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                    {skills.map((skill) => (
                      <button
                        key={skill}
                        type="button"
                        onClick={() => toggleSkill(skill)}
                        className={`px-4 py-3 rounded-xl border-2 transition-all text-left ${
                          formData.skills.includes(skill)
                            ? 'border-blue-600 bg-blue-50 text-blue-700'
                            : 'border-gray-300 bg-white text-gray-700 hover:border-gray-400'
                        }`}
                      >
                        {skill}
                      </button>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            {/* Custom Skills */}
            <div className="mt-6 pt-6 border-t">
              <label className="block text-gray-700 mb-3">Add Custom Skills</label>
              <div className="flex gap-2">
                <input
                  type="text"
                  value={customSkillInput}
                  onChange={(e) => setCustomSkillInput(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), addCustomSkill())}
                  className="flex-1 px-4 py-3 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-600"
                  placeholder="e.g., Graphic Design, Video Editing..."
                />
                <button
                  type="button"
                  onClick={addCustomSkill}
                  className="px-6 py-3 bg-blue-600 text-white rounded-xl hover:bg-blue-700 transition-colors flex items-center gap-2"
                >
                  <Plus className="w-5 h-5" />
                  Add
                </button>
              </div>

              {formData.customSkills.length > 0 && (
                <div className="flex flex-wrap gap-2 mt-4">
                  {formData.customSkills.map((skill) => (
                    <div
                      key={skill}
                      className="bg-green-100 text-green-700 px-4 py-2 rounded-lg flex items-center gap-2"
                    >
                      <span>{skill}</span>
                      <button
                        type="button"
                        onClick={() => removeCustomSkill(skill)}
                        className="hover:bg-green-200 rounded-full p-1"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Experience & Rate */}
          <div className="bg-white rounded-2xl p-6 space-y-4">
            <h3 className="text-lg text-gray-900 mb-4">Work Details</h3>
            
            <div>
              <label className="block text-gray-700 mb-2">Years of Experience *</label>
              <input
                type="number"
                value={formData.experience}
                onChange={(e) => setFormData({ ...formData, experience: e.target.value })}
                className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-600"
                placeholder="e.g., 5"
                required
              />
            </div>

            <div>
              <label className="block text-gray-700 mb-2">Hourly Rate ($) *</label>
              <input
                type="number"
                value={formData.hourlyRate}
                onChange={(e) => setFormData({ ...formData, hourlyRate: e.target.value })}
                className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-600"
                placeholder="e.g., 25"
                required
              />
            </div>

            <div>
              <label className="block text-gray-700 mb-2">Availability *</label>
              <div className="relative">
                <Calendar className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                <select
                  value={formData.availability}
                  onChange={(e) => setFormData({ ...formData, availability: e.target.value })}
                  className="w-full pl-12 pr-4 py-3 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-600"
                  required
                >
                  <option value="">Select availability</option>
                  <option value="weekdays">Weekdays Only</option>
                  <option value="weekends">Weekends Only</option>
                  <option value="full-time">Full Time (Mon-Fri)</option>
                  <option value="part-time">Part Time</option>
                  <option value="flexible">Flexible Schedule</option>
                  <option value="nights">Night Shifts</option>
                </select>
              </div>
            </div>
          </div>

          {/* ID Verification */}
          <div className="bg-white rounded-2xl p-6">
            <h3 className="text-lg text-gray-900 mb-4">ID Verification</h3>
            <p className="text-sm text-gray-600 mb-4">Upload a valid government-issued ID to get verified</p>
            <div className="grid grid-cols-2 gap-3">
              <div className="border-2 border-dashed border-gray-300 rounded-xl p-6 hover:border-gray-400 transition-colors cursor-pointer relative">
                <div className="text-center">
                  <Upload className="w-6 h-6 text-gray-400 mx-auto mb-2" />
                  <span className="text-sm text-gray-600">Front Side</span>
                </div>
                <input
                  type="file"
                  className="absolute inset-0 opacity-0 cursor-pointer"
                  accept="image/*"
                />
              </div>
              <div className="border-2 border-dashed border-gray-300 rounded-xl p-6 hover:border-gray-400 transition-colors cursor-pointer relative">
                <div className="text-center">
                  <Upload className="w-6 h-6 text-gray-400 mx-auto mb-2" />
                  <span className="text-sm text-gray-600">Back Side</span>
                </div>
                <input
                  type="file"
                  className="absolute inset-0 opacity-0 cursor-pointer"
                  accept="image/*"
                />
              </div>
            </div>
          </div>

          <button
            type="submit"
            className="w-full bg-blue-600 text-white py-4 px-6 rounded-xl hover:bg-blue-700 transition-colors shadow-lg"
          >
            Save Profile & Start Working
          </button>
        </form>
        </div>
      </div>
    </div>
  );
}