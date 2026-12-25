'use client';
import React, { useEffect, useState, useCallback } from 'react';
import { useRouter } from 'next/navigation';
import { useTranslation } from 'react-i18next';
import DesktopSearchBar from '../homePageSearch/DesktopSearchBar';
import SearchSection from '../homePageSearch/MobileSearchBar';

export default function SearchForm() {
  const { t } = useTranslation();
  const router = useRouter();

  const [city, setCity] = useState('');
  const [specialization, setSpecialization] = useState('');
  const [citySuggestions, setCitySuggestions] = useState<string[]>([]);
  const [isMobile, setIsMobile] = useState(false);
  const [error, setError] = useState('');

  // Detect mobile
  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 768);
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (!city && !specialization) {
      setError(t('errorMessage'));
      return;
    }
    const params = new URLSearchParams();
    if (city) params.set('city', city);
    if (specialization) params.set('specialization', specialization);
    router.push(`/all-doctor?${params.toString()}`);
  };

  return (
    <>
    
        <div className="md:block hidden ">
          <DesktopSearchBar />
        </div>
        <div className='block md:hidden w-full px-4'>

          <SearchSection />
        </div>

    </>
  );
}
