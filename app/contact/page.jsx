'use client';
import React from 'react';
import { Phone, MapPin, Globe, MessageSquare } from 'lucide-react';
import { useLanguage } from '../LanguageContext';

export default function Page() {
  const { t } = useLanguage();
  const primaryWhatsApp = "97472288447"; // Format: international code without + or 00
  const secondaryWhatsApp = "97472244887";
  
  return (
    <div className="w-full min-h-screen bg-gray-50 text-slate-800 font-sans">
         <section className="bg-[#40aab9] py-16 md:py-12 px-6 mt-16 text-center text-white">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight">
            {t('contact.heroTitle')}
          </h1>
          <p className="mt-4 text-lg md:text-xl text-white/90 font-medium max-w-2xl mx-auto">
            {t('contact.heroSubtitle')}
          </p>
        </div>
      </section>
      
      {/* 1. Header Cards Grid */}
      <div className="max-w-7xl mx-auto px-4 pt-12 pb-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          
          {/* Phone / WhatsApp Card */}
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex flex-col items-start transition hover:shadow-md">
            <div className="text-teal-500 mb-4 bg-teal-50 p-3 rounded-xl">
              <Phone className="w-6 h-6 fill-current" />
            </div>
            <h3 className="text-xl font-bold mb-3">{t('contact.phoneWhatsappTitle')}</h3>
            <a 
              href={`https://wa.me/${primaryWhatsApp}`} 
              target="_blank" 
              rel="noopener noreferrer" 
              className="text-gray-600 hover:text-teal-600 mb-1 transition"
            >
              +974 72288447
            </a>
            <a 
              href={`https://wa.me/${secondaryWhatsApp}`} 
              target="_blank" 
              rel="noopener noreferrer" 
              className="text-gray-600 hover:text-teal-600 transition"
            >
              +974 72244887
            </a>
          </div>

          {/* Landline Card */}
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex flex-col items-start transition hover:shadow-md">
            <div className="text-teal-500 mb-4 bg-teal-50 p-3 rounded-xl">
              <Phone className="w-6 h-6 fill-current" />
            </div>
            <h3 className="text-xl font-bold mb-3">{t('contact.landlineTitle')}</h3>
            <a href="tel:+97440028807" className="text-gray-600 hover:text-teal-600 transition">
              +974 40028807
            </a>
          </div>

          {/* Address Card */}
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex flex-col items-start transition hover:shadow-md">
            <div className="text-teal-500 mb-4 bg-teal-50 p-3 rounded-xl">
              <MapPin className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold mb-3">{t('contact.addressTitle')}</h3>
            <p className="text-gray-600 leading-relaxed text-sm">
              {t('contact.addressLine1')}<br />
              {t('contact.addressLine2')}<br />
              {t('contact.addressLine3')}
            </p>
          </div>

          {/* Website Card */}
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex flex-col items-start transition hover:shadow-md">
            <div className="text-teal-500 mb-4 bg-teal-50 p-3 rounded-xl">
              <Globe className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold mb-3">{t('contact.websiteTitle')}</h3>
            <a 
              href="https://www.greatmasterservices.com" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="text-gray-600 hover:text-teal-600 transition text-sm break-all"
            >
              www.greatmasterservices.com
            </a>
          </div>

        </div>
      </div>

      {/* 2. Banner Image Area */}
      <div className="max-w-7xl mx-auto px-4 my-8">
        <div className="w-full h-64 md:h-80 rounded-2xl overflow-hidden relative shadow-inner">
          <img 
            src="/ContactConsultationSection-CPxL2Pjo.png" 
            alt="Corporate meeting" 
            className="w-full h-full object-cover" 
          />
        </div>
      </div>

      {/* 3. Main Content Split Section */}
      <div className="max-w-7xl mx-auto px-4 py-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Left Side: Contact Form */}
        <div className="lg:col-span-7 bg-white p-8 rounded-2xl shadow-sm border border-gray-100">
          <h2 className="text-2xl md:text-3xl font-bold text-slate-900 mb-6">{t('contact.formTitle')}</h2>
          <form onSubmit={(e) => e.preventDefault()} className="space-y-4">
            <div>
              <input 
                type="text" 
                placeholder={t('contact.namePlaceholder')} 
                className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-teal-500/20 focus:border-teal-500 transition"
              />
            </div>
            <div>
              <input 
                type="email" 
                placeholder={t('contact.emailPlaceholder')} 
                className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-teal-500/20 focus:border-teal-500 transition"
              />
            </div>
            <div>
              <input 
                type="tel" 
                placeholder={t('contact.phonePlaceholder')} 
                className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-teal-500/20 focus:border-teal-500 transition"
              />
            </div>
            <div>
              <input 
                type="text" 
                placeholder={t('contact.subjectPlaceholder')} 
                className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-teal-500/20 focus:border-teal-500 transition"
              />
            </div>
            <div>
              <textarea 
                rows={4} 
                placeholder={t('contact.messagePlaceholder')} 
                className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-teal-500/20 focus:border-teal-500 transition resize-none"
              ></textarea>
            </div>
            <button 
              type="submit" 
              className="w-full py-3.5 bg-gradient-to-r from-[#52BCCB] to-[#3B98A6]  text-white font-semibold rounded-xl transition shadow-sm hover:shadow active:scale-[0.99]"
            >
              {t('contact.sendButton')}
            </button>
          </form>
        </div>

        {/* Right Side: Quick Info & WhatsApp Widget */}
        <div className="lg:col-span-5 flex flex-col gap-6">
          <h2 className="text-2xl md:text-3xl font-bold text-slate-900">{t('contact.quickInfoTitle')}</h2>
          
          {/* Business Hours */}
          <div className="bg-[#E6F1F3] p-6 rounded-xl border border-[#a0dae4]">
            <h4 className="font-bold text-slate-900 mb-2">{t('contact.hoursTitle')}</h4>
            <p className="text-gray-600 text-sm">{t('contact.hoursLine1')}</p>
            <p className="text-gray-600 text-sm">{t('contact.hoursLine2')}</p>
          </div>

          {/* Support Info */}
          <div className="bg-[#E6F1F3] p-6 rounded-xl border border-[#a0dae4]">
            <h4 className="font-bold text-slate-900 mb-2">{t('contact.supportTitle')}</h4>
            <p className="text-gray-600 text-sm">{t('contact.supportDesc')}</p>
          </div>

          {/* Location Info */}
          <div className="bg-[#E6F1F3] p-6 rounded-xl border border-[#a0dae4]">
            <h4 className="font-bold text-slate-900 mb-2">{t('contact.locationTitle')}</h4>
            <p className="text-gray-600 text-sm">{t('contact.locationLine1')}</p>
            <p className="text-gray-600 text-sm">{t('contact.locationLine2')}</p>
          </div>

          {/* Connect via WhatsApp Callout Box */}
          <div className="bg-gradient-to-r from-[#52BCCB] to-[#3B98A6]  text-white p-6 rounded-2xl shadow-sm flex flex-col gap-4 mt-2">
            <div>
              <h3 className="text-xl font-bold mb-1">{t('contact.whatsappCalloutTitle')}</h3>
              <p className="text-teal-50 text-sm">{t('contact.whatsappCalloutDesc')}</p>
            </div>
            
            {/* The WhatsApp Redirect Button */}
            <a 
              href={`https://wa.me/${primaryWhatsApp}`} 
              target="_blank" 
              rel="noopener noreferrer"
              className="w-full py-3 bg-white text-teal-600 font-semibold rounded-xl shadow-md hover:bg-teal-50 transition flex items-center justify-center gap-2 group active:scale-[0.99]"
            >
              <MessageSquare className="w-5 h-5 fill-current transition group-hover:scale-110" />
              <span>{t('contact.whatsappButton')}</span>
            </a>
          </div>

        </div>
      </div>

    </div>
  );
}