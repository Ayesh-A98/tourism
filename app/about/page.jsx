"use client"

import Link from 'next/link';
import React from 'react';
import { ArrowBigDown } from 'lucide-react';
import { useLanguage } from '../LanguageContext'

export default function AboutPage() {
  const { t } = useLanguage()
  const whyChooseUsData = t('about.whyChooseList')

  return (
    <div className="w-full bg-[#f8fafc] text-gray-800 antialiased selection:bg-[#40aab9]/30">
      
      <style>{`
        @keyframes floatUpDown {
          0%, 100% {
            transform: translateY(0);
          }
          50% {
            transform: translateY(-12px);
          }
        }
        .custom-float {
          animation: floatUpDown 1.5s ease-in-out infinite;
        }
      `}</style>
      
      {/* 1. HERO BANNER SECTION */}
      <section className="bg-[#40aab9] py-16 md:py-12 px-6 mt-16 text-center text-white">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight">
            {t('about.heroTitle')}
          </h1>
          <p className="mt-4 text-lg md:text-xl text-white/90 font-medium max-w-2xl mx-auto">
            {t('about.heroSubtitle')}
          </p>
        </div>
      </section>

      {/* 2. OUR COMPANY SECTION */}
      <section className="max-w-7xl mx-auto px-6 py-16 md:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          <div className="lg:col-span-6 space-y-6">
            <h2 className="text-3xl md:text-4xl font-bold text-[#1e293b]">
              {t('about.companyTitle')}
            </h2>
            <div className="space-y-4 text-gray-600 leading-relaxed text-base md:text-lg">
              <p>{t('about.companyP1')}</p>
              <p>{t('about.companyP2')}</p>
              <p>{t('about.companyP3')}</p>
            </div>
          </div>

          <div className="lg:col-span-6 flex justify-center">
            <div className="relative w-full max-w-2xl rounded-2xl overflow-hidden shadow-lg border border-gray-100 transition-all duration-300 hover:shadow-2xl custom-float">
              <img 
                src="/aboutUsSection-BM4RNOLE.png" 
                alt="Great Master Executive Team Meeting" 
                className="w-full h-auto object-cover block"
              />
            </div>
          </div>

        </div>
      </section>

      <section className="max-w-7xl mx-auto px-6 pb-16 md:pb-24">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          
          <div className="bg-white rounded-2xl p-8 shadow-md border-l-4 border-[#40aab9]border-r border-[#40aab9]
                          transition-all duration-300 ease-out hover:-translate-y-2 hover:shadow-xl">
            <h3 className="text-2xl font-bold text-[#1e293b] mb-4">
              {t('about.visionTitle')}
            </h3>
            <p className="text-gray-600 leading-relaxed text-base md:text-lg">
              {t('about.visionText')}
            </p>
          </div>

          <div className="bg-white rounded-2xl p-8 shadow-md border-l-4 border-[#40aab9]  border-r  border-[#3B98A6]
                          transition-all duration-300 ease-out hover:-translate-y-2 hover:shadow-xl">
            <h3 className="text-2xl font-bold text-[#1e293b] mb-4">
              {t('about.missionTitle')}
            </h3>
            <div className="space-y-4 text-gray-600 leading-relaxed text-base md:text-lg">
              <p>{t('about.missionP1')}</p>
              <p className="font-semibold text-[#1e293b]">
                {t('about.missionP2')}
              </p>
            </div>
          </div>

        </div>
      </section>

      {/* 2.5 OUR CORE VALUES SECTION */}
      <section className="bg-white py-16 md:py-24 px-6">
        <div className="max-w-7xl mx-auto">
          
          <h2 className="text-3xl md:text-4xl font-extrabold text-center text-[#1e293b] mb-12">
            {t('about.coreValuesTitle')}
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            
            <div className="bg-[#f0f9fa] rounded-2xl p-8 border border-[#40aab9]/30 flex flex-col items-center text-center shadow-sm
                            transition-all duration-300 ease-out hover:-translate-y-3 hover:shadow-xl hover:border-[#40aab9]/60">
              <div className="w-12 h-12 bg-[#4eb6c5] rounded-full flex items-center justify-center text-white shadow-sm mb-6">
                <svg className="w-6 h-6 fill-none stroke-current stroke-[3]" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                </svg>
              </div>
              <h3 className="text-xl md:text-2xl font-bold text-[#1e293b] mb-3">
                {t('about.values.leadershipTitle')}
              </h3>
              <p className="text-gray-600 leading-relaxed text-sm md:text-base">
                {t('about.values.leadershipDesc')}
              </p>
            </div>

            <div className="bg-[#f0f9fa] rounded-2xl p-8 border border-[#40aab9]/30 flex flex-col items-center text-center shadow-sm
                            transition-all duration-300 ease-out hover:-translate-y-3 hover:shadow-xl hover:border-[#40aab9]/60">
              <div className="w-12 h-12 bg-[#4eb6c5] rounded-full flex items-center justify-center text-white shadow-sm mb-6">
                <svg className="w-6 h-6 fill-none stroke-current stroke-[3]" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                </svg>
              </div>
              <h3 className="text-xl md:text-2xl font-bold text-[#1e293b] mb-3">
                {t('about.values.excellenceTitle')}
              </h3>
              <p className="text-gray-600 leading-relaxed text-sm md:text-base">
                {t('about.values.excellenceDesc')}
              </p>
            </div>

            <div className="bg-[#f0f9fa] rounded-2xl p-8 border border-[#40aab9]/30 flex flex-col items-center text-center shadow-sm
                            transition-all duration-300 ease-out hover:-translate-y-3 hover:shadow-xl hover:border-[#40aab9]/60">
              <div className="w-12 h-12 bg-[#4eb6c5] rounded-full flex items-center justify-center text-white shadow-sm mb-6">
                <svg className="w-6 h-6 fill-none stroke-current stroke-[3]" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                </svg>
              </div>
              <h3 className="text-xl md:text-2xl font-bold text-[#1e293b] mb-3">
                {t('about.values.innovationTitle')}
              </h3>
              <p className="text-gray-600 leading-relaxed text-sm md:text-base">
                {t('about.values.innovationDesc')}
              </p>
            </div>

          </div>

        </div>
      </section>

      <section className="bg-white border-t border-gray-100 py-16 md:py-24 px-6">
        <div className="max-w-8xl ">
          
          <h2 className="text-3xl md:text-4xl font-bold text-center text-[#1e293b] mb-12">
            {t('about.whyChooseTitle')}
          </h2>

          <div className="space-y-4 mx-14">
            {whyChooseUsData.map((benefit, index) => (
              <div 
                key={index} 
                className="bg-[#fafafa] w-full rounded-xl p-5 border border-gray-100/80 shadow-sm flex items-center gap-4
                           transition-all duration-300 ease-out hover:-translate-y-1 hover:shadow-md hover:bg-white"
              >
                <div className="flex-shrink-0 w-7 h-7 bg-[#40aab9] rounded-full flex items-center justify-center text-white shadow-sm">
                  <svg 
                    className="w-4 h-4 fill-none stroke-current stroke-[2.5]" 
                    viewBox="0 0 24 24"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                  </svg>
                </div>

                <p className="text-gray-700 font-medium text-base md:text-lg">
                  {benefit}
                </p>
              </div>
            ))}
          </div>

        </div>
      </section>

      <div className="flex items-center flex-col justify-center bg-[#4EB6C5] h-[350px] w-full text-white text-center px-4">
        <h1 className="text-4xl md:text-6xl font-bold">{t('about.ctaTitle')}</h1>
        <p className="mt-6 font-semibold text-[16px] md:text-[18px] max-w-2xl leading-relaxed">
          {t('about.ctaDesc')}
        </p>
        <a href='/book'><button className="flex items-center justify-center bg-white h-[50px] w-[280px] md:w-[300px] mt-8 text-[#4EB6C5] font-bold hover:bg-[#208f9e] hover:text-white transition-all duration-300 rounded-2xl shadow-md hover:shadow-lg">
          {t('about.ctaButton')}
          <ArrowBigDown className="ml-2 w-5 h-5" />
        </button>  </a>
      </div>

    </div>
  );
}