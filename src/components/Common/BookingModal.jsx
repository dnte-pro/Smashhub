import React from 'react';
import { useApp } from '../../contexts/AppContext';
import { timeSlots, takenSlots } from '../../data/mockData';

const BookingModal = () => {
  const { bookingModal, closeBookingModal, confirmBooking, selectedTimeSlot, selectTimeSlot } = useApp();

  if (!bookingModal.isOpen) return null;

  return (
    <div className="modal-overlay" onClick={closeBookingModal}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <div className="modal-title">📅 {bookingModal.courtName}</div>
        <div className="modal-sub">Select a time slot for today</div>
        <div style={{ fontSize: '12px', color: 'var(--muted)', marginBottom: '12px', fontWeight: 600 }}>
          Available Slots
        </div>
        <div className="time-slots">
          {timeSlots.map(slot => (
            <div
              key={slot}
              className={`time-slot ${takenSlots.includes(slot) ? 'taken' : ''} ${selectedTimeSlot === slot ? 'selected' : ''}`}
              onClick={() => !takenSlots.includes(slot) && selectTimeSlot(slot)}
            >
              {slot}
            </div>
          ))}
        </div>
        <div className="modal-actions">
          <button className="modal-close" onClick={closeBookingModal}>Cancel</button>
          <button className="btn-primary" style={{ flex: 1 }} onClick={confirmBooking}>Confirm Booking</button>
        </div>
      </div>
    </div>
  );
};

export default BookingModal;