import { useState } from 'react';
import { ArrowLeft, Send, Phone, Video, MoreVertical } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { Conversation } from './MessagesScreen';

interface ChatScreenProps {
  onBack: () => void;
  conversation: Conversation;
  currentUserType: 'customer' | 'worker' | 'admin';
}

interface Message {
  id: string;
  text: string;
  sender: 'customer' | 'worker';
  timestamp: string;
}

export function ChatScreen({ onBack, conversation, currentUserType }: ChatScreenProps) {
  const [message, setMessage] = useState('');
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      text: 'Hi! I need help fixing my kitchen sink. Is this something you can do?',
      sender: 'customer',
      timestamp: '10:30 AM',
    },
    {
      id: '2',
      text: 'Yes, absolutely! I can help with that. When would you like me to come?',
      sender: 'worker',
      timestamp: '10:32 AM',
    },
    {
      id: '3',
      text: 'Today at 4 PM would be perfect if you\'re available.',
      sender: 'customer',
      timestamp: '10:33 AM',
    },
    {
      id: '4',
      text: 'That works for me. I\'ll be there at 4 PM. See you then!',
      sender: 'worker',
      timestamp: '10:35 AM',
    },
  ]);

  const handleSend = () => {
    if (message.trim()) {
      const newMessage: Message = {
        id: Date.now().toString(),
        text: message,
        sender: currentUserType === 'customer' ? 'customer' : 'worker',
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      };
      setMessages([...messages, newMessage]);
      setMessage('');
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      {/* Top Bar */}
      <div className="bg-white px-6 py-4 flex items-center gap-4 border-b">
        <button onClick={onBack} className="w-10 h-10 flex items-center justify-center">
          <ArrowLeft className="w-6 h-6 text-gray-600" />
        </button>
        <div className="relative">
          <ImageWithFallback
            src={conversation.photo}
            alt={conversation.name}
            className="w-10 h-10 rounded-full object-cover"
          />
          {conversation.online && (
            <span className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 border-2 border-white rounded-full"></span>
          )}
        </div>
        <div className="flex-1">
          <div className="text-gray-900">{conversation.name}</div>
          <div className="text-sm text-gray-500">
            {conversation.online ? 'Active now' : conversation.jobTitle || 'Offline'}
          </div>
        </div>
        <div className="flex gap-2">
          <button className="w-10 h-10 flex items-center justify-center bg-gray-100 rounded-full hover:bg-gray-200 transition-colors">
            <Phone className="w-5 h-5 text-gray-600" />
          </button>
          <button className="w-10 h-10 flex items-center justify-center bg-gray-100 rounded-full hover:bg-gray-200 transition-colors">
            <Video className="w-5 h-5 text-gray-600" />
          </button>
          <button className="w-10 h-10 flex items-center justify-center bg-gray-100 rounded-full hover:bg-gray-200 transition-colors">
            <MoreVertical className="w-5 h-5 text-gray-600" />
          </button>
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-6 space-y-4">
        {messages.map((msg) => (
          <div
            key={msg.id}
            className={`flex ${msg.sender === 'worker' ? 'justify-end' : 'justify-start'}`}
          >
            <div
              className={`max-w-[75%] px-4 py-3 rounded-2xl ${
                msg.sender === 'worker'
                  ? 'bg-blue-600 text-white rounded-br-sm'
                  : 'bg-white text-gray-900 rounded-bl-sm'
              }`}
            >
              <p>{msg.text}</p>
              <div
                className={`text-xs mt-1 ${
                  msg.sender === 'worker' ? 'text-blue-100' : 'text-gray-500'
                }`}
              >
                {msg.timestamp}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Input */}
      <div className="bg-white border-t px-6 py-4">
        <div className="flex gap-3">
          <input
            type="text"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleSend()}
            placeholder="Type a message..."
            className="flex-1 px-4 py-3 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-600"
          />
          <button
            onClick={handleSend}
            className="w-12 h-12 bg-blue-600 rounded-xl flex items-center justify-center hover:bg-blue-700 transition-colors"
          >
            <Send className="w-5 h-5 text-white" />
          </button>
        </div>
      </div>
    </div>
  );
}