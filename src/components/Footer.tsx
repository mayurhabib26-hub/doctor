import React from 'react';
import { CLINIC_INFO } from '../data/dentalData';
import { 
  Instagram, 
  Youtube, 
  Linkedin, 
  Phone, 
  Mail, 
  MapPin, 
  ShieldCheck, 
  ArrowUp,
  Heart
} from 'lucide-react';

interface FooterProps {
  onOpenLegal: (type: 'privacy_policy' | 'terms_of_use' | 'medical_disclaimer' | 'accessibility') => void;
  onBookClick: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenLegal, onBookClick }) => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const navLinks = [
    { label: 'Home', href: '#home' },
    { label: 'About Dr. Saba', href: '#about' },
    { label: 'Dental Services', href: '#services' },
    { label: 'Patient Experience', href: '#experience' },
    { label: 'Instagram Education', href: '#instagram' },
    { label: 'Patient Testimonials', href: '#testimonials' },
    { label: 'FAQ', href: '#faq' },
    { label: 'Contact & Location', href: '#contact' },
  ];

  return (
    <footer className="bg-[#212B26] text-[#E2ECE5] border-t border-[#314639]">
      {/* Top Banner */}
      <div className="border-b border-[#314639] py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-6 text-center md:text-left">
          <div>
            <span className="text-xs uppercase font-semibold tracking-wider text-[#A7C2B0]">
              Patient-Centred Dental Care
            </span>
            <h3 className="font-serif text-xl sm:text-2xl text-white font-normal mt-0.5">
              Compassionate Dentistry for the Whole Family
            </h3>
          </div>
          <button
            onClick={onBookClick}
            className="px-6 py-3 rounded-xl bg-[#4A6E57] hover:bg-[#5F886F] text-white font-semibold text-sm shadow-md transition-colors cursor-pointer"
          >
            Request Appointment in Timmins
          </button>
        </div>
      </div>

      {/* Main Footer Body */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8">
          
          {/* Col 1: Brand & Bio (4 cols) */}
          <div className="lg:col-span-4 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-[#4A6E57] flex items-center justify-center text-white font-serif font-bold text-lg shadow-sm">
                <span>DS</span>
              </div>
              <div>
                <span className="font-serif font-semibold text-lg text-white block">
                  Dr. Saba Ebrahimpour
                </span>
                <span className="text-xs text-[#A7C2B0] font-medium">
                  DDS • General Dentist & Dental Educator
                </span>
              </div>
            </div>

            <p className="text-xs sm:text-sm text-[#B4C8BD] leading-relaxed">
              Providing modern, compassionate dental care in Timmins, Ontario, while creating engaging online educational content to help patients understand oral health and guide dental professionals with chairside empathy.
            </p>

            <div className="flex items-center gap-3 pt-2">
              <a
                href={CLINIC_INFO.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-lg bg-[#2D3C34] hover:bg-[#4A6E57] text-[#E2ECE5] flex items-center justify-center transition-colors"
                aria-label="Instagram Profile"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href={CLINIC_INFO.youtubeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-lg bg-[#2D3C34] hover:bg-[#4A6E57] text-[#E2ECE5] flex items-center justify-center transition-colors"
                aria-label="YouTube Channel"
              >
                <Youtube className="w-4 h-4" />
              </a>
              <a
                href={CLINIC_INFO.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-lg bg-[#2D3C34] hover:bg-[#4A6E57] text-[#E2ECE5] flex items-center justify-center transition-colors"
                aria-label="LinkedIn Profile"
              >
                <Linkedin className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Col 2: Navigation Links (3 cols) */}
          <div className="lg:col-span-3 space-y-4">
            <h4 className="font-serif font-semibold text-sm uppercase tracking-wider text-white">
              Quick Navigation
            </h4>
            <ul className="space-y-2 text-xs sm:text-sm text-[#B4C8BD]">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a 
                    href={link.href} 
                    className="hover:text-white hover:underline underline-offset-4 transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3: Contact & Hours (3 cols) */}
          <div className="lg:col-span-3 space-y-4">
            <h4 className="font-serif font-semibold text-sm uppercase tracking-wider text-white">
              Clinic Contact
            </h4>
            <div className="space-y-2.5 text-xs sm:text-sm text-[#B4C8BD]">
              <p className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-[#A7C2B0] shrink-0 mt-0.5" />
                <span>{CLINIC_INFO.fullAddressPlaceholder}</span>
              </p>
              <p className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-[#A7C2B0] shrink-0" />
                <a href="tel:+17055550198" className="hover:text-white font-mono">
                  {CLINIC_INFO.phonePlaceholder}
                </a>
              </p>
              <p className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-[#A7C2B0] shrink-0" />
                <a href={`mailto:${CLINIC_INFO.emailPlaceholder}`} className="hover:text-white">
                  {CLINIC_INFO.emailPlaceholder}
                </a>
              </p>
              <div className="pt-2 text-[11px] text-[#8EA698] space-y-1">
                <p className="font-medium text-[#A7C2B0]">Hours of Operation:</p>
                <p>Mon – Thu: 8:30 AM – 5:00 PM</p>
                <p>Fri: 8:30 AM – 3:30 PM | Sat: By Appt</p>
              </div>
            </div>
          </div>

          {/* Col 4: Canadian Medical Notice & Policies (2 cols) */}
          <div className="lg:col-span-2 space-y-4">
            <h4 className="font-serif font-semibold text-sm uppercase tracking-wider text-white">
              Policies & Legal
            </h4>
            <ul className="space-y-2 text-xs text-[#B4C8BD]">
              <li>
                <button
                  onClick={() => onOpenLegal('privacy_policy')}
                  className="hover:text-white transition-colors cursor-pointer text-left"
                >
                  Privacy Policy (PIPEDA/PHIPA)
                </button>
              </li>
              <li>
                <button
                  onClick={() => onOpenLegal('terms_of_use')}
                  className="hover:text-white transition-colors cursor-pointer text-left"
                >
                  Terms of Use
                </button>
              </li>
              <li>
                <button
                  onClick={() => onOpenLegal('medical_disclaimer')}
                  className="hover:text-white transition-colors cursor-pointer text-left"
                >
                  Medical & Dental Disclaimer
                </button>
              </li>
              <li>
                <button
                  onClick={() => onOpenLegal('accessibility')}
                  className="hover:text-white transition-colors cursor-pointer text-left"
                >
                  Accessibility Statement
                </button>
              </li>
            </ul>

            <div className="pt-3">
              <button
                onClick={scrollToTop}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#2D3C34] hover:bg-[#3B5745] text-white text-xs font-medium transition-colors cursor-pointer"
              >
                <ArrowUp className="w-3.5 h-3.5" />
                <span>Back to Top</span>
              </button>
            </div>
          </div>

        </div>

        {/* Medical & Legal Disclaimer Banner Required by Canadian Guidelines */}
        <div className="mt-12 pt-8 border-t border-[#314639] space-y-4 text-xs text-[#8EA698] leading-relaxed">
          <p>
            <strong className="text-[#B4C8BD]">Canadian Healthcare & Educational Disclaimer:</strong> All content, videos, text, and advice published on this website and Dr. Saba’s social channels are provided for educational and informational purposes only. They do not constitute formal medical or dental diagnosis, prognosis, or customized treatment advice. Always seek the advice of a qualified dental professional in Ontario or your local jurisdiction regarding any medical condition or dental health questions.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-[#789082]">
            <p>© {new Date().getFullYear()} Dr. Saba Ebrahimpour, DDS. All rights reserved. Timmins, Ontario, Canada.</p>
            <p className="flex items-center gap-1">
              <span>Crafted for patient comfort & dental clarity</span>
            </p>
          </div>
        </div>

      </div>
    </footer>
  );
};
