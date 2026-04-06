import React, { useState } from 'react';

const ChatInput = ({ onSendMessage }) => {
  const [inputText, setInputText] = useState('');

  const handleSend = () => {
    if (inputText.trim()) {
      onSendMessage(inputText);
      setInputText('');
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      handleSend();
    }
  };

  return (
    <div className="chat-input-area">
      <div style={{ fontSize: '20px', cursor: 'pointer' }}>😊</div>
      <input
        className="chat-input"
        placeholder="Message Nairobi Shuttlers..."
        value={inputText}
        onChange={(e) => setInputText(e.target.value)}
        onKeyPress={handleKeyPress}
      />
      <div style={{ fontSize: '20px', cursor: 'pointer' }}>📎</div>
      <button className="chat-send" onClick={handleSend}>➤</button>
    </div>
  );
};

export default ChatInput;