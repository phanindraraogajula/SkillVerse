import { useState } from 'react';
import { ArrowLeft, Search, MessageCircle, Bell, BellOff, Archive, Trash2, UserX, MoreVertical, Check, Volume2, VolumeX, ArchiveRestore } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface MessagesScreenProps {
  onBack: () => void;
  onOpenChat: (conversation: Conversation) => void;
  userType: 'customer' | 'worker' | 'admin';
}

export interface Conversation {
  id: string;
  name: string;
  photo: string;
  lastMessage: string;
  timestamp: string;
  unread: number;
  userType: 'customer' | 'worker' | 'company';
  jobTitle?: string;
  online?: boolean;
  isMuted?: boolean;
  isArchived?: boolean;
  isBlocked?: boolean;
}

const initialCustomerConversations: Conversation[] = [
  {
    id: '1',
    name: 'Michael Taylor',
    photo: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=400',
    lastMessage: 'I can fix that sink today at 4 PM',
    timestamp: '2m ago',
    unread: 2,
    userType: 'worker',
    jobTitle: 'Plumber',
    online: true,
    isMuted: false,
    isArchived: false,
    isBlocked: false,
  },
  {
    id: '2',
    name: 'Alex Johnson',
    photo: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400',
    lastMessage: 'The website project is complete',
    timestamp: '15m ago',
    unread: 0,
    userType: 'worker',
    jobTitle: 'Software Engineer',
    online: true,
    isMuted: false,
    isArchived: false,
    isBlocked: false,
  },
  {
    id: '3',
    name: 'Robert Martinez',
    photo: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=400',
    lastMessage: 'I\'ll bring all the necessary tools',
    timestamp: '1h ago',
    unread: 1,
    userType: 'worker',
    jobTitle: 'Electrician',
    online: false,
    isMuted: false,
    isArchived: false,
    isBlocked: false,
  },
  {
    id: '4',
    name: 'Amanda White',
    photo: 'https://images.unsplash.com/photo-1531123897727-8f129e1688ce?w=400',
    lastMessage: 'What type of cuisine do you prefer?',
    timestamp: '2h ago',
    unread: 0,
    userType: 'worker',
    jobTitle: 'Chef/Cook',
    online: false,
    isMuted: false,
    isArchived: false,
    isBlocked: false,
  },
  {
    id: '5',
    name: 'Jennifer Davis',
    photo: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=400',
    lastMessage: 'Thank you for hiring me!',
    timestamp: '1d ago',
    unread: 0,
    userType: 'worker',
    jobTitle: 'Cleaner/Housekeeper',
    online: false,
    isMuted: false,
    isArchived: false,
    isBlocked: false,
  },
];

const initialWorkerConversations: Conversation[] = [
  {
    id: '1',
    name: 'McDonald\'s',
    photo: 'https://images.unsplash.com/photo-1619454016518-697bc231e7cb?w=400',
    lastMessage: 'Can you start this Monday?',
    timestamp: '5m ago',
    unread: 3,
    userType: 'company',
    jobTitle: 'Fast Food Position',
    online: true,
    isMuted: false,
    isArchived: false,
    isBlocked: false,
  },
  {
    id: '2',
    name: 'Sarah Miller',
    photo: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400',
    lastMessage: 'I need someone to paint my living room',
    timestamp: '30m ago',
    unread: 1,
    userType: 'customer',
    online: true,
    isMuted: false,
    isArchived: false,
    isBlocked: false,
  },
  {
    id: '3',
    name: 'Tech Solutions Inc.',
    photo: 'https://images.unsplash.com/photo-1560179707-f14e90ef3623?w=400',
    lastMessage: 'Your application has been reviewed',
    timestamp: '2h ago',
    unread: 0,
    userType: 'company',
    jobTitle: 'IT Support Role',
    online: true,
    isMuted: false,
    isArchived: false,
    isBlocked: false,
  },
  {
    id: '4',
    name: 'David Brown',
    photo: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400',
    lastMessage: 'What\'s your hourly rate?',
    timestamp: '5h ago',
    unread: 0,
    userType: 'customer',
    online: false,
    isMuted: false,
    isArchived: false,
    isBlocked: false,
  },
  {
    id: '5',
    name: 'UberEats',
    photo: 'https://images.unsplash.com/photo-1526367790999-0150786686a2?w=400',
    lastMessage: 'Welcome to the team!',
    timestamp: '1d ago',
    unread: 0,
    userType: 'company',
    jobTitle: 'Delivery Driver',
    online: false,
    isMuted: false,
    isArchived: false,
    isBlocked: false,
  },
];

