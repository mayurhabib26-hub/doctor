import React, { useState } from 'react';
import { TESTIMONIALS_LIST } from '../data/dentalData';
import { Testimonial } from '../types';
import { 
  Star, 
  Quote, 
  ChevronLeft, 
  ChevronRight, 
  ShieldCheck, 
  Instagram, 
  MapPin,
  Lock
} from 'lucide-react';

export const TestimonialsSection: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [filter, setFilter] = useState<'All' | 'Patients' | 'Viewers'>('All');

  const filteredReviews = TESTIMONIALS_LIST.filter(item => {
    if (filter === 'Patients') return item.role === 'Patient';
    if (filter === 'Viewers') return item.role !== 'Patient';
    return true;
  });

  const nextReview = () => {
    setCurrentIndex((prev) => (prev + 1) % filteredReviews.length);
  };

  const prevReview = () => {
    setCurrentIndex((prev) => (prev - 1 + filteredReviews.length) % filteredReviews.length);
  };

  const activeReview = filteredReviews[currentIndex] || filteredReviews[0];

  return (
    <section id="testimonials" className="py-16 sm:py-20 lg:py-24 bg-[#F4F7F5]/50 border-t border-[#E5ECE7]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 sm:mb-16 gap-6">
          <div className="max-w-2xl space-y-3">
            <span className="inline-block text-xs font-semibold uppercase tracking-wider text-[#4A6E57] bg-[#E5ECE7] px-3 py-1 rounded-full">
              Community & Patient Feedback
            </span>
            <h2 className="font-serif text-2xl sm:text-3xl lg:text-4xl text-[#272D2D] font-normal tracking-tight">
              Kind Words from Patients and Viewers
            </h2>
            <p className="text-sm sm:text-base text-[#566161]">
              Read genuine reflections from patients treated in the clinic and viewers who follow Dr. Saba’s educational platform.
            </p>
          </div>

          {/* Filter Pills */}
          <div className="flex items-center gap-2">
            {(['All', 'Patients', 'Viewers'] as const).map((tab) => (
              <button
                key={tab}
                onClick={() => {
                  setFilter(tab);
                  setCurrentIndex(0);
                }}
                className={`px-3.5 py-1.5 rounded-lg text-xs sm:text-sm font-medium transition-colors cursor-pointer ${
                  filter === tab
                    ? 'bg-[#4A6E57] text-white shadow-2xs font-semibold'
                    : 'bg-white text-[#566161] hover:bg-[#E5ECE7] border border-[#CBDBCD]'
                }`}
              >
                {tab === 'All' ? 'All Feedback' : tab === 'Patients' ? 'Clinic Patients' : 'Online Community'}
              </button>
            ))}
          </div>
        </div>

        {/* Carousel / Feature Card */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Main Focused Testimonial Spotlight (8 cols) */}
          <div className="lg:col-span-8 bg-white rounded-3xl p-8 sm:p-10 border border-[#E5ECE7] shadow-md flex flex-col justify-between relative">
            <Quote className="w-12 h-12 text-[#E5ECE7] absolute top-6 right-8 pointer-events-none" />

            <div className="space-y-6">
              {/* Star Rating */}
              <div className="flex items-center gap-1.5">
                {[...Array(activeReview.rating)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-[#EAB308] text-[#EAB308]" />
                ))}
                <span className="text-xs font-semibold text-[#566161] ml-2">
                  5.0 Rating • {activeReview.source}
                </span>
              </div>

              {/* Testimonial Quote */}
              <blockquote className="text-base sm:text-xl text-[#272D2D] font-normal leading-relaxed italic">
                “{activeReview.content}”
              </blockquote>
            </div>

            {/* Author Information & Navigation */}
            <div className="pt-8 mt-6 border-t border-[#F0F4F1] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <div className="w-11 h-11 rounded-full bg-[#E5ECE7] border border-[#CBDBCD] flex items-center justify-center font-serif font-bold text-[#2D4537] text-sm">
                  {activeReview.author.substring(0, 2)}
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-serif font-semibold text-base text-[#272D2D]">
                      {activeReview.author}
                    </span>
                    {activeReview.isInitialOnly && (
                      <span className="text-[10px] text-[#7A8888] bg-[#F4F7F5] px-1.5 py-0.5 rounded">
                        Initials for privacy
                      </span>
                    )}
                  </div>
                  <div className="flex items-center gap-2 text-xs text-[#566161]">
                    <span>{activeReview.role}</span>
                    <span>•</span>
                    <span>{activeReview.location}</span>
                  </div>
                </div>
              </div>

              {/* Carousel Next / Prev Controls */}
              <div className="flex items-center gap-2 self-end sm:self-auto">
                <button
                  onClick={prevReview}
                  className="w-10 h-10 rounded-xl border border-[#CBDBCD] hover:bg-[#F4F7F5] text-[#272D2D] flex items-center justify-center transition-colors cursor-pointer"
                  aria-label="Previous testimonial"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <span className="text-xs font-medium text-[#566161] px-2">
                  {currentIndex + 1} of {filteredReviews.length}
                </span>
                <button
                  onClick={nextReview}
                  className="w-10 h-10 rounded-xl border border-[#CBDBCD] hover:bg-[#F4F7F5] text-[#272D2D] flex items-center justify-center transition-colors cursor-pointer"
                  aria-label="Next testimonial"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>
            </div>

          </div>

          {/* Side Review Guidelines & Transparency Note (4 cols) */}
          <div className="lg:col-span-4 bg-gradient-to-br from-white to-[#F4F7F5] rounded-3xl p-6 sm:p-8 border border-[#CBDBCD] shadow-xs flex flex-col justify-between space-y-6">
            <div className="space-y-4">
              <div className="flex items-center gap-2 text-[#3B5745]">
                <Lock className="w-5 h-5" />
                <h3 className="font-serif font-semibold text-base sm:text-lg text-[#272D2D]">
                  Patient Privacy & Ethics Notice
                </h3>
              </div>
              <p className="text-xs sm:text-sm text-[#566161] leading-relaxed">
                In compliance with Canadian healthcare privacy standards (PIPEDA & PHIPA), patient feedback is displayed with consent. Patient names may be represented as initials to protect personal healthcare privacy.
              </p>
              <div className="p-3.5 rounded-xl bg-white border border-[#E5ECE7] space-y-1.5 text-xs text-[#4A5555]">
                <div className="flex items-center gap-1.5 text-[#2D4537] font-semibold">
                  <ShieldCheck className="w-4 h-4 text-[#4A6E57]" />
                  <span>Ethical Clinical Standards</span>
                </div>
                <p>
                  Testimonials represent individual patient experiences and do not constitute a guarantee of identical treatment results.
                </p>
              </div>
            </div>

            <div className="pt-4 border-t border-[#CBDBCD]/60 text-xs text-[#566161]">
              <span>Verified Google Reviews & Instagram Educational Mentions</span>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
