import { useState, useEffect } from 'react';
import { LandingScreen } from './components/LandingScreen';
import { RegistrationScreen } from './components/RegistrationScreen';
import { LoginScreen } from './components/LoginScreen';
import { UnifiedHome } from './components/UnifiedHome';
import { JobDetailsView } from './components/JobDetailsView';
import { ChatScreen } from './components/ChatScreen';
import { MessagesScreen } from './components/MessagesScreen';
import { AIAssistant } from './components/AIAssistant';
import { SettingsScreen } from './components/SettingsScreen';
import { VideoFeed } from './components/VideoFeed';
import { CreateVideoPost } from './components/CreateVideoPost';
import { WorkerProfileView } from './components/WorkerProfileView';
import { PWAInstallPrompt } from '../pwa-install';
import { Conversation } from './components/MessagesScreen';
import { Sparkles, ArrowLeft } from 'lucide-react';

export type UserType = 'customer' | 'worker' | 'admin' | null;
export type Screen = 'landing' | 'login' | 'register' | 'home' | 'jobDetails' | 'chat' | 'messages' | 'settings' | 'videoFeed' | 'createVideo' | 'workerProfile';

export interface Job {
  id: string;
  title: string;
  description: string;
  pay: string;
  distance: string;
  time: string;
  location: string;
  customerName: string;
  customerRating: number;
  customerPhoto: string;
  requiredSkill: string; // The skill category needed for this job
}

export interface Worker {
  id: string;
  name: string;
  skill: string;
  rating: number;
  hourlyRate: string;
  photo: string;
  distance?: string;
  location?: string;
}

export interface WorkerProfile {
  skills: string[];
  customSkills: string[];
  experience: string;
  hourlyRate: string;
  availability: string;
}

export interface JobPosting {
  id: string;
  title: string;
  description: string;
  skillRequired: string;
  budget: string;
  location: string;
  duration: string;
  urgency: string;
  postedBy: string;
  postedDate: string;
}

