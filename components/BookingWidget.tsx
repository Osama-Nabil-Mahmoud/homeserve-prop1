"use client";

import React, { useState } from 'react';
import { useSettings } from '../context/SettingsProvider';
import { Calendar, CheckCircle2, Loader2 } from 'lucide-react';

export const BookingWidget = () => {
  const { t, dir } = useSettings();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
    }, 1500);
  };

  if (isSuccess) {
    return (
      <section id="booking" className="py-20 bg-primary-600">
        <div className="max-w-3xl mx-auto px-4 text-center text-white">
          <div className="w-20 h-20 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-6">
            <CheckCircle2 size={40} className="text-white" />
          </div>
          <h3 className="text-3xl font-bold mb-4">{t.booking.form.success}</h3>
          <button 
            onClick={() => setIsSuccess(false)}
            className="mt-6 px-6 py-2 bg-white text-primary-600 font-bold rounded-lg hover:bg-slate-50 transition-colors"
          >
            {t.nav.home}
          </button>
        </div>
      </section>
    );
  }

  return (
    <section id="booking" className="py-24 bg-primary-600 relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10 pointer-events-none">
        <div className="absolute -top-24 -left-24 w-96 h-96 bg-white rounded-full mix-blend-overlay filter blur-3xl"></div>
        <div className="absolute -bottom-24 -right-24 w-96 h-96 bg-white rounded-full mix-blend-overlay filter blur-3xl"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div className="text-white text-center lg:text-start rtl:lg:text-right">
            <h2 className="text-3xl lg:text-5xl font-bold mb-6">{t.booking.title}</h2>
            <p className="text-blue-100 text-lg lg:text-xl mb-8 leading-relaxed">
              {t.booking.subtitle}
            </p>
            <div className="space-y-4">
              <div className="flex items-center gap-4 bg-white/10 p-4 rounded-xl backdrop-blur-sm">
                <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center shrink-0">
                    <span className="font-bold">1</span>
                </div>
                <p className="font-medium text-lg">{dir === 'rtl' ? 'اختر الخدمة المطلوبة' : 'Choose your service'}</p>
              </div>
              <div className="flex items-center gap-4 bg-white/10 p-4 rounded-xl backdrop-blur-sm">
                <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center shrink-0">
                    <span className="font-bold">2</span>
                </div>
                <p className="font-medium text-lg">{dir === 'rtl' ? 'حدد الموعد المناسب' : 'Pick a suitable date'}</p>
              </div>
              <div className="flex items-center gap-4 bg-white/10 p-4 rounded-xl backdrop-blur-sm">
                <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center shrink-0">
                    <span className="font-bold">3</span>
                </div>
                <p className="font-medium text-lg">{dir === 'rtl' ? 'استقبل الفني في منزلك' : 'Welcome the pro at home'}</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-3xl p-8 shadow-2xl">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">
                  {t.booking.form.name}
                </label>
                <input 
                  type="text" 
                  required
                  className="w-full px-4 py-3 rounded-lg border border-slate-300 focus:ring-2 focus:ring-primary-500 focus:border-primary-500 outline-none transition-all"
                  placeholder={dir === 'rtl' ? 'الاسم' : 'John Doe'}
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">
                  {t.booking.form.phone}
                </label>
                <input 
                  type="tel" 
                  required
                  dir="ltr"
                  className={`w-full px-4 py-3 rounded-lg border border-slate-300 focus:ring-2 focus:ring-primary-500 focus:border-primary-500 outline-none transition-all ${dir === 'rtl' ? 'text-right' : 'text-left'}`}
                  placeholder="+20 1xx xxx xxxx"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                    <label className="block text-sm font-semibold text-slate-700 mb-2">
                    {t.booking.form.service}
                    </label>
                    <select className="w-full px-4 py-3 rounded-lg border border-slate-300 focus:ring-2 focus:ring-primary-500 focus:border-primary-500 outline-none transition-all bg-white">
                        <option>{t.services.items.plumbing.title}</option>
                        <option>{t.services.items.electrical.title}</option>
                        <option>{t.services.items.ac.title}</option>
                        <option>{t.services.items.cleaning.title}</option>
                    </select>
                </div>
                <div>
                    <label className="block text-sm font-semibold text-slate-700 mb-2">
                    {t.booking.form.date}
                    </label>
                    <div className="relative">
                        <input 
                        type="date" 
                        required
                        className="w-full px-4 py-3 rounded-lg border border-slate-300 focus:ring-2 focus:ring-primary-500 focus:border-primary-500 outline-none transition-all"
                        />
                        <Calendar className={`absolute top-3 ${dir === 'rtl' ? 'left-3' : 'right-3'} text-slate-400 pointer-events-none`} size={20} />
                    </div>
                </div>
              </div>

              <button 
                type="submit" 
                disabled={isSubmitting}
                className="w-full py-4 bg-slate-900 text-white font-bold rounded-xl hover:bg-slate-800 transition-all shadow-lg flex items-center justify-center gap-2 disabled:opacity-70 disabled:cursor-not-allowed"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="animate-spin" size={20} />
                    {t.booking.form.submitting}
                  </>
                ) : (
                  t.booking.form.submit
                )}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};