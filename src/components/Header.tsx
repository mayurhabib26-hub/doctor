import React, { useState, useEffect } from 'react';
import { CLINIC_INFO } from '../data/dentalData';
import { 
  Phone, 
  Calendar, 
  Menu, 
  X, 
  Instagram, 
  Heart, 
  Sparkles,
  MapPin
} from 'lucide-react';

interface HeaderProps {
  onBookClick: () => void;
  activeSection: string;
}

export const Header: React.FC<HeaderProps> = ({ onBookClick, activeSection }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { label: 'Home', href: '#home' },
    { label: 'About', href: '#about' },
    { label: 'Dental Services', href: '#services' },
    { label: 'Patient Experience', href: '#experience' },
    { label: 'Instagram', href: '#instagram' },
    { label: 'Testimonials', href: '#testimonials' },
    { label: 'FAQ', href: '#faq' },
    { label: 'Contact', href: '#contact' },
  ];

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    const targetElement = document.querySelector(href);
    if (targetElement) {
      const headerOffset = 80;
      const elementPosition = targetElement.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <header className="sticky top-0 z-40 w-full transition-all duration-300">
      {/* Top Welcome Announcement Bar */}
      <div className="bg-[#2D4537] text-[#E8F0EB] text-xs py-1.5 px-4">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <span className="inline-block w-2 h-2 rounded-full bg-[#75B896] animate-pulse"></span>
            <span className="font-medium">Welcoming New Patients & Families in Timmins, Ontario</span>
          </div>
          <div className="hidden md:flex items-center gap-4 text-[#C2D8CB]">
            <a 
              href="tel:+17055550198" 
              className="flex items-center gap-1.5 hover:text-white transition-colors"
            >
              <Phone className="w-3.5 h-3.5" />
              <span>Call: {CLINIC_INFO.phonePlaceholder}</span>
            </a>
            <span className="text-white/30">•</span>
            <span className="flex items-center gap-1">
              <MapPin className="w-3.5 h-3.5" />
              <span>{CLINIC_INFO.locationCity}, {CLINIC_INFO.province}</span>
            </span>
          </div>
        </div>
      </div>

      {/* Main Navigation Bar */}
      <nav 
        className={`w-full transition-all duration-300 ${
          isScrolled 
            ? 'bg-[#FAF9F6]/95 backdrop-blur-md shadow-sm border-b border-[#E5ECE7] py-3' 
            : 'bg-[#FAF9F6] border-b border-[#E5ECE7]/60 py-4'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          
          {/* Logo & Brand Identity */}
          <a 
            href="#home" 
            onClick={(e) => handleNavClick(e, '#home')}
            className="flex items-center gap-3 group"
            id="brand-logo"
          >
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#4A6E57] to-[#314639] flex items-center justify-center text-white font-serif font-bold text-lg shadow-sm group-hover:scale-105 transition-transform duration-200">
              <span className="tracking-tight">DS</span>
            </div>
            <div className="flex flex-col">
              <div className="flex items-center gap-1.5">
                <span className="font-serif font-semibold text-lg sm:text-xl text-[#272D2D] tracking-tight group-hover:text-[#4A6E57] transition-colors">
                  Dr. Saba Ebrahimpour
                </span>
                <span className="text-[11px] font-semibold text-[#4A6E57] bg-[#E5ECE7] px-1.5 py-0.5 rounded text-center">
                  DDS
                </span>
              </div>
              <span className="text-xs text-[#566161] font-medium tracking-wide">
                General Dentist & Dental Educator
              </span>
            </div>
          </a>

          {/* Desktop Navigation Links */}
          <div className="hidden xl:flex items-center space-x-1 lg:space-x-2">
            {navLinks.map((link) => {
              const sectionId = link.href.replace('#', '');
              const isActive = activeSection === sectionId;
              return (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => handleNavClick(e, link.href)}
                  className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-all duration-150 ${
                    isActive
                      ? 'text-[#2D4537] bg-[#E5ECE7] font-semibold'
                      : 'text-[#566161] hover:text-[#272D2D] hover:bg-[#F0F4F1]'
                  }`}
                >
                  {link.label}
                </a>
              );
            })}
          </div>

          {/* Action CTAs */}
          <div className="hidden sm:flex items-center gap-3">
            <a
              href={CLINIC_INFO.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 rounded-xl text-[#566161] hover:text-[#4A6E57] hover:bg-[#E5ECE7] transition-colors"
              title="Follow Dr. Saba on Instagram"
              aria-label="Instagram Profile"
            >
              <Instagram className="w-5 h-5" />
            </a>

            <button
              onClick={onBookClick}
              id="header-book-btn"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#4A6E57] hover:bg-[#3B5745] text-white text-sm font-medium shadow-sm hover:shadow transition-all duration-200 active:scale-98 cursor-pointer"
            >
              <Calendar className="w-4 h-4" />
              <span>Book Appointment</span>
            </button>
          </div>

          {/* Mobile Menu Button */}
          <div className="flex items-center gap-2 xl:hidden">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-xl text-[#272D2D] hover:bg-[#E5ECE7] transition-colors focus:outline-none"
              aria-label="Toggle navigation menu"
              id="mobile-menu-toggle"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

        </div>
      </nav>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="xl:hidden fixed inset-x-0 top-[108px] bg-[#FAF9F6] border-b border-[#E5ECE7] shadow-xl transition-all duration-200 z-50">
          <div className="px-5 py-6 space-y-3 max-h-[80vh] overflow-y-auto">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => handleNavClick(e, link.href)}
                className="block px-4 py-2.5 rounded-xl text-base font-medium text-[#272D2D] hover:bg-[#E5ECE7] hover:text-[#2D4537] transition-colors"
              >
                {link.label}
              </a>
            ))}
            
            <div className="pt-4 border-t border-[#E5ECE7] space-y-3">
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onBookClick();
                }}
                className="w-full flex items-center justify-center gap-2 py-3 rounded-xl bg-[#4A6E57] text-white font-medium shadow-sm hover:bg-[#3B5745] transition-colors"
              >
                <Calendar className="w-4 h-4" />
                <span>Book an Appointment</span>
              </button>

              <a
                href={CLINIC_INFO.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl border border-[#CBDBCD] text-[#4A6E57] font-medium hover:bg-[#E5ECE7] transition-colors"
              >
                <Instagram className="w-4 h-4" />
                <span>Visit Instagram @drsaba.dentistry</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};
