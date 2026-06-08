import { useState, useEffect } from 'react';
import { ArrowLeft, Search, MessageCircle, Loader2 } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { messagesAPI } from '../../services/api';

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
  recipientId?: string;
}

export function MessagesScreen({ onBack, onOpenChat, userType }: MessagesScreenProps) {
  const { user } = useAuth();
  const [searchQuery, setSearchQuery] = useState('');
  const [conversations, setConversations] = useState<Conversation[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchConversations = async () => {
      setLoading(true);
      try {
        const res = await messagesAPI.getConversations();
        const mapped = (res.data || []).map((c: any) => ({
          id: c._id || c.conversationId,
          name: c.otherUser?.name || 'Unknown',
          photo: c.otherUser?.photo || '',
          lastMessage: c.lastMessage?.content || '',
          timestamp: c.lastMessage?.createdAt
            ? new Date(c.lastMessage.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
            : '',
          unread: c.unreadCount || 0,
          userType: c.otherUser?.userType || 'worker',
          recipientId: c.otherUser?._id,
        }));
        setConversations(mapped);
      } catch (err) {
        setError('Could not load conversations');
      } finally {
        setLoading(false);
      }
    };
    fetchConversations();
  }, []);

  const filtered = conversations.filter(c =>
    c.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    c.lastMessage.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const totalUnread = conversations.reduce((sum, c) => sum + c.unread, 0);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white px-6 py-4 border-b sticky top-0 z-10 shadow-sm">
        <div className="flex items-center gap-3 mb-4">
          <button onClick={onBack} className="w-10 h-10 flex items-center justify-center rounded-full hover:bg-gray-100">
            <ArrowLeft className="w-6 h-6 text-gray-600" />
          </button>
          <div className="flex-1">
            <h1 className="text-xl font-bold text-gray-900">Messages</h1>
            <p className="text-sm text-gray-500">
              {totalUnread > 0 ? `${totalUnread} unread` : 'All caught up!'}
            </p>
          </div>
        </div>
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={e => setSearchQuery(e.target.value)}
            placeholder="Search conversations..."
            className="w-full pl-10 pr-4 py-2.5 bg-gray-100 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
      </div>

      {/* Content */}
      <div className="divide-y divide-gray-100">
        {loading && (
          <div className="flex items-center justify-center py-16">
            <Loader2 className="w-8 h-8 animate-spin text-blue-600" />
          </div>
        )}

        {!loading && filtered.length === 0 && (
          <div className="text-center py-16 px-6">
            <MessageCircle className="w-16 h-16 text-gray-200 mx-auto mb-4" />
            <h3 className="text-lg font-semibold text-gray-500 mb-1">No conversations yet</h3>
            <p className="text-sm text-gray-400">
              Apply to a job or post one to start chatting
            </p>
          </div>
        )}

        {!loading && filtered.map(conv => (
          <button
            key={conv.id}
            onClick={() => onOpenChat(conv)}
            className="w-full bg-white px-6 py-4 flex items-center gap-4 hover:bg-gray-50 transition-colors text-left"
          >
            <div className="relative flex-shrink-0">
              {conv.photo ? (
                <img src={conv.photo} alt={conv.name} className="w-14 h-14 rounded-full object-cover" />
              ) : (
                <div className="w-14 h-14 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center text-white text-xl font-bold">
                  {conv.name[0]}
                </div>
              )}
              {conv.online && (
                <span className="absolute bottom-0 right-0 w-3.5 h-3.5 bg-green-500 border-2 border-white rounded-full" />
              )}
            </div>

            <div className="flex-1 min-w-0">
              <div className="flex items-center justify-between mb-1">
                <h3 className="font-semibold text-gray-900 truncate">{conv.name}</h3>
                <span className="text-xs text-gray-400 flex-shrink-0 ml-2">{conv.timestamp}</span>
              </div>
              {conv.jobTitle && (
                <p className="text-xs text-blue-600 mb-0.5">{conv.jobTitle}</p>
              )}
              <div className="flex items-center justify-between">
                <p className="text-sm text-gray-500 truncate pr-2">{conv.lastMessage}</p>
                {conv.unread > 0 && (
                  <span className="flex-shrink-0 w-5 h-5 bg-blue-600 text-white text-xs rounded-full flex items-center justify-center font-bold">
                    {conv.unread}
                  </span>
                )}
              </div>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}