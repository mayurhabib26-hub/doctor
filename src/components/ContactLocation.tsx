import React from 'react';
import { CLINIC_INFO } from '../data/dentalData';
import { 
  MapPin, 
  Phone, 
  Mail, 
  Clock, 
  Car, 
  Bus, 
  Accessibility, 
  Instagram, 
  Youtube, 
  Linkedin, 
  ExternalLink,
  Navigation,
  CheckCircle2
} from 'lucide-react';

export const ContactLocation: React.FC = () => {
  return (
    <section id="contact" className="py-16 sm:py-20 lg:py-24 bg-[#FAF9F6] border-t border-[#E5ECE7]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16 space-y-3">
          <span className="inline-block text-xs font-semibold uppercase tracking-wider text-[#4A6E57] bg-[#E5ECE7] px-3 py-1 rounded-full">
            Visit & Contact
          </span>
          <h2 className="font-serif text-2xl sm:text-3xl lg:text-4xl text-[#272D2D] font-normal tracking-tight">
            Clinic Location & Getting Here
          </h2>
          <p className="text-sm sm:text-base text-[#566161]">
            Conveniently situated in Timmins, Ontario, with dedicated patient parking and full accessibility accommodations.
          </p>
        </div>

        {/* 2-Column Location & Map Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Left Column: Interactive Map & Transit Guide (7 cols) */}
          <div className="lg:col-span-7 flex flex-col space-y-6">
            
            {/* Map Frame Card */}
            <div className="bg-white rounded-3xl overflow-hidden border border-[#CBDBCD] shadow-md relative flex-1 min-h-[340px] flex flex-col">
              
              {/* Map Canvas Visual (Stylized clean SVG/Interactive Map of Timmins) */}
              <div className="relative w-full h-72 sm:h-80 bg-[#E8EFEA] overflow-hidden flex items-center justify-center">
                
                {/* Visual Map Grid & Topography lines */}
                <svg className="w-full h-full opacity-40 absolute inset-0" xmlns="http://www.w3.org/2000/svg">
                  <defs>
                    <pattern id="grid-pattern" width="40" height="40" patternUnits="userSpaceOnUse">
                      <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#5F886F" strokeWidth="0.8" />
                    </pattern>
                  </defs>
                  <rect width="100%" height="100%" fill="url(#grid-pattern)" />
                  {/* Stylized road network */}
                  <path d="M 0 120 Q 200 140 400 110 T 800 160" fill="none" stroke="#CBDBCD" strokeWidth="8" />
                  <path d="M 180 0 L 220 400" fill="none" stroke="#CBDBCD" strokeWidth="6" />
                  <path d="M 320 0 L 300 400" fill="none" stroke="#CBDBCD" strokeWidth="5" />
                  <path d="M 0 260 Q 300 240 800 280" fill="none" stroke="#CBDBCD" strokeWidth="6" />
                </svg>

                {/* Animated Clinic Pin Location */}
                <div className="relative z-10 flex flex-col items-center animate-bounce">
                  <div className="px-3.5 py-1.5 rounded-full bg-[#2D4537] text-white text-xs font-semibold shadow-lg flex items-center gap-1.5 border border-white">
                    <span className="w-2 h-2 rounded-full bg-[#75B896]"></span>
                    <span>Dr. Saba Dental Care</span>
                  </div>
                  <div className="w-8 h-8 rounded-full bg-[#4A6E57] text-white flex items-center justify-center shadow-lg border-2 border-white mt-1">
                    <MapPin className="w-4 h-4" />
                  </div>
                  <div className="w-3 h-1 bg-black/30 rounded-full blur-[1px] mt-0.5"></div>
                </div>

                {/* Map Floating Actions */}
                <div className="absolute top-3 left-3 bg-white/95 backdrop-blur-md rounded-xl p-2.5 shadow-sm border border-[#CBDBCD] text-xs text-[#272D2D]">
                  <span className="font-semibold block">Timmins, Ontario</span>
                  <span className="text-[#6B7979] text-[11px]">Downtown Professional Centre</span>
                </div>

                <div className="absolute bottom-3 right-3">
                  <a
                    href="https://maps.google.com/?q=Timmins+Ontario"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white/95 backdrop-blur-md text-xs font-semibold text-[#3B5745] hover:bg-white shadow-sm border border-[#CBDBCD] transition-colors"
                  >
                    <Navigation className="w-3.5 h-3.5" />
                    <span>Open in Google Maps</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
              </div>

              {/* Transit & Parking Badges */}
              <div className="p-6 bg-white space-y-4">
                <h4 className="font-serif font-semibold text-base text-[#272D2D]">
                  Parking & Accessibility Information
                </h4>
                
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div className="p-3 rounded-xl bg-[#F4F7F5] border border-[#CBDBCD] flex items-start gap-2.5">
                    <Car className="w-4 h-4 text-[#4A6E57] shrink-0 mt-0.5" />
                    <div>
                      <span className="text-xs font-semibold text-[#272D2D] block">Free Parking</span>
                      <span className="text-[11px] text-[#566161]">Dedicated rear lot for patients</span>
                    </div>
                  </div>

                  <div className="p-3 rounded-xl bg-[#F4F7F5] border border-[#CBDBCD] flex items-start gap-2.5">
                    <Bus className="w-4 h-4 text-[#4A6E57] shrink-0 mt-0.5" />
                    <div>
                      <span className="text-xs font-semibold text-[#272D2D] block">Transit Stop</span>
                      <span className="text-[11px] text-[#566161]">Directly opposite building</span>
                    </div>
                  </div>

                  <div className="p-3 rounded-xl bg-[#F4F7F5] border border-[#CBDBCD] flex items-start gap-2.5">
                    <Accessibility className="w-4 h-4 text-[#4A6E57] shrink-0 mt-0.5" />
                    <div>
                      <span className="text-xs font-semibold text-[#272D2D] block">Full Access</span>
                      <span className="text-[11px] text-[#566161]">Ramp & elevator to 2nd floor</span>
                    </div>
                  </div>
                </div>
              </div>

            </div>

          </div>

          {/* Right Column: Contact Details & Social Hub (5 cols) */}
          <div className="lg:col-span-5 flex flex-col justify-between space-y-6">
            
            {/* Contact Details Card */}
            <div className="bg-white rounded-3xl p-6 sm:p-8 border border-[#CBDBCD] shadow-md space-y-6 flex-1">
              <h3 className="font-serif font-semibold text-xl text-[#272D2D]">
                Get in Touch
              </h3>

              <div className="space-y-4 text-xs sm:text-sm">
                
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-xl bg-[#F4F7F5] border border-[#CBDBCD] flex items-center justify-center shrink-0 text-[#4A6E57]">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-xs font-semibold uppercase tracking-wider text-[#566161] block">
                      Clinic Address
                    </span>
                    <p className="text-sm font-medium text-[#272D2D] mt-0.5">
                      {CLINIC_INFO.fullAddressPlaceholder}
                    </p>
                    <p className="text-xs text-[#6B7979]">Timmins, ON, Canada</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-xl bg-[#F4F7F5] border border-[#CBDBCD] flex items-center justify-center shrink-0 text-[#4A6E57]">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-xs font-semibold uppercase tracking-wider text-[#566161] block">
                      Telephone
                    </span>
                    <a 
                      href="tel:+17055550198" 
                      className="text-sm font-semibold text-[#4A6E57] hover:underline mt-0.5 block font-mono"
                    >
                      {CLINIC_INFO.phonePlaceholder}
                    </a>
                    <p className="text-xs text-[#6B7979]">Direct reception & scheduling line</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-xl bg-[#F4F7F5] border border-[#CBDBCD] flex items-center justify-center shrink-0 text-[#4A6E57]">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-xs font-semibold uppercase tracking-wider text-[#566161] block">
                      Professional Email
                    </span>
                    <a 
                      href={`mailto:${CLINIC_INFO.emailPlaceholder}`} 
                      className="text-sm font-semibold text-[#4A6E57] hover:underline mt-0.5 block"
                    >
                      {CLINIC_INFO.emailPlaceholder}
                    </a>
                    <p className="text-xs text-[#6B7979]">Inquiries and records transfers</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-xl bg-[#F4F7F5] border border-[#CBDBCD] flex items-center justify-center shrink-0 text-[#4A6E57]">
                    <Clock className="w-5 h-5" />
                  </div>
                  <div className="w-full">
                    <span className="text-xs font-semibold uppercase tracking-wider text-[#566161] block mb-1">
                      Regular Office Hours
                    </span>
                    <div className="space-y-1 text-xs text-[#566161]">
                      {CLINIC_INFO.hours.map((h, i) => (
                        <div key={i} className="flex justify-between py-0.5 border-b border-[#F4F7F5] last:border-0">
                          <span className="font-medium text-[#272D2D]">{h.days}:</span>
                          <span>{h.time}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

              </div>

              {/* Social Channels Hub */}
              <div className="pt-6 border-t border-[#E5ECE7] space-y-3">
                <span className="text-xs font-semibold uppercase tracking-wider text-[#566161] block">
                  Connect on Social & Educational Channels
                </span>
                
                <div className="flex items-center gap-3">
                  <a
                    href={CLINIC_INFO.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-10 h-10 rounded-xl bg-gradient-to-tr from-[#FD1D1D] to-[#833AB4] text-white flex items-center justify-center hover:scale-105 transition-transform"
                    aria-label="Instagram Profile"
                  >
                    <Instagram className="w-5 h-5" />
                  </a>

                  <a
                    href={CLINIC_INFO.youtubeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-10 h-10 rounded-xl bg-[#FF0000] text-white flex items-center justify-center hover:scale-105 transition-transform"
                    aria-label="YouTube Channel"
                  >
                    <Youtube className="w-5 h-5" />
                  </a>

                  <a
                    href={CLINIC_INFO.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-10 h-10 rounded-xl bg-[#0A66C2] text-white flex items-center justify-center hover:scale-105 transition-transform"
                    aria-label="LinkedIn Profile"
                  >
                    <Linkedin className="w-5 h-5" />
                  </a>

                  <div className="ml-2 text-xs text-[#566161]">
                    <span className="font-semibold block text-[#272D2D]">@drsaba.dentistry</span>
                    <span>Daily educational clips</span>
                  </div>
                </div>
              </div>

            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
