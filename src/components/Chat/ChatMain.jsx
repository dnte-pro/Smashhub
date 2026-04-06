import React, { useState, useRef, useEffect } from 'react';
import Message from './Message';
import ChatInput from './ChatInput';
import { useApp } from '../../contexts/AppContext';

const ChatMain = ({ activeChat }) => {
  const [messages, setMessages] = useState([
    { id: 1, text: "Hey everyone! Anyone up for a game this weekend? I just booked Court 2 at Westlands for Saturday 9am 🏸", sender: "Alex M.", senderInitial: "AM", gradient: "g1", time: "10:24 AM", isMe: false },
    { id: 2, text: "I'm in! Just checked and I have no plans. What's the format — singles or doubles?", sender: "Sarah K.", senderInitial: "SK", gradient: "g3", time: "10:26 AM", isMe: false },
    { id: 3, text: "Count me in too. We could do a round robin? That way everyone gets to play 💪", sender: "James O.", senderInitial: "JO", gradient: "g2", time: "10:28 AM", isMe: false },
    { id: 4, text: "Sounds perfect! I'll bring extra shuttlecocks. Let's aim for 3 sets each round.", sender: "John K.", senderInitial: "JK", gradient: "g7", time: "10:30 AM", isMe: true },
    { id: 5, text: "Can I join even though I'm a beginner? I've been practicing a lot lately 😅", sender: "Faith W.", senderInitial: "FW", gradient: "g4", time: "10:31 AM", isMe: false },
    { id: 6, text: "Of course! This is for everyone. We'll pair you with someone who can help you improve 🙌", sender: "John K.", senderInitial: "JK", gradient: "g7", time: "10:32 AM", isMe: true }
  ]);

  const messagesEndRef = useRef(null);
  const { showToast } = useApp();

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const sendMessage = (text) => {
    const newMessage = {
      id: messages.length + 1,
      text,
      sender: "John K.",
      senderInitial: "JK",
      gradient: "g7",
      time: new Date().toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' }),
      isMe: true
    };
    setMessages([...messages, newMessage]);
    showToast('Message sent!', '💬');
  };

  return (
    <div className="chat-main">
      <div className="chat-header">
        <div className={`chat-av ${activeChat.gradient}`} style={{ fontSize: '18px', width: '40px', height: '40px', borderRadius: '10px' }}>
          {activeChat.type === 'group' ? activeChat.icon : activeChat.initial}
        </div>
        <div className="chat-header-info">
          <div className="chat-header-name">{activeChat.name}</div>
          <div className="chat-header-status">● {activeChat.type === 'group' ? '24 members online' : 'Online'}</div>
        </div>
        <div className="chat-actions">
          <div className="chat-action-btn">📞</div>
          <div className="chat-action-btn">👥</div>
          <div className="chat-action-btn">⚙️</div>
        </div>
      </div>
      <div className="messages-area" id="messages-area">
        {messages.map(msg => (
          <Message key={msg.id} message={msg} />
        ))}
        <div ref={messagesEndRef} />
      </div>
      <ChatInput onSendMessage={sendMessage} />
    </div>
  );
};

export default ChatMain;