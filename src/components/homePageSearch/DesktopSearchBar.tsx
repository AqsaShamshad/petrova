'use client';
import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useTranslation } from 'react-i18next';
import CitySearch from './CitySearch';
import DoctorSearch from './DoctorSearch';

const DEFAULT_CITY = "Karachi";

export default function DesktopSearchBar() {
  const { t } = useTranslation();
  const router = useRouter();

  const [city, setCity] = useState(DEFAULT_CITY);
  const [specialization, setSpecialization] = useState('');
  const [error, setError] = useState('');

  const handleCitySelect = (selected: { city: string }) => {
    setCity(selected.city);
    setError('');
  };

  return (
    <div className="max-w-4xl mx-auto bg-white/90 rounded-2xl p-4 shadow-md border border-neutral-light flex flex-col md:flex-row gap-3">
      {error && <p className="text-red-600 text-sm mb-2">{error}</p>}

      <CitySearch defaultCity={DEFAULT_CITY} onSelect={handleCitySelect} />

      <DoctorSearch
        city={city}
      />

    </div>
  );
}
