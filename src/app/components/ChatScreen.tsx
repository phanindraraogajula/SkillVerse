import { useState, useEffect, useRef } from 'react';
import { ArrowLeft, Send, Loader2 } from 'lucide-react';
import { Conversation } from './MessagesScreen';
import { useAuth } from '../../context/AuthContext';
import { messagesAPI } from '../../services/api';

interface ChatScreenProps {
  onBack: () => void;
  conversation: Conversation;
  currentUserType: 'customer' | 'worker' | 'admin';
}

interface Message {
  id: string;
  text: string;
  senderId: string;
  timestamp: string;
}

export function ChatScreen({ onBack, conversation, currentUserType }: ChatScreenProps) {
  const { user } = useAuth();
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<Message[]>([]);
  const [loading, setLoading] = useState(true);
  const [sending, setSending] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const fetchMessages = async () => {
      try {
        const res = await messagesAPI.getMessages(conversation.id);
        setMessages((res.data || []).map((m: any) => ({
          id: m._id,
          text: m.content,
          senderId: m.sender?._id || m.sender,
          timestamp: new Date(m.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        })));
      } catch {
        // new conversation - no messages yet
      } finally {
        setLoading(false);
      }
    };
    fetchMessages();
  }, [conversation.id]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim() || !conversation.recipientId) return;
    setSending(true);
    const text = input.trim();
    setInput('');
    setMessages(prev => [...prev, {
      id: Date.now().toString(),
      text,
      senderId: user?.id || '',
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    }]);
    try {
      await messagesAPI.send({ recipientId: conversation.recipientId, content: text });
    } catch {
      // message shows optimistically
    } finally {
      setSending(false);
    }
  };

  const isMe = (senderId: string) => senderId === user?.id;

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      {/* Header */}
      <div className="bg-white px-6 py-4 flex items-center gap-4 border-b shadow-sm sticky top-0 z-10">
        <button onClick={onBack} className="w-10 h-10 flex items-center justify-center rounded-full hover:bg-gray-100">
          <ArrowLeft className="w-6 h-6 text-gray-600" />
        </button>
        <div className="relative">
          {conversation.photo ? (
            <img src={conversation.photo} alt={conversation.name} className="w-10 h-10 rounded-full object-cover" />
          ) : (
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center text-white font-bold">
              {conversation.name[0]}
            </div>
          )}
          {conversation.online && (
            <span className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 border-2 border-white rounded-full" />
          )}
        </div>
        <div>
          <p className="font-semibold text-gray-900">{conversation.name}</p>
          <p className="text-xs text-gray-500">{conversation.online ? '🟢 Online' : 'Offline'}</p>
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-4 space-y-3 pb-24">
        {loading && (
          <div className="flex justify-center py-8">
            <Loader2 className="w-6 h-6 animate-spin text-blue-600" />
          </div>
        )}

        {!loading && messages.length === 0 && (
          <div className="text-center py-12">
            <p className="text-gray-400 text-sm">No messages yet. Say hello! 👋</p>
          </div>
        )}

        {messages.map(msg => (
          <div key={msg.id} className={`flex ${isMe(msg.senderId) ? 'justify-end' : 'justify-start'}`}>
            <div className={`max-w-[75%] px-4 py-2.5 rounded-2xl ${
              isMe(msg.senderId)
                ? 'bg-blue-600 text-white rounded-br-sm'
                : 'bg-white text-gray-900 shadow-sm rounded-bl-sm'
            }`}>
              <p className="text-sm">{msg.text}</p>
              <p className={`text-xs mt-1 ${isMe(msg.senderId) ? 'text-blue-200' : 'text-gray-400'}`}>
                {msg.timestamp}
              </p>
            </div>
          </div>
        ))}
        <div ref={bottomRef} />
      </div>

      {/* Input */}
      <div className="fixed bottom-0 left-0 right-0 bg-white border-t px-4 py-3">
        <div className="flex items-center gap-3">
          <input
            type="text"
            value={input}
            onChange={e => setInput(e.target.value)}
            onKeyDown={e => e.key === 'Enter' && !e.shiftKey && handleSend()}
            placeholder="Type a message..."
            className="flex-1 px-4 py-3 bg-gray-100 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <button
            onClick={handleSend}
            disabled={!input.trim() || sending}
            className="w-11 h-11 bg-blue-600 rounded-xl flex items-center justify-center hover:bg-blue-700 disabled:opacity-50 transition-colors"
          >
            {sending
              ? <Loader2 className="w-5 h-5 text-white animate-spin" />
              : <Send className="w-5 h-5 text-white" />
            }
          </button>
        </div>
      </div>
    </div>
  );
}