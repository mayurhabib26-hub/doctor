import React from 'react';
import { CLINIC_INFO } from '../data/dentalData';
import { Calendar, Phone } from 'lucide-react';

interface StickyMobileBookingProps {
  onBookClick: () => void;
}

export const StickyMobileBooking: React.FC<StickyMobileBookingProps> = ({ onBookClick }) => {
  return (
    <div className="sm:hidden fixed bottom-0 inset-x-0 z-30 bg-white/95 backdrop-blur-md border-t border-[#CBDBCD] p-3 shadow-lg">
      <div className="flex items-center gap-2">
        <a
          href={`tel:${CLINIC_INFO.phonePlaceholder.replace(/[^0-9+]/g, '')}`}
          className="flex-1 inline-flex items-center justify-center gap-1.5 py-3 px-3 rounded-xl border border-[#CBDBCD] bg-[#F4F7F5] text-[#2D4537] text-xs font-semibold"
          aria-label="Call dental clinic"
        >
          <Phone className="w-4 h-4 text-[#4A6E57]" />
          <span>Call Clinic</span>
        </a>

        <button
          onClick={onBookClick}
          className="flex-2 inline-flex items-center justify-center gap-1.5 py-3 px-4 rounded-xl bg-[#4A6E57] text-white text-xs font-semibold shadow-md active:bg-[#3B5745]"
          id="sticky-mobile-book-btn"
        >
          <Calendar className="w-4 h-4" />
          <span>Book Appointment</span>
        </button>
      </div>
    </div>
  );
};
