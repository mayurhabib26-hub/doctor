import React, { createContext, useContext, useState, useEffect } from 'react';
import { IMAGES } from '../data/dentalData';

interface DoctorPhotoContextType {
  doctorPhoto: string;
  setDoctorPhoto: (photoUrl: string) => void;
  handleFileUpload: (file: File) => void;
  resetToDefault: () => void;
  isCustomPhoto: boolean;
}

const STORAGE_KEY = 'dr_saba_custom_doctor_photo';

const DoctorPhotoContext = createContext<DoctorPhotoContextType | undefined>(undefined);

export const DoctorPhotoProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [doctorPhoto, setDoctorPhotoState] = useState<string>(IMAGES.portrait);
  const [isCustomPhoto, setIsCustomPhoto] = useState<boolean>(false);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        setDoctorPhotoState(saved);
        setIsCustomPhoto(true);
      }
    } catch {
      // ignore storage access errors
    }
  }, []);

  const setDoctorPhoto = (photoUrl: string) => {
    setDoctorPhotoState(photoUrl);
    setIsCustomPhoto(true);
    try {
      localStorage.setItem(STORAGE_KEY, photoUrl);
    } catch {
      // ignore storage quota errors
    }
  };

  const handleFileUpload = (file: File) => {
    if (!file.type.startsWith('image/')) {
      alert('Please upload an image file (PNG, JPG, JPEG, WEBP).');
      return;
    }
    const reader = new FileReader();
    reader.onload = (e) => {
      const result = e.target?.result as string;
      if (result) {
        setDoctorPhoto(result);
      }
    };
    reader.readAsDataURL(file);
  };

  const resetToDefault = () => {
    setDoctorPhotoState(IMAGES.portrait);
    setIsCustomPhoto(false);
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {
      // ignore
    }
  };

  return (
    <DoctorPhotoContext.Provider
      value={{
        doctorPhoto,
        setDoctorPhoto,
        handleFileUpload,
        resetToDefault,
        isCustomPhoto,
      }}
    >
      {children}
    </DoctorPhotoContext.Provider>
  );
};

export const useDoctorPhoto = (): DoctorPhotoContextType => {
  const context = useContext(DoctorPhotoContext);
  if (!context) {
    throw new Error('useDoctorPhoto must be used within a DoctorPhotoProvider');
  }
  return context;
};
