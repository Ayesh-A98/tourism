"use client"

import { ArrowBigDown } from 'lucide-react';
import React from 'react';
import { useLanguage } from '../../app/LanguageContext'

export default function Testimonials() {
  const { t } = useLanguage()
  const testimonials = t('testimonials.items')

  return (
  <div>
    <section className="bg-gray-50 py-16 px-6 md:px-12 lg:px-24">
      <div className="max-w-7xl mx-auto">
        
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-extrabold text-[#0B1E33] tracking-tight">
            {t('testimonials.title')}
          </h2>
          <p className="mt-3 text-base md:text-lg text-gray-500">
            {t('testimonials.subtitle')}
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {testimonials.map((item, idx) => (
            <div
              key={idx}
              className="bg-white rounded-2xl p-6 shadow-md border border-gray-100/50 flex flex-col justify-between
                         transition-all duration-300 ease-in-out 
                         hover:-translate-y-3 hover:scale-[1.02] hover:shadow-2xl hover:border-transparent"
            >
              <div>
                <div className="flex gap-1 mb-4">
                  {[...Array(5)].map((_, i) => (
                    <svg
                      key={i}
                      className="w-5 h-5 text-amber-400 fill-current"
                      viewBox="0 0 20 20"
                    >
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                </div>

                <p className="text-gray-600 italic text-[15px] leading-relaxed mb-6">
                  &ldquo;{item.quote}&rdquo;
                </p>
              </div>

              <div className="mt-auto">
                <hr className="border-gray-100 my-4" />
                <h4 className="font-bold text-[#0B1E33] text-base">
                  {item.name}
                </h4>
                <p className="text-xs text-gray-400 mt-0.5">
                  {item.role}
                </p>
              </div>
              
            </div>
          ))}
        </div>

      </div>
    </section>

    <div className='flex items-center flex-col justify-center bg-[#4EB6C5] py-16 md:py-0 md:h-[350px] w-full px-6 text-center'>
        <h1 className='text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-white'>{t('testimonials.ctaTitle')}</h1>
        <p className='mt-6 font-semibold text-[15px] sm:text-[16px] md:text-[18px] max-w-xl'>{t('testimonials.ctaDesc')}</p>
     <a href='/book' className="w-full sm:w-auto"> <button className='flex items-center justify-center bg-white h-[50px] w-full sm:w-[280px] md:w-[300px] px-6 mt-6 text-[#4EB6C5] font-bold hover:bg-[#8cdae7] hover:text-white transition-all duration-300 rounded-2xl'>{t('testimonials.ctaButton')}
          <ArrowBigDown className='mx-3'/>
        </button> </a> 
    </div>
    </div>
  );
}