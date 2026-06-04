import { Bell, MapPin, DollarSign, Clock, Search, Settings, ArrowLeft, Briefcase } from 'lucide-react';
import { Job, WorkerProfile, JobPosting } from '../App';
import { useState } from 'react';

interface WorkerJobsScreenProps {
  onJobSelect: (job: Job) => void;
  onBuildProfile: () => void;
  onOpenChat: () => void;
  onOpenSettings: () => void;
  onBack?: () => void;
  workerProfile: WorkerProfile;
  customerJobPostings: JobPosting[];
}

const availableJobs: Job[] = [
  {
    id: '1',
    title: 'Software Developer Needed',
    description: 'Tech startup looking for full-stack developer with React and Node.js experience',
    pay: '$4500/month',
    distance: '3.2 miles',
    time: 'Full-time position',
    location: 'Tech Hub, 123 Innovation St, St. Louis, MO',
    customerName: 'TechStart Inc',
    customerRating: 4.8,
    customerPhoto: 'https://images.unsplash.com/photo-1560179707-f14e90ef3623?w=400',
    requiredSkill: 'Software Engineer',
  },
  {
    id: '2',
    title: 'McDonald\'s Crew Member',
    description: 'McDonald\'s is hiring for multiple shifts - flexible hours available',
    pay: '$15/hour',
    distance: '1.5 miles',
    time: 'Part-time/Full-time',
    location: 'McDonald\'s, 456 Main St, St. Louis, MO',
    customerName: 'McDonald\'s',
    customerRating: 4.5,
    customerPhoto: 'https://images.unsplash.com/photo-1619454016518-697bc231e7cb?w=400',
    requiredSkill: 'Fast Food (McDonalds, KFC)',
  },
  {
    id: '3',
    title: 'Delivery Driver - DoorDash',
    description: 'Join DoorDash as a delivery driver. Earn on your own schedule',
    pay: '$18-25/hour',
    distance: '2.1 miles',
    time: 'Flexible schedule',
    location: 'DoorDash Hub, St. Louis, MO',
    customerName: 'DoorDash',
    customerRating: 4.7,
    customerPhoto: 'https://images.unsplash.com/photo-1526367790999-0150786686a2?w=400',
    requiredSkill: 'Delivery Driver',
  },
  {
    id: '4',
    title: 'Pharmacy Technician',
    description: 'CVS Pharmacy hiring certified pharmacy technician for day shift',
    pay: '$17/hour',
    distance: '1.8 miles',
    time: 'Full-time, Mon-Fri 9AM-5PM',
    location: 'CVS Pharmacy, 321 Health Ave, St. Louis, MO',
    customerName: 'CVS Pharmacy',
    customerRating: 4.9,
    customerPhoto: 'https://images.unsplash.com/photo-1631549916768-4119b2e5f926?w=400',
    requiredSkill: 'Pharmacy Technician',
  },
  {
    id: '5',
    title: 'IT Support Specialist',
    description: 'Business solutions company seeking IT support for office network maintenance',
    pay: '$3200/month',
    distance: '4.5 miles',
    time: 'Full-time position',
    location: 'BizTech Solutions, 555 Corporate Blvd, St. Louis, MO',
    customerName: 'BizTech Solutions',
    customerRating: 4.6,
    customerPhoto: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=400',
    requiredSkill: 'IT Support',
  },
  {
    id: '6',
    title: 'Starbucks Barista',
    description: 'Starbucks hiring experienced barista for morning and evening shifts',
    pay: '$14/hour + tips',
    distance: '2.3 miles',
    time: 'Part-time, flexible',
    location: 'Starbucks, 888 Coffee Lane, St. Louis, MO',
    customerName: 'Starbucks',
    customerRating: 4.8,
    customerPhoto: 'https://images.unsplash.com/photo-1521017432531-fbd92d768814?w=400',
    requiredSkill: 'Barista (Starbucks, Cafe)',
  },
  {
    id: '7',
    title: 'Plumber - ABC Plumbing Co',
    description: 'Established plumbing company hiring licensed plumber for residential projects',
    pay: '$28/hour',
    distance: '3.8 miles',
    time: 'Full-time',
    location: 'ABC Plumbing, 789 Trade St, St. Louis, MO',
    customerName: 'ABC Plumbing Co',
    customerRating: 4.7,
    customerPhoto: 'https://images.unsplash.com/photo-1541888946425-d81bb19240f5?w=400',
    requiredSkill: 'Plumber',
  },
  {
    id: '8',
    title: 'Cleaning Staff',
    description: 'CleanPro Services hiring cleaners for commercial and residential properties',
    pay: '$16/hour',
    distance: '2.5 miles',
    time: 'Part-time/Full-time',
    location: 'CleanPro Services, St. Louis, MO',
    customerName: 'CleanPro Services',
    customerRating: 4.6,
    customerPhoto: 'https://images.unsplash.com/photo-1497366811353-6870744d04b2?w=400',
    requiredSkill: 'Cleaner/Housekeeper',
  },
  {
    id: '9',
    title: 'Electrician',
    description: 'PowerLine Electric looking for certified electrician for commercial projects',
    pay: '$32/hour',
    distance: '4.2 miles',
    time: 'Full-time',
    location: 'PowerLine Electric, 234 Industrial Way, St. Louis, MO',
    customerName: 'PowerLine Electric',
    customerRating: 4.9,
    customerPhoto: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=400',
    requiredSkill: 'Electrician',
  },
  {
    id: '10',
    title: 'Retail Sales Associate - Target',
    description: 'Target hiring sales associates for customer service and stocking',
    pay: '$15/hour',
    distance: '2.8 miles',
    time: 'Part-time, weekends available',
    location: 'Target, 999 Shopping Center, St. Louis, MO',
    customerName: 'Target',
    customerRating: 4.7,
    customerPhoto: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=400',
    requiredSkill: 'Retail Sales Associate',
  },
  {
    id: '11',
    title: 'Data Entry Specialist',
    description: 'Administrative company needs data entry clerk for database management',
    pay: '$18/hour',
    distance: '3.1 miles',
    time: 'Full-time, remote option',
    location: 'Admin Services Inc, 222 Office Park, St. Louis, MO',
    customerName: 'Admin Services Inc',
    customerRating: 4.6,
    customerPhoto: 'https://images.unsplash.com/photo-1497366216548-37526070297c?w=400',
    requiredSkill: 'Data Entry Clerk',
  },
  {
    id: '12',
    title: 'Warehouse Worker - Amazon',
    description: 'Amazon Fulfillment Center hiring warehouse associates for package handling',
    pay: '$17/hour',
    distance: '5.2 miles',
    time: 'Full-time, night shifts available',
    location: 'Amazon Fulfillment, 777 Industrial Way, St. Louis, MO',
    customerName: 'Amazon',
    customerRating: 4.5,
    customerPhoto: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=400',
    requiredSkill: 'Warehouse Worker',
  },
  {
    id: '13',
    title: 'Domino\'s Pizza Delivery Driver',
    description: 'Domino\'s Pizza hiring delivery drivers with own vehicle',
    pay: '$12/hour + tips',
    distance: '1.9 miles',
    time: 'Part-time, evenings',
    location: 'Domino\'s Pizza, 567 Pizza Ave, St. Louis, MO',
    customerName: 'Domino\'s Pizza',
    customerRating: 4.6,
    customerPhoto: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?w=400',
    requiredSkill: 'Pizza Delivery (Dominos)',
  },
  {
    id: '14',
    title: 'Chef/Cook - Restaurant',
    description: 'Fine dining restaurant seeking experienced chef for evening service',
    pay: '$22/hour',
    distance: '3.4 miles',
    time: 'Full-time, evenings',
    location: 'The Gourmet Place, 890 Dining St, St. Louis, MO',
    customerName: 'The Gourmet Place',
    customerRating: 4.9,
    customerPhoto: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=400',
    requiredSkill: 'Chef/Cook',
  },
  {
    id: '15',
    title: 'Carpenter - Construction Co',
    description: 'Construction company needs skilled carpenter for residential builds',
    pay: '$30/hour',
    distance: '4.8 miles',
    time: 'Full-time',
    location: 'BuildRight Construction, St. Louis, MO',
    customerName: 'BuildRight Construction',
    customerRating: 4.8,
    customerPhoto: 'https://images.unsplash.com/photo-1503387762-592deb58ef4e?w=400',
    requiredSkill: 'Carpenter',
  },
];