function App() {
  const [currentScreen, setCurrentScreen] = useState<Screen>('landing');
  const [userType, setUserType] = useState<UserType>(null);
  const [selectedJob, setSelectedJob] = useState<Job | null>(null);
  const [selectedWorker, setSelectedWorker] = useState<Worker | null>(null);
  const [selectedConversation, setSelectedConversation] = useState<Conversation | null>(null);
  const [jobPostings, setJobPostings] = useState<JobPosting[]>([]);
  const [workerProfile, setWorkerProfile] = useState<WorkerProfile>({
    skills: [],
    customSkills: [],
    experience: '',
    hourlyRate: '',
    availability: '',
  });
  const [showAI, setShowAI] = useState(false);

  // PWA Setup
  useEffect(() => {
    // Set app as standalone mobile app
    const meta = document.createElement('meta');
    meta.name = 'mobile-web-app-capable';
    meta.content = 'yes';
    document.head.appendChild(meta);

    const apple = document.createElement('meta');
    apple.name = 'apple-mobile-web-app-capable';
    apple.content = 'yes';
    document.head.appendChild(apple);

    const statusBar = document.createElement('meta');
    statusBar.name = 'apple-mobile-web-app-status-bar-style';
    statusBar.content = 'black-translucent';
    document.head.appendChild(statusBar);

    const title = document.createElement('meta');
    title.name = 'apple-mobile-web-app-title';
    title.content = 'Skillverse';
    document.head.appendChild(title);

    // Set theme color
    const theme = document.createElement('meta');
    theme.name = 'theme-color';
    theme.content = '#2563eb';
    document.head.appendChild(theme);

    // Prevent zoom on mobile
    const viewport = document.querySelector('meta[name="viewport"]');
    if (viewport) {
      viewport.setAttribute('content', 'width=device-width, initial-scale=1, maximum-scale=1, user-scalable=no, viewport-fit=cover');
    }
  }, []);

  const handleLogin = () => {
    setUserType('customer'); // Default user type, not really used anymore
    setCurrentScreen('home');
  };

  const handleJobSelect = (job: Job) => {
    setSelectedJob(job);
    setCurrentScreen('jobDetails');
  };

  const handleWorkerSelect = (worker: Worker) => {
    setSelectedWorker(worker);
    setCurrentScreen('workerProfile');
  };

  const handleLogout = () => {
    setUserType(null);
    setWorkerProfile({
      skills: [],
      customSkills: [],
      experience: '',
      hourlyRate: '',
      availability: '',
    });
    setCurrentScreen('landing');
  };

  const handleSaveProfile = (profile: WorkerProfile) => {
    setWorkerProfile(profile);
    setCurrentScreen('home');
  };

  const handlePostJob = (jobPosting: JobPosting) => {
    setJobPostings([jobPosting, ...jobPostings]);
    setCurrentScreen('home');
  };

  return (
    <div className="min-h-screen bg-gray-50 safe-area-inset">
      {/* PWA Install Prompt */}
      <PWAInstallPrompt />
      {currentScreen === 'landing' && (
        <LandingScreen
          onCreateAccount={() => setCurrentScreen('register')}
          onLogin={() => setCurrentScreen('login')}
        />
      )}

      {currentScreen === 'login' && (
        <LoginScreen
          onLogin={handleLogin}
          onBackToLanding={() => setCurrentScreen('landing')}
          onGoToRegister={() => setCurrentScreen('register')}
        />
      )}

      {currentScreen === 'register' && (
        <RegistrationScreen
          userType={userType}
          onRegister={handleLogin}
          onBackToLogin={() => setCurrentScreen('login')}
        />
      )}

      {currentScreen === 'home' && (
        <UnifiedHome
          onOpenChat={() => setCurrentScreen('messages')}
          onOpenSettings={() => setCurrentScreen('settings')}
          onJobSelect={handleJobSelect}
          onWorkerSelect={handleWorkerSelect}
          onOpenVideoFeed={() => setCurrentScreen('videoFeed')}
          onPostJob={handlePostJob}
          workerProfile={workerProfile}
          customerJobPostings={jobPostings}
        />
      )}

      {currentScreen === 'workerProfile' && selectedWorker && (
        <WorkerProfileView
          worker={selectedWorker as any}
          onBack={() => setCurrentScreen('home')}
          onMessage={() => setCurrentScreen('messages')}
        />
      )}

      {currentScreen === 'videoFeed' && (
        <VideoFeed
          onCreatePost={() => setCurrentScreen('createVideo')}
          onBack={() => setCurrentScreen('home')}
        />
      )}

      {currentScreen === 'createVideo' && (
        <CreateVideoPost
          onClose={() => setCurrentScreen('videoFeed')}
          onSubmit={(post) => {
            console.log('New video post:', post);
            setCurrentScreen('videoFeed');
          }}
        />
      )}

      {currentScreen === 'jobDetails' && selectedJob && (
        <JobDetailsView
          job={selectedJob}
          onApply={() => {
            // Handle job application
            alert('Application submitted successfully!');
            setCurrentScreen('home');
          }}
          onMessage={() => setCurrentScreen('messages')}
          onBack={() => setCurrentScreen('home')}
        />
      )}

      {currentScreen === 'chat' && selectedConversation && (
        <ChatScreen
          onBack={() => setCurrentScreen('messages')}
          conversation={selectedConversation}
          currentUserType={userType || 'customer'}
        />
      )}

      {currentScreen === 'messages' && userType && (
        <MessagesScreen
          onBack={() => setCurrentScreen('home')}
          onOpenChat={(conversation) => {
            setSelectedConversation(conversation);
            setCurrentScreen('chat');
          }}
          userType={userType}
        />
      )}

      {currentScreen === 'settings' && (
        <SettingsScreen
          userType={userType}
          onBack={() => setCurrentScreen('home')}
          onLogout={handleLogout}
        />
      )}

      {/* AI Assistant Button - Show on main screens */}
      {userType && ['home', 'videoFeed'].includes(currentScreen) && (
        <button
          onClick={() => setShowAI(true)}
          className="fixed bottom-6 right-6 w-14 h-14 bg-gradient-to-r from-purple-600 to-blue-600 rounded-full flex items-center justify-center shadow-lg hover:shadow-xl transition-all hover:scale-110 z-40"
        >
          <Sparkles className="w-6 h-6 text-white" />
        </button>
      )}

      {/* AI Assistant Modal */}
      {showAI && userType && (
        <AIAssistant
          onClose={() => setShowAI(false)}
          userType={userType}
        />
      )}
    </div>
  );
}

export default App;