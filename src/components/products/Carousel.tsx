// ui/Carousel.tsx
"use client";

import React from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination, Autoplay, A11y } from 'swiper/modules';
import { ProductCard } from './ProductCard';
import type { SwiperOptions } from 'swiper/types';

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import 'swiper/css/autoplay';

interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  image: string;
  stock: number;
  isActive: boolean;
}

interface CarouselProps {
  products: Product[];
  breakpoints?: {
    [width: number]: SwiperOptions;
    [ratio: string]: SwiperOptions;
  };
}

export const Carousel: React.FC<CarouselProps> = ({ 
  products, 
  breakpoints 
}) => {
  // Default configuration
  const swiperConfig: SwiperOptions = {
    modules: [Navigation, Pagination, Autoplay, A11y],
    slidesPerView: 1,
    spaceBetween: 16,
    speed: 600,
    loop: products.length > 4,
    grabCursor: true,
    autoplay: {
      delay: 5000,
      disableOnInteraction: false,
      pauseOnMouseEnter: true,
    },
    navigation: {
      nextEl: '.swiper-button-next',
      prevEl: '.swiper-button-prev',
    },
    pagination: {
      el: '.swiper-pagination',
      clickable: true,
      dynamicBullets: true,
    },
    a11y: {
      prevSlideMessage: 'Previous products',
      nextSlideMessage: 'Next products',
      firstSlideMessage: 'This is the first product',
      lastSlideMessage: 'This is the last product',
    },
    breakpoints: {
      640: {
        slidesPerView: 2,
        spaceBetween: 16,
      },
      768: {
        slidesPerView: 3,
        spaceBetween: 20,
      },
      1024: {
        slidesPerView: 4,
        spaceBetween: 24,
      },
      ...breakpoints,
    },
  };

  return (
    <div className="relative">
      <Swiper {...swiperConfig} className="swiper-container">
        {products.map((product) => (
          <SwiperSlide key={product.id} className="swiper-slide">
            <div className="">
              <ProductCard {...product} />
            </div>
          </SwiperSlide>
        ))}
      </Swiper>

      {/* Custom Navigation Buttons */}
      <div className="swiper-button-prev 
                      absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 z-10
                      bg-white/90 hover:bg-white rounded-full p-3 shadow-xl
                      transition-all duration-300 opacity-0 group-hover:opacity-100
                      cursor-pointer select-none
                      after:content-none">
        <svg className="w-6 h-6 text-gray-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
        </svg>
      </div>

      <div className="swiper-button-next
                      absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 z-10
                      bg-white/90 hover:bg-white rounded-full p-3 shadow-xl
                      transition-all duration-300 opacity-0 group-hover:opacity-100
                      cursor-pointer select-none
                      after:content-none">
        <svg className="w-6 h-6 text-gray-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
        </svg>
      </div>

      {/* Custom Pagination */}
      <div className="swiper-pagination mt-6 !relative !bottom-0" />
    </div>
  );
};