export function WorkerJobsScreen({ onJobSelect, onBuildProfile, onOpenChat, onOpenSettings, onBack, workerProfile, customerJobPostings }: WorkerJobsScreenProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All Categories');

  // Job categories sorted A-Z
  const categories = [
    'All Categories',
    'Administrative',
    'Carpentry',
    'Cleaning',
    'Cooking & Food',
    'Data Entry',
    'Delivery & Drivers',
    'Electrician',
    'Fast Food',
    'IT & Software',
    'Medical & Pharmacy',
    'Plumbing',
    'Retail',
    'Warehouse',
  ];

  // Combine all worker skills
  const allWorkerSkills = [...workerProfile.skills, ...workerProfile.customSkills];

  // Check if worker has set up their profile
  const hasProfile = allWorkerSkills.length > 0;

  // Function to check if job matches worker's skills
  const jobMatchesSkills = (job: Job): boolean => {
    return allWorkerSkills.some(skill => 
      job.requiredSkill.toLowerCase().includes(skill.toLowerCase()) ||
      skill.toLowerCase().includes(job.requiredSkill.toLowerCase()) ||
      job.title.toLowerCase().includes(skill.toLowerCase()) ||
      job.description.toLowerCase().includes(skill.toLowerCase())
    );
  };

  // Function to check if customer job posting matches worker's skills
  const customerJobMatchesSkills = (jobPosting: JobPosting): boolean => {
    return allWorkerSkills.some(skill => 
      jobPosting.skillRequired.toLowerCase().includes(skill.toLowerCase()) ||
      skill.toLowerCase().includes(jobPosting.skillRequired.toLowerCase()) ||
      jobPosting.title.toLowerCase().includes(skill.toLowerCase()) ||
      jobPosting.description.toLowerCase().includes(skill.toLowerCase())
    );
  };

  // Separate jobs into matched and other
  const matchedJobs = availableJobs.filter(jobMatchesSkills);
  const otherJobs = availableJobs.filter(job => !jobMatchesSkills(job));

  // Filter by search query and category
  const filterBySearch = (jobs: Job[]) => {
    return jobs.filter((job) => {
      const matchesSearch = !searchQuery || 
        job.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        job.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        job.requiredSkill.toLowerCase().includes(searchQuery.toLowerCase());
      
      const matchesCategory = selectedCategory === 'All Categories' ||
        job.requiredSkill.toLowerCase().includes(selectedCategory.toLowerCase()) ||
        job.title.toLowerCase().includes(selectedCategory.toLowerCase());

      return matchesSearch && matchesCategory;
    });
  };

  const filteredMatchedJobs = filterBySearch(matchedJobs);
  const filteredOtherJobs = filterBySearch(otherJobs);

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
          <h1 className="text-xl text-gray-900">Available Jobs</h1>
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
        {/* Profile Setup Banner */}
        {!hasProfile && (
          <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl p-6 text-white">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center flex-shrink-0">
                <Briefcase className="w-6 h-6" />
              </div>
              <div className="flex-1">
                <h3 className="text-lg mb-2">Complete Your Profile</h3>
                <p className="text-sm text-blue-100 mb-4">
                  Add your skills to see company jobs matching your expertise!
                </p>
                <button
                  onClick={onBuildProfile}
                  className="bg-white text-blue-600 px-6 py-2 rounded-lg hover:bg-blue-50 transition-colors"
                >
                  Add Your Skills
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Skills Summary */}
        {hasProfile && (
          <div className="bg-blue-50 border border-blue-200 rounded-2xl p-4">
            <div className="flex items-center justify-between mb-2">
              <h3 className="text-blue-900">Your Skills</h3>
              <button 
                onClick={onBuildProfile}
                className="text-sm text-blue-600 hover:text-blue-700"
              >
                Edit
              </button>
            </div>
            <div className="flex flex-wrap gap-2">
              {allWorkerSkills.slice(0, 5).map((skill, index) => (
                <span key={index} className="bg-blue-200 text-blue-800 px-3 py-1 rounded-full text-sm">
                  {skill}
                </span>
              ))}
              {allWorkerSkills.length > 5 && (
                <span className="bg-blue-200 text-blue-800 px-3 py-1 rounded-full text-sm">
                  +{allWorkerSkills.length - 5} more
                </span>
              )}
            </div>
          </div>
        )}

        {/* Search Bar */}
        <div className="relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search for jobs or keywords..."
            className="w-full pl-12 pr-4 py-3 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-600"
          />
        </div>

        {/* Categories A-Z */}
        <div className="space-y-3">
          <h3 className="text-gray-900">Job Categories</h3>
          <div className="flex gap-2 overflow-x-auto pb-2 -mx-6 px-6 scrollbar-hide">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`flex-shrink-0 px-4 py-2 rounded-full border transition-colors text-sm ${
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

        {/* Customer Job Requests Section */}
        {customerJobPostings.length > 0 && (
          <div>
            <div className="flex items-center gap-2 mb-4">
              <h3 className="text-lg text-gray-900">Customer Job Requests</h3>
              <span className="bg-purple-100 text-purple-700 px-3 py-1 rounded-full text-sm">
                {customerJobPostings.length} new
              </span>
            </div>
            <div className="space-y-4">
              {customerJobPostings.map((jobPost) => (
                <div
                  key={jobPost.id}
                  className="bg-gradient-to-r from-purple-50 to-blue-50 border-2 border-purple-200 rounded-2xl p-5 space-y-3"
                >
                  <div className="flex items-start justify-between">
                    <div>
                      <h3 className="text-lg text-gray-900">{jobPost.title}</h3>
                      <p className="text-sm text-purple-600">Posted by {jobPost.postedBy}</p>
                    </div>
                    <span className="bg-purple-600 text-white px-3 py-1 rounded-full text-xs">
                      {jobPost.urgency.toUpperCase()}
                    </span>
                  </div>
                  <p className="text-sm text-gray-700">{jobPost.description}</p>
                  <div className="grid grid-cols-2 gap-3 text-sm">
                    <div className="flex items-center gap-2 text-gray-700">
                      <DollarSign className="w-4 h-4 text-green-600" />
                      <span>{jobPost.budget}</span>
                    </div>
                    <div className="flex items-center gap-2 text-gray-700">
                      <MapPin className="w-4 h-4 text-blue-600" />
                      <span>{jobPost.location}</span>
                    </div>
                    <div className="flex items-center gap-2 text-gray-700">
                      <Clock className="w-4 h-4 text-orange-600" />
                      <span>{jobPost.duration}</span>
                    </div>
                    <div className="text-sm text-gray-600">
                      <span className="bg-purple-100 px-2 py-1 rounded">
                        {jobPost.skillRequired}
                      </span>
                    </div>
                  </div>
                  <button
                    onClick={onOpenChat}
                    className="w-full py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors"
                  >
                    Contact Customer
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Matched Jobs Section */}
        {hasProfile && filteredMatchedJobs.length > 0 && (
          <div>
            <div className="flex items-center gap-2 mb-4">
              <h3 className="text-lg text-gray-900">Jobs Matching Your Skills</h3>
              <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-sm">
                {filteredMatchedJobs.length} companies hiring
              </span>
            </div>
            <div className="space-y-4">
              {filteredMatchedJobs.map((job) => (
                <div
                  key={job.id}
                  className="bg-white rounded-2xl p-5 space-y-3 border-2 border-green-200"
                >
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        <img
                          src={job.customerPhoto}
                          alt={job.customerName}
                          className="w-10 h-10 rounded-lg object-cover"
                        />
                        <div>
                          <h3 className="text-lg text-gray-900">{job.title}</h3>
                          <p className="text-sm text-gray-600">{job.customerName}</p>
                        </div>
                      </div>
                    </div>
                    <span className="bg-green-100 text-green-700 px-2 py-1 rounded text-xs flex-shrink-0 ml-2">
                      Match
                    </span>
                  </div>
                  <p className="text-sm text-gray-600">{job.description}</p>
                  <div className="grid grid-cols-2 gap-3 text-sm">
                    <div className="flex items-center gap-2 text-gray-600">
                      <DollarSign className="w-4 h-4 text-green-600" />
                      <span>{job.pay}</span>
                    </div>
                    <div className="flex items-center gap-2 text-gray-600">
                      <MapPin className="w-4 h-4 text-blue-600" />
                      <span>{job.distance}</span>
                    </div>
                    <div className="flex items-center gap-2 text-gray-600 col-span-2">
                      <Clock className="w-4 h-4 text-orange-600" />
                      <span>{job.time}</span>
                    </div>
                  </div>
                  <button
                    onClick={() => onJobSelect(job)}
                    className="w-full py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
                  >
                    Apply Now
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Other Jobs Section */}
        {filteredOtherJobs.length > 0 && (
          <div>
            <h3 className="text-lg text-gray-900 mb-4">
              {hasProfile ? 'Other Company Jobs' : 'All Company Jobs'}
            </h3>
            <div className="space-y-4">
              {filteredOtherJobs.map((job) => (
                <div
                  key={job.id}
                  className="bg-white rounded-2xl p-5 space-y-3"
                >
                  <div className="flex items-center gap-2 mb-2">
                    <img
                      src={job.customerPhoto}
                      alt={job.customerName}
                      className="w-10 h-10 rounded-lg object-cover"
                    />
                    <div>
                      <h3 className="text-lg text-gray-900">{job.title}</h3>
                      <p className="text-sm text-gray-600">{job.customerName}</p>
                    </div>
                  </div>
                  <p className="text-sm text-gray-600">{job.description}</p>
                  <div className="grid grid-cols-2 gap-3 text-sm">
                    <div className="flex items-center gap-2 text-gray-600">
                      <DollarSign className="w-4 h-4 text-green-600" />
                      <span>{job.pay}</span>
                    </div>
                    <div className="flex items-center gap-2 text-gray-600">
                      <MapPin className="w-4 h-4 text-blue-600" />
                      <span>{job.distance}</span>
                    </div>
                    <div className="flex items-center gap-2 text-gray-600 col-span-2">
                      <Clock className="w-4 h-4 text-orange-600" />
                      <span>{job.time}</span>
                    </div>
                  </div>
                  <button
                    onClick={() => onJobSelect(job)}
                    className="w-full py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                  >
                    Apply Now
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* No Results */}
        {filteredMatchedJobs.length === 0 && filteredOtherJobs.length === 0 && (
          <div className="text-center py-12">
            <p className="text-gray-500">No jobs found matching your search</p>
          </div>
        )}
      </div>
    </div>
  );
}