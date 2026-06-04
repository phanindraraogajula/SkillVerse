import { useState } from 'react';
import { ArrowLeft } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';
import logoImage from '../../imports/Screenshot_2026-05-31_at_1.32.18_AM.png';

interface LoginScreenProps {
  onLogin: () => void;
  onBackToLanding: () => void;
  onGoToRegister: () => void;
}

export function LoginScreen({ onLogin, onBackToLanding, onGoToRegister }: LoginScreenProps) {
  const [formData, setFormData] = useState({
    email: '',
    password: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate login validation
    if (formData.email && formData.password) {
      onLogin();
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Top Bar with Back Button */}
      <div className="bg-white px-6 py-4 flex items-center gap-4 border-b">
        <button onClick={onBackToLanding} className="w-10 h-10 flex items-center justify-center">
          <ArrowLeft className="w-6 h-6 text-gray-600" />
        </button>
        <h2 className="text-xl text-gray-900">Login to your account</h2>
      </div>

      <div className="p-6">
        <div className="max-w-md mx-auto pt-8">
          {/* Logo */}
          <div className="flex justify-center mb-8">
            <div className="w-20 h-20 bg-gradient-to-br from-blue-100 to-purple-100 rounded-2xl p-3 shadow-lg">
              <ImageWithFallback
                src={logoImage}
                alt="Skillverse"
                className="w-full h-full object-contain"
              />
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="block text-gray-700 mb-2">Email</label>
              <input
                type="email"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-600"
                placeholder="email@example.com"
                required
              />
            </div>

            <div>
              <label className="block text-gray-700 mb-2">Password</label>
              <input
                type="password"
                value={formData.password}
                onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-600"
                placeholder="Enter your password"
                required
              />
            </div>

            <div className="flex items-center justify-between">
              <label className="flex items-center gap-2">
                <input type="checkbox" className="w-4 h-4 text-blue-600 rounded" />
                <span className="text-sm text-gray-600">Remember me</span>
              </label>
              <button type="button" className="text-sm text-blue-600 hover:text-blue-700">
                Forgot password?
              </button>
            </div>

            <button
              type="submit"
              className="w-full bg-blue-600 text-white py-4 px-6 rounded-xl hover:bg-blue-700 transition-colors"
            >
              Login
            </button>
          </form>

          <div className="mt-6 text-center">
            <span className="text-gray-600">Don't have an account? </span>
            <button
              onClick={onGoToRegister}
              className="text-blue-600 hover:text-blue-700"
            >
              Create Account
            </button>
          </div>

          {/* Demo credentials hint */}
          <div className="mt-8 p-4 bg-blue-50 rounded-xl border border-blue-200">
            <p className="text-sm text-blue-900 mb-2">Demo Login:</p>
            <p className="text-xs text-blue-700">Email: demo@skillverse.com</p>
            <p className="text-xs text-blue-700">Password: demo123</p>
          </div>
        </div>
      </div>
    </div>
  );
}