const initialAdminConversations: Conversation[] = [
  {
    id: '1',
    name: 'Michael Taylor',
    photo: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=400',
    lastMessage: 'Thank you for resolving my issue',
    timestamp: '10m ago',
    unread: 0,
    userType: 'worker',
    jobTitle: 'Worker - Plumber',
    online: true,
    isMuted: false,
    isArchived: false,
    isBlocked: false,
  },
  {
    id: '2',
    name: 'Sarah Miller',
    photo: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400',
    lastMessage: 'I need help with a payment issue',
    timestamp: '1h ago',
    unread: 2,
    userType: 'customer',
    online: true,
    isMuted: false,
    isArchived: false,
    isBlocked: false,
  },
  {
    id: '3',
    name: 'McDonald\'s',
    photo: 'https://images.unsplash.com/photo-1619454016518-697bc231e7cb?w=400',
    lastMessage: 'How do we post more jobs?',
    timestamp: '3h ago',
    unread: 1,
    userType: 'company',
    online: false,
    isMuted: false,
    isArchived: false,
    isBlocked: false,
  },
];

export function MessagesScreen({ onBack, onOpenChat, userType }: MessagesScreenProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [openMenuId, setOpenMenuId] = useState<string | null>(null);
  const [globalNotifications, setGlobalNotifications] = useState(true);
  const [messageSound, setMessageSound] = useState(true);
  const [showSettings, setShowSettings] = useState(false);
  
  // Get initial conversations based on user type
  const getInitialConversations = () => {
    return userType === 'customer' ? initialCustomerConversations :
           userType === 'worker' ? initialWorkerConversations :
           initialAdminConversations;
  };

  const [conversations, setConversations] = useState<Conversation[]>(getInitialConversations());

  // Filter conversations
  const activeConversations = conversations.filter(c => !c.isArchived && !c.isBlocked);
  const archivedConversations = conversations.filter(c => c.isArchived);
  const blockedConversations = conversations.filter(c => c.isBlocked);

  const filteredConversations = activeConversations.filter((conv) =>
    conv.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    conv.lastMessage.toLowerCase().includes(searchQuery.toLowerCase()) ||
    (conv.jobTitle && conv.jobTitle.toLowerCase().includes(searchQuery.toLowerCase()))
  );

  const totalUnread = filteredConversations.reduce((sum, conv) => sum + conv.unread, 0);

  const handleMuteToggle = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setConversations(conversations.map(conv =>
      conv.id === id ? { ...conv, isMuted: !conv.isMuted } : conv
    ));
    setOpenMenuId(null);
  };

  const handleArchiveToggle = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setConversations(conversations.map(conv =>
      conv.id === id ? { ...conv, isArchived: !conv.isArchived } : conv
    ));
    setOpenMenuId(null);
  };

  const handleBlockToggle = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setConversations(conversations.map(conv =>
      conv.id === id ? { ...conv, isBlocked: !conv.isBlocked, isArchived: false } : conv
    ));
    setOpenMenuId(null);
  };

  const handleDelete = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setConversations(conversations.filter(conv => conv.id !== id));
    setOpenMenuId(null);
  };

  const handleMarkAllRead = () => {
    setConversations(conversations.map(conv => ({ ...conv, unread: 0 })));
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white px-6 py-4 border-b sticky top-0 z-10 shadow-sm">
        <div className="flex items-center gap-3 mb-4">
          <button
            onClick={onBack}
            className="w-11 h-11 flex items-center justify-center bg-gray-100 rounded-xl hover:bg-gray-200 transition-all hover:scale-105"
            title="Back"
          >
            <ArrowLeft className="w-6 h-6 text-gray-700" strokeWidth={2.5} />
          </button>
          <div className="flex-1">
            <h1 className="text-xl text-gray-900">💬 Messages</h1>
            <p className="text-sm text-gray-600">
              {totalUnread > 0 ? `${totalUnread} unread message${totalUnread > 1 ? 's' : ''}` : 'All caught up!'}
            </p>
          </div>
          <button
            onClick={() => setShowSettings(!showSettings)}
            className="w-11 h-11 bg-gray-100 rounded-xl flex items-center justify-center hover:bg-gray-200 transition-all hover:scale-105"
            title="Message Options"
          >
            <MoreVertical className="w-5 h-5 text-gray-600" strokeWidth={2.5} />
          </button>
        </div>

        {/* Global Settings Panel */}
        {showSettings && (
          <div className="mb-4 p-4 bg-gray-50 rounded-xl space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                {globalNotifications ? <Bell className="w-5 h-5 text-blue-600" /> : <BellOff className="w-5 h-5 text-gray-400" />}
                <span className="text-sm text-gray-900">Notifications</span>
              </div>
              <button
                onClick={() => setGlobalNotifications(!globalNotifications)}
                className={`relative w-12 h-7 rounded-full transition-colors ${
                  globalNotifications ? 'bg-blue-600' : 'bg-gray-300'
                }`}
              >
                <span
                  className={`absolute top-1 w-5 h-5 bg-white rounded-full transition-transform ${
                    globalNotifications ? 'translate-x-6' : 'translate-x-1'
                  }`}
                />
              </button>
            </div>

            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                {messageSound ? <Volume2 className="w-5 h-5 text-purple-600" /> : <VolumeX className="w-5 h-5 text-gray-400" />}
                <span className="text-sm text-gray-900">Message Sounds</span>
              </div>
              <button
                onClick={() => setMessageSound(!messageSound)}
                className={`relative w-12 h-7 rounded-full transition-colors ${
                  messageSound ? 'bg-purple-600' : 'bg-gray-300'
                }`}
              >
                <span
                  className={`absolute top-1 w-5 h-5 bg-white rounded-full transition-transform ${
                    messageSound ? 'translate-x-6' : 'translate-x-1'
                  }`}
                />
              </button>
            </div>

            {totalUnread > 0 && (
              <button
                onClick={handleMarkAllRead}
                className="w-full flex items-center justify-center gap-2 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
              >
                <Check className="w-4 h-4" />
                Mark all as read
              </button>
            )}

            {archivedConversations.length > 0 && (
              <div className="text-sm text-gray-600 pt-2 border-t">
                <p>{archivedConversations.length} archived • {blockedConversations.length} blocked</p>
              </div>
            )}
          </div>
        )}

        {/* Search Bar */}
        <div className="relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search conversations..."
            className="w-full pl-12 pr-4 py-3 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-600"
          />
        </div>
      </div>

      {/* Conversations List */}
      <div className="divide-y divide-gray-200">
        {filteredConversations.length > 0 ? (
          filteredConversations.map((conversation) => (
            <div
              key={conversation.id}
              className="relative bg-white hover:bg-gray-50 transition-colors"
            >
              <div
                onClick={() => onOpenChat(conversation)}
                className="px-6 py-4 flex items-center gap-4 cursor-pointer"
              >
                <div className="relative flex-shrink-0">
                  <ImageWithFallback
                    src={conversation.photo}
                    alt={conversation.name}
                    className="w-14 h-14 rounded-full object-cover"
                  />
                  {conversation.online && (
                    <span className="absolute bottom-0 right-0 w-4 h-4 bg-green-500 border-2 border-white rounded-full"></span>
                  )}
                  {conversation.isMuted && (
                    <span className="absolute top-0 left-0 w-5 h-5 bg-gray-900 bg-opacity-70 rounded-full flex items-center justify-center">
                      <BellOff className="w-3 h-3 text-white" />
                    </span>
                  )}
                </div>
                
                <div className="flex-1 min-w-0 text-left">
                  <div className="flex items-center justify-between mb-1">
                    <h3 className="text-gray-900 truncate">{conversation.name}</h3>
                    <span className="text-xs text-gray-500 flex-shrink-0 ml-2">
                      {conversation.timestamp}
                    </span>
                  </div>
                  {conversation.jobTitle && (
                    <p className="text-xs text-blue-600 mb-1">{conversation.jobTitle}</p>
                  )}
                  <div className="flex items-center justify-between">
                    <p className="text-sm text-gray-500 truncate pr-2">
                      {conversation.lastMessage}
                    </p>
                    {conversation.unread > 0 && (
                      <span className="flex-shrink-0 w-5 h-5 bg-blue-600 text-white text-xs rounded-full flex items-center justify-center">
                        {conversation.unread}
                      </span>
                    )}
                  </div>
                </div>

                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    setOpenMenuId(openMenuId === conversation.id ? null : conversation.id);
                  }}
                  className="flex-shrink-0 w-8 h-8 flex items-center justify-center hover:bg-gray-200 rounded-full transition-colors"
                >
                  <MoreVertical className="w-5 h-5 text-gray-600" />
                </button>
              </div>

              {/* Dropdown Menu */}
              {openMenuId === conversation.id && (
                <div className="absolute right-6 top-16 bg-white rounded-xl shadow-lg border border-gray-200 py-2 z-20 w-48">
                  <button
                    onClick={(e) => handleMuteToggle(conversation.id, e)}
                    className="w-full px-4 py-2 flex items-center gap-3 hover:bg-gray-50 transition-colors"
                  >
                    {conversation.isMuted ? <Bell className="w-4 h-4 text-gray-600" /> : <BellOff className="w-4 h-4 text-gray-600" />}
                    <span className="text-sm text-gray-900">{conversation.isMuted ? 'Unmute' : 'Mute'}</span>
                  </button>
                  
                  <button
                    onClick={(e) => handleArchiveToggle(conversation.id, e)}
                    className="w-full px-4 py-2 flex items-center gap-3 hover:bg-gray-50 transition-colors"
                  >
                    <Archive className="w-4 h-4 text-gray-600" />
                    <span className="text-sm text-gray-900">Archive</span>
                  </button>

                  <button
                    onClick={(e) => handleBlockToggle(conversation.id, e)}
                    className="w-full px-4 py-2 flex items-center gap-3 hover:bg-gray-50 transition-colors"
                  >
                    <UserX className="w-4 h-4 text-red-600" />
                    <span className="text-sm text-red-600">Block</span>
                  </button>

                  <button
                    onClick={(e) => handleDelete(conversation.id, e)}
                    className="w-full px-4 py-2 flex items-center gap-3 hover:bg-gray-50 transition-colors border-t"
                  >
                    <Trash2 className="w-4 h-4 text-red-600" />
                    <span className="text-sm text-red-600">Delete</span>
                  </button>
                </div>
              )}
            </div>
          ))
        ) : (
          <div className="text-center py-12 px-6 bg-white">
            <MessageCircle className="w-16 h-16 text-gray-300 mx-auto mb-4" />
            <h3 className="text-lg text-gray-900 mb-2">No conversations found</h3>
            <p className="text-sm text-gray-500">
              {searchQuery
                ? 'Try searching with different keywords'
                : 'Start chatting to see conversations here'}
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
