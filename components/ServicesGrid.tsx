"use client";

import React from 'react';
import { useSettings } from '../context/SettingsProvider';
import { Wrench, Zap, Sparkles, Fan, Hammer, PaintRoller } from 'lucide-react';

export const ServicesGrid = () => {
  const { t } = useSettings();

  const services = [
    { id: 'plumbing', icon: Wrench, color: 'text-blue-600 bg-blue-100' },
    { id: 'electrical', icon: Zap, color: 'text-yellow-600 bg-yellow-100' },
    { id: 'ac', icon: Fan, color: 'text-cyan-600 bg-cyan-100' },
    { id: 'cleaning', icon: Sparkles, color: 'text-purple-600 bg-purple-100' },
    { id: 'carpentry', icon: Hammer, color: 'text-orange-600 bg-orange-100' },
    { id: 'painting', icon: PaintRoller, color: 'text-pink-600 bg-pink-100' },
  ];

  return (
    <section id="services" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl font-bold text-slate-900 sm:text-4xl mb-4">{t.services.title}</h2>
          <p className="text-lg text-slate-600">{t.services.subtitle}</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service) => {
            // eslint-disable-next-line @typescript-eslint/no-explicit-any
            const serviceData = (t.services.items as any)[service.id];
            return (
              <div key={service.id} className="group p-8 bg-slate-50 rounded-2xl border border-slate-100 hover:border-primary-200 hover:shadow-xl hover:shadow-primary-900/5 transition-all duration-300">
                <div className={`w-14 h-14 rounded-xl ${service.color} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}>
                  <service.icon size={28} />
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-3 group-hover:text-primary-600 transition-colors">
                  {serviceData.title}
                </h3>
                <p className="text-slate-600 leading-relaxed">
                  {serviceData.desc}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};