"use client";

import React from 'react';
import { useSettings } from '../context/SettingsProvider';
import { ArrowRight, ArrowLeft, Star, ShieldCheck, Download } from 'lucide-react';

export const Hero = () => {
  const { t, dir } = useSettings();
  const ArrowIcon = dir === 'rtl' ? ArrowLeft : ArrowRight;

  return (
    <section className="relative pt-32 pb-20 lg:pt-40 lg:pb-32 overflow-hidden bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-8 items-center">
          
          {/* Content */}
          <div className="text-center lg:text-start rtl:lg:text-right space-y-8 animate-fade-in-up">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-blue-50 text-blue-700 rounded-full text-sm font-semibold border border-blue-100">
              <ShieldCheck size={16} />
              <span>{t.hero.stats_customers}</span>
            </div>
            
            <h1 className="text-4xl lg:text-6xl font-extrabold text-slate-900 leading-tight">
              {t.hero.title}
            </h1>
            
            <p className="text-lg lg:text-xl text-slate-600 max-w-2xl mx-auto lg:mx-0 leading-relaxed">
              {t.hero.subtitle}
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start rtl:lg:justify-start">
              <a href="#booking" className="inline-flex justify-center items-center px-8 py-4 text-base font-bold text-white bg-primary-600 rounded-xl hover:bg-primary-700 transition-all shadow-lg hover:shadow-primary-500/30">
                {t.hero.ctaPrimary}
                <ArrowIcon className="ms-2" size={20} />
              </a>
              <button className="inline-flex justify-center items-center px-8 py-4 text-base font-bold text-slate-700 bg-white border border-slate-200 rounded-xl hover:bg-slate-50 transition-all hover:border-slate-300">
                <Download className="me-2 text-slate-500" size={20} />
                {t.hero.ctaSecondary}
              </button>
            </div>

            <div className="pt-8 flex items-center justify-center lg:justify-start gap-8 border-t border-slate-200/60">
                <div className="flex items-center gap-1">
                    {[1, 2, 3, 4, 5].map((s) => (
                        <Star key={s} size={20} className="text-secondary-500 fill-secondary-500" />
                    ))}
                    <span className="text-slate-700 font-bold ms-2">{t.hero.stats_rating}</span>
                </div>
            </div>
          </div>

          {/* Image / Visual */}
          <div className="relative lg:h-[600px] w-full flex items-center justify-center">
             <div className="relative z-10 w-full max-w-md mx-auto lg:max-w-full">
                <div className="relative aspect-[4/5] rounded-3xl overflow-hidden shadow-2xl border-4 border-white">
                    <img 
                        src="https://picsum.photos/800/1000?random=1" 
                        alt="Home Services Technician" 
                        className="object-cover w-full h-full transform hover:scale-105 transition-transform duration-700"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end p-8">
                        <p className="text-white font-medium text-lg">
                           "Professionalism you can trust."
                        </p>
                    </div>
                </div>
                
                {/* Floating Badge */}
                <div className="absolute -bottom-6 -end-6 bg-white p-4 rounded-2xl shadow-xl border border-slate-100 flex items-center gap-4 animate-bounce-slow hidden sm:flex">
                    <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center text-green-600">
                        <ShieldCheck size={24} />
                    </div>
                    <div>
                        <p className="text-sm text-slate-500 font-medium">Verified Pro</p>
                        <p className="text-slate-900 font-bold">100% Guaranteed</p>
                    </div>
                </div>
             </div>
             
             {/* Decorative Blobs */}
             <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-primary-100/50 rounded-full blur-3xl -z-10 opacity-60"></div>
          </div>
        </div>
      </div>
    </section>
  );
};