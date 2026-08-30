import React from 'react';
import { IMAGES, CLINIC_INFO } from '../data/dentalData';
import { useDoctorPhoto } from '../context/DoctorPhotoContext';
import { 
  GraduationCap, 
  Languages, 
  Building2, 
  Heart, 
  ShieldCheck, 
  ArrowRight,
  SmilePlus,
  Compass,
  Check
} from 'lucide-react';

interface AboutSectionProps {
  onLearnMoreClick: () => void;
  onBookClick: () => void;
}

export const AboutSection: React.FC<AboutSectionProps> = ({ onLearnMoreClick, onBookClick }) => {
  const { doctorPhoto } = useDoctorPhoto();
  return (
    <section id="about" className="py-16 sm:py-20 lg:py-24 bg-[#FAF9F6] border-t border-[#E5ECE7]/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16 space-y-3">
          <span className="inline-block text-xs font-semibold uppercase tracking-wider text-[#4A6E57] bg-[#E5ECE7] px-3 py-1 rounded-full">
            About Dr. Saba Ebrahimpour
          </span>
          <h2 className="font-serif text-2xl sm:text-3xl lg:text-4xl text-[#272D2D] font-normal tracking-tight">
            Dentistry Rooted in Empathy, Clarity & Lifelong Education
          </h2>
          <p className="text-sm sm:text-base text-[#566161]">
            Dedicated to gentle clinical care in Ontario and sharing dental knowledge with patients worldwide.
          </p>
        </div>

        {/* Main Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: Image with layered clinic context */}
          <div className="lg:col-span-5 relative">
            <div className="relative rounded-2xl overflow-hidden border border-[#CBDBCD] shadow-md bg-white p-2 sm:p-3">
              <div className="rounded-xl overflow-hidden aspect-[4/5] relative">
                <img
                  src={doctorPhoto}
                  alt="Dr. Saba Ebrahimpour, DDS in her Ontario dental office"
                  className="w-full h-full object-cover object-top"
                  referrerPolicy="no-referrer"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#272D2D]/70 via-transparent to-transparent pointer-events-none" />
                
                {/* Overlay Quote Badge */}
                <div className="absolute bottom-4 left-4 right-4 p-4 rounded-xl bg-white/95 backdrop-blur-md border border-white/60 shadow-sm text-left space-y-1">
                  <div className="flex items-center gap-1.5 text-[#3B5745]">
                    <Heart className="w-4 h-4 fill-[#3B5745]" />
                    <span className="text-xs font-bold uppercase tracking-wider">Core Clinical Philosophy</span>
                  </div>
                  <p className="text-xs text-[#272D2D] italic font-serif">
                    “Listening to a patient’s story is the most important diagnostic step we take.”
                  </p>
                </div>
              </div>
            </div>

            {/* Subtle Canadian Locality Tag */}
            <div className="mt-4 flex items-center justify-between px-2 text-xs text-[#566161]">
              <span className="flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-[#5F886F]" />
                Practicing in Timmins, Ontario
              </span>
              <span>Accepting New Inquiries</span>
            </div>
          </div>

          {/* Right Column: Bio, Credentials & Nervous Patient Care */}
          <div className="lg:col-span-7 space-y-6">
            
            {/* Primary Suggested Bio Quote Block */}
            <div className="bg-white rounded-2xl p-6 sm:p-8 border border-[#E5ECE7] shadow-xs space-y-4">
              <p className="text-base sm:text-lg text-[#272D2D] leading-relaxed font-normal">
                “Dr. Saba believes excellent dentistry is about more than treating teeth—it is about listening carefully, communicating clearly, and making every patient feel respected and comfortable. Alongside her clinical work in Canada, she creates educational Instagram content that helps people understand dental care and teaches professionals how to build better relationships with their patients.”
              </p>

              <div className="pt-2 flex flex-wrap gap-4">
                <button
                  onClick={onLearnMoreClick}
                  className="inline-flex items-center gap-2 text-sm font-semibold text-[#3B5745] hover:text-[#2D4537] hover:underline underline-offset-4 cursor-pointer"
                >
                  <span>Learn More About Dr. Saba’s Journey & Background</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Structured Credentials & Information Grid (Clear Placeholders as requested) */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              
              {/* Qualifications */}
              <div className="p-4 rounded-xl bg-white border border-[#E5ECE7] flex items-start gap-3.5">
                <div className="w-10 h-10 rounded-lg bg-[#F4F7F5] border border-[#CBDBCD] flex items-center justify-center shrink-0 text-[#4A6E57]">
                  <GraduationCap className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-xs font-semibold uppercase tracking-wider text-[#566161]">
                    Professional Qualifications
                  </h4>
                  <p className="text-sm font-medium text-[#272D2D] mt-0.5">
                    Doctor of Dental Surgery (DDS)
                  </p>
                  <p className="text-xs text-[#6B7979]">
                    [Dental Surgery Degree / Accredited Dental University]
                  </p>
                </div>
              </div>

              {/* Dental Experience */}
              <div className="p-4 rounded-xl bg-white border border-[#E5ECE7] flex items-start gap-3.5">
                <div className="w-10 h-10 rounded-lg bg-[#F4F7F5] border border-[#CBDBCD] flex items-center justify-center shrink-0 text-[#4A6E57]">
                  <ShieldCheck className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-xs font-semibold uppercase tracking-wider text-[#566161]">
                    Clinical Practice
                  </h4>
                  <p className="text-sm font-medium text-[#272D2D] mt-0.5">
                    General & Family Dentistry
                  </p>
                  <p className="text-xs text-[#6B7979]">
                    [Clinical Experience & Continuing Education in Canada]
                  </p>
                </div>
              </div>

              {/* Languages Spoken */}
              <div className="p-4 rounded-xl bg-white border border-[#E5ECE7] flex items-start gap-3.5">
                <div className="w-10 h-10 rounded-lg bg-[#F4F7F5] border border-[#CBDBCD] flex items-center justify-center shrink-0 text-[#4A6E57]">
                  <Languages className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-xs font-semibold uppercase tracking-wider text-[#566161]">
                    Languages Spoken
                  </h4>
                  <p className="text-sm font-medium text-[#272D2D] mt-0.5">
                    English & Persian (Farsi)
                  </p>
                  <p className="text-xs text-[#6B7979]">
                    [Multilingual Patient Communication]
                  </p>
                </div>
              </div>

              {/* Professional Memberships */}
              <div className="p-4 rounded-xl bg-white border border-[#E5ECE7] flex items-start gap-3.5">
                <div className="w-10 h-10 rounded-lg bg-[#F4F7F5] border border-[#CBDBCD] flex items-center justify-center shrink-0 text-[#4A6E57]">
                  <Building2 className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-xs font-semibold uppercase tracking-wider text-[#566161]">
                    Professional Memberships
                  </h4>
                  <p className="text-sm font-medium text-[#272D2D] mt-0.5">
                    Canadian Dental Associations
                  </p>
                  <p className="text-xs text-[#6B7979]">
                    [RCDSO, ODA & CDA Regulatory Memberships Placeholder]
                  </p>
                </div>
              </div>

            </div>

            {/* Approach to Nervous & Anxious Patients Highlight Box */}
            <div className="p-5 sm:p-6 rounded-2xl bg-gradient-to-r from-[#F4F7F5] to-[#EBF2EE] border border-[#CBDBCD] space-y-3">
              <div className="flex items-center gap-2 text-[#2D4537]">
                <SmilePlus className="w-5 h-5 text-[#4A6E57]" />
                <h4 className="font-serif font-semibold text-base sm:text-lg">
                  Her Approach to Nervous & Anxious Patients
                </h4>
              </div>
              <p className="text-sm text-[#4A5555] leading-relaxed">
                Dr. Saba understands that dental anxiety is common and often stems from past uncomfortable visits. She prioritizes a <strong>paced, transparent experience</strong> where you are in total control:
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs sm:text-sm text-[#272D2D] pt-1">
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 rounded-full bg-[#4A6E57] text-white flex items-center justify-center shrink-0 text-[10px]">
                    <Check className="w-3 h-3" />
                  </div>
                  <span>Universal hand-signal pause agreement</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 rounded-full bg-[#4A6E57] text-white flex items-center justify-center shrink-0 text-[10px]">
                    <Check className="w-3 h-3" />
                  </div>
                  <span>Step-by-step advance explanations</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 rounded-full bg-[#4A6E57] text-white flex items-center justify-center shrink-0 text-[10px]">
                    <Check className="w-3 h-3" />
                  </div>
                  <span>Gentle, patient-paced treatment</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 rounded-full bg-[#4A6E57] text-white flex items-center justify-center shrink-0 text-[10px]">
                    <Check className="w-3 h-3" />
                  </div>
                  <span>Zero-judgment, supportive environment</span>
                </div>
              </div>
            </div>

            {/* Canadian Regulatory Placeholder Disclaimer */}
            <p className="text-[11px] text-[#7A8888] italic">
              * Note: Professional qualifications, dental experience, and regulatory memberships are presented with transparent placeholders to be verified with the official regulatory register.
            </p>

          </div>

        </div>

      </div>
    </section>
  );
};
