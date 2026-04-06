import React, { useState } from 'react';
import ChatSidebar from './ChatSidebar';
import ChatMain from './ChatMain';

const ChatPage = () => {
  const [activeChat, setActiveChat] = useState({ id: 1, name: 'Nairobi Shuttlers', type: 'group', gradient: 'g1' });

  return (
    <div className="page">
      <div className="chat-layout">
        <ChatSidebar activeChat={activeChat} setActiveChat={setActiveChat} />
        <ChatMain activeChat={activeChat} />
      </div>
    </div>
  );
};

export default ChatPage;