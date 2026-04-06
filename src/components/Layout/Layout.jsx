import React from 'react';
import Sidebar from './Sidebar';
import Toast from '../Common/Toast';
import BookingModal from '../Common/BookingModal';

const Layout = ({ children, currentPage, setCurrentPage }) => {
  return (
    <div className="app">
      <Sidebar currentPage={currentPage} setCurrentPage={setCurrentPage} />
      <main className="main">
        {children}
      </main>
      <Toast />
      <BookingModal />
    </div>
  );
};

export default Layout;