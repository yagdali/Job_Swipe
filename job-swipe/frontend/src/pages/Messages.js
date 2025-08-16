// src/pages/Messages.js
import { useState, useEffect, useRef } from 'react';
import axios from 'axios';
import { io } from 'socket.io-client';
import '../styles/chat.css';

export default function Messages() {
  // 1) Grab the userId and token that *do* exist
  const currentUser = localStorage.getItem('userId');
  const token       = localStorage.getItem('token');

  const [users, setUsers]             = useState([]);
  const [search, setSearch]           = useState('');
  const [selectedUser, setSelectedUser] = useState(null);
  const [messages, setMessages]       = useState({});
  const [message, setMessage]         = useState('');

  // 2) Use a ref so we don't re‐init socket on every render
  const socketRef = useRef(null);

  useEffect(() => {
    if (!currentUser || !token) return;

    // 3) Configure axios defaults once
    axios.defaults.baseURL = 'http://localhost:4000';
    axios.defaults.headers.common['Authorization'] = `Bearer ${token}`;

    // 4) Fetch the list of users
    axios.get('/api/users')
      .then(res => setUsers(res.data))
      .catch(err => console.error('Error fetching users:', err));

    // 5) Initialize socket.io once
    socketRef.current = io('http://localhost:4000', {
      auth: { token }
    });

    // Join this user's private room
    socketRef.current.emit('join', { userId: currentUser });

    // Listen for incoming messages
    socketRef.current.on('message', newMsg => {
      const peer = newMsg.senderId === currentUser
        ? newMsg.receiverId
        : newMsg.senderId;

      setMessages(prev => ({
        ...prev,
        [peer]: [...(prev[peer] || []), newMsg]
      }));
    });

    // Clean up on unmount
    return () => {
      socketRef.current.disconnect();
    };
  }, [currentUser, token]);

  // 6) Fetch chat history when the user picks someone
  useEffect(() => {
    if (!selectedUser || !currentUser) return;

    axios.get(`/api/messages/${currentUser}/${selectedUser}`)
      .then(res => {
        setMessages(prev => ({ ...prev, [selectedUser]: res.data }));
      })
      .catch(err => console.error('Error fetching messages:', err));
  }, [selectedUser, currentUser]);

  const sendMessage = () => {
    if (!message.trim() || !selectedUser) return;

    const payload = {
      senderId:   currentUser,
      receiverId: selectedUser,
      message:    message.trim()
    };

    // Emit to socket
    socketRef.current.emit('message', payload);

    // Optimistically update UI
    setMessages(prev => ({
      ...prev,
      [selectedUser]: [...(prev[selectedUser] || []), {
        ...payload,
        createdAt: new Date().toISOString()
      }]
    }));

    setMessage('');
  };

  return (
    <div className="chat-container">
      <div className="sidebar">
        <input
          type="text"
          placeholder="Search users…"
          value={search}
          onChange={e => setSearch(e.target.value)}
        />
        <ul>
          {users
            .filter(u => u.name.toLowerCase().includes(search.toLowerCase()))
            .map(u => (
              <li
                key={u.id}
                onClick={() => setSelectedUser(u.id)}
                className={u.id === selectedUser ? 'active' : ''}
              >
                {u.name}
              </li>
          ))}
        </ul>
      </div>

      <div className="chat-window">
        {selectedUser ? (
          <>
            <h2>
              Chat with {users.find(u => u.id === selectedUser)?.name || selectedUser}
            </h2>
            <div className="messages">
              {(messages[selectedUser] || []).map((msg, i) => (
                <div
                  key={i}
                  className={msg.senderId === currentUser ? 'sent' : 'received'}
                >
                  {msg.content}
                  <div className="timestamp">
                    {new Date(msg.createdAt).toLocaleTimeString()}
                  </div>
                </div>
              ))}
            </div>
            <div className="input-row">
              <input
                type="text"
                placeholder="Type a message…"
                value={message}
                onChange={e => setMessage(e.target.value)}
                onKeyPress={e => e.key === 'Enter' && sendMessage()}
              />
              <button onClick={sendMessage}>Send</button>
            </div>
          </>
        ) : (
          <div className="profile-header">
            <h2>Select a user to chat with</h2>
          </div>
        )}
      </div>
    </div>
  );
}
