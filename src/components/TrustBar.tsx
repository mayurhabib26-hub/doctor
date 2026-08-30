import React from 'react';
import { 
  HeartHandshake, 
  Sparkles, 
  MessageCircleHeart, 
  Video 
} from 'lucide-react';
import { TRUST_POINTS } from '../data/dentalData';

export const TrustBar: React.FC = () => {
  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'HeartHandshake':
        return <HeartHandshake className="w-6 h-6 text-[#4A6E57]" />;
      case 'Sparkles':
        return <Sparkles className="w-6 h-6 text-[#4A6E57]" />;
      case 'MessageCircleHeart':
        return <MessageCircleHeart className="w-6 h-6 text-[#4A6E57]" />;
      case 'Video':
        return <Video className="w-6 h-6 text-[#4A6E57]" />;
      default:
        return <Sparkles className="w-6 h-6 text-[#4A6E57]" />;
    }
  };

  return (
    <section className="relative z-10 -mt-4 sm:-mt-6 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-2xl border border-[#E5ECE7] shadow-sm p-6 sm:p-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8 divide-y sm:divide-y-0 lg:divide-x divide-[#E5ECE7]">
            {TRUST_POINTS.map((point, index) => (
              <div 
                key={point.id} 
                className={`flex items-start gap-4 ${index > 0 ? 'pt-5 sm:pt-0 lg:pl-6' : ''} group`}
              >
                <div className="w-12 h-12 rounded-xl bg-[#F4F7F5] border border-[#CBDBCD] flex items-center justify-center shrink-0 group-hover:bg-[#E5ECE7] group-hover:scale-105 transition-all duration-200">
                  {getIcon(point.icon)}
                </div>
                <div className="space-y-1">
                  <h3 className="font-serif font-semibold text-base text-[#272D2D] group-hover:text-[#3B5745] transition-colors">
                    {point.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#566161] leading-relaxed">
                    {point.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
