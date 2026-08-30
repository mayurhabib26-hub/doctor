import React, { useState } from 'react';
import { ModalType, ServiceItem, InstagramReel, AppointmentFormData } from '../types';
import { CLINIC_INFO } from '../data/dentalData';
import { 
  X, 
  Calendar, 
  Clock, 
  ShieldCheck, 
  CheckCircle2, 
  Play, 
  Pause, 
  Volume2, 
  VolumeX, 
  Instagram, 
  ExternalLink, 
  Heart, 
  Sparkles, 
  Download, 
  GraduationCap, 
  Languages, 
  Building2,
  Lock,
  Phone
} from 'lucide-react';

interface ModalsProps {
  modal: ModalType;
  onClose: () => void;
  onBookFromModal: () => void;
}

export const Modals: React.FC<ModalsProps> = ({ modal, onClose, onBookFromModal }) => {
  const [isPlayingReel, setIsPlayingReel] = useState(false);
  const [isMutedReel, setIsMutedReel] = useState(true);

  if (!modal) return null;

  // Function to create and download .ics file for appointment reminder
  const downloadIcs = (data: AppointmentFormData, bookingId: string) => {
    const title = `Dental Appointment Inquiry with Dr. Saba (Ref: ${bookingId})`;
    const description = `Requested visit for ${data.reasonForVisit}. Clinic Phone: ${CLINIC_INFO.phonePlaceholder}. Clinic Address: ${CLINIC_INFO.fullAddressPlaceholder}`;
    const location = CLINIC_INFO.fullAddressPlaceholder;
    
    const icsContent = [
      'BEGIN:VCALENDAR',
      'VERSION:2.0',
      'PRODID:-//Dr Saba Dental Care//Appointment Reminder//EN',
      'BEGIN:VEVENT',
      `SUMMARY:${title}`,
      `DESCRIPTION:${description}`,
      `LOCATION:${location}`,
      `STATUS:TENTATIVE`,
      'END:VEVENT',
      'END:VCALENDAR'
    ].join('\r\n');

    const blob = new Blob([icsContent], { type: 'text/calendar;charset=utf-8' });
    const link = document.createElement('a');
    link.href = window.URL.createObjectURL(blob);
    link.setAttribute('download', `DrSaba_Appointment_${bookingId}.ics`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/60 backdrop-blur-xs flex items-center justify-center p-4 sm:p-6 animate-in fade-in duration-200">
      <div 
        className="bg-white rounded-3xl max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl border border-[#CBDBCD] relative"
        role="dialog"
        aria-modal="true"
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-20 w-9 h-9 rounded-full bg-[#FAF9F6] border border-[#CBDBCD] hover:bg-[#E5ECE7] text-[#272D2D] flex items-center justify-center transition-colors cursor-pointer"
          aria-label="Close dialog"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Modal: Service Detail */}
        {modal.type === 'service' && (
          <div className="p-6 sm:p-8 space-y-6">
            <div className="space-y-2 pr-8">
              <span className="text-xs font-semibold uppercase tracking-wider text-[#4A6E57] bg-[#E5ECE7] px-3 py-1 rounded-full">
                {modal.service.category} Care
              </span>
              <h3 className="font-serif font-semibold text-2xl sm:text-3xl text-[#272D2D]">
                {modal.service.title}
              </h3>
              <p className="text-xs sm:text-sm text-[#566161]">
                Estimated Duration: <strong className="text-[#272D2D]">{modal.service.durationEstimate}</strong>
              </p>
            </div>

            <div className="space-y-4 text-sm text-[#4A5555] leading-relaxed">
              <p>{modal.service.detailedDescription}</p>

              <div className="p-4 rounded-2xl bg-[#F4F7F5] border border-[#CBDBCD] space-y-3">
                <h4 className="font-serif font-semibold text-sm text-[#272D2D] flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#4A6E57]" />
                  <span>What to Expect During Your Visit:</span>
                </h4>
                <ul className="space-y-2 text-xs sm:text-sm text-[#566161]">
                  {modal.service.whatToExpect.map((step, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <span className="text-[#4A6E57] font-bold">•</span>
                      <span>{step}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="p-3.5 rounded-xl bg-amber-50 border border-amber-200 text-xs text-amber-900 flex items-start gap-2.5">
                <ShieldCheck className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" />
                <p>{modal.service.importantNote}</p>
              </div>
            </div>

            <div className="pt-4 border-t border-[#E5ECE7] flex flex-col sm:flex-row items-center justify-between gap-3">
              <span className="text-xs text-[#6B7979]">
                Suitable for: {modal.service.suitableFor}
              </span>
              <button
                onClick={() => {
                  onClose();
                  onBookFromModal();
                }}
                className="w-full sm:w-auto px-6 py-3 rounded-xl bg-[#4A6E57] hover:bg-[#3B5745] text-white text-sm font-semibold shadow-xs transition-colors flex items-center justify-center gap-2 cursor-pointer"
              >
                <Calendar className="w-4 h-4" />
                <span>Book This Service</span>
              </button>
            </div>
          </div>
        )}

        {/* Modal: Instagram Reel Preview */}
        {modal.type === 'reel' && (
          <div className="p-6 sm:p-8 space-y-6">
            <div className="flex items-start justify-between gap-4 pr-8">
              <div>
                <span className="text-xs font-semibold uppercase tracking-wider text-[#4A6E57] bg-[#E5ECE7] px-3 py-1 rounded-full">
                  {modal.reel.category}
                </span>
                <h3 className="font-serif font-semibold text-xl sm:text-2xl text-[#272D2D] mt-2">
                  {modal.reel.title}
                </h3>
              </div>
            </div>

            {/* Video Simulation Box */}
            <div className="relative rounded-2xl bg-black overflow-hidden aspect-[16/9] flex items-center justify-center">
              <img
                src={modal.reel.thumbnailUrl}
                alt={modal.reel.title}
                className={`w-full h-full object-cover transition-opacity ${isPlayingReel ? 'opacity-85' : 'opacity-70'}`}
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/30 pointer-events-none" />

              {/* Center Play Button */}
              <button
                onClick={() => setIsPlayingReel(!isPlayingReel)}
                className="absolute w-16 h-16 rounded-full bg-white/90 text-[#2D4537] hover:bg-white flex items-center justify-center shadow-lg transition-transform hover:scale-105 cursor-pointer z-10"
              >
                {isPlayingReel ? <Pause className="w-7 h-7 fill-[#2D4537]" /> : <Play className="w-7 h-7 fill-[#2D4537] ml-1" />}
              </button>

              {/* Bottom Controls */}
              <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between text-white text-xs z-10 bg-black/60 backdrop-blur-md p-2 rounded-xl">
                <div className="flex items-center gap-2">
                  <button onClick={() => setIsMutedReel(!isMutedReel)} className="hover:text-[#75B896] flex items-center gap-1">
                    {isMutedReel ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
                    <span>{isMutedReel ? 'Sound Muted' : 'Sound On'}</span>
                  </button>
                  <span className="text-white/60">• {modal.reel.duration}</span>
                </div>
                <span className="text-white/80">{modal.reel.views} Views</span>
              </div>
            </div>

            {/* Key Clinical Takeaways */}
            <div className="p-4 rounded-2xl bg-[#F4F7F5] border border-[#CBDBCD] space-y-2">
              <h4 className="font-serif font-semibold text-sm text-[#272D2D]">Key Educational Takeaways:</h4>
              <ul className="space-y-1.5 text-xs sm:text-sm text-[#566161]">
                {modal.reel.keyTakeaways.map((tip, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#4A6E57] shrink-0 mt-0.5" />
                    <span>{tip}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Full Caption */}
            <div className="text-xs sm:text-sm text-[#566161] bg-white p-4 rounded-2xl border border-[#E5ECE7] space-y-2">
              <span className="font-semibold text-[#272D2D] block">Instagram Caption:</span>
              <p className="leading-relaxed">{modal.reel.caption}</p>
            </div>

            {/* Modal Actions */}
            <div className="pt-4 border-t border-[#E5ECE7] flex flex-col sm:flex-row items-center justify-between gap-3">
              <span className="text-xs text-[#7A8888]">
                Audio: {modal.reel.audioTitle}
              </span>
              <a
                href={modal.reel.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto px-5 py-2.5 rounded-xl bg-gradient-to-r from-[#833AB4] to-[#FD1D1D] text-white text-xs sm:text-sm font-semibold flex items-center justify-center gap-2 hover:opacity-90 transition-opacity"
              >
                <Instagram className="w-4 h-4" />
                <span>Open on Instagram</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        )}

        {/* Modal: About More Deep-Dive */}
        {modal.type === 'about_more' && (
          <div className="p-6 sm:p-8 space-y-6">
            <div className="pr-8 space-y-1">
              <span className="text-xs font-semibold uppercase tracking-wider text-[#4A6E57]">
                Dentist & Content Creator
              </span>
              <h3 className="font-serif font-semibold text-2xl sm:text-3xl text-[#272D2D]">
                About Dr. Saba Ebrahimpour, DDS
              </h3>
            </div>

            <div className="space-y-4 text-xs sm:text-sm text-[#4A5555] leading-relaxed">
              <p>
                Dr. Saba is a dedicated general dentist practicing in Timmins, Ontario. Her clinical approach centers on the fundamental belief that healthcare is strongest when patients are treated with active empathy, crystal-clear communication, and total respect for their autonomy.
              </p>
              <p>
                In addition to her clinical practice in Ontario, Dr. Saba is widely recognized across social media for her educational videos. Her content bridges the gap between dental science and everyday life—demystifying oral hygiene routines, addressing common dental anxieties, and teaching dental students and colleagues how to cultivate welcoming chairside manners.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                <div className="p-3.5 rounded-xl bg-[#F4F7F5] border border-[#CBDBCD]">
                  <span className="font-semibold text-xs text-[#272D2D] block">Degree & Education</span>
                  <span className="text-xs text-[#566161]">Doctor of Dental Surgery (DDS)</span>
                </div>
                <div className="p-3.5 rounded-xl bg-[#F4F7F5] border border-[#CBDBCD]">
                  <span className="font-semibold text-xs text-[#272D2D] block">Practice Location</span>
                  <span className="text-xs text-[#566161]">Timmins, Ontario, Canada</span>
                </div>
                <div className="p-3.5 rounded-xl bg-[#F4F7F5] border border-[#CBDBCD]">
                  <span className="font-semibold text-xs text-[#272D2D] block">Languages</span>
                  <span className="text-xs text-[#566161]">English & Persian (Farsi)</span>
                </div>
                <div className="p-3.5 rounded-xl bg-[#F4F7F5] border border-[#CBDBCD]">
                  <span className="font-semibold text-xs text-[#272D2D] block">Focus Areas</span>
                  <span className="text-xs text-[#566161]">Preventive Care, Restorative, Patient Education</span>
                </div>
              </div>
            </div>

            <div className="pt-4 border-t border-[#E5ECE7] flex justify-end">
              <button
                onClick={() => {
                  onClose();
                  onBookFromModal();
                }}
                className="px-6 py-2.5 rounded-xl bg-[#4A6E57] hover:bg-[#3B5745] text-white text-xs sm:text-sm font-semibold transition-colors"
              >
                Request an Appointment
              </button>
            </div>
          </div>
        )}

        {/* Modal: Legal - Privacy Policy */}
        {modal.type === 'privacy_policy' && (
          <div className="p-6 sm:p-8 space-y-4">
            <h3 className="font-serif font-semibold text-2xl text-[#272D2D] pr-8">
              Privacy Policy (PIPEDA & PHIPA Compliance)
            </h3>
            <div className="text-xs sm:text-sm text-[#566161] space-y-3 leading-relaxed max-h-[60vh] overflow-y-auto pr-2">
              <p>
                This Privacy Policy outlines how Dr. Saba Ebrahimpour’s dental clinic in Timmins, Ontario complies with Canada’s Personal Information Protection and Electronic Documents Act (PIPEDA) and Ontario’s Personal Health Information Protection Act (PHIPA).
              </p>
              <h4 className="font-semibold text-[#272D2D]">1. Information Collected on this Website</h4>
              <p>
                Our online appointment inquiry form collects basic contact details (name, email address, telephone number, preferred appointment times, and general visit category) solely to respond to your scheduling inquiry.
              </p>
              <h4 className="font-semibold text-[#272D2D]">2. Protection of Personal Health Information (PHI)</h4>
              <p>
                We do not request or collect sensitive diagnostic dental records or health histories through standard web forms. Formal medical and dental history intake is conducted securely in-clinic or through encrypted patient portals.
              </p>
              <h4 className="font-semibold text-[#272D2D]">3. Non-Disclosure</h4>
              <p>
                We do not sell, rent, or trade personal contact details to third parties. Contact information is only shared with clinic administration and healthcare insurers upon your express written authorization.
              </p>
            </div>
            <div className="pt-4 border-t border-[#E5ECE7] flex justify-end">
              <button onClick={onClose} className="px-5 py-2 rounded-xl bg-[#4A6E57] text-white text-xs font-semibold">
                Close Policy
              </button>
            </div>
          </div>
        )}

        {/* Modal: Legal - Terms of Use */}
        {modal.type === 'terms_of_use' && (
          <div className="p-6 sm:p-8 space-y-4">
            <h3 className="font-serif font-semibold text-2xl text-[#272D2D] pr-8">
              Terms of Use
            </h3>
            <div className="text-xs sm:text-sm text-[#566161] space-y-3 leading-relaxed max-h-[60vh] overflow-y-auto pr-2">
              <p>
                By using this website, you agree to these Terms of Use. The information provided on this website is for general informational and educational guidance.
              </p>
              <h4 className="font-semibold text-[#272D2D]">1. No Doctor-Patient Relationship via Website</h4>
              <p>
                Submitting an inquiry through this website or engaging with educational Instagram posts does not create a formal dentist-patient relationship until an in-person clinical examination and formal onboarding have occurred.
              </p>
              <h4 className="font-semibold text-[#272D2D]">2. Appointment Confirmations</h4>
              <p>
                Online appointment requests are provisional. Appointments are only finalized once confirmed directly by our clinic reception staff.
              </p>
            </div>
            <div className="pt-4 border-t border-[#E5ECE7] flex justify-end">
              <button onClick={onClose} className="px-5 py-2 rounded-xl bg-[#4A6E57] text-white text-xs font-semibold">
                Close Terms
              </button>
            </div>
          </div>
        )}

        {/* Modal: Legal - Medical Disclaimer */}
        {modal.type === 'medical_disclaimer' && (
          <div className="p-6 sm:p-8 space-y-4">
            <h3 className="font-serif font-semibold text-2xl text-[#272D2D] pr-8">
              Medical & Dental Educational Disclaimer
            </h3>
            <div className="text-xs sm:text-sm text-[#566161] space-y-3 leading-relaxed max-h-[60vh] overflow-y-auto pr-2">
              <div className="p-4 rounded-xl bg-[#FEF3C7] border border-[#FDE68A] text-amber-900 text-xs">
                <strong>Important Notice:</strong> Website and video content is purely educational and does not replace personalized clinical diagnosis or care.
              </div>
              <p>
                The articles, dental tips, educational reels, videos, and answers provided on this website represent general oral health knowledge and chairside communication advice. They are not intended as diagnostic prescriptions or treatment guarantees.
              </p>
              <p>
                Oral conditions vary significantly across individuals. If you are experiencing oral pain, swelling, bleeding, or trauma, consult a licensed dentist immediately or visit your local hospital emergency room.
              </p>
            </div>
            <div className="pt-4 border-t border-[#E5ECE7] flex justify-end">
              <button onClick={onClose} className="px-5 py-2 rounded-xl bg-[#4A6E57] text-white text-xs font-semibold">
                I Understand
              </button>
            </div>
          </div>
        )}

        {/* Modal: Legal - Accessibility */}
        {modal.type === 'accessibility' && (
          <div className="p-6 sm:p-8 space-y-4">
            <h3 className="font-serif font-semibold text-2xl text-[#272D2D] pr-8">
              Accessibility Commitment (AODA Compliance)
            </h3>
            <div className="text-xs sm:text-sm text-[#566161] space-y-3 leading-relaxed max-h-[60vh] overflow-y-auto pr-2">
              <p>
                Dr. Saba’s dental practice is committed to digital and physical accessibility in accordance with the Accessibility for Ontarians with Disabilities Act (AODA) and WCAG 2.1 AA standards.
              </p>
              <h4 className="font-semibold text-[#272D2D]">1. Website Accommodations</h4>
              <p>
                This website includes semantic HTML structure, keyboard navigation, clear ARIA labeling, and accessible color contrast.
              </p>
              <h4 className="font-semibold text-[#272D2D]">2. Clinic Physical Accessibility</h4>
              <p>
                Our clinic building in Timmins offers designated accessible parking spaces, step-free ramp access, wide entrance doorways, and elevator service.
              </p>
            </div>
            <div className="pt-4 border-t border-[#E5ECE7] flex justify-end">
              <button onClick={onClose} className="px-5 py-2 rounded-xl bg-[#4A6E57] text-white text-xs font-semibold">
                Close Statement
              </button>
            </div>
          </div>
        )}

        {/* Modal: Booking Success with Calendar helper */}
        {modal.type === 'booking_success' && (
          <div className="p-6 sm:p-8 space-y-6 text-center">
            <div className="w-16 h-16 rounded-full bg-[#E5ECE7] text-[#3B5745] flex items-center justify-center mx-auto shadow-sm">
              <CheckCircle2 className="w-10 h-10" />
            </div>

            <div className="space-y-2">
              <span className="text-xs font-bold text-[#4A6E57] uppercase tracking-wider">
                Request Received
              </span>
              <h3 className="font-serif font-semibold text-2xl text-[#272D2D]">
                Thank You, {modal.data.fullName}!
              </h3>
              <p className="text-xs sm:text-sm text-[#566161] max-w-md mx-auto">
                Your appointment inquiry has been sent to Dr. Saba’s clinic in Timmins, ON. Our reception team will contact you shortly to confirm your visit.
              </p>
            </div>

            {/* Booking Details Summary */}
            <div className="p-4 rounded-2xl bg-[#F4F7F5] border border-[#CBDBCD] text-left text-xs sm:text-sm space-y-2 max-w-md mx-auto">
              <div className="flex justify-between">
                <span className="text-[#566161]">Reference ID:</span>
                <strong className="font-mono text-[#272D2D]">{modal.bookingId}</strong>
              </div>
              <div className="flex justify-between">
                <span className="text-[#566161]">Preferred Date:</span>
                <span className="font-medium text-[#272D2D]">{modal.data.preferredDate}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#566161]">Time Window:</span>
                <span className="font-medium text-[#272D2D]">{modal.data.preferredTime}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#566161]">Reason:</span>
                <span className="font-medium text-[#272D2D]">{modal.data.reasonForVisit}</span>
              </div>
            </div>

            {/* Calendar Reminder & Download */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
              <button
                onClick={() => downloadIcs(modal.data, modal.bookingId)}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl border border-[#CBDBCD] hover:bg-[#F4F7F5] text-xs sm:text-sm font-semibold text-[#272D2D] transition-colors cursor-pointer"
              >
                <Download className="w-4 h-4 text-[#4A6E57]" />
                <span>Save Calendar Reminder (.ics)</span>
              </button>

              <button
                onClick={onClose}
                className="w-full sm:w-auto px-6 py-2.5 rounded-xl bg-[#4A6E57] hover:bg-[#3B5745] text-white text-xs sm:text-sm font-semibold transition-colors cursor-pointer"
              >
                Back to Website
              </button>
            </div>
          </div>
        )}

      </div>
    </div>
  );
};
