/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import PruebaSocial from './components/PruebaSocial';
import BuscadorCursos from './components/BuscadorCursos';
import MetodologiaBento from './components/MetodologiaBento';
import CertificacionesAval from './components/CertificacionesAval';
import ComunidadTestimonios from './components/ComunidadTestimonios';
import Footer from './components/Footer';
import WhatsAppWidget from './components/WhatsAppWidget';

export default function App() {
  
  // Custom scroll navigation triggers
  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="min-h-screen bg-[#F5F5F0] font-sans antialiased text-[#1A1A1A] selection:bg-[#FF5C35] selection:text-white" id="main-application-container">
      {/* Premium Header */}
      <Header 
        onScrollToCourses={() => scrollToSection('courses-section')}
        onScrollToMethodology={() => scrollToSection('methodology-section')}
        onScrollToTestimonials={() => scrollToSection('testimonials-section')}
      />

      {/* Main content sections flow representing high CRO conversion funnel */}
      <main>
        
        {/* Banner Hero */}
        <Hero onScrollToCourses={() => scrollToSection('courses-section')} />

        {/* Graduated hire numbers indicator */}
        <PruebaSocial />

        {/* Interactive category and course finder catalogs */}
        <BuscadorCursos />

        {/* Dynamic Bento grid showcasing actual educational experiences */}
        <MetodologiaBento />

        {/* Institutional partner endorsements and review thumbnails */}
        <CertificacionesAval />

        {/* LinkedIn masonry alumni celebration grid */}
        <ComunidadTestimonios />

      </main>

      {/* Structured multi-column Footer */}
      <Footer />

      {/* Floating active interactive chat WhatsApp helper */}
      <WhatsAppWidget />
    </div>
  );
}
