/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Send, Instagram, Linkedin, Twitter, Youtube, Facebook, Mail, CheckCircle2, ChevronRight, Globe } from 'lucide-react';

export default function Footer() {
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [isSubscribed, setIsSubscribed] = useState(false);

  const handleSub = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newsletterEmail) return;
    setIsSubscribed(true);
    setTimeout(() => {
      setNewsletterEmail('');
      setIsSubscribed(false);
    }, 4000);
  };

  return (
    <footer className="bg-[#111111] text-neutral-300 pt-20 pb-10 font-sans border-t border-neutral-800" id="footer-section">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Upper Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 border-b border-neutral-800 pb-16">
          
          {/* Column 1: Logo & Brand Pitch (4 cols on lg) */}
          <div className="lg:col-span-4 space-y-4 text-left">
            <a href="#" className="flex items-center gap-2 font-display">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#FF5C35] text-white">
                <span className="font-display text-xl font-black italic tracking-tighter">C</span>
              </div>
              <span className="font-display text-lg font-extrabold tracking-tight text-white leading-none">Coder<span className="text-[#FF5C35]">Hub</span></span>
            </a>
            <p className="text-xs text-neutral-400 leading-relaxed max-w-sm">
              Una plataforma educativa de alta conversión diseñada para democratizar destrezas de programación, diseño y marketing digital bajo un formato de cohorte en vivo y mentorías 1a1.
            </p>
            {/* Social media circle buttons */}
            <div className="flex gap-2.5 pt-2">
              <a href="#" className="h-8.5 w-8.5 rounded-full bg-neutral-800 hover:bg-[#FF5C35] hover:text-white flex items-center justify-center transition-colors text-neutral-400">
                <Instagram className="h-4 w-4" />
              </a>
              <a href="#" className="h-8.5 w-8.5 rounded-full bg-neutral-800 hover:bg-[#FF5C35] hover:text-white flex items-center justify-center transition-colors text-neutral-400">
                <Linkedin className="h-4 w-4" />
              </a>
              <a href="#" className="h-8.5 w-8.5 rounded-full bg-neutral-800 hover:bg-[#FF5C35] hover:text-white flex items-center justify-center transition-colors text-neutral-400">
                <Twitter className="h-4 w-4" />
              </a>
              <a href="#" className="h-8.5 w-8.5 rounded-full bg-neutral-800 hover:bg-[#FF5C35] hover:text-white flex items-center justify-center transition-colors text-neutral-400">
                <Youtube className="h-4 w-4" />
              </a>
              <a href="#" className="h-8.5 w-8.5 rounded-full bg-neutral-800 hover:bg-[#FF5C35] hover:text-white flex items-center justify-center transition-colors text-neutral-400">
                <Facebook className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Column 2: Educación (2 cols) */}
          <div className="lg:col-span-2 text-left space-y-4">
            <h4 className="text-xs font-bold text-white uppercase tracking-widest">Educación</h4>
            <ul className="space-y-2.5 text-xs text-neutral-400 font-medium">
              <li><a href="#" className="hover:text-[#FF5C35] transition-colors flex items-center gap-1">Carreras de Tecnología <ChevronRight className="h-3 w-3 text-neutral-600" /></a></li>
              <li><a href="#" className="hover:text-[#FF5C35] transition-colors flex items-center gap-1">Diseño UX/UI Avanzado <ChevronRight className="h-3 w-3 text-neutral-600" /></a></li>
              <li><a href="#" className="hover:text-[#FF5C35] transition-colors flex items-center gap-1">Inteligencia Artificial <ChevronRight className="h-3 w-3 text-neutral-600" /></a></li>
              <li><a href="#" className="hover:text-[#FF5C35] transition-colors flex items-center gap-1">Marketing Digital <ChevronRight className="h-3 w-3 text-neutral-600" /></a></li>
              <li><a href="#" className="hover:text-[#FF5C35] transition-colors flex items-center gap-1">Diplomaturas <ChevronRight className="h-3 w-3 text-neutral-600" /></a></li>
            </ul>
          </div>

          {/* Column 3: Comunidad & Equipo (2 cols) */}
          <div className="lg:col-span-2 text-left space-y-4">
            <h4 className="text-xs font-bold text-white uppercase tracking-widest">Comunidad</h4>
            <ul className="space-y-2.5 text-xs text-neutral-400 font-medium">
              <li><a href="#" className="hover:text-[#FF5C35] transition-colors">Graduados Coderhouse</a></li>
              <li><a href="#" className="hover:text-[#FF5C35] transition-colors">Quiero Ser Tutor</a></li>
              <li><a href="#" className="hover:text-[#FF5C35] transition-colors">Servicios Corporativos</a></li>
              <li><a href="#" className="hover:text-[#FF5C35] transition-colors">Bolsa CODER MATCH</a></li>
              <li><a href="#" className="hover:text-[#FF5C35] transition-colors">Blog Académico</a></li>
            </ul>
          </div>

          {/* Column 4: Newsletter Subscription (4 cols on lg) */}
          <div className="lg:col-span-4 text-left space-y-4">
            <h4 className="text-xs font-bold text-white uppercase tracking-widest">Recibe Promociones Exclusivas</h4>
            <p className="text-xs text-neutral-400 leading-relaxed">
              Suscríbete y mantente al día con las convocatorias de CoderBeca del 70% y descuentos estacionales de Hot Coder sin spam.
            </p>

            {isSubscribed ? (
              <div className="bg-emerald-950/40 border border-emerald-800 rounded-xl p-3 flex items-start gap-2 text-emerald-300 font-sans">
                <CheckCircle2 className="h-4.5 w-4.5 text-emerald-400 shrink-0 mt-0.5" />
                <div>
                  <div className="text-xs font-bold text-emerald-100 font-sans">¡Suscripción confirmada!</div>
                  <div className="text-[10px] mt-0.5 font-sans">Recibirás un cupón extra del 5% de descuento en tu correo.</div>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSub} className="flex gap-2">
                <div className="relative flex-1">
                  <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-neutral-500" />
                  <input 
                    required
                    type="email" 
                    value={newsletterEmail}
                    onChange={(e) => setNewsletterEmail(e.target.value)}
                    placeholder="tu-correo@empresa.com" 
                    className="w-full bg-neutral-900 border border-neutral-850 text-xs rounded-xl pl-9.5 pr-3 py-3 text-white placeholder-neutral-500 focus:outline-none focus:border-[#FF5C35] transition"
                  />
                </div>
                <button 
                  type="submit" 
                  className="bg-[#FF5C35] hover:bg-[#E04825] text-white p-3 rounded-xl transition cursor-pointer"
                  aria-label="Registrarse"
                >
                  <Send className="h-3.5 w-3.5" />
                </button>
              </form>
            )}
            <div className="text-[10px] text-neutral-500 font-medium">✓ Desuscripción directa disponible en cualquier correo.</div>
          </div>

        </div>

        {/* Lower row */}
        <div className="flex flex-col sm:flex-row items-center justify-between pt-8 gap-4 font-sans text-xs text-neutral-500">
          <div className="flex flex-col sm:flex-row items-center gap-4">
            <span>© 2026 CoderHub Inc. Basado en el exitoso formato de CoderHouse México. Todos los derechos reservados.</span>
          </div>
          
          <div className="flex items-center gap-1.5 bg-neutral-900 border border-neutral-805 px-3 py-1.5 rounded-lg text-neutral-400 font-medium">
            <Globe className="h-3.5 w-3.5 text-neutral-500" />
            <span>Selección de cobertura: LATAM (Soporte Multi-región)</span>
          </div>
        </div>

      </div>
    </footer>
  );
}
