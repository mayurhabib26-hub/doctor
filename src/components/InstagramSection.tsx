import React, { useState } from 'react';
import { INSTAGRAM_REELS, CLINIC_INFO, IMAGES } from '../data/dentalData';
import { useDoctorPhoto } from '../context/DoctorPhotoContext';
import { InstagramReel } from '../types';
import { 
  Instagram, 
  Play, 
  Heart, 
  MessageCircle, 
  Eye, 
  Share2, 
  ExternalLink,
  Sparkles,
  VolumeX,
  CheckCircle2
} from 'lucide-react';

interface InstagramSectionProps {
  onSelectReel: (reel: InstagramReel) => void;
}

export const InstagramSection: React.FC<InstagramSectionProps> = ({ onSelectReel }) => {
  const { doctorPhoto } = useDoctorPhoto();
  const [activeCategory, setActiveCategory] = useState<string>('All');

  const categories = [
    'All',
    'Dental Tips',
    'Patient Communication',
    'Professional Advice',
    'Myth vs Fact',
  ];

  const filteredReels = activeCategory === 'All'
    ? INSTAGRAM_REELS
    : INSTAGRAM_REELS.filter(r => r.category === activeCategory);

  return (
    <section id="instagram" className="py-16 sm:py-20 lg:py-24 bg-[#F4F7F5]/50 border-t border-[#E5ECE7]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header with Instagram Branding */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-12 sm:mb-16 gap-6">
          <div className="max-w-2xl space-y-3">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white border border-[#CBDBCD] shadow-2xs text-[#2D4537] text-xs font-semibold">
              <img 
                src={doctorPhoto} 
                alt="Dr. Saba Ebrahimpour DDS" 
                className="w-5 h-5 rounded-full object-cover border border-[#CBDBCD]"
                referrerPolicy="no-referrer"
              />
              <Instagram className="w-3.5 h-3.5 text-[#E1306C]" />
              <span>{CLINIC_INFO.instagramHandle}</span>
            </div>
            <h2 className="font-serif text-2xl sm:text-3xl lg:text-4xl text-[#272D2D] font-normal tracking-tight">
              Dental Education Beyond the Clinic
            </h2>
            <p className="text-sm sm:text-base text-[#566161]">
              Follow Dr. Saba on Instagram for practical dental advice, communication tips, patient-care guidance, and behind-the-scenes educational content.
            </p>
          </div>

          {/* Direct Follow Button */}
          <div className="flex items-center gap-3">
            <a
              href={CLINIC_INFO.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-gradient-to-r from-[#833AB4] via-[#FD1D1D] to-[#F77737] hover:opacity-95 text-white text-sm font-semibold shadow-xs hover:shadow transition-all duration-200 cursor-pointer"
            >
              <Instagram className="w-4 h-4" />
              <span>Follow Dr. Saba on Instagram</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>

        {/* Category Pills Filter */}
        <div className="flex flex-wrap gap-2 mb-8">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-medium transition-all cursor-pointer ${
                activeCategory === cat
                  ? 'bg-[#2D4537] text-white shadow-xs font-semibold'
                  : 'bg-white text-[#566161] hover:bg-[#E5ECE7] hover:text-[#272D2D] border border-[#CBDBCD]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* 6 Reel Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredReels.map((reel) => (
            <div
              key={reel.id}
              onClick={() => onSelectReel(reel)}
              className="group bg-white rounded-2xl overflow-hidden border border-[#E5ECE7] shadow-xs hover:shadow-lg hover:border-[#CBDBCD] transition-all duration-200 flex flex-col cursor-pointer"
            >
              {/* Reel Video Thumbnail Container */}
              <div className="relative aspect-[4/5] bg-[#272D2D] overflow-hidden">
                <img
                  src={reel.thumbnailUrl}
                  alt={reel.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 opacity-90 group-hover:opacity-95"
                  referrerPolicy="no-referrer"
                  loading="lazy"
                />

                {/* Dark Vignette Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-black/30 group-hover:via-black/10 transition-colors" />

                {/* Top Overlay Badge & Duration */}
                <div className="absolute top-3 left-3 right-3 flex items-center justify-between">
                  <span className="text-[11px] font-semibold px-2.5 py-1 rounded-full bg-black/50 backdrop-blur-md text-white border border-white/20">
                    {reel.category}
                  </span>
                  <span className="text-[11px] font-medium px-2 py-1 rounded-md bg-black/60 backdrop-blur-md text-white">
                    {reel.duration}
                  </span>
                </div>

                {/* Center Play Button Overlay */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-14 h-14 rounded-full bg-white/90 backdrop-blur-md text-[#2D4537] flex items-center justify-center shadow-lg group-hover:scale-110 group-hover:bg-white transition-all duration-200">
                    <Play className="w-6 h-6 fill-[#2D4537] ml-0.5" />
                  </div>
                </div>

                {/* Bottom Metric Stats in Reel */}
                <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between text-white text-xs font-medium">
                  <div className="flex items-center gap-3">
                    <span className="flex items-center gap-1">
                      <Eye className="w-3.5 h-3.5 text-white/80" />
                      {reel.views}
                    </span>
                    <span className="flex items-center gap-1">
                      <Heart className="w-3.5 h-3.5 text-[#FD1D1D] fill-[#FD1D1D]" />
                      {reel.likes}
                    </span>
                  </div>
                  <span className="flex items-center gap-1 text-white/80 text-[11px]">
                    <VolumeX className="w-3.5 h-3.5" />
                    Muted
                  </span>
                </div>
              </div>

              {/* Reel Card Details */}
              <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                <div className="space-y-2">
                  <h3 className="font-serif font-semibold text-base text-[#272D2D] group-hover:text-[#3B5745] transition-colors line-clamp-2">
                    {reel.title}
                  </h3>
                  <p className="text-xs text-[#566161] line-clamp-2 leading-relaxed">
                    {reel.caption}
                  </p>
                </div>

                <div className="pt-3 border-t border-[#F0F4F1] flex items-center justify-between text-xs">
                  <span className="font-semibold text-[#4A6E57] flex items-center gap-1">
                    Watch Reel & Summary
                  </span>
                  <span className="text-[#899797]">
                    {reel.commentsCount} comments
                  </span>
                </div>
              </div>

            </div>
          ))}
        </div>

        {/* Bottom Social Connection Bar */}
        <div className="mt-12 p-6 rounded-2xl bg-white border border-[#CBDBCD] flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-[#FD1D1D] to-[#833AB4] flex items-center justify-center text-white shrink-0">
              <Instagram className="w-5 h-5" />
            </div>
            <div>
              <p className="font-serif font-semibold text-sm sm:text-base text-[#272D2D]">
                Have a dental question or reel topic request?
              </p>
              <p className="text-xs text-[#566161]">
                Join the conversation in Dr. Saba’s Instagram comments and DM educational community.
              </p>
            </div>
          </div>
          <a
            href={CLINIC_INFO.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="px-4 py-2.5 rounded-xl border border-[#CBDBCD] hover:bg-[#F4F7F5] text-xs sm:text-sm font-semibold text-[#272D2D] transition-colors shrink-0"
          >
            Visit @drsaba.dentistry
          </a>
        </div>

      </div>
    </section>
  );
};
