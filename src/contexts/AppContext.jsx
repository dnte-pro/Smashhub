import React, { createContext, useState, useContext } from 'react';

const AppContext = createContext();

export const useApp = () => useContext(AppContext);

export const AppProvider = ({ children }) => {
  const [toast, setToast] = useState({ show: false, message: '', icon: '✅' });
  const [bookingModal, setBookingModal] = useState({ isOpen: false, courtName: '' });
  const [selectedTimeSlot, setSelectedTimeSlot] = useState(null);

  const showToast = (message, icon = '✅') => {
    setToast({ show: true, message, icon });
    setTimeout(() => setToast({ show: false, message: '', icon: '✅' }), 3000);
  };

  const openBookingModal = (courtName) => {
    setBookingModal({ isOpen: true, courtName });
  };

  const closeBookingModal = () => {
    setBookingModal({ isOpen: false, courtName: '' });
    setSelectedTimeSlot(null);
  };

  const confirmBooking = () => {
    if (selectedTimeSlot) {
      showToast(`✅ Booked ${bookingModal.courtName} at ${selectedTimeSlot}`);
      closeBookingModal();
    } else {
      showToast('⚠️ Please select a time slot', '⚠️');
    }
  };

  const selectTimeSlot = (slot) => {
    setSelectedTimeSlot(slot);
  };

  return (
    <AppContext.Provider value={{
      toast,
      showToast,
      bookingModal,
      openBookingModal,
      closeBookingModal,
      confirmBooking,
      selectedTimeSlot,
      selectTimeSlot
    }}>
      {children}
    </AppContext.Provider>
  );
};