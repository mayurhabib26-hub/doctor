import React from 'react';
import { IMAGES } from '../data/dentalData';
import { 
  Ear, 
  MessageSquareQuote, 
  HeartHandshake, 
  Sparkles, 
  CheckCircle,
  Calendar
} from 'lucide-react';

interface PatientExperienceProps {
  onBookClick: () => void;
}

export const PatientExperience: React.FC<PatientExperienceProps> = ({ onBookClick }) => {
  const steps = [
    {
      number: '01',
      title: 'We Listen',
      short: 'Understand your concerns, goals, and dental history.',
      description: 'Before examining a single tooth, Dr. Saba takes time to understand your past experiences, any dental anxieties, sensitivities, and what you hope to achieve for your smile.',
      icon: Ear,
      color: 'bg-[#F4F7F5]',
    },
    {
      number: '02',
      title: 'We Explain',
      short: 'Clearly discuss the condition and available options without confusing language.',
      description: 'Using high-definition intraoral images and digital models, we walk you through your oral health status in clear, transparent language so you feel 100% informed and empowered in every decision.',
      icon: MessageSquareQuote,
      color: 'bg-[#EBF2EE]',
    },
    {
      number: '03',
      title: 'We Care',
      short: 'Deliver comfortable, respectful, and personalized dental treatment.',
      description: 'With a gentle hand, agreed-upon pause signals, and compassionate chairside pacing, your dental care is administered with maximum comfort and respect from start to finish.',
      icon: HeartHandshake,
      color: 'bg-[#E5ECE7]',
    },
  ];

  return (
    <section id="experience" className="py-16 sm:py-20 lg:py-24 bg-[#FAF9F6] border-t border-[#E5ECE7]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16 space-y-3">
          <span className="inline-block text-xs font-semibold uppercase tracking-wider text-[#4A6E57] bg-[#E5ECE7] px-3 py-1 rounded-full">
            Our Patient-Centred Philosophy
          </span>
          <h2 className="font-serif text-2xl sm:text-3xl lg:text-4xl text-[#272D2D] font-normal tracking-tight">
            Dental Care That Puts You First
          </h2>
          <p className="text-sm sm:text-base text-[#566161]">
            Experience a collaborative, anxiety-free approach designed to make your dental appointments feel supportive, respectful, and predictable.
          </p>
        </div>

        {/* 3 Step Process Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 mb-16">
          {steps.map((step) => {
            const IconComponent = step.icon;
            return (
              <div
                key={step.number}
                className="bg-white rounded-2xl p-6 sm:p-8 border border-[#E5ECE7] shadow-xs relative flex flex-col justify-between hover:border-[#CBDBCD] hover:shadow-md transition-all duration-200"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="font-serif text-2xl sm:text-3xl font-bold text-[#A7C2B0]">
                      {step.number}
                    </span>
                    <div className="w-12 h-12 rounded-xl bg-[#F4F7F5] border border-[#CBDBCD] flex items-center justify-center text-[#4A6E57]">
                      <IconComponent className="w-6 h-6" />
                    </div>
                  </div>

                  <div>
                    <h3 className="font-serif font-semibold text-xl text-[#272D2D]">
                      {step.title}
                    </h3>
                    <p className="text-xs sm:text-sm font-medium text-[#4A6E57] mt-1">
                      {step.short}
                    </p>
                    <p className="text-xs sm:text-sm text-[#566161] leading-relaxed mt-3">
                      {step.description}
                    </p>
                  </div>
                </div>

                <div className="pt-4 mt-6 border-t border-[#F0F4F1] flex items-center gap-2 text-xs text-[#4A5555]">
                  <CheckCircle className="w-4 h-4 text-[#4A6E57]" />
                  <span>Your pace, your comfort, your voice</span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Consultation Showcase Visual with interactive comfort elements */}
        <div className="bg-white rounded-3xl border border-[#CBDBCD] shadow-md overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-center">
          
          {/* Visual Side */}
          <div className="lg:col-span-6 h-72 sm:h-96 lg:h-full relative overflow-hidden bg-[#E5ECE7]">
            <img
              src={IMAGES.patientConsult}
              alt="Dr. Saba in consultation with patient discussing dental care options"
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-gradient-to-tr from-[#272D2D]/60 via-transparent to-transparent pointer-events-none" />
            
            <div className="absolute bottom-4 left-4 right-4 p-3.5 rounded-xl bg-white/90 backdrop-blur-md border border-white/50 text-xs text-[#272D2D]">
              <span className="font-semibold block font-serif">Compassionate Chairside Communication</span>
              <span className="text-[#566161]">Dr. Saba explaining a gentle, step-by-step care plan</span>
            </div>
          </div>

          {/* Context Side */}
          <div className="lg:col-span-6 p-6 sm:p-10 lg:p-12 space-y-6">
            <div className="space-y-2">
              <span className="text-xs font-semibold uppercase tracking-wider text-[#4A6E57]">
                A Modern Clinic Experience
              </span>
              <h3 className="font-serif text-xl sm:text-2xl lg:text-3xl text-[#272D2D] font-normal">
                No Judgment. No Rushing. Just Genuine Care.
              </h3>
            </div>

            <p className="text-sm sm:text-base text-[#566161] leading-relaxed">
              Whether it has been 6 months or 6 years since your last dental visit, our team greets you with kindness. We pride ourselves on creating an unhurried, reassuring environment where your comfort is always the priority.
            </p>

            <div className="space-y-3 pt-2">
              <div className="flex items-start gap-3 text-sm text-[#272D2D]">
                <div className="w-5 h-5 rounded-full bg-[#E5ECE7] text-[#4A6E57] flex items-center justify-center shrink-0 mt-0.5">
                  <CheckCircle className="w-3.5 h-3.5" />
                </div>
                <span>Pre-appointment anxiety questionnaires to customize your experience</span>
              </div>
              <div className="flex items-start gap-3 text-sm text-[#272D2D]">
                <div className="w-5 h-5 rounded-full bg-[#E5ECE7] text-[#4A6E57] flex items-center justify-center shrink-0 mt-0.5">
                  <CheckCircle className="w-3.5 h-3.5" />
                </div>
                <span>Comfort amenities including noise-canceling headphones & blankets</span>
              </div>
              <div className="flex items-start gap-3 text-sm text-[#272D2D]">
                <div className="w-5 h-5 rounded-full bg-[#E5ECE7] text-[#4A6E57] flex items-center justify-center shrink-0 mt-0.5">
                  <CheckCircle className="w-3.5 h-3.5" />
                </div>
                <span>Clear financial transparency and insurance coordination support</span>
              </div>
            </div>

            <div className="pt-4">
              <button
                onClick={onBookClick}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#4A6E57] hover:bg-[#3B5745] text-white text-sm font-semibold shadow-xs transition-colors cursor-pointer"
              >
                <Calendar className="w-4 h-4" />
                <span>Schedule Your Visit Today</span>
              </button>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
