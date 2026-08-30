/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { TrustBar } from './components/TrustBar';
import { AboutSection } from './components/AboutSection';
import { ServicesSection } from './components/ServicesSection';
import { PatientExperience } from './components/PatientExperience';
import { InstagramSection } from './components/InstagramSection';
import { FeaturedVideoSection } from './components/FeaturedVideoSection';
import { TestimonialsSection } from './components/TestimonialsSection';
import { FaqSection } from './components/FaqSection';
import { AppointmentSection } from './components/AppointmentSection';
import { ContactLocation } from './components/ContactLocation';
import { Footer } from './components/Footer';
import { Modals } from './components/Modals';
import { CookieBanner } from './components/CookieBanner';
import { StickyMobileBooking } from './components/StickyMobileBooking';
import { ModalType, ServiceItem, InstagramReel, AppointmentFormData } from './types';

export default function App() {
  const [modal, setModal] = useState<ModalType>(null);
  const [activeSection, setActiveSection] = useState<string>('home');

  // Scroll to appointment section
  const handleScrollToBooking = () => {
    const el = document.getElementById('appointment');
    if (el) {
      const headerOffset = 80;
      const elementPosition = el.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  // Scroll to Instagram section
  const handleScrollToInstagram = () => {
    const el = document.getElementById('instagram');
    if (el) {
      const headerOffset = 80;
      const elementPosition = el.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  // Active section tracking via IntersectionObserver
  useEffect(() => {
    const sectionIds = [
      'home',
      'about',
      'services',
      'experience',
      'instagram',
      'testimonials',
      'faq',
      'appointment',
      'contact'
    ];

    const handleScroll = () => {
      const scrollPosition = window.scrollY + 200;
      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(id);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleSelectService = (service: ServiceItem) => {
    setModal({ type: 'service', service });
  };

  const handleSelectReel = (reel: InstagramReel) => {
    setModal({ type: 'reel', reel });
  };

  const handleLearnMoreAbout = () => {
    setModal({ type: 'about_more' });
  };

  const handleOpenLegal = (type: 'privacy_policy' | 'terms_of_use' | 'medical_disclaimer' | 'accessibility') => {
    setModal({ type });
  };

  const handleBookingSuccess = (data: AppointmentFormData, bookingId: string) => {
    setModal({ type: 'booking_success', data, bookingId });
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF9F6] text-[#272D2D] selection:bg-[#E5ECE7] selection:text-[#2D4537]">
      {/* Sticky Header */}
      <Header 
        onBookClick={handleScrollToBooking} 
        activeSection={activeSection} 
      />

      {/* Main Content Sections */}
      <main className="flex-1">
        <Hero 
          onBookClick={handleScrollToBooking} 
          onExploreTipsClick={handleScrollToInstagram} 
        />

        <TrustBar />

        <AboutSection 
          onLearnMoreClick={handleLearnMoreAbout} 
          onBookClick={handleScrollToBooking} 
        />

        <ServicesSection 
          onSelectService={handleSelectService} 
          onBookClick={handleScrollToBooking} 
        />

        <PatientExperience 
          onBookClick={handleScrollToBooking} 
        />

        <InstagramSection 
          onSelectReel={handleSelectReel} 
        />

        <FeaturedVideoSection />

        <TestimonialsSection />

        <FaqSection />

        <AppointmentSection 
          onSuccess={handleBookingSuccess} 
        />

        <ContactLocation />
      </main>

      {/* Footer */}
      <Footer 
        onOpenLegal={handleOpenLegal} 
        onBookClick={handleScrollToBooking} 
      />

      {/* Interactive Modals Dialog */}
      <Modals 
        modal={modal} 
        onClose={() => setModal(null)} 
        onBookFromModal={handleScrollToBooking} 
      />

      {/* Canadian Privacy Cookie Banner */}
      <CookieBanner 
        onOpenPrivacy={() => setModal({ type: 'privacy_policy' })} 
      />

      {/* Mobile Bottom Quick-Action Floating Bar */}
      <StickyMobileBooking 
        onBookClick={handleScrollToBooking} 
      />
    </div>
  );
}

