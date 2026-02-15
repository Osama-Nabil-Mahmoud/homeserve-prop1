"use client";

import React, { useState } from 'react';
import { useSettings } from '../context/SettingsProvider';
import { Menu, X, Globe, Phone } from 'lucide-react';
import Link from 'next/link';
import clsx from 'clsx';

export const Header = () => {
  const { t, language, toggleLanguage, dir } = useSettings();
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => setIsOpen(!isOpen);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 glass border-b border-slate-200 shadow-sm transition-all duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <div className="flex-shrink-0 flex items-center gap-2">
            <div className="w-10 h-10 bg-primary-600 rounded-lg flex items-center justify-center text-white font-bold text-xl">
              H
            </div>
            <span className="font-bold text-2xl tracking-tight text-slate-900">
              HomeServe<span className="text-primary-600">Pro</span>
            </span>
          </div>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center space-x-8 rtl:space-x-reverse">
            <Link href="#" className="text-slate-600 hover:text-primary-600 font-medium transition-colors">
              {t.nav.home}
            </Link>
            <Link href="#services" className="text-slate-600 hover:text-primary-600 font-medium transition-colors">
              {t.nav.services}
            </Link>
            <Link href="#pricing" className="text-slate-600 hover:text-primary-600 font-medium transition-colors">
              {t.nav.pricing}
            </Link>
          </nav>

          {/* Actions */}
          <div className="hidden md:flex items-center gap-4">
            <button
              onClick={toggleLanguage}
              className="flex items-center gap-2 text-sm text-slate-600 hover:text-primary-600 transition-colors bg-slate-100 px-3 py-1.5 rounded-full"
            >
              <Globe size={16} />
              <span className="uppercase font-semibold">{language === 'ar' ? 'English' : 'عربي'}</span>
            </button>
            <button className="bg-primary-600 text-white px-6 py-2.5 rounded-full font-bold shadow-lg hover:bg-primary-700 transition-all transform hover:scale-105 active:scale-95 flex items-center gap-2">
              <Phone size={18} className={dir === 'rtl' ? 'ml-1' : 'mr-1'} />
              {t.nav.bookNow}
            </button>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center gap-4">
             <button
              onClick={toggleLanguage}
              className="text-slate-600 hover:text-primary-600"
            >
              <span className="uppercase font-bold text-sm">{language === 'ar' ? 'EN' : 'عربي'}</span>
            </button>
            <button onClick={toggleMenu} className="text-slate-900">
              {isOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-white border-b border-slate-200 animate-fade-in-down">
          <div className="px-4 pt-2 pb-6 space-y-2">
            <Link href="#" onClick={toggleMenu} className="block px-3 py-3 rounded-md text-base font-medium text-slate-700 hover:bg-slate-50">
              {t.nav.home}
            </Link>
            <Link href="#services" onClick={toggleMenu} className="block px-3 py-3 rounded-md text-base font-medium text-slate-700 hover:bg-slate-50">
              {t.nav.services}
            </Link>
            <Link href="#pricing" onClick={toggleMenu} className="block px-3 py-3 rounded-md text-base font-medium text-slate-700 hover:bg-slate-50">
              {t.nav.pricing}
            </Link>
            <div className="pt-4 border-t border-slate-100 mt-2">
               <button className="w-full bg-primary-600 text-white px-4 py-3 rounded-lg font-bold shadow-sm flex items-center justify-center gap-2">
                <Phone size={18} />
                {t.nav.bookNow}
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};