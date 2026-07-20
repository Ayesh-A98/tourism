'use client';
import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { useLanguage } from '../LanguageContext';

export default function Page() {
  const { t } = useLanguage();
  const [openIndex, setOpenIndex] = useState(null);

  const faqData = t('faq.items');

  const toggleAccordion = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <div className="">
         <section className="bg-[#40aab9] py-16 md:py-12 px-6 mt-16 text-center text-white">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight">
            {t('faq.heroTitle')}
          </h1>
          <p className="mt-4 text-lg md:text-xl text-white/90 font-medium max-w-2xl mx-auto">
            {t('faq.heroSubtitle')}
          </p>
        </div>
      </section>
      
      {/* 1. Accordion List */}
       <div className="w-full max-w-5xl mx-auto px-4 py-12 font-sans text-slate-800">
      <div className="space-y-4 mb-12">
        {faqData.map((item, index) => {
          const isOpen = openIndex === index;
          return (
            <div 
              key={index}
              className={`rounded-xl border transition-all duration-300 overflow-hidden ${
                isOpen 
                  ? 'border-teal-400 bg-cyan-50/20 shadow-sm' 
                  : 'border-gray-200 bg-white'
              }`}
            >
              {/* Header Toggle Button */}
              <button
                onClick={() => toggleAccordion(index)}
                className="w-full px-6 py-5 flex items-center justify-between text-left font-bold text-slate-800 hover:bg-slate-50/50 transition"
              >
                <span className="text-base sm:text-lg">{item.question}</span>
                <ChevronDown 
                  className={`w-5 h-5 text-teal-500 transition-transform duration-300 shrink-0 ml-4 ${
                    isOpen ? 'rotate-180 text-teal-400' : 'rotate-0'
                  }`}
                />
              </button>
              
              {/* Expandable Content Container */}
              <div 
                className={`transition-all duration-300 ease-in-out ${
                  isOpen ? 'max-h-60 opacity-100' : 'max-h-0 opacity-0'
                }`}
              >
                <div className="px-6 pb-6 text-gray-600 text-sm sm:text-base border-t border-gray-100 pt-4 leading-relaxed">
                  {item.answer}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* 2. Call to Action Banner */}
      <div className="w-full bg-gradient-to-r from-[#52BCCB] to-[#3B98A6] rounded-2xl p-8 md:p-12 text-center text-white shadow-sm flex flex-col items-center justify-center gap-6">
        <div>
          <h3 className="text-2xl md:text-4xl font-bold mb-3">{t('faq.ctaTitle')}</h3>
          <p className="text-teal-50 text-base md:text-lg max-w-xl mx-auto font-medium opacity-90">
            {t('faq.ctaDesc')}
          </p>
        </div>

        <div className="flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto">
          <a 
            href="tel:+97440028807"
            className="w-full sm:w-36 py-3 bg-white text-teal-600 font-semibold rounded-xl shadow transition hover:bg-teal-50 text-center active:scale-[0.99]"
          >
            {t('faq.callButton')}
          </a>
          <button 
            type="button"
            className="w-full sm:w-36 py-3 bg-gradient-to-r from-[#52BCCB] to-[#3B98A6] text-white font-semibold rounded-xl border border-teal-300/30 shadow transition hover:bg-teal-400/70 text-center backdrop-blur-sm active:scale-[0.99]"
          >
            {t('faq.messageButton')}
          </button>
        </div>
      </div>
</div>
    </div>
  );
}