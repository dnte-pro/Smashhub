import React from 'react';

const ChatSidebar = ({ activeChat, setActiveChat }) => {
  const chats = {
    groups: [
      { id: 1, name: 'Nairobi Shuttlers', icon: '🏸', gradient: 'g1', lastMsg: 'Alex: Who\'s free on Saturday?', unread: 5 },
      { id: 2, name: 'Nairobi Open 2026', icon: '🏆', gradient: 'g3', lastMsg: 'Draw announced! Check...', unread: 2 },
      { id: 3, name: 'Westlands Morning Crew', icon: '👥', gradient: 'g2', lastMsg: 'See you at 6am 🏸', unread: 0 }
    ],
    directs: [
      { id: 4, name: 'Alex Mutua', initial: 'AM', gradient: 'g1', lastMsg: 'GG! Rematch next week?', unread: 1 },
      { id: 5, name: 'Sarah Kamau', initial: 'SK', gradient: 'g3', lastMsg: 'Thanks for the tips!', unread: 0 },
      { id: 6, name: 'Faith Wanjiru', initial: 'FW', gradient: 'g4', lastMsg: 'Are you coaching?', unread: 0 }
    ]
  };

  return (
    <div className="chat-sidebar">
      <div className="chat-search">💬 Search conversations...</div>
      <div className="chat-section-label">Groups</div>
      {chats.groups.map(chat => (
        <div
          key={chat.id}
          className={`chat-item ${activeChat?.id === chat.id ? 'active' : ''}`}
          onClick={() => setActiveChat({ ...chat, type: 'group' })}
        >
          <div className={`chat-av ${chat.gradient}`} style={{ fontSize: '16px' }}>{chat.icon}</div>
          <div style={{ flex: 1, minWidth: 0 }}>
            <div className="chat-name">{chat.name}</div>
            <div className="chat-last">{chat.lastMsg}</div>
          </div>
          {chat.unread > 0 && <div className="chat-unread">{chat.unread}</div>}
        </div>
      ))}
      <div className="chat-section-label" style={{ marginTop: '16px' }}>Direct Messages</div>
      {chats.directs.map(chat => (
        <div
          key={chat.id}
          className={`chat-item ${activeChat?.id === chat.id ? 'active' : ''}`}
          onClick={() => setActiveChat({ ...chat, type: 'direct' })}
        >
          <div className={`chat-av ${chat.gradient}`}>{chat.initial}</div>
          <div style={{ flex: 1, minWidth: 0 }}>
            <div className="chat-name">{chat.name}</div>
            <div className="chat-last">{chat.lastMsg}</div>
          </div>
          {chat.unread > 0 && <div className="chat-unread">{chat.unread}</div>}
        </div>
      ))}
    </div>
  );
};

export default ChatSidebar;