import { Search, Bell, Settings, MapPin, Star, ArrowLeft } from 'lucide-react';
import { Worker } from '../App';
import { useState } from 'react';

interface CustomerHomeProps {
  onPostJob: () => void;
  onOpenChat: () => void;
  onOpenSettings: () => void;
  onBack?: () => void;
}

const categories = [
  'All Skills',
  'Food Service',
  'IT & Software',
  'Delivery & Drivers',
  'Medical & Pharmacy',
  'Retail & Sales',
  'Office & Admin',
  'Cleaning',
  'Electricians',
  'Plumbing',
  'Cooking & Chefs',
  'Warehouse',
  'Mechanics',
  'Gardening',
  'Carpentry',
  'Painting',
];

const availableWorkers: Worker[] = [
  {
    id: '1',
    name: 'Alex Johnson',
    skill: 'Software Engineer',
    rating: 4.9,
    hourlyRate: '$45/hr',
    photo: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400',
  },
  {
    id: '2',
    name: 'Maria Garcia',
    skill: 'Fast Food Worker (McDonald\'s)',
    rating: 4.8,
    hourlyRate: '$18/hr',
    photo: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400',
  },
  {
    id: '3',
    name: 'James Wilson',
    skill: 'Delivery Driver',
    rating: 4.9,
    hourlyRate: '$22/hr',
    photo: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400',
  },
  {
    id: '4',
    name: 'Lisa Chen',
    skill: 'Pharmacy Technician',
    rating: 5.0,
    hourlyRate: '$25/hr',
    photo: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400',
  },
  {
    id: '5',
    name: 'David Brown',
    skill: 'IT Support Specialist',
    rating: 4.7,
    hourlyRate: '$35/hr',
    photo: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400',
  },
  {
    id: '6',
    name: 'Sarah Miller',
    skill: 'Barista (Starbucks)',
    rating: 4.8,
    hourlyRate: '$16/hr',
    photo: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400',
  },
  {
    id: '7',
    name: 'Michael Taylor',
    skill: 'Plumber',
    rating: 4.9,
    hourlyRate: '$40/hr',
    photo: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=400',
  },
  {
    id: '8',
    name: 'Jennifer Davis',
    skill: 'Cleaner/Housekeeper',
    rating: 4.8,
    hourlyRate: '$20/hr',
    photo: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=400',
  },
  {
    id: '9',
    name: 'Robert Martinez',
    skill: 'Electrician',
    rating: 5.0,
    hourlyRate: '$42/hr',
    photo: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=400',
  },
  {
    id: '10',
    name: 'Emily Rodriguez',
    skill: 'Retail Sales Associate',
    rating: 4.7,
    hourlyRate: '$19/hr',
    photo: 'https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=400',
  },
  {
    id: '11',
    name: 'Daniel Lee',
    skill: 'Web Developer',
    rating: 4.9,
    hourlyRate: '$50/hr',
    photo: 'https://images.unsplash.com/photo-1463453091185-61582044d556?w=400',
  },
  {
    id: '12',
    name: 'Amanda White',
    skill: 'Chef/Cook',
    rating: 4.8,
    hourlyRate: '$28/hr',
    photo: 'https://images.unsplash.com/photo-1531123897727-8f129e1688ce?w=400',
  },
  {
    id: '13',
    name: 'Christopher Hall',
    skill: 'Carpenter',
    rating: 4.9,
    hourlyRate: '$38/hr',
    photo: 'https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?w=400',
  },
  {
    id: '14',
    name: 'Jessica Allen',
    skill: 'Data Entry Clerk',
    rating: 4.7,
    hourlyRate: '$22/hr',
    photo: 'https://images.unsplash.com/photo-1508214751196-bcfd4ca60f91?w=400',
  },
  {
    id: '15',
    name: 'Kevin Young',
    skill: 'Warehouse Worker',
    rating: 4.8,
    hourlyRate: '$20/hr',
    photo: 'https://images.unsplash.com/photo-1507081323647-4d250478b919?w=400',
  },
  {
    id: '16',
    name: 'Rachel King',
    skill: 'Office Administrator',
    rating: 4.9,
    hourlyRate: '$26/hr',
    photo: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400',
  },
  {
    id: '17',
    name: 'Thomas Wright',
    skill: 'Painter',
    rating: 4.8,
    hourlyRate: '$32/hr',
    photo: 'https://images.unsplash.com/photo-1506277886164-e25aa3f4ef7f?w=400',
  },
  {
    id: '18',
    name: 'Laura Scott',
    skill: 'Mobile App Developer',
    rating: 5.0,
    hourlyRate: '$55/hr',
    photo: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=400',
  },
];

