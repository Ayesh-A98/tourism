"use client"

import React from 'react'
import Image from 'next/image'
import { useLanguage } from '../app/LanguageContext'

const Footer = () => {
  const { t } = useLanguage()
  const currentYear = new Date().getFullYear();

  const quickLinks = [
    { name: t('footer.quickLinks.home'), href: '/' },
    { name: t('footer.quickLinks.about'), href: '/about' },
    { name: t('footer.quickLinks.services'), href: '/services' },
    { name: t('footer.quickLinks.contact'), href: '/contact' },
    { name: t('footer.quickLinks.faq'), href: '/faq' },
  ]

  const servicesLinks = [
    { name: t('footer.servicesLinks.tourism'), href: '#' },
    { name: t('footer.servicesLinks.visa'), href: '#' },
    { name: t('footer.servicesLinks.business'), href: '#' },
    { name: t('footer.servicesLinks.government'), href: '#' },
  ]

  const legalLinks = [
    { name: t('footer.legalLinks.privacy'), href: '#' },
    { name: t('footer.legalLinks.terms'), href: '#' },
    { name: t('footer.legalLinks.cookies'), href: '#' },
  ]

  const socialIcons = [
    { icon: '💬', href: '#', label: 'WhatsApp' },
    { icon: '📘', href: '#', label: 'Facebook' },
    { icon: '📸', href: '#', label: 'Instagram' },
    { icon: '𝕏', href: '#', label: 'X (Twitter)' },
    { icon: '💼', href: '#', label: 'LinkedIn' },
    { icon: '🎵', href: '#', label: 'TikTok' },
    { icon: '👻', href: '#', label: 'Snapchat' },
  ]

  return (
    <footer className="bg-[#040d1a] text-slate-300 pt-16 pb-8 border-t border-slate-900 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 mb-12">
        
        <div className="lg:col-span-4 flex flex-col space-y-6">
          <div className="relative h-[70px] w-[70px] bg-white rounded-lg p-1">
            <Image 
              src="/companylogo (1).png" 
              alt="GM Logo" 
              fill
              className="object-contain p-1"
            />
          </div>
          <p className="text-slate-400 text-[15px] leading-relaxed max-w-sm">
            {t('footer.tagline')}
          </p>
          
          <div className="flex flex-wrap gap-2.5 pt-2">
            {socialIcons.map((soc, idx) => (
              <a 
                key={idx} 
                href={soc.href}
                className="w-10 h-10 rounded-xl bg-slate-900/60 border border-slate-800 flex items-center justify-center text-lg hover:bg-[#2baac2] hover:text-white hover:border-[#2baac2] transition-all duration-200"
                aria-label={soc.label}
              >
                {soc.icon}
              </a>
            ))}
          </div>
        </div>

        <div className="lg:col-span-2">
          <h4 className="text-white font-bold text-lg mb-6">{t('footer.quickLinksTitle')}</h4>
          <ul className="space-y-3.5 text-[15px]">
            {quickLinks.map((link) => (
              <li key={link.name}>
                <a href={link.href} className="text-slate-400 hover:text-[#2baac2] transition-colors">
                  {link.name}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="lg:col-span-2">
          <h4 className="text-white font-bold text-lg mb-6">{t('footer.servicesTitle')}</h4>
          <ul className="space-y-3.5 text-[15px]">
            {servicesLinks.map((link) => (
              <li key={link.name}>
                <a href={link.href} className="text-slate-400 hover:text-[#2baac2] transition-colors">
                  {link.name}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="lg:col-span-2">
          <h4 className="text-white font-bold text-lg mb-6">{t('footer.legalTitle')}</h4>
          <ul className="space-y-3.5 text-[15px]">
            {legalLinks.map((link) => (
              <li key={link.name}>
                <a href={link.href} className="text-slate-400 hover:text-[#2baac2] transition-colors">
                  {link.name}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="lg:col-span-2 flex flex-col space-y-6">
          <h4 className="text-white font-bold text-lg mb-1">{t('footer.contactTitle')}</h4>
          
          <div className="flex items-start space-x-3.5">
            <span className="p-2.5 bg-slate-900/80 border border-slate-800 rounded-xl text-[#2baac2] text-sm">📞</span>
            <div>
              <span className="block text-[11px] text-slate-500 font-bold uppercase tracking-wider">{t('footer.phoneLabel')}</span>
              <a href="tel:+97472288447" className="text-[14px] font-semibold text-slate-300 hover:text-white transition-colors">
                +974 7228 8447
              </a>
            </div>
          </div>

          <div className="flex items-start space-x-3.5">
            <span className="p-2.5 bg-slate-900/80 border border-slate-800 rounded-xl text-[#2baac2] text-sm">✉️</span>
            <div>
              <span className="block text-[11px] text-slate-500 font-bold uppercase tracking-wider">{t('footer.emailLabel')}</span>
              <a href="mailto:info@greatmasterservices.com" className="text-[14px] font-semibold text-slate-300 hover:text-white transition-colors break-all">
                info@greatmasterservices.com
              </a>
            </div>
          </div>

          <div className="flex items-start space-x-3.5">
            <span className="p-2.5 bg-slate-900/80 border border-slate-800 rounded-xl text-[#2baac2] text-sm">📍</span>
            <div>
              <span className="block text-[11px] text-slate-500 font-bold uppercase tracking-wider">{t('footer.locationLabel')}</span>
              <span className="text-[14px] font-semibold text-slate-300">
                {t('footer.locationValue')}
              </span>
            </div>
          </div>
        </div>

      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 mt-8 border-t border-slate-900 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500 font-medium">
        <p>© {currentYear} <span className="text-[#2baac2] font-semibold">{t('brand.name')} {t('brand.tagline')}</span>. {t('footer.rightsReserved')}</p>
        <div className="flex space-x-4 mt-4 sm:mt-0">
          <a href="#" className="hover:text-slate-300 transition-colors">{t('footer.privacy')}</a>
          <span>•</span>
          <a href="#" className="hover:text-slate-300 transition-colors">{t('footer.terms')}</a>
          <span>•</span>
          <span className="hover:text-slate-300">{t('footer.madeWith')}</span>
        </div>
      </div>
    </footer>
  )
}

export default Footer