import { useState, useEffect, useRef } from 'react';
import { X, Send, Sparkles, Loader2, ThumbsUp, ThumbsDown } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface AIAssistantProps {
  onClose: () => void;
  userType: 'customer' | 'worker' | 'admin';
}

interface Message {
  id: string;
  text: string;
  sender: 'user' | 'ai';
  timestamp: Date;
  suggestions?: string[];
  recommendations?: any[];
}

const aiResponses = {
  customer: {
    greeting: "👋 Hi! I'm your AI assistant. I can help you find the perfect worker for your needs, recommend skilled professionals, or answer any questions about hiring on Skillverse.",
    findWorker: "I'd be happy to help you find a worker! What type of service are you looking for? For example: plumber, electrician, software developer, chef, etc.",
    recommendations: [
      {
        name: 'Michael Taylor',
        skill: 'Plumber',
        rating: 4.9,
        hourlyRate: '$45/hr',
        photo: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=400',
        experience: '8 years',
        match: '95%'
      },
      {
        name: 'Alex Johnson',
        skill: 'Software Engineer',
        rating: 4.8,
        hourlyRate: '$75/hr',
        photo: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400',
        experience: '6 years',
        match: '92%'
      },
      {
        name: 'Sarah Martinez',
        skill: 'Electrician',
        rating: 4.9,
        hourlyRate: '$50/hr',
        photo: 'https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?w=400',
        experience: '10 years',
        match: '88%'
      }
    ]
  },
  worker: {
    greeting: "👋 Hey there! I'm your AI career assistant. I can help you find jobs that match your skills, optimize your profile, prepare for interviews, or give career advice.",
    findJob: "Great! Let me find jobs that match your skills. What's your primary skill or what type of job are you looking for?",
    recommendations: [
      {
        title: 'Senior Plumber Needed',
        company: 'ABC Construction',
        pay: '$55/hr',
        location: 'Downtown',
        type: 'Full-time',
        match: '96%',
        posted: '2 hours ago'
      },
      {
        title: 'Emergency Plumber',
        company: 'City Services',
        pay: '$60/hr',
        location: 'Various Locations',
        type: 'Contract',
        match: '90%',
        posted: '1 day ago'
      },
      {
        title: 'Residential Plumber',
        company: 'HomeFix Pro',
        pay: '$50/hr',
        location: 'Suburbs',
        type: 'Part-time',
        match: '85%',
        posted: '3 days ago'
      }
    ]
  },
  admin: {
    greeting: "👋 Hello Admin! I can help you analyze platform data, detect fraud, generate reports, or provide insights about user activity and trends.",
    analytics: "Here are the key insights from the platform data over the last 30 days...",
  }
};