export function CustomerHome({ onPostJob, onOpenChat, onOpenSettings, onBack }: CustomerHomeProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All Skills');

  // Filter workers
  const filteredWorkers = availableWorkers.filter((worker) => {
    const matchesSearch = searchQuery === '' || 
      worker.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      worker.skill.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesCategory = selectedCategory === 'All Skills' || 
      worker.skill.toLowerCase().includes(selectedCategory.toLowerCase());
    
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Top Bar */}
      <div className="bg-white px-6 py-4 flex items-center justify-between border-b">
        <div className="flex items-center gap-3">
          {onBack && (
            <button onClick={onBack} className="w-10 h-10 flex items-center justify-center">
              <ArrowLeft className="w-6 h-6 text-gray-600" />
            </button>
          )}
          <div>
            <h1 className="text-xl text-gray-900">Find Skilled Workers</h1>
            <p className="text-sm text-gray-600">Hire professionals for your needs</p>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <button 
            onClick={onOpenSettings}
            className="w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center"
          >
            <Settings className="w-5 h-5 text-gray-600" />
          </button>
          <button className="w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center relative">
            <Bell className="w-5 h-5 text-gray-600" />
            <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
          </button>
        </div>
      </div>

      <div className="p-6 space-y-6">
        {/* Search Bar */}
        <div className="relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search for workers by skill or name..."
            className="w-full pl-12 pr-4 py-3 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-600"
          />
        </div>

        {/* Categories */}
        <div className="space-y-3">
          <h3 className="text-gray-900">Categories</h3>
          <div className="flex gap-2 overflow-x-auto pb-2 -mx-6 px-6 scrollbar-hide">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`flex-shrink-0 px-4 py-2 rounded-full border transition-colors ${
                  selectedCategory === category
                    ? 'bg-blue-600 text-white border-blue-600'
                    : 'bg-white border-gray-300 hover:border-blue-600 hover:text-blue-600'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        {/* Post Job Button */}
        <button
          onClick={onPostJob}
          className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white py-4 rounded-xl hover:from-blue-700 hover:to-purple-700 transition-all shadow-lg"
        >
          + Post a Job Request
        </button>

        {/* Available Workers */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-lg text-gray-900">Available Workers</h3>
            <span className="text-sm text-gray-600">{filteredWorkers.length} workers</span>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {filteredWorkers.map((worker) => (
              <div
                key={worker.id}
                className="bg-white rounded-2xl p-5 space-y-3 hover:shadow-lg transition-shadow cursor-pointer"
              >
                <div className="flex items-start gap-3">
                  <img
                    src={worker.photo}
                    alt={worker.name}
                    className="w-16 h-16 rounded-xl object-cover"
                  />
                  <div className="flex-1">
                    <h4 className="text-gray-900 mb-1">{worker.name}</h4>
                    <p className="text-sm text-blue-600 mb-2">{worker.skill}</p>
                    <div className="flex items-center gap-4 text-sm">
                      <div className="flex items-center gap-1">
                        <Star className="w-4 h-4 text-yellow-500 fill-current" />
                        <span className="text-gray-700">{worker.rating}</span>
                      </div>
                      <span className="text-green-600">{worker.hourlyRate}</span>
                    </div>
                  </div>
                </div>
                <button
                  onClick={onOpenChat}
                  className="w-full py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                >
                  Hire Worker
                </button>
              </div>
            ))}
          </div>

          {filteredWorkers.length === 0 && (
            <div className="text-center py-12">
              <p className="text-gray-500">No workers found matching your search</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}