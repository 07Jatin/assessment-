import { useEffect, useRef, useState } from 'react';
import { io } from 'socket.io-client';
import { BACKEND_URL } from '../constants/api';

export function useChat() {
  const [username, setUsername] = useState(() => localStorage.getItem('chat_username') || '');
  const [messages, setMessages] = useState([]);
  const [isConnected, setIsConnected] = useState(false);
  const socketRef = useRef(null);

  useEffect(() => {
    if (!username) return;

    fetch(`${BACKEND_URL}/api/messages`)
      .then((response) => response.ok ? response.json() : Promise.reject(new Error('Failed to fetch message history')))
      .then(setMessages)
      .catch((error) => console.error(error));

    const socket = io(BACKEND_URL, { transports: ['websocket'], upgrade: false });
    socketRef.current = socket;
    socket.on('connect', () => setIsConnected(true));
    socket.on('disconnect', () => setIsConnected(false));
    socket.on('chatMessage', (message) => {
      setMessages((current) => current.some((item) => item.id === message.id) ? current : [...current, message]);
    });

    return () => socket.disconnect();
  }, [username]);

  function join(name) {
    const trimmedName = name.trim();
    if (!trimmedName) return;
    localStorage.setItem('chat_username', trimmedName);
    setUsername(trimmedName);
  }

  function leave() {
    localStorage.removeItem('chat_username');
    socketRef.current?.disconnect();
    setUsername('');
    setMessages([]);
  }

  function send(message) {
    const trimmedMessage = message.trim();
    if (trimmedMessage && socketRef.current) {
      socketRef.current.emit('chatMessage', { username, message: trimmedMessage });
    }
  }

  return { username, messages, isConnected, join, leave, send };
}
