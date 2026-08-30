import React, { useState } from 'react';
import { CLINIC_INFO } from '../data/dentalData';
import { AppointmentFormData } from '../types';
import { 
  Phone, 
  Mail, 
  MapPin, 
  Clock, 
  Calendar, 
  CheckCircle2, 
  ShieldCheck, 
  AlertCircle,
  ArrowRight,
  Sparkles,
  Lock
} from 'lucide-react';

interface AppointmentSectionProps {
  onSuccess: (data: AppointmentFormData, bookingId: string) => void;
}

export const AppointmentSection: React.FC<AppointmentSectionProps> = ({ onSuccess }) => {
  const [formData, setFormData] = useState<AppointmentFormData>({
    fullName: '',
    email: '',
    phone: '',
    preferredDate: '',
    preferredTime: 'Morning (9am - 12pm)',
    isFirstVisit: true,
    reasonForVisit: 'Comprehensive Checkup & Cleaning',
    message: '',
    hasConsented: false,
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const validate = () => {
    const errs: Record<string, string> = {};
    if (!formData.fullName.trim()) errs.fullName = 'Please provide your full name';
    if (!formData.email.trim() || !formData.email.includes('@')) errs.email = 'Please provide a valid email address';
    if (!formData.phone.trim()) errs.phone = 'Please provide a contact phone number';
    if (!formData.preferredDate) errs.preferredDate = 'Please select a preferred date';
    if (!formData.hasConsented) errs.hasConsented = 'You must agree to the appointment scheduling terms';
    return errs;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    setErrors({});
    setIsSubmitting(true);

    // Simulate reliable clinic backend confirmation
    setTimeout(() => {
      setIsSubmitting(false);
      const bookingId = 'DS-' + Math.floor(100000 + Math.random() * 900000);
      onSuccess(formData, bookingId);
      // Reset form
      setFormData({
        fullName: '',
        email: '',
        phone: '',
        preferredDate: '',
        preferredTime: 'Morning (9am - 12pm)',
        isFirstVisit: true,
        reasonForVisit: 'Comprehensive Checkup & Cleaning',
        message: '',
        hasConsented: false,
      });
    }, 600);
  };

  return (
    <section id="appointment" className="py-16 sm:py-20 lg:py-24 bg-gradient-to-b from-[#F4F7F5]/60 via-white to-[#FAF9F6] border-t border-[#E5ECE7]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Headline */}
        <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16 space-y-3">
          <span className="inline-block text-xs font-semibold uppercase tracking-wider text-[#4A6E57] bg-[#E5ECE7] px-3 py-1 rounded-full">
            Online Appointment Inquiries
          </span>
          <h2 className="font-serif text-2xl sm:text-3xl lg:text-4xl text-[#272D2D] font-normal tracking-tight">
            Ready to Feel Confident About Your Dental Care?
          </h2>
          <p className="text-sm sm:text-base text-[#566161]">
            Request your visit with Dr. Saba in Timmins, ON. Our coordinator will contact you promptly to confirm scheduling availability.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          
          {/* Left Column: Direct Clinic Contact & Office Details (5 cols) */}
          <div className="lg:col-span-5 space-y-6">
            
            {/* Quick Contact Box */}
            <div className="bg-white rounded-3xl p-6 sm:p-8 border border-[#CBDBCD] shadow-sm space-y-6">
              <div>
                <h3 className="font-serif font-semibold text-xl text-[#272D2D]">
                  Direct Clinic Contact
                </h3>
                <p className="text-xs sm:text-sm text-[#566161] mt-1">
                  Prefer to speak with our reception team right now? Give us a call during clinic hours.
                </p>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row gap-3">
                <a
                  href={`tel:${CLINIC_INFO.phonePlaceholder.replace(/[^0-9+]/g, '')}`}
                  className="flex-1 inline-flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-[#4A6E57] hover:bg-[#3B5745] text-white text-sm font-semibold shadow-xs transition-colors"
                >
                  <Phone className="w-4 h-4" />
                  <span>Call the Clinic</span>
                </a>

                <a
                  href={`mailto:${CLINIC_INFO.emailPlaceholder}`}
                  className="flex-1 inline-flex items-center justify-center gap-2 py-3 px-4 rounded-xl border border-[#CBDBCD] hover:bg-[#F4F7F5] text-[#272D2D] text-sm font-medium transition-colors"
                >
                  <Mail className="w-4 h-4 text-[#4A6E57]" />
                  <span>Email Clinic</span>
                </a>
              </div>

              {/* Info Items */}
              <div className="space-y-4 pt-4 border-t border-[#E5ECE7] text-xs sm:text-sm">
                
                <div className="flex items-start gap-3">
                  <div className="w-9 h-9 rounded-lg bg-[#F4F7F5] border border-[#CBDBCD] flex items-center justify-center shrink-0 text-[#4A6E57] mt-0.5">
                    <Phone className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="font-semibold text-[#272D2D] block">Phone Number</span>
                    <a href="tel:+17055550198" className="text-[#4A6E57] hover:underline font-mono">
                      {CLINIC_INFO.phonePlaceholder}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-9 h-9 rounded-lg bg-[#F4F7F5] border border-[#CBDBCD] flex items-center justify-center shrink-0 text-[#4A6E57] mt-0.5">
                    <Mail className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="font-semibold text-[#272D2D] block">Email Address</span>
                    <a href={`mailto:${CLINIC_INFO.emailPlaceholder}`} className="text-[#4A6E57] hover:underline">
                      {CLINIC_INFO.emailPlaceholder}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-9 h-9 rounded-lg bg-[#F4F7F5] border border-[#CBDBCD] flex items-center justify-center shrink-0 text-[#4A6E57] mt-0.5">
                    <MapPin className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="font-semibold text-[#272D2D] block">Clinic Location</span>
                    <span className="text-[#566161]">{CLINIC_INFO.fullAddressPlaceholder}</span>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-9 h-9 rounded-lg bg-[#F4F7F5] border border-[#CBDBCD] flex items-center justify-center shrink-0 text-[#4A6E57] mt-0.5">
                    <Clock className="w-4 h-4" />
                  </div>
                  <div className="w-full">
                    <span className="font-semibold text-[#272D2D] block mb-1">Opening Hours</span>
                    <div className="space-y-1 text-xs text-[#566161]">
                      {CLINIC_INFO.hours.map((h, i) => (
                        <div key={i} className="flex justify-between py-0.5 border-b border-[#F4F7F5] last:border-0">
                          <span className="font-medium">{h.days}</span>
                          <span>{h.time}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

              </div>

            </div>

            {/* Insurance & CDCP reminder card */}
            <div className="p-5 rounded-2xl bg-[#E5ECE7]/60 border border-[#CBDBCD] space-y-2 text-xs text-[#4A5555]">
              <div className="flex items-center gap-2 text-[#2D4537] font-semibold">
                <ShieldCheck className="w-4 h-4 text-[#4A6E57]" />
                <span>Dental Insurance & CDCP Friendly</span>
              </div>
              <p>
                We accept most major Canadian private insurance policies with direct electronic billing, and support eligible Canadian Dental Care Plan patients.
              </p>
            </div>

          </div>

          {/* Right Column: Appointment Request Form (7 cols) */}
          <div className="lg:col-span-7">
            <div className="bg-white rounded-3xl p-6 sm:p-10 border border-[#CBDBCD] shadow-md space-y-6">
              
              <div>
                <h3 className="font-serif font-semibold text-xl sm:text-2xl text-[#272D2D]">
                  Request an Appointment
                </h3>
                <p className="text-xs sm:text-sm text-[#566161] mt-1">
                  Fill in your details below and our team will get in touch with available times.
                </p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-5" noValidate>
                
                {/* Full Name */}
                <div>
                  <label htmlFor="fullName" className="block text-xs font-semibold text-[#272D2D] mb-1.5">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    id="fullName"
                    value={formData.fullName}
                    onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                    placeholder="e.g. Sarah Jenkins"
                    className={`w-full px-4 py-3 rounded-xl border text-sm text-[#272D2D] placeholder-[#899797] focus:outline-none focus:ring-2 transition-all ${
                      errors.fullName 
                        ? 'border-red-400 focus:ring-red-200' 
                        : 'border-[#CBDBCD] focus:ring-[#4A6E57]/30 focus:border-[#4A6E57]'
                    }`}
                  />
                  {errors.fullName && (
                    <p className="text-[11px] text-red-500 mt-1">{errors.fullName}</p>
                  )}
                </div>

                {/* Email & Phone Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="email" className="block text-xs font-semibold text-[#272D2D] mb-1.5">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      id="email"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="e.g. sarah@example.com"
                      className={`w-full px-4 py-3 rounded-xl border text-sm text-[#272D2D] placeholder-[#899797] focus:outline-none focus:ring-2 transition-all ${
                        errors.email 
                          ? 'border-red-400 focus:ring-red-200' 
                          : 'border-[#CBDBCD] focus:ring-[#4A6E57]/30 focus:border-[#4A6E57]'
                      }`}
                    />
                    {errors.email && (
                      <p className="text-[11px] text-red-500 mt-1">{errors.email}</p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="phone" className="block text-xs font-semibold text-[#272D2D] mb-1.5">
                      Phone Number *
                    </label>
                    <input
                      type="tel"
                      id="phone"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      placeholder="e.g. (705) 555-0123"
                      className={`w-full px-4 py-3 rounded-xl border text-sm text-[#272D2D] placeholder-[#899797] focus:outline-none focus:ring-2 transition-all ${
                        errors.phone 
                          ? 'border-red-400 focus:ring-red-200' 
                          : 'border-[#CBDBCD] focus:ring-[#4A6E57]/30 focus:border-[#4A6E57]'
                      }`}
                    />
                    {errors.phone && (
                      <p className="text-[11px] text-red-500 mt-1">{errors.phone}</p>
                    )}
                  </div>
                </div>

                {/* Preferred Date & Time Window */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="preferredDate" className="block text-xs font-semibold text-[#272D2D] mb-1.5">
                      Preferred Appointment Date *
                    </label>
                    <input
                      type="date"
                      id="preferredDate"
                      value={formData.preferredDate}
                      min={new Date().toISOString().split('T')[0]}
                      onChange={(e) => setFormData({ ...formData, preferredDate: e.target.value })}
                      className={`w-full px-4 py-3 rounded-xl border text-sm text-[#272D2D] focus:outline-none focus:ring-2 transition-all ${
                        errors.preferredDate 
                          ? 'border-red-400 focus:ring-red-200' 
                          : 'border-[#CBDBCD] focus:ring-[#4A6E57]/30 focus:border-[#4A6E57]'
                      }`}
                    />
                    {errors.preferredDate && (
                      <p className="text-[11px] text-red-500 mt-1">{errors.preferredDate}</p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="preferredTime" className="block text-xs font-semibold text-[#272D2D] mb-1.5">
                      Preferred Time of Day
                    </label>
                    <select
                      id="preferredTime"
                      value={formData.preferredTime}
                      onChange={(e) => setFormData({ ...formData, preferredTime: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl border border-[#CBDBCD] text-sm text-[#272D2D] bg-white focus:outline-none focus:ring-2 focus:ring-[#4A6E57]/30 focus:border-[#4A6E57] transition-all"
                    >
                      <option value="Morning (9am - 12pm)">Morning (9:00 AM – 12:00 PM)</option>
                      <option value="Early Afternoon (12pm - 3pm)">Early Afternoon (12:00 PM – 3:00 PM)</option>
                      <option value="Late Afternoon (3pm - 5pm)">Late Afternoon (3:00 PM – 5:00 PM)</option>
                      <option value="Saturday Morning">Saturday Morning (By Request)</option>
                    </select>
                  </div>
                </div>

                {/* Reason for Visit */}
                <div>
                  <label htmlFor="reasonForVisit" className="block text-xs font-semibold text-[#272D2D] mb-1.5">
                    Reason for Visit *
                  </label>
                  <select
                    id="reasonForVisit"
                    value={formData.reasonForVisit}
                    onChange={(e) => setFormData({ ...formData, reasonForVisit: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl border border-[#CBDBCD] text-sm text-[#272D2D] bg-white focus:outline-none focus:ring-2 focus:ring-[#4A6E57]/30 focus:border-[#4A6E57] transition-all"
                  >
                    <option value="Comprehensive Checkup & Cleaning">Comprehensive Checkup & Cleaning</option>
                    <option value="New Patient Examination">New Patient Comprehensive Examination</option>
                    <option value="Toothache / Urgent Dental Pain">Toothache / Urgent Dental Pain</option>
                    <option value="Cosmetic Consultation & Teeth Whitening">Cosmetic Consultation & Teeth Whitening</option>
                    <option value="Broken Filling or Crown Repair">Broken Filling or Crown Repair</option>
                    <option value="Dental Anxiety Friendly Consultation">Dental Anxiety Friendly Consultation</option>
                    <option value="Other Dental Inquiries">Other Inquiries</option>
                  </select>
                </div>

                {/* First Time Patient Toggle */}
                <div className="flex items-center gap-3 p-3 rounded-xl bg-[#F4F7F5] border border-[#CBDBCD]">
                  <input
                    type="checkbox"
                    id="firstVisit"
                    checked={formData.isFirstVisit}
                    onChange={(e) => setFormData({ ...formData, isFirstVisit: e.target.checked })}
                    className="w-4 h-4 rounded text-[#4A6E57] focus:ring-[#4A6E57] cursor-pointer"
                  />
                  <label htmlFor="firstVisit" className="text-xs sm:text-sm text-[#272D2D] font-medium cursor-pointer">
                    This is my first time visiting Dr. Saba's clinic
                  </label>
                </div>

                {/* Message / Scheduling Preferences */}
                <div>
                  <label htmlFor="message" className="block text-xs font-semibold text-[#272D2D] mb-1.5">
                    Additional Message or Scheduling Notes
                  </label>
                  <textarea
                    id="message"
                    rows={3}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="Let us know if you have specific accessibility requests, dental anxieties, or preferred dates..."
                    className="w-full px-4 py-3 rounded-xl border border-[#CBDBCD] text-sm text-[#272D2D] placeholder-[#899797] focus:outline-none focus:ring-2 focus:ring-[#4A6E57]/30 focus:border-[#4A6E57] transition-all"
                  />
                </div>

                {/* Privacy & Scheduling Consent Checkbox */}
                <div className="space-y-1.5">
                  <div className="flex items-start gap-3">
                    <input
                      type="checkbox"
                      id="hasConsented"
                      checked={formData.hasConsented}
                      onChange={(e) => setFormData({ ...formData, hasConsented: e.target.checked })}
                      className="w-4 h-4 rounded text-[#4A6E57] focus:ring-[#4A6E57] mt-1 shrink-0 cursor-pointer"
                    />
                    <label htmlFor="hasConsented" className="text-xs text-[#566161] leading-relaxed cursor-pointer">
                      I consent to Dr. Saba’s clinic team contacting me via phone or email regarding this appointment request and understand that this submission does not confirm a booked appointment.
                    </label>
                  </div>
                  {errors.hasConsented && (
                    <p className="text-[11px] text-red-500 pl-7">{errors.hasConsented}</p>
                  )}
                </div>

                {/* Mandatory Notice Required by Prompt */}
                <div className="p-4 rounded-xl bg-[#F4F7F5] border border-[#CBDBCD] flex items-start gap-3 text-xs text-[#566161]">
                  <Lock className="w-4 h-4 text-[#4A6E57] shrink-0 mt-0.5" />
                  <p>
                    <strong className="text-[#272D2D]">Notice:</strong> Submitting this form does not confirm an appointment. The clinic will contact you to confirm availability. Please do not include private medical or dental information in this form.
                  </p>
                </div>

                {/* Submit CTA */}
                <button
                  type="submit"
                  disabled={isSubmitting}
                  id="submit-appointment-btn"
                  className="w-full flex items-center justify-center gap-2 py-4 rounded-xl bg-[#4A6E57] hover:bg-[#3B5745] disabled:opacity-75 text-white font-semibold text-base shadow-md hover:shadow-lg transition-all duration-200 cursor-pointer"
                >
                  {isSubmitting ? (
                    <span className="flex items-center gap-2">
                      <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></span>
                      Submitting Request...
                    </span>
                  ) : (
                    <>
                      <Calendar className="w-5 h-5" />
                      <span>Submit Appointment Request</span>
                    </>
                  )}
                </button>

              </form>

            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
