import { useEffect, useRef, useState } from 'react';
import { LogOut, MessageSquare, Send } from 'lucide-react';
import { formatTime } from '../utils/formatTime';

export default function ChatPanel({ username, messages, onLeave, onSend }) {
  const [message, setMessage] = useState('');
  const endRef = useRef(null);

  useEffect(() => endRef.current?.scrollIntoView({ behavior: 'smooth' }), [messages]);

  function submit(event) {
    event.preventDefault();
    onSend(message);
    setMessage('');
  }

  return (
    <main className="chat-main">
      <header className="chat-header">
        <div className="chat-info"><h2 className="chat-room-name"># global-discussion</h2><p className="chat-room-desc">Public room for real-time messaging</p></div>
        <div className="chat-header-actions"><button className="btn-action" onClick={onLeave} title="Leave Room"><LogOut size={18} /></button></div>
      </header>
      <div className="messages-container">
        {messages.length === 0 ? <div className="empty-chat"><MessageSquare size={48} className="empty-icon" /><p>No messages yet. Send a greeting to start the conversation!</p></div> : messages.map((item) => {
          const isSelf = item.username.toLowerCase() === username.toLowerCase();
          return <div key={item.id || item._id} className={`message-row ${isSelf ? 'self' : ''}`}>
            {!isSelf && <div className="avatar avatar-magenta">{item.username.charAt(0)}</div>}
            <div className="message-bubble">{!isSelf && <span className="message-sender">{item.username}</span>}<span className="message-text">{item.message}</span><span className="message-time">{formatTime(item.timestamp)}</span></div>
          </div>;
        })}
        <div ref={endRef} />
      </div>
      <div className="chat-input-area">
        <form onSubmit={submit} className="input-container">
          <input className="chat-input" value={message} onChange={(event) => setMessage(event.target.value)} placeholder="Type your message here..." maxLength={1000} />
          <button type="submit" className="btn-send" disabled={!message.trim()}><Send size={18} /></button>
        </form>
      </div>
    </main>
  );
}
