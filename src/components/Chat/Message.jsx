import React from 'react';

const Message = ({ message }) => {
  return (
    <div className={`msg ${message.isMe ? 'me' : ''}`} style={{ maxWidth: '70%' }}>
      {!message.isMe && <div className={`msg-av ${message.gradient}`}>{message.senderInitial}</div>}
      <div>
        <div className="msg-bubble">{message.text}</div>
        <div className="msg-time">{message.time}</div>
      </div>
    </div>
  );
};

export default Message;