import React, { useState, useEffect } from 'react';
import { ShieldCheck, X } from 'lucide-react';

interface CookieBannerProps {
  onOpenPrivacy: () => void;
}

export const CookieBanner: React.FC<CookieBannerProps> = ({ onOpenPrivacy }) => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const hasConsented = localStorage.getItem('dr_saba_cookie_consent');
    if (!hasConsented) {
      const timer = setTimeout(() => setIsVisible(true), 1200);
      return () => clearTimeout(timer);
    }
  }, []);

  const acceptCookies = () => {
    localStorage.setItem('dr_saba_cookie_consent', 'accepted');
    setIsVisible(false);
  };

  const declineCookies = () => {
    localStorage.setItem('dr_saba_cookie_consent', 'essential_only');
    setIsVisible(false);
  };

  if (!isVisible) return null;

  return (
    <div className="fixed bottom-20 sm:bottom-6 left-4 right-4 sm:left-auto sm:right-6 sm:max-w-md z-40 bg-white/95 backdrop-blur-md p-5 rounded-2xl border border-[#CBDBCD] shadow-xl text-xs sm:text-sm text-[#272D2D] space-y-3 animate-in slide-in-from-bottom duration-300">
      <div className="flex items-start justify-between gap-2">
        <div className="flex items-center gap-2 font-semibold text-[#2D4537]">
          <ShieldCheck className="w-4 h-4 text-[#4A6E57]" />
          <span>Canadian Privacy & Cookie Notice</span>
        </div>
        <button
          onClick={declineCookies}
          className="text-[#899797] hover:text-[#272D2D] p-1"
          aria-label="Dismiss cookie notice"
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      <p className="text-xs text-[#566161] leading-relaxed">
        We use essential cookies to provide a smooth website experience. In compliance with Canadian privacy standards (PIPEDA), we respect your data preferences.{' '}
        <button
          onClick={onOpenPrivacy}
          className="text-[#4A6E57] font-semibold underline hover:text-[#2D4537]"
        >
          Read our Privacy Policy
        </button>.
      </p>

      <div className="flex items-center justify-end gap-2 pt-1">
        <button
          onClick={declineCookies}
          className="px-3.5 py-1.5 rounded-lg border border-[#CBDBCD] hover:bg-[#F4F7F5] text-xs font-medium text-[#566161]"
        >
          Essential Only
        </button>
        <button
          onClick={acceptCookies}
          className="px-4 py-1.5 rounded-lg bg-[#4A6E57] hover:bg-[#3B5745] text-white text-xs font-semibold shadow-xs"
        >
          Accept All
        </button>
      </div>
    </div>
  );
};
