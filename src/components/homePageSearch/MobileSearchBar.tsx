"use client";

import React, { useState, useEffect } from "react";
import { Modal, ModalContent } from "@nextui-org/react";
import { useRouter } from "next/navigation";
import Icon from "@/components/Icon";
import DoctorSearch from "./DoctorSearch";
import CitySearch from "./CitySearch";

const DEFAULT_CITY = "Karachi";

// --- Hook to detect screen size dynamically ---
function useIsMobile(breakpoint = 768) {
  const [isMobile, setIsMobile] = useState(false);
  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth <= breakpoint);
    check();
    window.addEventListener("resize", check);
    return () => window.removeEventListener("resize", check);
  }, [breakpoint]);
  return isMobile;
}

export default function SearchSection() {
  const router = useRouter();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const isMobile = useIsMobile();
  
  const [city, setCity] = useState('');

  const handleSearchClick = () => {
    if (isMobile) setIsModalOpen(true);
    else router.push("/all-doctor");
  };

  const handleCitySelect = (selected: any) => {
    setCity(selected.city);
    // Optional: Auto-focus on doctor search after city selection on mobile
    if (isMobile) {
      setTimeout(() => {
        const doctorSearchInput = document.querySelector('input[type="text"]');
        (doctorSearchInput as HTMLInputElement)?.focus();
      }, 300);
    }
  };

  return (
    <>
      <div className="block md:hidden w-full px-4">
        <button
          onClick={handleSearchClick}
          className="w-full flex items-center gap-3 border-2 border-neutral-light rounded-2xl py-4 px-5 bg-white shadow-lg hover:shadow-xl transition-all duration-300 hover:border-primary-light active:scale-[0.98] group"
        >
          <div className="flex items-center justify-center w-10 h-10 bg-primary-light/20 rounded-xl group-hover:bg-primary-light/30 transition-colors">
            <Icon name="search" size={22} className="text-primary" />
          </div>
          <div className="flex-1 text-left">
            <p className="text-neutral-gray text-sm font-medium">Find doctors or specialists</p>
          </div>
   
        </button>
      </div>

      {/* 💻 Enhanced Desktop View */}
      <div className="hidden md:block w-full max-w-6xl mx-auto px-6">
        <div className="bg-white rounded-2xl shadow-xl border border-neutral-light p-2">
          <DoctorSearch />
        </div>
      </div>

      {/* 📱 Enhanced Fullscreen Modal for Mobile */}
      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        size="full"
        placement="bottom"
        hideCloseButton
        motionProps={{
          variants: {
            enter: {
              y: 0,
              opacity: 1,
              transition: {
                duration: 0.3,
                ease: "easeOut",
              },
            },
            exit: {
              y: "100%",
              opacity: 0,
              transition: {
                duration: 0.2,
                ease: "easeIn",
              },
            },
          },
        }}
        classNames={{
          base: "h-[95vh] max-w-full m-0 rounded-t-3xl shadow-2xl",
          backdrop: "bg-black/50 backdrop-blur-sm",
          wrapper: "justify-end px-0 sm:px-0", 
          body: "p-0",
        }}
      >
        <ModalContent className="p-6 bg-neutral-white flex flex-col gap-6 overflow-y-auto rounded-t-3xl w-full max-w-full">
          {/* Enhanced Modal Header */}
          <div className="flex items-center justify-between border-b border-neutral-light pb-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-primary/10 rounded-xl flex items-center justify-center">
                <Icon name="search" size={20} className="text-primary" />
              </div>
              <div>
                <h2 className="text-xl font-bold text-neutral-charcoal">Find Your Doctor</h2>
                <p className="text-neutral-gray text-sm mt-0.5">Search and book appointments easily</p>
              </div>
            </div>
            <button 
              onClick={() => setIsModalOpen(false)}
              className="w-10 h-10 bg-neutral-light rounded-xl flex items-center justify-center hover:bg-neutral-gray/20 active:scale-95 transition-all"
            >
              <Icon name="x" size={20} className="text-neutral-charcoal" />
            </button>
          </div>

          {/* Enhanced City Search */}
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <div className="w-6 h-6 bg-secondary/10 rounded-lg flex items-center justify-center">
                <Icon name="map-pin" size={14} className="text-secondary" />
              </div>
              <h3 className="text-base font-semibold text-neutral-charcoal">Select Location</h3>
            </div>
            <div className="pl-8">
              <CitySearch defaultCity={DEFAULT_CITY} onSelect={handleCitySelect} />
            </div>
            {city && (
              <div className="flex items-center gap-2 pl-8">
                <span className="text-xs text-primary bg-primary/10 px-2 py-1 rounded-full font-medium">
                  Selected: {city}
                </span>
              </div>
            )}
          </div>

          {/* Enhanced Doctor Search */}
          <div className="space-y-3 flex-1">
            <div className="flex items-center gap-2">
              <div className="w-6 h-6 bg-accent-teal/10 rounded-lg flex items-center justify-center">
                <Icon name="user" size={14} className="text-accent-teal" />
              </div>
              <h3 className="text-base font-semibold text-neutral-charcoal">
                Search Doctors & Specialties
              </h3>
            </div>
            <div className="pl-8">
              <DoctorSearch />
            </div>
          </div>

        </ModalContent>
      </Modal>
    </>
  );
}