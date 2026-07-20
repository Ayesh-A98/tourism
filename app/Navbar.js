"use client" // Crucial for Next.js state & interaction

import React, { useState } from 'react'
import Image from 'next/image'
import { useLanguage } from './LanguageContext'

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false)
  const [dropdownOpen, setDropdownOpen] = useState(false)

  const { language, toggleLanguage, t } = useLanguage()
  const toggleLabel = language === 'ur' ? 'English' : 'اردو'

  const navLinks = [
    { name: t('nav.home'), href: '/' },
    { name: t('nav.about'), href: '/about' },
    { name: t('nav.services'), href: '/services' },
    { name: t('nav.book'), href: '/book' },
    { name: t('nav.contact'), href: '/contact' },
  ]

  return (
    <nav className="w-full h-auto min-h-[90px] bg-white shadow-md flex items-center relative z-50">
      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between py-3">

        {/* Logo Section */}
        <div className="flex items-center space-x-3">
          <div className="relative h-[60px] w-[60px]">
            <Image
              src="/companylogo (1).png"
              alt="Great Master Logo"
              fill
              className="object-contain"
              priority
            />
          </div>
         
<div className="flex flex-col">
  <span className="text-[#2baac2] font-bold text-lg leading-tight">{t('brand.name')}</span>
  <span className="text-slate-600 text-xs font-semibold tracking-wider">{t('brand.tagline')}</span>
</div>
        </div>

        {/* Desktop Navigation Links */}
        <div className="hidden lg:flex items-center space-x-2 xl:space-x-4">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="px-4 py-2 rounded-xl text-[15px] font-semibold text-slate-700 transition-all duration-200 hover:bg-[#f0f9fa] hover:text-[#2baac2]"
            >
              {link.name}
            </a>
          ))}

          {/* Resources Dropdown */}
          <div className="relative">
            <button
              onClick={() => setDropdownOpen(!dropdownOpen)}
              className={`flex items-center gap-1.5 px-4 py-2 rounded-t-xl text-[15px] font-semibold text-slate-700 transition-all duration-200 ${
                dropdownOpen ? 'bg-[#f0f9fa] text-[#2baac2] rounded-b-none' : 'hover:bg-[#f0f9fa] hover:text-[#2baac2] rounded-xl'
              }`}
            >
              {t('nav.resources')}
              <svg
                className={`w-4 h-4 transition-transform duration-200 ${dropdownOpen ? 'rotate-180' : ''}`}
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M19 9l-7 7-7-7" />
              </svg>
            </button>

            {dropdownOpen && (
              <div className="absolute left-0 w-64 bg-white border border-slate-100 rounded-b-xl rounded-r-xl shadow-xl py-2 z-50">
                <a href="/faq" className="block px-6 py-3 text-[15px] text-slate-700 font-medium hover:bg-slate-50 transition-colors">
                  {t('nav.faq')}
                </a>
                <a href="/privacy" className="block px-6 py-3 text-[15px] text-slate-700 font-medium hover:bg-slate-50 transition-colors">
                  {t('nav.privacy')}
                </a>
                <a href="/terms" className="block px-6 py-3 text-[15px] text-slate-700 font-medium hover:bg-slate-50 transition-colors">
                  {t('nav.terms')}
                </a>
              </div>
            )}
          </div>
        </div>

        {/* CTA & Language Buttons */}
        <div className="hidden lg:flex items-center space-x-4">
          <button
            onClick={toggleLanguage}
            className="border border-[#2baac2] text-[#2baac2] font-bold px-5 py-2.5 rounded-xl hover:bg-[#f0f9fa] transition-colors text-sm"
          >
            {toggleLabel}
          </button>

          <a
            href="/book"
            className="bg-[#2baac2] text-white font-bold px-6 py-2.5 rounded-xl hover:bg-[#238b9f] transition-all duration-200 shadow-md hover:shadow-lg text-sm"
          >
            {t('nav.bookNow')}
          </a>
        </div>

        {/* Mobile Menu Button */}
        <div className="lg:hidden flex items-center">
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="text-slate-700 hover:text-[#2baac2] focus:outline-none p-2"
          >
            <svg className="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              {isOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>

      </div>

      {/* Mobile Navigation Menu */}
      {isOpen && (
        <div className="lg:hidden absolute top-full left-0 w-full bg-white shadow-xl border-t border-slate-100 py-4 px-6 flex flex-col space-y-3 z-40">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="py-2.5 px-4 rounded-xl text-slate-700 font-semibold hover:bg-[#f0f9fa] hover:text-[#2baac2] transition-colors"
            >
              {link.name}
            </a>
          ))}

          {/* Mobile Resources */}
          <div className="border-t border-slate-100 pt-3">
            <button
              onClick={() => setDropdownOpen(!dropdownOpen)}
              className="w-full flex items-center justify-between py-2.5 px-4 rounded-xl text-slate-700 font-semibold hover:bg-[#f0f9fa] hover:text-[#2baac2]"
            >
              <span>{t('nav.resources')}</span>
              <svg
                className={`w-4 h-4 transition-transform duration-200 ${dropdownOpen ? 'rotate-180' : ''}`}
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M19 9l-7 7-7-7" />
              </svg>
            </button>

            {dropdownOpen && (
              <div className="pl-6 mt-1 flex flex-col space-y-2">
                <a href="/faq" className="py-2 px-4 rounded-lg text-slate-600 font-medium hover:bg-slate-50">{t('nav.faq')}</a>
                <a href="/privacy" className="py-2 px-4 rounded-lg text-slate-600 font-medium hover:bg-slate-50">{t('nav.privacy')}</a>
                <a href="/terms" className="py-2 px-4 rounded-lg text-slate-600 font-medium hover:bg-slate-50">{t('nav.terms')}</a>
              </div>
            )}
          </div>

          {/* Mobile Actions */}
          <div className="flex flex-col space-y-3 pt-4 border-t border-slate-100">
            <button
              onClick={toggleLanguage}
              className="w-full border border-[#2baac2] text-[#2baac2] font-bold py-3 rounded-xl hover:bg-[#f0f9fa]"
            >
              {toggleLabel}
            </button>
            <a
              href="/book"
              className="w-full text-center bg-[#2baac2] text-white font-bold py-3 rounded-xl shadow-md block"
            >
              {t('nav.bookNow')}
            </a>
          </div>
        </div>
      )}
    </nav>
  )
}

export default Navbar