"use client"

import React from 'react';
import { useLanguage } from '../LanguageContext';

export default function Page() {
  const { t } = useLanguage();
  const s = t('privacy.sections');

  const policySections = [
    {
      id: 1,
      title: s.intro.title,
      content: (
        <p className="text-gray-600 leading-relaxed">
          {s.intro.text}
        </p>
      )
    },
    {
      id: 2,
      title: s.infoCollected.title,
      content: (
        <div className="text-gray-600 space-y-3">
          <p>{s.infoCollected.intro}</p>
          <ul className="space-y-1.5 pl-2">
            {s.infoCollected.items.map((item, idx) => (
              <li key={idx}>
                <span className="font-medium text-slate-700">— {item.label}</span> {item.text}
              </li>
            ))}
          </ul>
        </div>
      )
    },
    {
      id: 3,
      title: s.useOfInfo.title,
      content: (
        <div className="text-gray-600 space-y-3">
          <p>{s.useOfInfo.intro}</p>
          <ul className="space-y-1.5 pl-2">
            {s.useOfInfo.items.map((item, idx) => (
              <li key={idx}>— {item}</li>
            ))}
          </ul>
        </div>
      )
    },
    {
      id: 4,
      title: s.disclosure.title,
      content: (
        <div className="text-gray-600 space-y-3">
          <p>{s.disclosure.intro}</p>
          <ul className="space-y-1.5 pl-2">
            {s.disclosure.items.map((item, idx) => (
              <li key={idx}>— {item}</li>
            ))}
          </ul>
        </div>
      )
    },
    {
      id: 5,
      title: s.security.title,
      content: (
        <p className="text-gray-600 leading-relaxed">
          {s.security.text}
        </p>
      )
    },
    {
      id: 6,
      title: s.contact.title,
      content: (
        <div className="text-gray-600 space-y-2">
          <p>{s.contact.intro}</p>
          <div className="pt-1 space-y-1">
            <p><span className="font-semibold text-slate-700">{s.contact.emailLabel}</span> <a href="mailto:privacy@greatmaster.qa" className="hover:text-teal-500 transition">privacy@greatmaster.qa</a></p>
            <p><span className="font-semibold text-slate-700">{s.contact.phoneLabel}</span> <a href="tel:+97444205500" className="hover:text-teal-500 transition">+974 4420 5500</a></p>
            <p><span className="font-semibold text-slate-700">{s.contact.addressLabel}</span> {s.contact.addressValue}</p>
          </div>
        </div>
      )
    }
  ];

  return (
    <div>
         <section className="bg-[#40aab9] py-16 md:py-12 px-6 mt-16 text-center text-white">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight">
            {t('privacy.heroTitle')}
          </h1>
          <p className="mt-4 text-lg md:text-xl text-white/90 font-medium max-w-2xl mx-auto">
            {t('privacy.heroSubtitle')}
          </p>
        </div>
      </section>
    
    <div className="w-full min-h-screen bg-slate-50/50 py-16 px-4 font-sans text-slate-800">
      <div className="max-w-4xl mx-auto space-y-6">
        
        {/* Policy Dynamic Container Cards */}
        {policySections.map((section) => (
          <div 
            key={section.id}
            className="bg-white rounded-xl shadow-sm border border-gray-100/80 overflow-hidden flex relative"
          >
            {/* Left Accent Teal Bar */}
            <div className="w-[5px] bg-[#40aab9]absolute left-0 top-0 bottom-0 custom-accent-bar" />
            
            {/* Content Container */}
            <div className="p-6 md:p-8 pl-8 md:pl-10 w-full">
              <h2 className="text-xl md:text-2xl font-bold text-[#40aab9] mb-4 tracking-wide">
                {section.title}
              </h2>
              {section.content}
            </div>
          </div>
        ))}

        {/* Footer Timestamp Banner */}
        <div className="w-full bg-slate-100/70 text-[#40aab9] text-center py-4 rounded-xl font-medium text-sm border border-slate-200/40 mt-8">
          {t('privacy.lastUpdated')}
        </div>

      </div>
    </div>
    </div>
  );
}