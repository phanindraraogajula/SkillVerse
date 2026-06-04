import { ArrowLeft, User, Bell, Lock, HelpCircle, LogOut, ChevronRight } from 'lucide-react';
import { UserType } from '../App';

interface SettingsScreenProps {
  userType: UserType;
  onBack: () => void;
  onLogout: () => void;
}

export function SettingsScreen({ userType, onBack, onLogout }: SettingsScreenProps) {
  const settingsItems = [
    {
      icon: User,
      label: 'Account Information',
      onClick: () => {},
    },
    {
      icon: Bell,
      label: 'Notifications',
      onClick: () => {},
    },
    {
      icon: Lock,
      label: 'Privacy & Security',
      onClick: () => {},
    },
    {
      icon: HelpCircle,
      label: 'Help & Support',
      onClick: () => {},
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Top Bar */}
      <div className="bg-white px-6 py-4 flex items-center gap-4 border-b shadow-sm">
        <button
          onClick={onBack}
          className="w-11 h-11 flex items-center justify-center bg-gray-100 rounded-xl hover:bg-gray-200 transition-all hover:scale-105"
          title="Back"
        >
          <ArrowLeft className="w-6 h-6 text-gray-700" strokeWidth={2.5} />
        </button>
        <h2 className="text-xl text-gray-900">⚙️ Settings</h2>
      </div>

      <div className="p-6 space-y-6">
        {/* Profile Section */}
        <div className="bg-white rounded-2xl p-6">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 bg-blue-600 rounded-full flex items-center justify-center">
              <User className="w-8 h-8 text-white" />
            </div>
            <div className="flex-1">
              <div className="text-gray-900 mb-1">John Doe</div>
              <div className="text-sm text-gray-500">john.doe@email.com</div>
              <div className="text-sm text-blue-600 capitalize">{userType} Account</div>
            </div>
          </div>
        </div>

        {/* Settings List */}
        <div className="bg-white rounded-2xl overflow-hidden">
          {settingsItems.map((item, index) => {
            const Icon = item.icon;
            return (
              <button
                key={index}
                onClick={item.onClick}
                className="w-full flex items-center gap-4 px-6 py-4 hover:bg-gray-50 transition-colors border-b last:border-b-0"
              >
                <div className="w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center">
                  <Icon className="w-5 h-5 text-gray-600" />
                </div>
                <span className="flex-1 text-left text-gray-900">{item.label}</span>
                <ChevronRight className="w-5 h-5 text-gray-400" />
              </button>
            );
          })}
        </div>

        {/* App Info */}
        <div className="bg-white rounded-2xl p-6">
          <div className="space-y-3 text-sm">
            <div className="flex justify-between">
              <span className="text-gray-600">Version</span>
              <span className="text-gray-900">1.0.0</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Terms of Service</span>
              <button className="text-blue-600">View</button>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Privacy Policy</span>
              <button className="text-blue-600">View</button>
            </div>
          </div>
        </div>

        {/* Logout Button */}
        <button
          onClick={onLogout}
          className="w-full flex items-center justify-center gap-3 bg-white text-red-600 py-4 px-6 rounded-xl border border-red-200 hover:bg-red-50 transition-colors"
        >
          <LogOut className="w-5 h-5" />
          <span>Logout</span>
        </button>
      </div>
    </div>
  );
}