export function AIAssistant({ onClose, userType }: AIAssistantProps) {
  const [messages, setMessages] = useState<Message[]>([]);
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping]);

  useEffect(() => {
    // Send initial greeting
    const greeting = "👋 Welcome to Skillverse! I can help you find skilled workers for your projects or discover amazing job opportunities. What would you like to do today?";

    const suggestions = ['Find a worker', 'Find jobs', 'How does it work?', 'Browse categories'];

    setTimeout(() => {
      setMessages([{
        id: '1',
        text: greeting,
        sender: 'ai',
        timestamp: new Date(),
        suggestions
      }]);
    }, 500);
  }, [userType]);

  const generateAIResponse = (userMessage: string): Message => {
    const lowerMessage = userMessage.toLowerCase();
    let responseText = '';
    let suggestions: string[] = [];
    let recommendations: any[] = [];

    if (userType === 'customer') {
      if (lowerMessage.includes('plumber') || lowerMessage.includes('plumb')) {
        responseText = "🔍 Perfect! I found 3 highly-rated plumbers available now. Based on your location and requirements, here are my top recommendations:";
        recommendations = aiResponses.customer.recommendations.filter(r => r.skill === 'Plumber');
        suggestions = ['Contact Michael Taylor', 'See more plumbers', 'Find electricians instead'];
      } else if (lowerMessage.includes('electrician') || lowerMessage.includes('electric')) {
        responseText = "⚡ Great choice! I found excellent electricians in your area. Here are the top matches:";
        recommendations = aiResponses.customer.recommendations.filter(r => r.skill === 'Electrician');
        suggestions = ['Contact Sarah Martinez', 'See more electricians', 'Find plumbers instead'];
      } else if (lowerMessage.includes('software') || lowerMessage.includes('developer') || lowerMessage.includes('coder')) {
        responseText = "💻 I found skilled software engineers ready to work. Here are the best matches for you:";
        recommendations = aiResponses.customer.recommendations.filter(r => r.skill === 'Software Engineer');
        suggestions = ['Contact Alex Johnson', 'See more developers', 'Find IT support'];
      } else if (lowerMessage.includes('find') || lowerMessage.includes('need') || lowerMessage.includes('looking')) {
        responseText = aiResponses.customer.findWorker;
        suggestions = ['Plumber', 'Electrician', 'Software Developer', 'Chef'];
      } else if (lowerMessage.includes('how') || lowerMessage.includes('help') || lowerMessage.includes('work')) {
        responseText = "📋 Here's how hiring works on Skillverse:\n\n1. Browse workers or post a job\n2. Review profiles and ratings\n3. Chat with potential hires\n4. Make an offer and start working!\n\nYou're protected by our secure payment system and satisfaction guarantee.";
        suggestions = ['Find a worker now', 'Post a job', 'See pricing'];
      } else if (lowerMessage.includes('price') || lowerMessage.includes('cost') || lowerMessage.includes('pay')) {
        responseText = "💰 Pricing varies by skill and experience:\n\n• Entry level: $20-35/hr\n• Mid level: $35-60/hr\n• Expert level: $60-100/hr\n\nMost workers also offer fixed-price projects. There's a 10% platform fee.";
        suggestions = ['Find workers in my budget', 'Compare rates', 'Post a project'];
      } else {
        responseText = "I can help you find workers, post jobs, or answer questions about the platform. What would you like to do?";
        suggestions = ['Find a worker', 'Post a job', 'How it works'];
      }
    } else if (userType === 'worker') {
      if (lowerMessage.includes('job') || lowerMessage.includes('find') || lowerMessage.includes('work')) {
        responseText = "🎯 Excellent! Based on your plumber skills and experience, I found 3 perfect job matches:";
        recommendations = aiResponses.worker.recommendations;
        suggestions = ['Apply to ABC Construction', 'See all plumber jobs', 'Expand my search'];
      } else if (lowerMessage.includes('profile') || lowerMessage.includes('optimize')) {
        responseText = "✨ Let me analyze your profile... Here are suggestions to get 3x more job offers:\n\n• Add 2-3 more photos of your work\n• Include certifications (increases trust by 45%)\n• Add hourly rate (profiles with rates get 60% more views)\n• Update skills with specific tools you use";
        suggestions = ['Update profile now', 'Add certifications', 'See profile tips'];
      } else if (lowerMessage.includes('interview') || lowerMessage.includes('tips') || lowerMessage.includes('advice')) {
        responseText = "💡 Interview preparation tips:\n\n• Be ready to discuss past projects\n• Have your tools/equipment list ready\n• Know your availability\n• Be clear about your rates\n• Ask about the project timeline\n\nCustomers value clear communication!";
        suggestions = ['Practice questions', 'Find jobs now', 'Profile tips'];
      } else if (lowerMessage.includes('rate') || lowerMessage.includes('charge') || lowerMessage.includes('price')) {
        responseText = "💰 Based on plumbers in your area:\n\n• Average: $45/hr\n• Your current rate: $45/hr ✓\n• Top earners: $60-75/hr\n\nTip: Workers who respond within 2 hours earn 35% more!";
        suggestions = ['Adjust my rate', 'Find high-paying jobs', 'See top earners'];
      } else {
        responseText = "I'm here to help with your career! I can find jobs, improve your profile, or give you tips to earn more. What interests you?";
        suggestions = ['Find jobs', 'Optimize profile', 'Career advice'];
      }
    } else {
      if (lowerMessage.includes('analytics') || lowerMessage.includes('data') || lowerMessage.includes('stat')) {
        responseText = "📊 Platform Analytics (Last 30 days):\n\n• Total users: 1,234 (↑ 18%)\n• Active jobs: 89 (↑ 12%)\n• Completed projects: 156\n• Average rating: 4.7/5\n• Revenue: $125,400 (↑ 22%)\n\nTop growing categories: IT & Software, Delivery";
        suggestions = ['Show detailed report', 'Export data', 'View trends'];
      } else if (lowerMessage.includes('fraud') || lowerMessage.includes('suspicious')) {
        responseText = "🛡️ Fraud Detection Analysis:\n\n✅ 3 accounts flagged for review\n✅ 2 suspicious payment patterns detected\n⚠️ 1 duplicate profile found\n\nAll cases have been automatically escalated.";
        suggestions = ['Review flagged accounts', 'Set fraud rules', 'View history'];
      } else {
        responseText = "I can help with analytics, fraud detection, user management, or report generation. What would you like to explore?";
        suggestions = ['Show analytics', 'Detect fraud', 'User insights'];
      }
    }

    return {
      id: Date.now().toString(),
      text: responseText,
      sender: 'ai',
      timestamp: new Date(),
      suggestions,
      recommendations
    };
  };

  const handleSend = () => {
    if (!inputValue.trim()) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      text: inputValue,
      sender: 'user',
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    setInputValue('');
    setIsTyping(true);

    setTimeout(() => {
      setIsTyping(false);
      const aiResponse = generateAIResponse(inputValue);
      setMessages(prev => [...prev, aiResponse]);
    }, 1500);
  };

  const handleSuggestionClick = (suggestion: string) => {
    setInputValue(suggestion);
    setTimeout(() => handleSend(), 100);
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4">
      <div className="bg-white w-full sm:w-[500px] h-full sm:h-[700px] sm:rounded-3xl flex flex-col shadow-2xl">
        {/* Header */}
        <div className="bg-gradient-to-r from-purple-600 to-blue-600 px-6 py-4 flex items-center justify-between sm:rounded-t-3xl">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-white bg-opacity-20 rounded-full flex items-center justify-center">
              <Sparkles className="w-6 h-6 text-white" />
            </div>
            <div>
              <h2 className="text-white">AI Assistant</h2>
              <p className="text-xs text-white text-opacity-90">Always here to help</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 bg-white bg-opacity-20 rounded-full flex items-center justify-center hover:bg-opacity-30 transition-colors"
          >
            <X className="w-5 h-5 text-white" />
          </button>
        </div>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto p-6 space-y-4 bg-gray-50">
          {messages.map((message) => (
            <div key={message.id}>
              <div className={`flex gap-3 ${message.sender === 'user' ? 'flex-row-reverse' : 'flex-row'}`}>
                {message.sender === 'ai' && (
                  <div className="w-8 h-8 bg-gradient-to-br from-purple-600 to-blue-600 rounded-full flex items-center justify-center flex-shrink-0">
                    <Sparkles className="w-4 h-4 text-white" />
                  </div>
                )}
                <div className={`max-w-[75%] ${message.sender === 'user' ? 'bg-blue-600 text-white' : 'bg-white text-gray-900'} rounded-2xl px-4 py-3 shadow-sm`}>
                  <p className="text-sm whitespace-pre-line">{message.text}</p>
                </div>
              </div>

              {/* Recommendations */}
              {message.recommendations && message.recommendations.length > 0 && (
                <div className="ml-11 mt-3 space-y-2">
                  {userType === 'customer' ? (
                    message.recommendations.map((rec, idx) => (
                      <div key={idx} className="bg-white rounded-xl p-4 border-2 border-purple-100 hover:border-purple-300 transition-colors cursor-pointer">
                        <div className="flex items-start gap-3">
                          <ImageWithFallback
                            src={rec.photo}
                            alt={rec.name}
                            className="w-12 h-12 rounded-full object-cover"
                          />
                          <div className="flex-1">
                            <div className="flex items-start justify-between mb-1">
                              <div>
                                <h4 className="text-sm text-gray-900">{rec.name}</h4>
                                <p className="text-xs text-purple-600">{rec.skill}</p>
                              </div>
                              <span className="text-xs bg-purple-100 text-purple-700 px-2 py-1 rounded-full">
                                {rec.match} match
                              </span>
                            </div>
                            <div className="flex items-center gap-3 text-xs text-gray-600">
                              <span>⭐ {rec.rating}</span>
                              <span>•</span>
                              <span>{rec.hourlyRate}</span>
                              <span>•</span>
                              <span>{rec.experience}</span>
                            </div>
                          </div>
                        </div>
                      </div>
                    ))
                  ) : (
                    message.recommendations.map((job, idx) => (
                      <div key={idx} className="bg-white rounded-xl p-4 border-2 border-blue-100 hover:border-blue-300 transition-colors cursor-pointer">
                        <div className="flex items-start justify-between mb-2">
                          <div className="flex-1">
                            <h4 className="text-sm text-gray-900 mb-1">{job.title}</h4>
                            <p className="text-xs text-gray-600">{job.company}</p>
                          </div>
                          <span className="text-xs bg-blue-100 text-blue-700 px-2 py-1 rounded-full">
                            {job.match} match
                          </span>
                        </div>
                        <div className="flex items-center gap-3 text-xs text-gray-600">
                          <span className="text-green-600">{job.pay}</span>
                          <span>•</span>
                          <span>{job.location}</span>
                          <span>•</span>
                          <span>{job.type}</span>
                        </div>
                        <p className="text-xs text-gray-500 mt-2">{job.posted}</p>
                      </div>
                    ))
                  )}
                </div>
              )}

              {/* Suggestions */}
              {message.suggestions && message.suggestions.length > 0 && (
                <div className="ml-11 mt-3 flex flex-wrap gap-2">
                  {message.suggestions.map((suggestion, idx) => (
                    <button
                      key={idx}
                      onClick={() => handleSuggestionClick(suggestion)}
                      className="px-3 py-2 bg-white border border-purple-200 text-purple-700 rounded-full text-xs hover:bg-purple-50 transition-colors"
                    >
                      {suggestion}
                    </button>
                  ))}
                </div>
              )}
            </div>
          ))}

          {isTyping && (
            <div className="flex gap-3">
              <div className="w-8 h-8 bg-gradient-to-br from-purple-600 to-blue-600 rounded-full flex items-center justify-center">
                <Sparkles className="w-4 h-4 text-white" />
              </div>
              <div className="bg-white rounded-2xl px-4 py-3 shadow-sm">
                <div className="flex gap-1">
                  <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></div>
                  <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></div>
                  <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></div>
                </div>
              </div>
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>

        {/* Input */}
        <div className="p-4 bg-white border-t sm:rounded-b-3xl">
          <div className="flex gap-2">
            <input
              type="text"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleSend()}
              placeholder="Ask me anything..."
              className="flex-1 px-4 py-3 rounded-full border border-gray-300 focus:outline-none focus:ring-2 focus:ring-purple-600"
            />
            <button
              onClick={handleSend}
              disabled={!inputValue.trim()}
              className="w-12 h-12 bg-gradient-to-r from-purple-600 to-blue-600 rounded-full flex items-center justify-center hover:shadow-lg transition-all disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <Send className="w-5 h-5 text-white" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
