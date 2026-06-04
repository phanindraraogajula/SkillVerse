import { useState } from 'react';
import {
  LayoutDashboard,
  UserCheck,
  Briefcase,
  FileText,
  BarChart3,
  Layers,
  Check,
  X,
  MessageSquare,
} from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';
import logoImage from '../../imports/Screenshot_2026-05-31_at_1.32.18_AM.png';

interface PendingVerification {
  id: string;
  name: string;
  type: 'worker' | 'customer';
  photo: string;
  email: string;
  phone: string;
  submittedAt: string;
}

interface AdminDashboardProps {
  onOpenMessages?: () => void;
}

export function AdminDashboard({ onOpenMessages }: AdminDashboardProps = {}) {
  const [activeTab, setActiveTab] = useState<'dashboard' | 'verify' | 'workers' | 'jobs' | 'reports' | 'categories'>('verify');

  const pendingVerifications: PendingVerification[] = [
    {
      id: '1',
      name: 'Michael Johnson',
      type: 'worker',
      photo: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400',
      email: 'michael.j@email.com',
      phone: '+1 (555) 123-4567',
      submittedAt: '2 hours ago',
    },
    {
      id: '2',
      name: 'Sarah Williams',
      type: 'worker',
      photo: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400',
      email: 'sarah.w@email.com',
      phone: '+1 (555) 234-5678',
      submittedAt: '5 hours ago',
    },
    {
      id: '3',
      name: 'David Chen',
      type: 'customer',
      photo: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400',
      email: 'david.c@email.com',
      phone: '+1 (555) 345-6789',
      submittedAt: '1 day ago',
    },
  ];

  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'verify', label: 'Verify Users', icon: UserCheck },
    { id: 'workers', label: 'All Workers', icon: Briefcase },
    { id: 'jobs', label: 'All Jobs', icon: FileText },
    { id: 'reports', label: 'Reports', icon: BarChart3 },
    { id: 'categories', label: 'Categories', icon: Layers },
  ];

  return (
    <div className="min-h-screen bg-gray-50 flex">
      {/* Sidebar */}
      <div className="w-64 bg-white border-r min-h-screen p-6">
        <div className="mb-8 flex items-center gap-3">
          <div className="w-12 h-12 bg-gradient-to-br from-blue-100 to-purple-100 rounded-xl p-1.5 shadow-md">
            <ImageWithFallback
              src={logoImage}
              alt="Skillverse"
              className="w-full h-full object-contain"
            />
          </div>
          <div>
            <h1 className="text-2xl text-gray-900">Skillverse</h1>
            <p className="text-sm text-gray-500">Admin Panel</p>
          </div>
        </div>

        <nav className="space-y-2">
          {menuItems.map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id as any)}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
                  activeTab === item.id
                    ? 'bg-blue-50 text-blue-600'
                    : 'text-gray-600 hover:bg-gray-50'
                }`}
              >
                <Icon className="w-5 h-5" />
                <span>{item.label}</span>
              </button>
            );
          })}
          
          {onOpenMessages && (
            <button
              onClick={onOpenMessages}
              className="w-full flex items-center gap-3 px-4 py-3 rounded-lg text-gray-600 hover:bg-gray-50 transition-colors mt-4 border-t pt-4"
            >
              <MessageSquare className="w-5 h-5" />
              <span>Messages</span>
            </button>
          )}
        </nav>
      </div>

      {/* Main Panel */}
      <div className="flex-1 p-8">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl text-gray-900 mb-8">
            {menuItems.find((item) => item.id === activeTab)?.label}
          </h2>

          {activeTab === 'verify' && (
            <div className="bg-white rounded-2xl border">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b">
                      <th className="text-left px-6 py-4 text-gray-700">User</th>
                      <th className="text-left px-6 py-4 text-gray-700">Type</th>
                      <th className="text-left px-6 py-4 text-gray-700">Contact</th>
                      <th className="text-left px-6 py-4 text-gray-700">Submitted</th>
                      <th className="text-left px-6 py-4 text-gray-700">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {pendingVerifications.map((user) => (
                      <tr key={user.id} className="border-b last:border-b-0">
                        <td className="px-6 py-4">
                          <div className="flex items-center gap-3">
                            <ImageWithFallback
                              src={user.photo}
                              alt={user.name}
                              className="w-10 h-10 rounded-full object-cover"
                            />
                            <span className="text-gray-900">{user.name}</span>
                          </div>
                        </td>
                        <td className="px-6 py-4">
                          <span
                            className={`inline-block px-3 py-1 rounded-full text-sm ${
                              user.type === 'worker'
                                ? 'bg-blue-100 text-blue-700'
                                : 'bg-green-100 text-green-700'
                            }`}
                          >
                            {user.type}
                          </span>
                        </td>
                        <td className="px-6 py-4">
                          <div className="text-sm">
                            <div className="text-gray-900">{user.email}</div>
                            <div className="text-gray-500">{user.phone}</div>
                          </div>
                        </td>
                        <td className="px-6 py-4 text-gray-600">{user.submittedAt}</td>
                        <td className="px-6 py-4">
                          <div className="flex gap-2">
                            <button className="p-2 bg-green-100 text-green-700 rounded-lg hover:bg-green-200 transition-colors">
                              <Check className="w-5 h-5" />
                            </button>
                            <button className="p-2 bg-red-100 text-red-700 rounded-lg hover:bg-red-200 transition-colors">
                              <X className="w-5 h-5" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {activeTab === 'dashboard' && (
            <div className="grid grid-cols-3 gap-6">
              <div className="bg-white rounded-2xl p-6">
                <div className="text-gray-600 mb-2">Total Users</div>
                <div className="text-3xl text-gray-900">1,234</div>
              </div>
              <div className="bg-white rounded-2xl p-6">
                <div className="text-gray-600 mb-2">Active Jobs</div>
                <div className="text-3xl text-gray-900">89</div>
              </div>
              <div className="bg-white rounded-2xl p-6">
                <div className="text-gray-600 mb-2">Pending Verifications</div>
                <div className="text-3xl text-gray-900">{pendingVerifications.length}</div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}