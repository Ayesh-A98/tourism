'use client';

import React, { useState } from 'react';
import { ChevronDown, Zap, Users2, ShieldCheck, PhoneCall } from 'lucide-react';
import { useLanguage } from '../LanguageContext';

export default function ServicesPage() {
  const { t } = useLanguage();
  const [openService, setOpenService] = useState(null);

  const accordion = t('servicesPage.accordion');
  const servicesData = [
    { id: 'tourism', icon: '🌏', ...accordion.tourism },
    { id: 'visa', icon: '🛂', ...accordion.visa },
    { id: 'business', icon: '🏢', ...accordion.business },
    { id: 'personal', icon: '👤', ...accordion.personal },
    { id: 'translation', icon: '🌐', ...accordion.translation },
  ];

  const toggleAccordion = (id) => {
    setOpenService(openService === id ? null : id);
  };

  return (
    <div className="w-full bg-[#f8fafc] text-gray-800 antialiased pt-16">

    <section className="bg-[#40aab9] py-16 md:py-12 px-6 mt-16 text-center text-white">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight">
            {t('servicesPage.heroTitle')}
          </h1>
          <p className="mt-4 text-lg md:text-xl text-white/90 font-medium max-w-2xl mx-auto">
            {t('servicesPage.heroSubtitle')}
          </p>
        </div>
      </section>
      <section className="max-w-7xl mx-auto px-6 py-16 md:py-20">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          
          <div className="bg-white rounded-2xl overflow-hidden shadow-md border border-gray-100 hover:shadow-xl transition-all duration-300">
            <div className="h-[220px] w-full relative overflow-hidden">
              <img 
                src="/TourismServicesSection-CEI6GIPa.png" 
                alt="Tourism Services" 
                className="w-full h-full object-cover"
              />
            </div>
            <div className="p-6">
              <h3 className="text-xl font-bold text-[#1e293b] mb-2">{t('servicesPage.cards.tourismTitle')}</h3>
              <p className="text-gray-500 text-sm leading-relaxed">
                {t('servicesPage.cards.tourismDesc')}
              </p>
            </div>
          </div>

          <div className="bg-white rounded-2xl overflow-hidden shadow-md border border-gray-100 hover:shadow-xl transition-all duration-300">
            <div className="h-[220px] w-full relative overflow-hidden">
              <img 
                src="/Business_GovernmentServices-BQASTV7Y.png" 
                alt="Visa Services" 
                className="w-full h-full object-cover"
              />
            </div>
            <div className="p-6">
              <h3 className="text-xl font-bold text-[#1e293b] mb-2">{t('servicesPage.cards.visaTitle')}</h3>
              <p className="text-gray-500 text-sm leading-relaxed">
                {t('servicesPage.cards.visaDesc')}
              </p>
            </div>
          </div>

          <div className="bg-white rounded-2xl overflow-hidden shadow-md border border-gray-100 hover:shadow-xl transition-all duration-300">
            <div className="h-[220px] w-full relative overflow-hidden">
              <img 
                src="/ContactConsultationSection-CPxL2Pjo.png" 
                alt="Business & Government Services" 
                className="w-full h-full object-cover"
              />
            </div>
            <div className="p-6">
              <h3 className="text-xl font-bold text-[#1e293b] mb-2">{t('servicesPage.cards.businessTitle')}</h3>
              <p className="text-gray-500 text-sm leading-relaxed">
                {t('servicesPage.cards.businessDesc')}
              </p>
            </div>
          </div>

        </div>
      </section>

      <section className="bg-white py-16 md:py-20 px-6 border-t border-b border-gray-100">
        <div className="max-w-5xl mx-auto space-y-5">
          {servicesData.map((service) => {
            const isOpen = openService === service.id;
            return (
              <div
                key={service.id}
                className={`bg-white rounded-2xl border transition-all duration-300 overflow-hidden shadow-sm
                  ${isOpen 
                    ? 'border-[#40aab9] ring-1 ring-[#40aab9]/20 shadow-md' 
                    : 'border-gray-100 hover:border-[#40aab9]/30 hover:shadow-md'
                  }`}
              >
                
                <button
                  onClick={() => toggleAccordion(service.id)}
                  className="w-full flex items-center justify-between p-6 text-left focus:outline-none"
                >
                  <div className="flex items-center gap-4">
                    <span className="text-2xl" role="img" aria-label={service.title}>
                      {service.icon}
                    </span>
                    <h3 className="text-xl md:text-2xl font-bold text-[#1e293b]">
                      {service.title}
                    </h3>
                  </div>
                  <ChevronDown
                    className={`w-6 h-6 text-[#40aab9] transition-transform duration-300 ease-in-out
                      ${isOpen ? 'rotate-180' : 'rotate-0'}`}
                  />
                </button>

                <div
                  className={`transition-all duration-300 ease-in-out overflow-hidden
                    ${isOpen ? 'max-h-[1000px] opacity-100 border-t border-gray-100 bg-[#fbfdfd]' : 'max-h-0 opacity-0'}`}
                >
                  <div className="p-8">
                    <div className="  p-6 rounded-xl flex flex-col gap-y-4 ">
                      {service.items.map((item, idx) => (
                        <div key={idx} className=" flex items-start gap-3">
                        
                          <div className="flex-shrink-0 w-5 h-5 text-[#40aab9] mt-0.5">
                            <svg className="w-full h-full stroke-current stroke-[2.5]" viewBox="0 0 24 24" fill="none">
                              <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                            </svg>
                          </div>
                          <span className="text-[#334155] text-base md:text-[17px] font-medium leading-relaxed">
                            {item}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      <section className="bg-white py-16 md:py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-center text-[#1e293b] mb-12">
            {t('servicesPage.standoutTitle')}
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            
            <div className="bg-white border border-gray-100 rounded-2xl p-6 text-center shadow-md hover:shadow-xl hover:-translate-y-2 transition-all duration-300">
              <div className="w-12 h-12 bg-amber-50 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <Zap className="w-6 h-6 text-amber-500 fill-amber-500" />
              </div>
              <h3 className="font-bold text-lg text-[#1e293b] mb-1">{t('servicesPage.standout.fastTitle')}</h3>
              <p className="text-sm text-gray-500">{t('servicesPage.standout.fastDesc')}</p>
            </div>

            <div className="bg-white border border-gray-100 rounded-2xl p-6 text-center shadow-md hover:shadow-xl hover:-translate-y-2 transition-all duration-300">
              <div className="w-12 h-12 bg-purple-50 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <Users2 className="w-6 h-6 text-purple-600 fill-purple-600" />
              </div>
              <h3 className="font-bold text-lg text-[#1e293b] mb-1">{t('servicesPage.standout.expertTitle')}</h3>
              <p className="text-sm text-gray-500">{t('servicesPage.standout.expertDesc')}</p>
            </div>

            <div className="bg-white border border-gray-100 rounded-2xl p-6 text-center shadow-md hover:shadow-xl hover:-translate-y-2 transition-all duration-300">
              <div className="w-12 h-12 bg-orange-50 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <ShieldCheck className="w-6 h-6 text-orange-500" />
              </div>
              <h3 className="font-bold text-lg text-[#1e293b] mb-1">{t('servicesPage.standout.transparentTitle')}</h3>
              <p className="text-sm text-gray-500">{t('servicesPage.standout.transparentDesc')}</p>
            </div>

            <div className="bg-white border border-gray-100 rounded-2xl p-6 text-center shadow-md hover:shadow-xl hover:-translate-y-2 transition-all duration-300">
              <div className="w-12 h-12 bg-pink-50 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <PhoneCall className="w-6 h-6 text-pink-500 fill-pink-500" />
              </div>
              <h3 className="font-bold text-lg text-[#1e293b] mb-1">{t('servicesPage.standout.supportTitle')}</h3>
              <p className="text-sm text-gray-500">{t('servicesPage.standout.supportDesc')}</p>
            </div>

          </div>
        </div>
      </section>

      <section className="bg-gradient-to-r from-[#40aab9] to-[#208f9e] text-white py-16 px-6 md:px-12">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          
          <div className="space-y-4">
            <h2 className="text-3xl md:text-4xl font-bold leading-tight">
              {t('servicesPage.ctaRequestTitle')}
            </h2>
            <p className="text-white/90 text-base md:text-lg leading-relaxed max-w-lg">
              {t('servicesPage.ctaRequestDesc')}
            </p>
            <button className="inline-flex items-center justify-center bg-white text-[#40aab9] font-bold px-8 py-3.5 rounded-xl shadow-md hover:bg-[#8cdae7] hover:text-white transition-all duration-300">
              {t('servicesPage.ctaRequestButton')}
            </button>
          </div>

          <div className="space-y-4 border-t md:border-t-0 md:border-l border-white/20 pt-8 md:pt-0 md:pl-12">
            <h2 className="text-3xl md:text-4xl font-bold leading-tight">
              {t('servicesPage.ctaConsultTitle')}
            </h2>
            <p className="text-white/90 text-base md:text-lg leading-relaxed max-w-lg">
              {t('servicesPage.ctaConsultDesc')}
            </p>
           <a href='/book'> <button className="inline-flex items-center justify-center bg-transparent border-2 border-white text-white font-bold px-8 py-3.5 rounded-xl hover:bg-white hover:text-[#40aab9] transition-all duration-300">
              {t('servicesPage.ctaConsultButton')}
            </button></a>
          </div>

        </div>
      </section>

    </div>
  );
}