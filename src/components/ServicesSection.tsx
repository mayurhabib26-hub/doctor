import React, { useState } from 'react';
import { SERVICES_LIST } from '../data/dentalData';
import { ServiceItem } from '../types';
import { 
  Smile, 
  ShieldCheck, 
  Activity, 
  Sparkles, 
  Sun, 
  CheckCircle2, 
  AlertCircle, 
  GraduationCap, 
  ArrowRight,
  Info,
  Calendar
} from 'lucide-react';

interface ServicesSectionProps {
  onSelectService: (service: ServiceItem) => void;
  onBookClick: () => void;
}

export const ServicesSection: React.FC<ServicesSectionProps> = ({ onSelectService, onBookClick }) => {
  const [filterCategory, setFilterCategory] = useState<string>('all');

  const renderIcon = (iconName: string) => {
    switch (iconName) {
      case 'Smile':
        return <Smile className="w-6 h-6 text-[#4A6E57]" />;
      case 'ShieldCheck':
        return <ShieldCheck className="w-6 h-6 text-[#4A6E57]" />;
      case 'Activity':
        return <Activity className="w-6 h-6 text-[#4A6E57]" />;
      case 'Sparkles':
        return <Sparkles className="w-6 h-6 text-[#4A6E57]" />;
      case 'Sun':
        return <Sun className="w-6 h-6 text-[#4A6E57]" />;
      case 'CheckCircle2':
        return <CheckCircle2 className="w-6 h-6 text-[#4A6E57]" />;
      case 'AlertCircle':
        return <AlertCircle className="w-6 h-6 text-[#D97706]" />;
      case 'GraduationCap':
        return <GraduationCap className="w-6 h-6 text-[#4A6E57]" />;
      default:
        return <Smile className="w-6 h-6 text-[#4A6E57]" />;
    }
  };

  const filteredServices = filterCategory === 'all' 
    ? SERVICES_LIST 
    : SERVICES_LIST.filter(s => s.category === filterCategory);

  return (
    <section id="services" className="py-16 sm:py-20 lg:py-24 bg-[#F4F7F5]/50 border-t border-[#E5ECE7]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 sm:mb-16 gap-6">
          <div className="max-w-2xl space-y-3">
            <span className="inline-block text-xs font-semibold uppercase tracking-wider text-[#4A6E57] bg-[#E5ECE7] px-3 py-1 rounded-full">
              Comprehensive Clinical Offerings
            </span>
            <h2 className="font-serif text-2xl sm:text-3xl lg:text-4xl text-[#272D2D] font-normal tracking-tight">
              Gentle & Modern Dental Services
            </h2>
            <p className="text-sm sm:text-base text-[#566161]">
              Explore our core dental treatments tailored for patients of all ages, from routine checkups to specialized aesthetic and restorative care.
            </p>
          </div>

          {/* Service Category Filters */}
          <div className="flex flex-wrap gap-2">
            {[
              { id: 'all', label: 'All Services' },
              { id: 'preventive', label: 'Preventive & Hygiene' },
              { id: 'restorative', label: 'Restorative' },
              { id: 'cosmetic', label: 'Cosmetic' },
              { id: 'emergency', label: 'Emergency' },
              { id: 'education', label: 'Education' }
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setFilterCategory(tab.id)}
                className={`px-3 py-1.5 rounded-lg text-xs sm:text-sm font-medium transition-all cursor-pointer ${
                  filterCategory === tab.id
                    ? 'bg-[#4A6E57] text-white shadow-xs font-semibold'
                    : 'bg-white text-[#566161] hover:bg-[#E5ECE7] hover:text-[#272D2D] border border-[#CBDBCD]'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* 8 Dental Service Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {filteredServices.map((service) => (
            <div
              key={service.id}
              className="bg-white rounded-2xl p-6 border border-[#E5ECE7] shadow-xs hover:shadow-md hover:border-[#CBDBCD] transition-all duration-200 flex flex-col justify-between group"
            >
              <div className="space-y-4">
                {/* Icon & Category Tag */}
                <div className="flex items-center justify-between">
                  <div className={`w-12 h-12 rounded-xl flex items-center justify-center border ${
                    service.category === 'emergency' 
                      ? 'bg-[#FEF3C7] border-[#FDE68A]' 
                      : 'bg-[#F4F7F5] border-[#CBDBCD] group-hover:bg-[#E5ECE7]'
                  } transition-colors`}>
                    {renderIcon(service.iconName)}
                  </div>
                  <span className="text-[11px] font-medium px-2 py-0.5 rounded-full bg-[#F4F7F5] text-[#566161] capitalize">
                    {service.category}
                  </span>
                </div>

                {/* Title & Short Description */}
                <div>
                  <h3 className="font-serif font-semibold text-lg text-[#272D2D] group-hover:text-[#3B5745] transition-colors">
                    {service.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#566161] leading-relaxed mt-2 line-clamp-3">
                    {service.shortDescription}
                  </p>
                </div>
              </div>

              {/* Card Footer: Learn More Button */}
              <div className="pt-6 mt-4 border-t border-[#F0F4F1] flex items-center justify-between">
                <button
                  onClick={() => onSelectService(service)}
                  className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-[#4A6E57] hover:text-[#2D4537] transition-colors cursor-pointer"
                  aria-label={`Learn more about ${service.title}`}
                >
                  <span>Learn More</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </button>
                <span className="text-[11px] text-[#7A8888]">
                  {service.durationEstimate.split('|')[0].trim()}
                </span>
              </div>

            </div>
          ))}
        </div>

        {/* Mandatory Verification & Availability Callout */}
        <div className="mt-12 bg-white rounded-2xl p-5 sm:p-6 border border-[#CBDBCD] shadow-2xs flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="flex items-start gap-3">
            <Info className="w-5 h-5 text-[#4A6E57] shrink-0 mt-0.5" />
            <div className="text-xs sm:text-sm text-[#566161]">
              <span className="font-semibold text-[#272D2D] block">Important Clinical Notice:</span>
              Individual treatment eligibility, duration, and specific procedural options are determined following an initial comprehensive examination. Available services must be confirmed with the clinic.
            </div>
          </div>
          <button
            onClick={onBookClick}
            className="shrink-0 px-5 py-2.5 rounded-xl bg-[#4A6E57] hover:bg-[#3B5745] text-white text-xs sm:text-sm font-medium shadow-xs transition-colors flex items-center gap-2 cursor-pointer"
          >
            <Calendar className="w-4 h-4" />
            <span>Request Consultation</span>
          </button>
        </div>

      </div>
    </section>
  );
};
