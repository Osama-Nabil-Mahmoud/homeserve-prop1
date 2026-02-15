import React from 'react';
import { Header } from '@/components/Header';
import { Hero } from '@/components/Hero';
import { ServicesGrid } from '@/components/ServicesGrid';
import { BookingWidget } from '@/components/BookingWidget';
import { Footer } from '@/components/Footer';

// This is a Server Component. It renders the structure.
// Individual components are Client Components ("use client") to handle interactivity and translations safely.
export default function Home() {
  return (
    <main className="min-h-screen flex flex-col">
      <Header />
      <Hero />
      <ServicesGrid />
      <BookingWidget />
      <Footer />
    </main>
  );
}