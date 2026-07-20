"use client" 

import React from 'react'
import { Star } from 'lucide-react'
import { Plane, FileText, Briefcase } from "lucide-react";
import { ArrowBigDown } from 'lucide-react';
import Testimodel from "../../components/home/Testimodel"
import { useLanguage } from '../LanguageContext'

export default function HomePage() {
  const { t } = useLanguage()

  return (
    <div className="min-h-screen bg-slate-50/30 text-slate-800 font-sans">
      
      <section className="relative w-full min-h-[calc(100vh-90px)] bg-gradient-to-tr from-[#f4fbfc] via-white to-[#f0f9fa] flex items-center py-12 md:py-20 overflow-hidden">
        
        <div className="absolute top-1/3 left-10 w-2.5 h-2.5 bg-[#2baac2]/30 rounded-full animate-ping" />
        <div className="absolute bottom-1/4 right-1/3 w-3.5 h-3.5 bg-[#2baac2]/20 rounded-full" />
        
        <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          <div className="lg:col-span-7 flex flex-col space-y-6 text-left">
            
            <h1 className="text-4xl sm:text-5xl lg:text-7xl font-bold bg-gradient-to-r from-[#3B98A6] via-[#52BCCB] to-[#55BDCE] bg-clip-text text-transparent leading-tight">
              {t('home.heroTitleLine1')} <br/> {t('home.heroTitleLine2')}
            </h1>
            
            <h2 className="text-lg md:text-xl font-bold text-slate-700 max-w-xl leading-snug">
              {t('home.heroSubtitle')}
            </h2>
            
            <div className="flex items-center space-x-2 text-slate-500 font-medium text-sm">
              <span className="font-semibold text-slate-800">{t('home.locationLabel')}</span>
              <span>{t('home.locationValue')}</span>
            </div>
            
            <p className="text-slate-500 font-medium leading-relaxed max-w-2xl text-sm md:text-base">
              {t('home.heroDescription')}
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 pt-4">
             <a href='/book'> <button className="bg-[#2baac2] hover:bg-[#238b9f] text-white font-bold px-8 py-4 rounded-xl shadow-lg shadow-[#2baac2]/25 transition-all hover:scale-[1.02] active:scale-95 text-[15px]">
                {t('home.bookConsultation')}
              </button></a>
             <a href='/services'> <button className="border-2 border-[#2baac2] hover:bg-[#f0f9fa] text-[#2baac2] font-bold px-8 py-4 rounded-xl transition-all hover:scale-[1.02] active:scale-95 text-[15px]">
                {t('home.exploreServices')}
              </button></a>
            </div>
          </div>

          <div className="lg:col-span-5 relative flex items-center justify-center min-h-[420px]">
            
<div className="relative w-64 h-64 bg-gradient-to-br from-[#52BCCB] to-[#3B98A6] rounded-3xl shadow-2xl flex items-center justify-center overflow-hidden">
  
  <div className="absolute w-60 h-75  bg-[#65B9C6]  border-[#E0F7FA]/70  shadow-[0_0_20px_rgba(224,247,250,0.4)] animate-[spin_15s_linear_infinite]"></div>
  
  <div className="text-white text-center z-10 flex flex-col items-center">
    <span className="text-6xl select-none filter drop-shadow-md">✈️</span>
    <p className="text-2xl font-bold mt-4 tracking-wide text-white">{t('home.travelServicesBadge')}</p>
  </div>
</div>
            <div 
              className="absolute top-[-50px] right-2 sm:right-6 md:right-[-20px] bg-white rounded-2xl shadow-xl p-4 flex flex-col items-center justify-center w-28 h-24 border border-slate-50"
              style={{ animation: 'float-up-down 4.5s ease-in-out infinite' }}
            >
              <span className="text-2xl mb-1.5">🌍</span>
              <span className="text-[11px] font-bold text-slate-700 text-center tracking-tight leading-none">
                {t('home.countriesBadge')}
              </span>
            </div>

            <div 
              className="absolute bottom-[-50px] left-2 sm:left-6 md:left-[-20px] bg-white rounded-2xl shadow-xl p-4 flex flex-col items-center justify-center w-28 h-24 border border-slate-50"
              style={{ animation: 'float-up-down 4.5s ease-in-out infinite 2s' }}
            >
              <span className="text-2xl mb-1 text-yellow-400">★</span>
              <span className="text-xs font-bold text-slate-700 text-center tracking-tight leading-none">
                {t('home.ratingBadge')}
              </span>
            </div>

          </div>
        </div>
      </section>

      <section className="bg-white py-12 border-t border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            
            <div className="bg-[#f5fcfd] rounded-2xl p-6 md:p-8 flex flex-col items-center text-center hover:shadow-md transition-shadow duration-200">
              <span className="text-4xl mb-3 text-[#2baac2]">
                <svg className="w-10 h-10 mx-auto animate-[wiggle_1s_ease-in-out_infinite]" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"></path>
                </svg>
              </span>
              <span className="text-3xl md:text-4xl font-extrabold text-slate-800 tracking-tight">{t('home.stats.happyClientsNumber')}</span>
              <span className="text-slate-500 font-semibold mt-1 text-sm md:text-base">{t('home.stats.happyClientsLabel')}</span>
            </div>

            <div className="bg-[#f5fcfd] rounded-2xl p-6 md:p-8 flex flex-col items-center text-center hover:shadow-md transition-shadow duration-200">
              <span className="text-4xl mb-3 text-[#2baac2]">
                <svg className="w-10 h-10 mx-auto animate-[wiggle_1s_ease-in-out_infinite]" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9"></path>
                </svg>
              </span>
              <span className="text-3xl md:text-4xl font-extrabold text-slate-800 tracking-tight">{t('home.stats.countriesNumber')}</span>
              <span className="text-slate-500 font-semibold mt-1 text-sm md:text-base">{t('home.stats.countriesLabel')}</span>
            </div>

            <div className="bg-[#f5fcfd] rounded-2xl p-6 md:p-8 flex flex-col items-center text-center hover:shadow-md transition-shadow duration-200">
              <span className="text-4xl mb-3 text-[#2baac2]">
                <svg className="w-10 h-10 mx-auto animate-[wiggle_1s_ease-in-out_infinite]" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z"></path>
                </svg>
              </span>
              <span className="text-3xl md:text-4xl font-extrabold text-slate-800 tracking-tight">{t('home.stats.successRateNumber')}</span>
              <span className="text-slate-500 font-semibold mt-1 text-sm md:text-base">{t('home.stats.successRateLabel')}</span>
            </div>

            <div className="bg-[#f5fcfd] rounded-2xl p-6 md:p-8 flex flex-col items-center text-center hover:shadow-md transition-shadow duration-200">
              <span className="text-4xl mb-3 text-[#2baac2]">
                <svg className="w-10 h-10 mx-auto animate-[wiggle_1s_ease-in-out_infinite]" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.381-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z"></path>
                </svg>
              </span>
              <span className="text-3xl md:text-4xl font-extrabold text-slate-800 tracking-tight">{t('home.stats.experienceNumber')}</span>
              <span className="text-slate-500 font-semibold mt-1 text-sm md:text-base">{t('home.stats.experienceLabel')}</span>
            </div>

          </div>
        </div>
      </section>

      <section className="bg-[#fbfcff] py-16 md:py-24 border-t border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          
          <h2 className="text-3xl md:text-4xl font-extrabold text-slate-800 tracking-tight mb-12">
            {t('home.whyChoose.title')}
          </h2>

         <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">

  <div className="bg-white border border-[#52BCCB] hover:border-[#118392]  rounded-2xl p-6 flex items-start space-x-4 text-left shadow-sm hover:shadow-xl hover:scale-105 transition-all duration-300 h-[170px]">
    <span className="text-[#2baac2] mt-1 shrink-0">
      <Star className='h-6 w-6'/>
    </span>
    <p className="text-[18px] font-semibold text-black leading-snug">
      {t('home.whyChoose.card1')}
    </p>
  </div>

  <div className="bg-white border border-[#52BCCB] hover:border-[#118392]  rounded-2xl p-6 flex items-start space-x-4 text-left shadow-sm hover:shadow-xl hover:scale-105 transition-all duration-300 h-[170px]">
    <span className="text-[#2baac2] mt-1 shrink-0">
      <Star className='h-6 w-6'/>
    </span>
    <p className="text-[18px] font-semibold text-black leading-snug">
      {t('home.whyChoose.card2')}
    </p>
  </div>

  <div className="bg-white border border-[#52BCCB] hover:border-[#118392]  rounded-2xl p-6 flex items-start space-x-4 text-left shadow-sm hover:shadow-xl hover:scale-105 transition-all duration-300 h-[170px]">
    <span className="text-[#2baac2] mt-1 shrink-0">
      <Star className='h-6 w-6'/>
    </span>
    <p className="text-[18px] font-semibold text-black leading-snug">
      {t('home.whyChoose.card3')}
    </p>
  </div>

  <div className="bg-white border border-[#52BCCB] hover:border-[#118392] rounded-2xl p-6 flex items-start space-x-4 text-left shadow-sm hover:shadow-xl hover:scale-105 transition-all duration-300 h-[170px]">
    <span className="text-[#2baac2] mt-1 shrink-0">
      <Star className='h-6 w-6'/>
    </span>
    <p className="text-[18px] font-semibold text-black leading-snug">
      {t('home.whyChoose.card4')}
    </p>
  </div>

</div>
        </div>
      </section>

      <section className="bg-white py-16 md:py-24 border-t border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          
          <h2 className="text-3xl md:text-4xl font-extrabold text-slate-800 tracking-tight">
            {t('home.services.title')}
          </h2>
          <p className="text-slate-500 font-medium mt-3 mb-12 max-w-xl mx-auto text-[15px]">
            {t('home.services.subtitle')}
          </p>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 text-left mb-8">
  
  <div className="bg-white rounded-3xl p-8 border border-slate-50 shadow-lg shadow-slate-100/70 hover:shadow-2xl hover:shadow-[#2baac2]/30 hover:translate-y-[-4px] transition-all duration-300">
    <span className="inline-block p-4 bg-[#f0f9fa] text-[#2baac2] rounded-2xl mb-6">
      <Plane className="w-8 h-8" />
    </span>
    <h3 className="text-xl md:text-2xl font-bold text-slate-800 mb-3">{t('home.services.tourism.title')}</h3>
    <p className="text-slate-500 font-medium text-[15px] leading-relaxed">
      {t('home.services.tourism.desc')}
    </p>
  </div>

  <div className="bg-white rounded-3xl p-8 border border-slate-50 shadow-lg shadow-slate-100/70 hover:shadow-2xl hover:shadow-[#2baac2]/30 hover:translate-y-[-4px] transition-all duration-300">
    <span className="inline-block p-4 bg-[#f0f9fa] text-[#2baac2] rounded-2xl mb-6">
      <FileText className="w-8 h-8" />
    </span>
    <h3 className="text-xl md:text-2xl font-bold text-slate-800 mb-3">{t('home.services.visa.title')}</h3>
    <p className="text-slate-500 font-medium text-[15px] leading-relaxed">
      {t('home.services.visa.desc')}
    </p>
  </div>

  <div className="bg-white rounded-3xl p-8 border border-slate-50 shadow-lg shadow-slate-100/70 hover:shadow-2xl hover:shadow-[#2baac2]/30 hover:translate-y-[-4px] transition-all duration-300">
    <span className="inline-block p-4 bg-[#f0f9fa] text-[#2baac2] rounded-2xl mb-6">
      <Briefcase className="w-8 h-8" />
    </span>
    <h3 className="text-xl md:text-2xl font-bold text-slate-800 mb-3">{t('home.services.business.title')}</h3>
    <p className="text-slate-500 font-medium text-[15px] leading-relaxed">
      {t('home.services.business.desc')}
    </p>
  </div>

</div>
       
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8  text-left max-w-5xl mx- mb-12">
            
            <div className="bg-white rounded-3xl p-8 border border-slate-50 shadow-lg shadow-slate-100/70  hover:shadow-2xl hover:shadow-[#2baac2]/30 hover:translate-y-[-4px] transition-all duration-300 w-[600px] h-[230px]">
              <span className="inline-block p-4 bg-[#f0f9fa] text-[#2baac2] rounded-2xl mb-6">
                <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"></path>
                </svg>
              </span>
              <h3 className="text-xl md:text-2xl font-bold text-slate-800 mb-3">{t('home.services.personal.title')}</h3>
              <p className="text-slate-500 font-medium text-[15px] leading-relaxed">
                {t('home.services.personal.desc')}
              </p>
            </div>

            <div className="bg-white rounded-3xl p-8 border border-slate-50 shadow-lg shadow-slate-100/70hover:shadow-2xl hover:shadow-[#2baac2]/30 hover:translate-y-[-4px] transition-all duration-300 w-[600px] h-[230px] mx-24">
              <span className="inline-block p-4 bg-[#f0f9fa] text-[#2baac2] rounded-2xl mb-6">
                <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5h12M9 3v2m1.048 9.5A18.022 18.022 0 016.412 9m6.088 0A18.015 18.015 0 0112 13.5m-3.048-4.5a18.023 18.023 0 003.048 4.5m0 0l-1.5 3"></path>
                </svg>
              </span>
              <h3 className="text-xl md:text-2xl font-bold text-slate-800 mb-3">{t('home.services.translation.title')}</h3>
              <p className="text-slate-500 font-medium text-[15px] leading-relaxed">
                {t('home.services.translation.desc')}
              </p>
            </div>

          </div>

          <div className="flex justify-center mt-6">
           <a href='/services'> <button className="bg-[#4fb2c6] hover:bg-[#3ca1b5] text-white font-bold px-8 py-3.5 rounded-xl shadow-lg shadow-[#4fb2c6]/20 transition-all hover:scale-[1.02] active:scale-95 flex items-center space-x-2 text-[15px]">
              <span>{t('home.services.viewAll')}</span>
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M14 5l7 7m0 0l-7 7m7-7H3"></path>
              </svg>
            </button></a>
          </div>

        </div>
      </section>
    <Testimodel/>

      <style jsx global>{`
        @keyframes float-up-down {
          0%, 100% {
            transform: translateY(0px);
          }
          50% {
            transform: translateY(-12px);
          }
        }
      `}</style>
      
    </div>
  )
}