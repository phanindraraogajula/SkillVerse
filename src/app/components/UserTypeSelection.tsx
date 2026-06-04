import { useState } from 'react';
import { Briefcase, Home } from 'lucide-react';
import { UserType } from '../App';

interface UserTypeSelectionProps {
  onContinue: (type: UserType) => void;
}

export function UserTypeSelection({ onContinue }: UserTypeSelectionProps) {
  const [selectedType, setSelectedType] = useState<UserType>(null);

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center p-6">
      <div className="max-w-md w-full space-y-6">
        <div className="text-center">
          <h2 className="text-3xl text-gray-900 mb-2">Continue as</h2>
        </div>

        <div className="grid grid-cols-2 gap-4">
          {/* Worker Card */}
          <button
            onClick={() => setSelectedType('worker')}
            className={`p-6 rounded-2xl border-2 transition-all ${
              selectedType === 'worker'
                ? 'border-blue-600 bg-blue-50'
                : 'border-gray-200 bg-white hover:border-gray-300'
            }`}
          >
            <div className="flex flex-col items-center space-y-3">
              <div className={`w-16 h-16 rounded-full flex items-center justify-center ${
                selectedType === 'worker' ? 'bg-blue-600' : 'bg-gray-100'
              }`}>
                <Briefcase className={`w-8 h-8 ${
                  selectedType === 'worker' ? 'text-white' : 'text-gray-600'
                }`} />
              </div>
              <span className="text-gray-900">Worker</span>
            </div>
          </button>

          {/* Customer Card */}
          <button
            onClick={() => setSelectedType('customer')}
            className={`p-6 rounded-2xl border-2 transition-all ${
              selectedType === 'customer'
                ? 'border-blue-600 bg-blue-50'
                : 'border-gray-200 bg-white hover:border-gray-300'
            }`}
          >
            <div className="flex flex-col items-center space-y-3">
              <div className={`w-16 h-16 rounded-full flex items-center justify-center ${
                selectedType === 'customer' ? 'bg-blue-600' : 'bg-gray-100'
              }`}>
                <Home className={`w-8 h-8 ${
                  selectedType === 'customer' ? 'text-white' : 'text-gray-600'
                }`} />
              </div>
              <span className="text-gray-900">Customer</span>
            </div>
          </button>
        </div>

        <button
          onClick={() => selectedType && onContinue(selectedType)}
          disabled={!selectedType}
          className="w-full bg-blue-600 text-white py-4 px-6 rounded-xl hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
        >
          Continue
        </button>
      </div>
    </div>
  );
}
