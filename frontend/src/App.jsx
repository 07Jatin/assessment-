import ChatPanel from './components/ChatPanel';
import ChatSidebar from './components/ChatSidebar';
import JoinScreen from './components/JoinScreen';
import { useChat } from './hooks/useChat';

export default function App() {
  const chat = useChat();

  if (!chat.username) return <JoinScreen onJoin={chat.join} />;

  return (
    <div className="chat-container">
      <ChatSidebar username={chat.username} isConnected={chat.isConnected} />
      <ChatPanel username={chat.username} messages={chat.messages} onLeave={chat.leave} onSend={chat.send} />
    </div>
  );
}
