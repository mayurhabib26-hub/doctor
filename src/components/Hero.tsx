import React, { useRef, useState } from 'react';
import { IMAGES, CLINIC_INFO } from '../data/dentalData';
import { useDoctorPhoto } from '../context/DoctorPhotoContext';
import { 
  Calendar, 
  Sparkles, 
  HeartHandshake, 
  Video, 
  CheckCircle2, 
  ArrowRight, 
  ShieldCheck,
  Award,
  Camera,
  Upload,
  RotateCcw,
  Check
} from 'lucide-react';

interface HeroProps {
  onBookClick: () => void;
  onExploreTipsClick: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onBookClick, onExploreTipsClick }) => {
  const { doctorPhoto, handleFileUpload, resetToDefault, isCustomPhoto } = useDoctorPhoto();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [isDragging, setIsDragging] = useState(false);

  const onDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const onDragLeave = () => {
    setIsDragging(false);
  };

  const onDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFileUpload(e.dataTransfer.files[0]);
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      handleFileUpload(e.target.files[0]);
    }
  };
  return (
    <section id="home" className="relative overflow-hidden pt-8 pb-16 lg:pt-14 lg:pb-24 bg-gradient-to-b from-[#FAF9F6] via-[#F4F7F5]/50 to-[#FAF9F6]">
      {/* Decorative ambient background blobs */}
      <div className="absolute top-0 right-1/4 w-96 h-96 bg-[#E5ECE7]/60 rounded-full blur-3xl pointer-events-none -z-10" />
      <div className="absolute bottom-10 left-10 w-80 h-80 bg-[#DFEBE4]/40 rounded-full blur-3xl pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Column: Headline, Supporting copy, CTAs */}
          <div className="lg:col-span-7 space-y-6 sm:space-y-8">
            
            {/* Small eyebrow tag */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#E5ECE7] border border-[#CBDBCD] text-[#2D4537] text-xs sm:text-sm font-medium shadow-2xs">
              <span className="flex h-2 w-2 relative">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#5F886F] opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-[#4A6E57]"></span>
              </span>
              <span>General Dentist & Content Creator • Timmins, ON</span>
            </div>

            {/* Main Headline */}
            <div className="space-y-3">
              <h1 className="font-serif text-3xl sm:text-4xl md:text-5xl lg:text-[3.25rem] text-[#272D2D] leading-[1.18] tracking-tight font-normal">
                Confident Smiles Begin with <span className="italic font-medium text-[#3B5745] underline decoration-[#A7C2B0]/60 decoration-wavy underline-offset-8">Compassionate Care</span>
              </h1>
              <p className="text-base sm:text-lg text-[#566161] leading-relaxed max-w-2xl font-normal pt-2">
                Meet <strong className="font-semibold text-[#272D2D]">Dr. Saba</strong>, a Canadian dentist dedicated to providing comfortable, personalized dental care while educating patients and dental professionals through engaging online content.
              </p>
            </div>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-2">
              <button
                onClick={onBookClick}
                id="hero-book-btn"
                className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-xl bg-[#4A6E57] hover:bg-[#3B5745] text-white text-base font-semibold shadow-md hover:shadow-lg transition-all duration-200 active:scale-98 cursor-pointer"
              >
                <Calendar className="w-5 h-5" />
                <span>Book an Appointment</span>
              </button>

              <button
                onClick={onExploreTipsClick}
                id="hero-explore-tips-btn"
                className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-xl bg-white hover:bg-[#F4F7F5] border border-[#CBDBCD] text-[#2D4537] text-base font-medium shadow-xs hover:border-[#A7C2B0] transition-all duration-200 active:scale-98 cursor-pointer"
              >
                <Video className="w-5 h-5 text-[#4A6E57]" />
                <span>Explore Dental Tips</span>
                <ArrowRight className="w-4 h-4 text-[#5F886F]" />
              </button>
            </div>

            {/* Key Micro-Badges */}
            <div className="pt-4 border-t border-[#E5ECE7] grid grid-cols-2 sm:grid-cols-3 gap-3">
              <div className="flex items-center gap-2 text-xs sm:text-sm text-[#4A5555]">
                <CheckCircle2 className="w-4 h-4 text-[#4A6E57] shrink-0" />
                <span>Gentle Chairside Manner</span>
              </div>
              <div className="flex items-center gap-2 text-xs sm:text-sm text-[#4A5555]">
                <ShieldCheck className="w-4 h-4 text-[#4A6E57] shrink-0" />
                <span>Modern Diagnostic Tech</span>
              </div>
              <div className="flex items-center gap-2 text-xs sm:text-sm text-[#4A5555] col-span-2 sm:col-span-1">
                <HeartHandshake className="w-4 h-4 text-[#4A6E57] shrink-0" />
                <span>Anxiety-Free Approach</span>
              </div>
            </div>

          </div>

          {/* Right Column: Dr. Saba Portrait with Elegant Rounded Frame & Floating Elements */}
          <div className="lg:col-span-5 relative flex justify-center">
            
            {/* Outer Decorative Ring */}
            <div className="relative w-full max-w-[420px] aspect-square">
              
              {/* Subtle background glow */}
              <div className="absolute inset-0 rounded-[28px] bg-gradient-to-tr from-[#CBDBCD] to-[#E5ECE7] rotate-3 scale-95 opacity-70" />
              
              {/* Main Image Frame */}
              <div 
                onDragOver={onDragOver}
                onDragLeave={onDragLeave}
                onDrop={onDrop}
                className={`relative w-full h-full rounded-[24px] overflow-hidden border-4 border-white shadow-xl bg-[#E5ECE7] group ${isDragging ? 'ring-4 ring-[#4A6E57] ring-offset-2' : ''}`}
              >
                <img
                  src={doctorPhoto}
                  alt="Dr. Saba Ebrahimpour DDS - Canadian Dentist and Dental Educator"
                  className="w-full h-full object-cover object-top hover:scale-102 transition-transform duration-500"
                  referrerPolicy="no-referrer"
                  loading="eager"
                />

                {/* Subtle Inner Gradient Shade */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#272D2D]/70 via-transparent to-transparent opacity-60 pointer-events-none" />

                {/* Top Action Overlay: Instant Photo Placement / Replace */}
                <div className="absolute top-3 right-3 z-20 flex items-center gap-1.5 opacity-90 group-hover:opacity-100 transition-opacity">
                  <input
                    type="file"
                    ref={fileInputRef}
                    onChange={handleFileChange}
                    accept="image/*"
                    className="hidden"
                  />
                  <button
                    onClick={() => fileInputRef.current?.click()}
                    title="Click or drop your actual doctor photo file here"
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/95 backdrop-blur-md border border-[#CBDBCD] text-[#2D4537] hover:bg-[#E5ECE7] shadow-sm text-xs font-semibold transition-all cursor-pointer"
                  >
                    <Camera className="w-3.5 h-3.5 text-[#4A6E57]" />
                    <span>{isCustomPhoto ? 'Replace Photo' : 'Place Photo File'}</span>
                  </button>

                  {isCustomPhoto && (
                    <button
                      onClick={resetToDefault}
                      title="Reset to default portrait"
                      className="p-1.5 rounded-full bg-white/95 backdrop-blur-md border border-[#CBDBCD] text-[#566161] hover:text-[#C55030] hover:bg-white shadow-sm transition-colors cursor-pointer"
                    >
                      <RotateCcw className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>

                {/* Drag Overlay Feedback */}
                {isDragging && (
                  <div className="absolute inset-0 bg-[#3B5745]/85 backdrop-blur-xs flex flex-col items-center justify-center text-white p-4 text-center z-30 animate-in fade-in duration-150">
                    <Upload className="w-10 h-10 mb-2 animate-bounce" />
                    <p className="font-semibold text-sm">Drop your doctor photo here</p>
                    <p className="text-xs text-[#E5ECE7]">Directly places the exact original file</p>
                  </div>
                )}

                {/* In-photo name tag */}
                <div className="absolute bottom-4 left-4 right-4 p-3 rounded-xl bg-white/90 backdrop-blur-md border border-white/40 shadow-sm flex items-center justify-between">
                  <div>
                    <div className="flex items-center gap-1.5">
                      <p className="font-serif font-semibold text-sm text-[#272D2D]">Dr. Saba Ebrahimpour</p>
                      {isCustomPhoto && (
                        <span className="inline-flex items-center gap-0.5 px-1.5 py-0.2 rounded bg-[#E5ECE7] text-[#2D4537] text-[10px] font-semibold">
                          <Check className="w-2.5 h-2.5 text-[#4A6E57]" />
                          Original
                        </span>
                      )}
                    </div>
                    <p className="text-[11px] text-[#4A6E57] font-medium">DDS • Dental Surgeon & Educator</p>
                  </div>
                  <span className="text-[11px] font-medium px-2 py-0.5 rounded bg-[#E5ECE7] text-[#2D4537]">
                    Timmins, ON
                  </span>
                </div>
              </div>

              {/* Floating Decorative Element 1: Trust Badge */}
              <div className="absolute -top-4 -left-4 sm:-left-6 bg-white/95 backdrop-blur-md border border-[#CBDBCD] rounded-2xl p-3 shadow-lg flex items-center gap-2.5 animate-float-slow">
                <div className="w-8 h-8 rounded-xl bg-[#E5ECE7] flex items-center justify-center text-[#3B5745]">
                  <Award className="w-4 h-4" />
                </div>
                <div>
                  <div className="flex items-center gap-1">
                    <span className="text-xs font-semibold text-[#272D2D]">Patient-Focused Dental Care</span>
                  </div>
                  <span className="text-[10px] font-medium text-[#566161]">Based in Canada</span>
                </div>
              </div>

              {/* Floating Decorative Element 2: Educational Content Creator Badge */}
              <div className="absolute -bottom-4 -right-4 sm:-right-6 bg-white/95 backdrop-blur-md border border-[#CBDBCD] rounded-2xl p-3 shadow-lg flex items-center gap-2.5 animate-float-delayed">
                <div className="w-8 h-8 rounded-xl bg-[#4A6E57] flex items-center justify-center text-white">
                  <Sparkles className="w-4 h-4" />
                </div>
                <div>
                  <span className="text-xs font-semibold text-[#272D2D] block">Dental Educator</span>
                  <span className="text-[10px] font-medium text-[#4A6E57]">Instagram & Patient Advice</span>
                </div>
              </div>

            </div>

          </div>

        </div>
      </div>
    </section>
  );
};
