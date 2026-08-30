import React, { useState } from 'react';
import { FAQ_LIST } from '../data/dentalData';
import { 
  ChevronDown, 
  Search, 
  HelpCircle, 
  MessageCircleQuestion, 
  Phone,
  Sparkles 
} from 'lucide-react';

export const FaqSection: React.FC = () => {
  const [openIds, setOpenIds] = useState<string[]>(['faq-1', 'faq-6']);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  const toggleFaq = (id: string) => {
    setOpenIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const categories = ['All', 'Appointments', 'Clinic & Location', 'Insurance & Fees', 'Patient Care', 'Content'];

  const filteredFaqs = FAQ_LIST.filter((faq) => {
    const matchesCategory = selectedCategory === 'All' || faq.category === selectedCategory;
    const matchesSearch = 
      faq.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
      faq.answer.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <section id="faq" className="py-16 sm:py-20 lg:py-24 bg-[#FAF9F6] border-t border-[#E5ECE7]">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-14 space-y-3">
          <span className="inline-block text-xs font-semibold uppercase tracking-wider text-[#4A6E57] bg-[#E5ECE7] px-3 py-1 rounded-full">
            Frequently Asked Questions
          </span>
          <h2 className="font-serif text-2xl sm:text-3xl lg:text-4xl text-[#272D2D] font-normal tracking-tight">
            Clear Answers to Your Dental Questions
          </h2>
          <p className="text-sm sm:text-base text-[#566161]">
            Everything you need to know about booking an appointment, our clinic policies in Ontario, dental insurance, and Dr. Saba’s patient-first philosophy.
          </p>
        </div>

        {/* Search Bar & Category Filter */}
        <div className="mb-8 space-y-4">
          <div className="relative">
            <Search className="w-5 h-5 text-[#899797] absolute left-4 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search questions (e.g., insurance, nervous patients, new patients)..."
              className="w-full pl-12 pr-4 py-3 rounded-2xl bg-white border border-[#CBDBCD] text-sm text-[#272D2D] placeholder-[#899797] focus:outline-none focus:ring-2 focus:ring-[#4A6E57]/30 focus:border-[#4A6E57] transition-all shadow-2xs"
            />
          </div>

          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors cursor-pointer ${
                  selectedCategory === cat
                    ? 'bg-[#4A6E57] text-white shadow-2xs font-semibold'
                    : 'bg-white text-[#566161] hover:bg-[#E5ECE7] border border-[#CBDBCD]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Accordion List */}
        <div className="space-y-3">
          {filteredFaqs.length > 0 ? (
            filteredFaqs.map((faq) => {
              const isOpen = openIds.includes(faq.id);
              return (
                <div
                  key={faq.id}
                  className="bg-white rounded-2xl border border-[#E5ECE7] transition-all duration-200 overflow-hidden shadow-xs hover:border-[#CBDBCD]"
                >
                  <button
                    onClick={() => toggleFaq(faq.id)}
                    className="w-full text-left p-5 sm:p-6 flex items-center justify-between gap-4 cursor-pointer"
                    aria-expanded={isOpen}
                  >
                    <span className="font-serif font-semibold text-base sm:text-lg text-[#272D2D] pr-2">
                      {faq.question}
                    </span>
                    <div className={`w-8 h-8 rounded-lg bg-[#F4F7F5] border border-[#CBDBCD] flex items-center justify-center shrink-0 text-[#4A6E57] transition-transform duration-200 ${isOpen ? 'rotate-180 bg-[#E5ECE7]' : ''}`}>
                      <ChevronDown className="w-4 h-4" />
                    </div>
                  </button>

                  {isOpen && (
                    <div className="px-5 sm:px-6 pb-6 pt-1 border-t border-[#F0F4F1] text-xs sm:text-sm text-[#566161] leading-relaxed">
                      <p>{faq.answer}</p>
                      <div className="mt-3 pt-3 border-t border-[#F4F7F5] flex items-center justify-between text-[11px] text-[#899797]">
                        <span>Category: {faq.category}</span>
                        <span>* Exact clinic terms to be confirmed at consultation</span>
                      </div>
                    </div>
                  )}
                </div>
              );
            })
          ) : (
            <div className="text-center py-12 bg-white rounded-2xl border border-[#E5ECE7] p-8 space-y-2">
              <HelpCircle className="w-8 h-8 text-[#A7C2B0] mx-auto" />
              <p className="text-base font-semibold text-[#272D2D]">No matching questions found</p>
              <p className="text-xs text-[#566161]">Try adjusting your search terms or view all categories.</p>
            </div>
          )}
        </div>

        {/* Still have questions banner */}
        <div className="mt-10 p-6 rounded-2xl bg-[#E5ECE7]/60 border border-[#CBDBCD] flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
          <div>
            <h4 className="font-serif font-semibold text-base text-[#272D2D]">
              Have a specific question about your dental needs?
            </h4>
            <p className="text-xs sm:text-sm text-[#566161]">
              Our welcoming front desk team is happy to guide you through appointments and clinic details.
            </p>
          </div>
          <a
            href="#contact"
            className="px-5 py-2.5 rounded-xl bg-[#4A6E57] hover:bg-[#3B5745] text-white text-xs sm:text-sm font-semibold transition-colors shrink-0"
          >
            Contact Clinic Team
          </a>
        </div>

      </div>
    </section>
  );
};
