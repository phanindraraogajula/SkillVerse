import { useState } from 'react';
import { ArrowLeft, User, Bell, Lock, HelpCircle, LogOut, ChevronRight, Camera, Loader2, CheckCircle, Briefcase, DollarSign, Star } from 'lucide-react';
import { UserType } from '../App';
import { useAuth } from '../../context/AuthContext';
import { usersAPI } from '../../services/api';

interface SettingsScreenProps {
  userType: UserType;
  onBack: () => void;
  onLogout: () => void;
}

const skillOptions = [
  'Plumber', 'Electrician', 'Software Engineer', 'Delivery Driver',
  'Chef', 'Cleaner', 'Painter', 'Carpenter', 'Mechanic', 'Teacher',
  'Designer', 'Writer', 'Nurse', 'Security Guard', 'Driver',
];

const availabilityOptions = ['Available', 'Busy', 'Offline'];

export function SettingsScreen({ userType, onBack, onLogout }: SettingsScreenProps) {
  const { user, updateUser } = useAuth();
  const [activeSection, setActiveSection] = useState<'main' | 'profile'>('main');
  const [loading, setLoading] = useState(false);
  const [saved, setSaved] = useState(false);
  const [error, setError] = useState('');

  const [profileData, setProfileData] = useState({
    name: user?.name || '',
    bio: user?.bio || '',
    hourlyRate: user?.hourlyRate?.toString() || '',
    availability: user?.availability || 'Available',
    skills: user?.skills || [],
  });

  const toggleSkill = (skill: string) => {
    setProfileData(prev => ({
      ...prev,
      skills: prev.skills.includes(skill)
        ? prev.skills.filter(s => s !== skill)
        : [...prev.skills, skill],
    }));
  };

  const handleSaveProfile = async () => {
    setLoading(true);
    setError('');
    try {
      const res = await usersAPI.updateProfile({
        name: profileData.name,
        bio: profileData.bio,
        hourlyRate: parseFloat(profileData.hourlyRate) || 0,
        availability: profileData.availability,
        skills: profileData.skills,
        skill: profileData.skills[0] || '',
      });
      updateUser(res.data);
      setSaved(true);
      setTimeout(() => { setSaved(false); setActiveSection('main'); }, 1500);
    } catch (err: any) {
      setError(err.message || 'Failed to save profile');
    } finally {
      setLoading(false);
    }
  };

  if (activeSection === 'profile') {
    return (
      <div className="min-h-screen bg-gray-50">
        <div className="bg-white px-6 py-4 flex items-center gap-4 border-b shadow-sm">
          <button onClick={() => setActiveSection('main')} className="w-10 h-10 flex items-center justify-center rounded-full hover:bg-gray-100">
            <ArrowLeft className="w-6 h-6 text-gray-600" />
          </button>
          <h2 className="text-xl font-semibold text-gray-900">Edit Profile</h2>
        </div>

        <div className="p-6 max-w-md mx-auto space-y-5">
          {/* Avatar */}
          <div className="flex justify-center">
            <div className="relative">
              <div className="w-24 h-24 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center text-white text-3xl font-bold shadow-lg">
                {user?.name?.[0]?.toUpperCase() || 'U'}
              </div>
              <button className="absolute bottom-0 right-0 w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center shadow-md">
                <Camera className="w-4 h-4 text-white" />
              </button>
            </div>
          </div>

          {error && (
            <div className="p-3 bg-red-50 border border-red-200 rounded-xl text-red-700 text-sm">{error}</div>
          )}

          {saved && (
            <div className="p-3 bg-green-50 border border-green-200 rounded-xl text-green-700 text-sm flex items-center gap-2">
              <CheckCircle className="w-4 h-4" /> Profile saved successfully!
            </div>
          )}

          <div>
            <label className="block text-gray-700 font-medium mb-2">Full Name</label>
            <input
              type="text"
              value={profileData.name}
              onChange={e => setProfileData({ ...profileData, name: e.target.value })}
              className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="Your full name"
            />
          </div>

          <div>
            <label className="block text-gray-700 font-medium mb-2">Bio</label>
            <textarea
              value={profileData.bio}
              onChange={e => setProfileData({ ...profileData, bio: e.target.value })}
              className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500 h-24 resize-none"
              placeholder="Tell people about yourself and your experience..."
            />
          </div>

          <div>
            <label className="block text-gray-700 font-medium mb-2">Hourly Rate ($)</label>
            <div className="relative">
              <DollarSign className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              <input
                type="number"
                value={profileData.hourlyRate}
                onChange={e => setProfileData({ ...profileData, hourlyRate: e.target.value })}
                className="w-full pl-9 pr-4 py-3 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="25"
              />
            </div>
          </div>

          <div>
            <label className="block text-gray-700 font-medium mb-2">Availability</label>
            <div className="flex gap-2">
              {availabilityOptions.map(opt => (
                <button
                  key={opt}
                  onClick={() => setProfileData({ ...profileData, availability: opt })}
                  className={`flex-1 py-2 rounded-xl text-sm font-medium border transition-colors ${
                    profileData.availability === opt
                      ? opt === 'Available' ? 'bg-green-600 text-white border-green-600'
                        : opt === 'Busy' ? 'bg-yellow-500 text-white border-yellow-500'
                        : 'bg-gray-500 text-white border-gray-500'
                      : 'border-gray-300 text-gray-600 hover:bg-gray-50'
                  }`}
                >
                  {opt}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-gray-700 font-medium mb-3">Your Skills</label>
            <div className="flex flex-wrap gap-2">
              {skillOptions.map(skill => (
                <button
                  key={skill}
                  onClick={() => toggleSkill(skill)}
                  className={`px-3 py-1.5 rounded-full text-sm font-medium transition-colors ${
                    profileData.skills.includes(skill)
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
            onClick={handleSaveProfile}
            disabled={loading}
            className="w-full bg-blue-600 text-white py-4 rounded-xl font-semibold hover:bg-blue-700 disabled:opacity-50 flex items-center justify-center gap-2"
          >
            {loading ? <><Loader2 className="w-5 h-5 animate-spin" /> Saving...</> : 'Save Profile'}
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-white px-6 py-4 flex items-center gap-4 border-b shadow-sm">
        <button onClick={onBack} className="w-10 h-10 flex items-center justify-center rounded-full hover:bg-gray-100">
          <ArrowLeft className="w-6 h-6 text-gray-600" />
        </button>
        <h2 className="text-xl font-semibold text-gray-900">Settings</h2>
      </div>

      <div className="p-6 space-y-4">
        {/* Profile Card */}
        <div className="bg-white rounded-2xl p-5 shadow-sm">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center text-white text-2xl font-bold shadow-md">
              {user?.name?.[0]?.toUpperCase() || 'U'}
            </div>
            <div className="flex-1">
              <p className="font-bold text-gray-900 text-lg">{user?.name}</p>
              <p className="text-gray-500 text-sm">{user?.email || user?.phone}</p>
              <div className="flex items-center gap-2 mt-1 flex-wrap">
                {user?.skills?.slice(0, 2).map(s => (
                  <span key={s} className="text-xs bg-blue-100 text-blue-600 px-2 py-0.5 rounded-full">{s}</span>
                ))}
                {user?.availability && (
                  <span className={`text-xs px-2 py-0.5 rounded-full ${
                    user.availability === 'Available' ? 'bg-green-100 text-green-600' :
                    user.availability === 'Busy' ? 'bg-yellow-100 text-yellow-600' :
                    'bg-gray-100 text-gray-600'
                  }`}>{user.availability}</span>
                )}
              </div>
            </div>
          </div>

          {(user?.hourlyRate || user?.rating) && (
            <div className="mt-4 pt-4 border-t border-gray-100 flex gap-4">
              {user?.hourlyRate && (
                <div className="flex items-center gap-1 text-sm text-gray-600">
                  <DollarSign className="w-4 h-4 text-green-500" />
                  ${user.hourlyRate}/hr
                </div>
              )}
              {user?.rating && (
                <div className="flex items-center gap-1 text-sm text-gray-600">
                  <Star className="w-4 h-4 text-amber-500 fill-current" />
                  {user.rating} rating
                </div>
              )}
            </div>
          )}
        </div>

        {/* Menu Items */}
        <div className="bg-white rounded-2xl shadow-sm overflow-hidden">
          {[
            { icon: User, label: 'Edit Profile', onClick: () => setActiveSection('profile'), color: 'text-blue-600' },
            { icon: Briefcase, label: 'My Jobs', onClick: () => {}, color: 'text-purple-600' },
            { icon: Bell, label: 'Notifications', onClick: () => {}, color: 'text-orange-500' },
            { icon: Lock, label: 'Privacy & Security', onClick: () => {}, color: 'text-green-600' },
            { icon: HelpCircle, label: 'Help & Support', onClick: () => {}, color: 'text-gray-500' },
          ].map(({ icon: Icon, label, onClick, color }, i, arr) => (
            <button
              key={label}
              onClick={onClick}
              className={`w-full flex items-center gap-4 px-5 py-4 hover:bg-gray-50 transition-colors text-left ${
                i < arr.length - 1 ? 'border-b border-gray-100' : ''
              }`}
            >
              <div className={`w-9 h-9 rounded-xl bg-gray-100 flex items-center justify-center ${color}`}>
                <Icon className="w-5 h-5" />
              </div>
              <span className="flex-1 text-gray-800 font-medium">{label}</span>
              <ChevronRight className="w-4 h-4 text-gray-400" />
            </button>
          ))}
        </div>

        {/* Logout */}
        <button
          onClick={onLogout}
          className="w-full bg-red-50 border border-red-200 text-red-600 py-4 rounded-2xl font-semibold hover:bg-red-100 transition-colors flex items-center justify-center gap-2"
        >
          <LogOut className="w-5 h-5" />
          Sign Out
        </button>

        <p className="text-center text-xs text-gray-400">SkillVerse v1.0.0 • Rise With Your Skills</p>
      </div>
    </div>
  );
}