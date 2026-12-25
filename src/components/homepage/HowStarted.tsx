'use client';

import React from 'react';
import { useTranslation } from 'react-i18next';

export default function HowItWorks({ className = '' }) {
  const { t } = useTranslation();

  const steps = [
    {
      id: 'search',
      title: t('searchTitle'),
      desc: t('searchDesc'),
      icon: (props: React.SVGProps<SVGSVGElement>) => (
        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" {...props}>
          <path
            d="M21 21l-4.35-4.35"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle
            cx="11"
            cy="11"
            r="6"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      ),
    },
    {
      id: 'book',
      title: t('bookTitle'),
      desc: t('bookDesc'),
      icon: (props: React.SVGProps<SVGSVGElement>) => (
        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" {...props}>
          <path
            d="M7 10h10M7 14h6"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <rect
            x="3"
            y="4"
            width="18"
            height="16"
            rx="2"
            stroke="currentColor"
            strokeWidth="2"
          />
        </svg>
      ),
    },
    {
      id: 'treatment',
      title: t('treatmentTitle'),
      desc: t('treatmentDesc'),
      icon: (props: React.SVGProps<SVGSVGElement>) => (
        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" {...props}>
          <path
            d="M21 12v2a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4v-2"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M12 7v10"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M9 10h6"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      ),
    },
  ];

  return (
    <section
      aria-labelledby="howitworks-heading"
      className={`py-5 lg:py-9 bg-white ${className}`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-4 lg:mb-8">

          <h2
            id="howitworks-heading"
            className="text-2xl lg:text-5xl font-bold text-gray-900 md:mb-4 mb-0 tracking-tight"
          >
            {t('heading')}
          </h2>
          <p className="mmd:text-lg text-base  text-gray-600 max-w-2xl mx-auto leading-relaxed">
            {t('starteddescription')}
          </p>
        </div>

        {/* Steps Grid */}
        <div className="relative px-2">
         

          <div
            className="grid gap-4 lg:gap-12  lg:grid-cols-3"
            role="list"
            aria-label="How it works steps"
          >
            {steps.map((step, index) => {
              const Icon = step.icon;
              return (
                <article
                  key={step.id}
                  role="listitem"
                  className="group relative bg-white rounded-2xl p-3 lg:p-6 shadow-sm hover:shadow-lg border border-gray-100 hover:border-primary/30 transition-all duration-300 focus-within:ring-4 focus-within:ring-primary/20"
                  tabIndex={0}
                  aria-describedby={`${step.id}-desc`}
                >


                  <div className="flex flex-col items-center text-center gap-1">
                    {/* Icon Container */}
                    <div className="flex flex-row items-center gap-2 sm:gap-3 md:gap-4 justify-start">
                      <div
                        className="flex items-center justify-center rounded-2xl p-2 sm:p-3 md:p-4 bg-gradient-to-br from-primary/5 to-primary/10 ring-1 ring-primary/20 
    group-hover:from-primary/10 group-hover:to-primary/15 group-hover:ring-primary/30 transition-all duration-300 shadow-sm flex-shrink-0"
                        aria-hidden="true"
                      >
                        <Icon className="w-6 h-6 md:w-8 md:h-8 text-primary" />
                      </div>

                      <h3
                        className="text-base sm:text-lg md:text-2xl font-bold text-gray-900 tracking-tight leading-tight"
                      >
                        {step.title}
                      </h3>
                    </div>


                    {/* Content */}
                    <div className="">

                      <p
                        id={`${step.id}-desc`}
                        className="text-gray-600 text-sm sm:text-base leading-relaxed"
                      >
                        {step.desc}
                      </p>
                    </div>
                  </div>

                  {/* Hover Effect Border */}
                  <div
                    className="absolute inset-0 rounded-2xl border-2 border-transparent group-hover:border-primary/10 transition-all duration-300 pointer-events-none"
                    aria-hidden="true"
                  />
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}