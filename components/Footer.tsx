"use client";

import React from 'react';
import { useSettings } from '../context/SettingsProvider';
import { Facebook, Instagram, Twitter } from 'lucide-react';

export const Footer = () => {
  const { t } = useSettings();

  return (
    <footer className="bg-slate-900 text-slate-300 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          <div className="col-span-1 md:col-span-2">
             <div className="flex items-center gap-2 mb-4">
                <div className="w-8 h-8 bg-white rounded-md flex items-center justify-center text-slate-900 font-bold">H</div>
                <span className="font-bold text-xl text-white">HomeServe Pro</span>
             </div>
             <p className="text-slate-400 max-w-sm">
               {t.hero.subtitle}
             </p>
          </div>
          
          <div>
            <h4 className="text-white font-bold mb-4">{t.nav.services}</h4>
            <ul className="space-y-2 text-sm">
                <li>{t.services.items.plumbing.title}</li>
                <li>{t.services.items.electrical.title}</li>
                <li>{t.services.items.ac.title}</li>
                <li>{t.services.items.cleaning.title}</li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold mb-4">{t.nav.contact}</h4>
            <div className="flex gap-4 mb-4">
                <a href="#" className="hover:text-white transition-colors"><Facebook size={20} /></a>
                <a href="#" className="hover:text-white transition-colors"><Instagram size={20} /></a>
                <a href="#" className="hover:text-white transition-colors"><Twitter size={20} /></a>
            </div>
            <button className="text-sm border border-slate-600 px-4 py-2 rounded-lg hover:border-white hover:text-white transition-all">
                {t.footer.downloadApp}
            </button>
          </div>
        </div>
        
        <div className="border-t border-slate-800 pt-8 text-center text-sm text-slate-500">
          {t.footer.rights}
        </div>
      </div>
    </footer>
  );
};