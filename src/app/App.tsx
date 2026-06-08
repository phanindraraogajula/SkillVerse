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
import { AdminDashboard } from './components/AdminDashboard';
import { VideoFeed } from './components/VideoFeed';
import { CreateVideoPost } from './components/CreateVideoPost';
import { WorkerProfileView } from './components/WorkerProfileView';
import { PWAInstallPrompt } from '../pwa-install';
import { AuthProvider, useAuth } from '../context/AuthContext';
import { Conversation } from './components/MessagesScreen';
import { Sparkles, Loader2 } from 'lucide-react';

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
  requiredSkill: string;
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

function AppContent() {
  const { user, loading, logout } = useAuth();
  const [currentScreen, setCurrentScreen] = useState<Screen>('landing');
  const [selectedJob, setSelectedJob] = useState<Job | null>(null);
  const [selectedWorker, setSelectedWorker] = useState<Worker | null>(null);
  const [selectedConversation, setSelectedConversation] = useState<Conversation | null>(null);
  const [jobPostings, setJobPostings] = useState<JobPosting[]>([]);
  const [workerProfile, setWorkerProfile] = useState<WorkerProfile>({
    skills: [], customSkills: [], experience: '', hourlyRate: '', availability: '',
  });
  const [showAI, setShowAI] = useState(false);

  useEffect(() => {
    if (!loading) {
      if (user && currentScreen === 'landing') {
        setCurrentScreen('home');
      }
    }
  }, [user, loading]);

  useEffect(() => {
    const metas = [
      { name: 'mobile-web-app-capable', content: 'yes' },
      { name: 'apple-mobile-web-app-capable', content: 'yes' },
      { name: 'apple-mobile-web-app-status-bar-style', content: 'black-translucent' },
      { name: 'apple-mobile-web-app-title', content: 'Skillverse' },
      { name: 'theme-color', content: '#2563eb' },
    ];
    metas.forEach(({ name, content }) => {
      const m = document.createElement('meta');
      m.name = name; m.content = content;
      document.head.appendChild(m);
    });
    const vp = document.querySelector('meta[name="viewport"]');
    if (vp) vp.setAttribute('content', 'width=device-width, initial-scale=1, maximum-scale=1, user-scalable=no, viewport-fit=cover');
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <Loader2 className="w-10 h-10 animate-spin text-blue-600 mx-auto mb-3" />
          <p className="text-gray-500">Loading SkillVerse...</p>
        </div>
      </div>
    );
  }

  const handleLogin = () => setCurrentScreen('home');
  const handleLogout = () => { logout(); setCurrentScreen('landing'); };
  const handleJobSelect = (job: Job) => { setSelectedJob(job); setCurrentScreen('jobDetails'); };
  const handleWorkerSelect = (worker: Worker) => { setSelectedWorker(worker); setCurrentScreen('workerProfile'); };

  const userType: UserType = user?.userType || null;

  return (
    <div className="min-h-screen bg-gray-50 safe-area-inset">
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
          onPostJob={(job) => { setJobPostings([job, ...jobPostings]); setCurrentScreen('home'); }}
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
        <VideoFeed onCreatePost={() => setCurrentScreen('createVideo')} onBack={() => setCurrentScreen('home')} />
      )}

      {currentScreen === 'createVideo' && (
        <CreateVideoPost
          onClose={() => setCurrentScreen('videoFeed')}
          onSubmit={() => setCurrentScreen('videoFeed')}
        />
      )}

      {currentScreen === 'jobDetails' && selectedJob && (
        <JobDetailsView
          job={selectedJob}
          onApply={() => setCurrentScreen('home')}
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
          onOpenChat={(conv) => { setSelectedConversation(conv); setCurrentScreen('chat'); }}
          userType={userType}
        />
      )}
      {currentScreen === 'admin' && <AdminDashboard />}
      {currentScreen === 'settings' && (
        <SettingsScreen userType={userType} onBack={() => setCurrentScreen('home')} onLogout={handleLogout} />
      )}

      {userType && ['home', 'videoFeed'].includes(currentScreen) && (
        <button
          onClick={() => setShowAI(true)}
          className="fixed bottom-6 right-6 w-14 h-14 bg-gradient-to-r from-purple-600 to-blue-600 rounded-full flex items-center justify-center shadow-lg hover:shadow-xl transition-all hover:scale-110 z-40"
        >
          <Sparkles className="w-6 h-6 text-white" />
        </button>
      )}

      {showAI && userType && (
        <AIAssistant onClose={() => setShowAI(false)} userType={userType} />
      )}
    </div>
  );
}

function App() {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  );
}

export default App;