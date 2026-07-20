'use client';

import React from 'react';
import { Zap, Users2, PhoneCall, ShieldCheck } from 'lucide-react';
import { useLanguage } from '../LanguageContext';

const WHATSAPP_NUMBER = '97400000000';

const inputClasses =
  'w-[250px] px-4 py-3 rounded-xl border border-black text-[#1e293b] placeholder-gray-400 ' +
  'focus:outline-none focus:ring-2 focus:ring-[#40aab9]/30 focus:border-[#40aab9] transition-all duration-200';

const labelClasses = 'block font-bold text-[#1e293b] mb-2 text-sm';

const Page = () => {
  const { t } = useLanguage();

  const handleSubmit = (e) => {
    e.preventDefault(); // form is already validated (required fields) by the browser at this point

    const data = new FormData(e.target);
    const lines = [
      '*New Consultation Booking*',
      '',
      `*Name:* ${data.get('fullName')}`,
      `*Phone:* ${data.get('phone')}`,
      `*Email:* ${data.get('email')}`,
      `*Service:* ${data.get('serviceType')}`,
      `*Date:* ${data.get('date')}`,
      `*Time:* ${data.get('time')}`,
    ];
    if (data.get('message')) {
      lines.push('', `*Message:* ${data.get('message')}`);
    }

    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(lines.join('\n'))}`;
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  return (
    <div>
      <section className="bg-[#40aab9] py-16 md:py-12 px-6 mt-16 text-center text-white">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight">
            {t('book.heroTitle')}
          </h1>
          <p className="mt-4 text-lg md:text-xl text-white/90 font-medium max-w-2xl mx-auto">
            {t('book.heroSubtitle')}
          </p>
        </div>
      </section>

      <div className="w-[600px] mt-7 max-w-4xl mx-auto bg-white rounded-3xl shadow-lg p-6 md:p-10">
        <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className={labelClasses}>
              {t('book.fullName')} <span className="text-red-500">*</span>
            </label>
            <input required type="text" name="fullName" placeholder={t('book.fullNamePlaceholder')} className={inputClasses} />
          </div>

          <div>
            <label className={labelClasses}>
              {t('book.phone')} <span className="text-red-500">*</span>
            </label>
            <input required type="tel" name="phone" placeholder={t('book.phonePlaceholder')} className={inputClasses} />
          </div>

          <div>
            <label className={labelClasses}>
              {t('book.email')} <span className="text-red-500">*</span>
            </label>
            <input required type="email" name="email" placeholder={t('book.emailPlaceholder')} className={inputClasses} />
          </div>

          <div>
            <label className={labelClasses}>
              {t('book.serviceType')} <span className="text-red-500">*</span>
            </label>
            <select required name="serviceType" defaultValue="" className={inputClasses}>
              <option value="" disabled>{t('book.serviceTypePlaceholder')}</option>
              <option value="Tourism Services">{t('book.serviceOptions.tourism')}</option>
              <option value="Visa Services">{t('book.serviceOptions.visa')}</option>
              <option value="Business & Government Services">{t('book.serviceOptions.business')}</option>
              <option value="Personal Services">{t('book.serviceOptions.personal')}</option>
              <option value="Translation Services">{t('book.serviceOptions.translation')}</option>
            </select>
          </div>

          <div>
            <label className={labelClasses}>
              {t('book.date')} <span className="text-red-500">*</span>
            </label>
            <input required type="date" name="date" className={inputClasses} />
          </div>

          <div>
            <label className={labelClasses}>
              {t('book.time')} <span className="text-red-500">*</span>
            </label>
            <input required type="time" name="time" className={inputClasses} />
          </div>

          <div className="md:col-span-2">
            <label className={labelClasses}>{t('book.message')}</label>
            <textarea
              name="message"
              placeholder={t('book.messagePlaceholder')}
              rows={5}
              className={inputClasses + ' h-32 w-full resize-none'}
            />
          </div>

          <button
            type="submit"
            className="md:col-span-2 mt-2 w-full bg-gradient-to-r from-[#40aab9] to-[#208f9e] text-white
                       font-bold py-4 rounded-xl shadow-md hover:opacity-90 transition-all duration-300"
          >
            {t('book.submitButton')}
          </button>
        </form>
      </div>

      <section className="bg-white py-16 md:py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-center text-[#1e293b] mb-12">
            {t('book.nextSectionTitle')}
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">

            <div className="bg-white border border-gray-100 rounded-2xl p-6 text-center shadow-md hover:shadow-xl hover:-translate-y-2 transition-all duration-300">
              <div className="  rounded-2xl flex items-center justify-center mx-auto mb-4">
                <div className='h-[80px] w-[80px] rounded-full bg-[#40aab9] text-[45px] font-bold mt-6'>1</div>
              </div>
              <h3 className="font-bold text-lg text-[#1e293b] mb-1">{t('book.steps.step1Title')}</h3>
              <p className="text-sm text-gray-500">{t('book.steps.step1Desc')}</p>
            </div>

            <div className="bg-white border border-gray-100 rounded-2xl p-6 text-center shadow-md hover:shadow-xl hover:-translate-y-2 transition-all duration-300">
               <div className="  rounded-2xl flex items-center justify-center mx-auto mb-4">
                <div className='h-[80px] w-[80px] rounded-full bg-[#40aab9] text-[45px] font-bold mt-6'>2</div>
              </div>
              <h3 className="font-bold text-lg text-[#1e293b] mb-1">{t('book.steps.step2Title')}</h3>
              <p className="text-sm text-gray-500">{t('book.steps.step2Desc')}</p>
            </div>

            <div className="bg-white border border-gray-100 rounded-2xl p-6 text-center shadow-md hover:shadow-xl hover:-translate-y-2 transition-all duration-300">
               <div className="  rounded-2xl flex items-center justify-center mx-auto mb-4">
                <div className='h-[80px] w-[80px] rounded-full bg-[#40aab9] text-[45px] font-bold mt-6'>3</div>
              </div>
              <h3 className="font-bold text-lg text-[#1e293b] mb-1">{t('book.steps.step3Title')}</h3>
              <p className="text-sm text-gray-500">{t('book.steps.step3Desc')}</p>
            </div>

            <div className="bg-white border border-gray-100 rounded-2xl p-6 text-center shadow-md hover:shadow-xl hover:-translate-y-2 transition-all duration-300">
               <div className="  rounded-2xl flex items-center justify-center mx-auto mb-4">
                <div className='h-[80px] w-[80px] rounded-full bg-[#40aab9] text-[45px] font-bold mt-6'>4</div>
              </div>
              <h3 className="font-bold text-lg text-[#1e293b] mb-1">{t('book.steps.step4Title')}</h3>
              <p className="text-sm text-gray-500">{t('book.steps.step4Desc')}</p>
            </div>

          </div>
        </div>
      </section>
    </div>
  );
};

export default Page;