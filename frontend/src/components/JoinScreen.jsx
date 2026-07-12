import { useState } from 'react';
import { MessageSquare } from 'lucide-react';

export default function JoinScreen({ onJoin }) {
  const [name, setName] = useState('');

  function submit(event) {
    event.preventDefault();
    onJoin(name);
  }

  return (
    <div className="join-container">
      <div className="join-header">
        <div className="join-logo"><MessageSquare size={32} /></div>
        <h1 className="join-title">AuraChat</h1>
        <p className="join-subtitle">Join the real-time conversation</p>
      </div>
      <form onSubmit={submit} className="join-form">
        <div className="input-group">
          <label className="input-label" htmlFor="username-input">Enter Your Name</label>
          <input id="username-input" className="input-field" value={name} onChange={(event) => setName(event.target.value)} placeholder="e.g. Alex" required autoFocus maxLength={20} />
        </div>
        <button type="submit" className="btn-submit">Join Chat</button>
      </form>
    </div>
  );
}
