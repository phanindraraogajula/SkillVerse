import { useState, useEffect } from 'react';
import { Search, Star, DollarSign, Loader2, RefreshCw, Users } from 'lucide-react';
import { usersAPI } from '../../services/api';
import { Worker } from '../App';

interface WorkersScreenProps {
  onWorkerSelect: (worker: Worker) => void;
}

const skillFilters = ['All', 'Plumber', 'Electrician', 'Software Engineer', 'Delivery Driver', 'Chef', 'Cleaner', 'Painter', 'Carpenter', 'Mechanic'];

export function WorkersScreen({ onWorkerSelect }: WorkersScreenProps) {
  const [workers, setWorkers] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedSkill, setSelectedSkill] = useState('All');

  const fetchWorkers = async () => {
    setLoading(true);
    setError('');
    try {
      const res = await usersAPI.getWorkers(
        selectedSkill !== 'All' ? { skill: selectedSkill } : undefined
      );
      setWorkers(res.data || []);
    } catch (err: any) {
      setError('Could not load workers');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchWorkers(); }, [selectedSkill]);

  const filtered = workers.filter(w =>
    !searchQuery ||
    w.name?.toLowerCase().includes(searchQuery.toLowerCase()) ||
    w.skill?.toLowerCase().includes(searchQuery.toLowerCase()) ||
    w.skills?.some((s: string) => s.toLowerCase().includes(searchQuery.toLowerCase()))
  );

  return (
    <div>
      {/* Search */}
      <div className="px-4 py-3 bg-white border-b">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={e => setSearchQuery(e.target.value)}
            placeholder="Search workers by name or skill..."
            className="w-full pl-10 pr-4 py-2.5 bg-gray-100 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-purple-500"
          />
        </div>
      </div>

      {/* Skill Filter */}
      <div className="px-4 py-3 overflow-x-auto flex gap-2 bg-white border-b">
        {skillFilters.map(skill => (
          <button
            key={skill}
            onClick={() => setSelectedSkill(skill)}
            className={`px-4 py-1.5 rounded-full text-sm font-medium whitespace-nowrap transition-colors ${
              selectedSkill === skill
                ? 'bg-purple-600 text-white'
                : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
            }`}
          >
            {skill}
          </button>
        ))}
      </div>

      {/* Workers List */}
      <div className="p-4 space-y-3 pb-24">
        <div className="flex items-center justify-between">
          <h2 className="font-bold text-gray-900">
            Available Workers
            {!loading && (
              <span className="text-gray-400 font-normal text-sm ml-2">({filtered.length})</span>
            )}
          </h2>
          <button onClick={fetchWorkers} className="text-purple-600">
            <RefreshCw className="w-4 h-4" />
          </button>
        </div>

        {loading && (
          <div className="flex justify-center py-12">
            <Loader2 className="w-8 h-8 animate-spin text-purple-600" />
          </div>
        )}

        {!loading && filtered.length === 0 && (
          <div className="text-center py-12">
            <Users className="w-12 h-12 text-gray-300 mx-auto mb-3" />
            <h3 className="text-gray-500 font-medium">No workers found</h3>
            <p className="text-gray-400 text-sm mt-1">
              Workers will appear here once they set up their profiles
            </p>
          </div>
        )}

        {!loading && filtered.map(worker => (
          <button
            key={worker._id}
            onClick={() => onWorkerSelect({
              id: worker._id,
              name: worker.name,
              skill: worker.skill || worker.skills?.[0] || 'General',
              rating: worker.rating || 0,
              hourlyRate: worker.hourlyRate ? `$${worker.hourlyRate}/hr` : 'Negotiable',
              photo: worker.photo || '',
              distance: '2.3 mi',
              location: worker.location?.city || 'Local',
            })}
            className="w-full bg-white rounded-2xl p-4 shadow-sm border border-gray-100 text-left hover:shadow-md hover:border-purple-200 transition-all"
          >
            <div className="flex items-center gap-4">
              {/* Avatar */}
              <div className="relative flex-shrink-0">
                {worker.photo ? (
                  <img src={worker.photo} alt={worker.name} className="w-16 h-16 rounded-full object-cover" />
                ) : (
                  <div className="w-16 h-16 rounded-full bg-gradient-to-br from-purple-500 to-blue-600 flex items-center justify-center text-white text-2xl font-bold">
                    {worker.name?.[0]?.toUpperCase()}
                  </div>
                )}
                {worker.availability === 'Available' && (
                  <span className="absolute bottom-0 right-0 w-4 h-4 bg-green-500 border-2 border-white rounded-full" />
                )}
              </div>

              {/* Info */}
              <div className="flex-1 min-w-0">
                <div className="flex items-start justify-between">
                  <div>
                    <h3 className="font-bold text-gray-900">{worker.name}</h3>
                    <p className="text-purple-600 text-sm font-medium">
                      {worker.skill || worker.skills?.[0] || 'General Worker'}
                    </p>
                  </div>
                  {worker.availability && (
                    <span className={`text-xs px-2 py-0.5 rounded-full ${
                      worker.availability === 'Available'
                        ? 'bg-green-100 text-green-600'
                        : worker.availability === 'Busy'
                        ? 'bg-yellow-100 text-yellow-600'
                        : 'bg-gray-100 text-gray-500'
                    }`}>
                      {worker.availability}
                    </span>
                  )}
                </div>

                {worker.bio && (
                  <p className="text-gray-500 text-xs mt-1 line-clamp-1">{worker.bio}</p>
                )}

                <div className="flex items-center gap-3 mt-2">
                  {worker.rating > 0 && (
                    <span className="flex items-center gap-1 text-xs text-amber-500">
                      <Star className="w-3 h-3 fill-current" />
                      {worker.rating}
                    </span>
                  )}
                  {worker.hourlyRate > 0 && (
                    <span className="flex items-center gap-1 text-xs text-green-600">
                      <DollarSign className="w-3 h-3" />
                      ${worker.hourlyRate}/hr
                    </span>
                  )}
                  {worker.jobsCompleted > 0 && (
                    <span className="text-xs text-gray-500">
                      {worker.jobsCompleted} jobs done
                    </span>
                  )}
                </div>

                {worker.skills?.length > 0 && (
                  <div className="flex flex-wrap gap-1 mt-2">
                    {worker.skills.slice(0, 3).map((s: string) => (
                      <span key={s} className="text-xs bg-blue-50 text-blue-600 px-2 py-0.5 rounded-full">
                        {s}
                      </span>
                    ))}
                    {worker.skills.length > 3 && (
                      <span className="text-xs text-gray-400">+{worker.skills.length - 3} more</span>
                    )}
                  </div>
                )}
              </div>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}