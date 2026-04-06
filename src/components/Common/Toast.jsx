import React from 'react';
import { useApp } from '../../contexts/AppContext';

const Toast = () => {
  const { toast } = useApp();

  return (
    <div className={`toast ${toast.show ? 'show' : ''}`}>
      <div className="toast-icon">{toast.icon}</div>
      <div className="toast-msg">{toast.message}</div>
    </div>
  );
};

export default Toast;