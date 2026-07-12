import { MessageSquare } from 'lucide-react';

export default function ChatSidebar({ username, isConnected }) {
  return (
    <aside className="chat-sidebar">
      <div className="sidebar-header">
        <div className="sidebar-logo"><MessageSquare size={20} /></div>
        <span className="sidebar-title">AuraChat</span>
      </div>
      <div className="sidebar-content">
        <div className="profile-section">
          <div className="avatar">{username.charAt(0)}</div>
          <div className="profile-info">
            <span className="profile-name" title={username}>{username}</span>
            <span className="profile-status"><span className="status-dot" />{isConnected ? 'Connected' : 'Connecting...'}</span>
          </div>
        </div>
        <div className="members-title">Active Room</div>
        <div className="member-item"><div className="member-dot" /><span className="member-name">Global Chatroom</span></div>
      </div>
    </aside>
  );
}
