import React, { useState } from 'react';
import { IMAGES, CLINIC_INFO } from '../data/dentalData';
import { 
  Play, 
  Pause, 
  Volume2, 
  VolumeX, 
  Maximize2, 
  Instagram, 
  Youtube, 
  CheckCircle2, 
  Clock, 
  Sparkles,
  Share2,
  Bookmark
} from 'lucide-react';

export const FeaturedVideoSection: React.FC = () => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(true);
  const [activeChapter, setActiveChapter] = useState(0);

  const chapters = [
    { title: 'The Pre-Appointment Anxiety Check', time: '0:00 - 1:45', desc: 'Understanding why dental fear develops and normalizing it before touching any tools.' },
    { title: 'The Stop-Signal Agreement', time: '1:46 - 3:20', desc: 'Establishing an active hand-raise rule that puts complete control in the patient’s hands.' },
    { title: 'De-Jargonizing Dental Language', time: '3:21 - 5:10', desc: 'Replacing clinical jargon with relatable visuals and clear restorative options.' },
    { title: 'Chairside Body Language & Empathy', time: '5:11 - 6:45', desc: 'Eye-level consultation, unhurried pacing, and validating patient sensations.' },
  ];

  return (
    <section className="py-16 sm:py-20 lg:py-24 bg-[#FAF9F6] border-t border-[#E5ECE7]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16 space-y-3">
          <span className="inline-block text-xs font-semibold uppercase tracking-wider text-[#4A6E57] bg-[#E5ECE7] px-3 py-1 rounded-full">
            Featured Educational Masterclass
          </span>
          <h2 className="font-serif text-2xl sm:text-3xl lg:text-4xl text-[#272D2D] font-normal tracking-tight">
            How to Build Trust with Dental Patients
          </h2>
          <p className="text-sm sm:text-base text-[#566161]">
            Dr. Saba shares practical advice for communicating with patients, reducing anxiety, explaining treatments, and creating a positive clinic experience.
          </p>
        </div>

        {/* Video Player Frame Container */}
        <div className="bg-white rounded-3xl border border-[#CBDBCD] shadow-lg overflow-hidden grid grid-cols-1 lg:grid-cols-12">
          
          {/* Main Video Screen (7 cols) */}
          <div className="lg:col-span-7 bg-[#1A221E] relative aspect-video lg:aspect-auto flex flex-col justify-between overflow-hidden">
            
            {/* Background Thumbnail Image */}
            <img
              src={IMAGES.featuredVideoThumb}
              alt="How to Build Trust with Dental Patients by Dr. Saba"
              className={`w-full h-full object-cover transition-opacity duration-300 ${isPlaying ? 'opacity-85' : 'opacity-70'}`}
              referrerPolicy="no-referrer"
              loading="lazy"
            />

            {/* Video Simulation Ambient Elements */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/30 pointer-events-none" />

            {/* Top Bar inside Video */}
            <div className="absolute top-4 left-4 right-4 flex items-center justify-between text-white text-xs z-10">
              <span className="bg-black/60 backdrop-blur-md px-3 py-1 rounded-full border border-white/20 font-medium">
                Educational Video Series • 6:45 mins
              </span>
              <div className="flex items-center gap-2">
                <span className="bg-[#4A6E57] px-2.5 py-1 rounded-full font-semibold text-[11px]">
                  Sound Muted by Default
                </span>
              </div>
            </div>

            {/* Central Play/Pause Button Overlay */}
            <div className="absolute inset-0 flex items-center justify-center z-10">
              <button
                onClick={() => setIsPlaying(!isPlaying)}
                className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-white/95 text-[#2D4537] hover:bg-white flex items-center justify-center shadow-2xl hover:scale-105 transition-all duration-200 cursor-pointer"
                aria-label={isPlaying ? 'Pause video' : 'Play video'}
              >
                {isPlaying ? (
                  <Pause className="w-8 h-8 fill-[#2D4537]" />
                ) : (
                  <Play className="w-8 h-8 fill-[#2D4537] ml-1" />
                )}
              </button>
            </div>

            {/* Bottom Controls Bar inside Video */}
            <div className="absolute bottom-4 left-4 right-4 bg-black/75 backdrop-blur-md rounded-xl p-3 border border-white/10 text-white z-10 space-y-2">
              {/* Progress track */}
              <div className="w-full bg-white/30 h-1.5 rounded-full overflow-hidden">
                <div 
                  className={`bg-[#75B896] h-full transition-all duration-500 ${
                    isPlaying ? 'w-3/5' : 'w-1/4'
                  }`} 
                />
              </div>

              <div className="flex items-center justify-between text-xs">
                <div className="flex items-center gap-3">
                  <button 
                    onClick={() => setIsPlaying(!isPlaying)} 
                    className="hover:text-[#75B896] transition-colors"
                  >
                    {isPlaying ? 'Pause' : 'Play'}
                  </button>
                  <button
                    onClick={() => setIsMuted(!isMuted)}
                    className="flex items-center gap-1 hover:text-[#75B896] transition-colors"
                  >
                    {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
                    <span>{isMuted ? 'Muted' : 'Unmuted'}</span>
                  </button>
                  <span className="text-white/60">2:14 / 6:45</span>
                </div>

                <div className="flex items-center gap-2">
                  <a
                    href={CLINIC_INFO.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-white/80 hover:text-white flex items-center gap-1"
                  >
                    <Instagram className="w-3.5 h-3.5 text-[#FD1D1D]" />
                    <span className="hidden sm:inline">Watch on Instagram</span>
                  </a>
                </div>
              </div>
            </div>

          </div>

          {/* Chapters & Clinical Empathy Insights (5 cols) */}
          <div className="lg:col-span-5 p-6 sm:p-8 flex flex-col justify-between space-y-6">
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="font-serif font-semibold text-lg sm:text-xl text-[#272D2D]">
                  Video Chapters & Key Lessons
                </h3>
                <span className="text-xs text-[#566161] font-medium bg-[#E5ECE7] px-2 py-0.5 rounded">
                  4 Topics
                </span>
              </div>

              <p className="text-xs sm:text-sm text-[#566161] leading-relaxed">
                Click any chapter below to review Dr. Saba’s clinical communication tips and anxiety-reduction protocols:
              </p>

              {/* Chapters list */}
              <div className="space-y-2.5">
                {chapters.map((chap, idx) => (
                  <div
                    key={idx}
                    onClick={() => setActiveChapter(idx)}
                    className={`p-3.5 rounded-xl border transition-all cursor-pointer ${
                      activeChapter === idx
                        ? 'bg-[#F4F7F5] border-[#A7C2B0] shadow-2xs'
                        : 'bg-white border-[#E5ECE7] hover:border-[#CBDBCD]'
                    }`}
                  >
                    <div className="flex items-center justify-between text-xs font-semibold">
                      <span className={`${activeChapter === idx ? 'text-[#2D4537]' : 'text-[#272D2D]'}`}>
                        {idx + 1}. {chap.title}
                      </span>
                      <span className="text-[#6B7979] font-mono">{chap.time}</span>
                    </div>
                    <p className="text-xs text-[#566161] mt-1 leading-normal">
                      {chap.desc}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Callout Footer */}
            <div className="pt-4 border-t border-[#E5ECE7] flex items-center justify-between text-xs">
              <span className="text-[#566161]">
                Educational video for patients & clinicians
              </span>
              <a
                href={CLINIC_INFO.youtubeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-[#4A6E57] hover:underline flex items-center gap-1"
              >
                <Youtube className="w-4 h-4 text-[#FF0000]" />
                <span>Full YouTube Playlist</span>
              </a>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
