/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { ArrowRight, Sparkles, Flame, CheckCircle, Shield, Award } from 'lucide-react';
import { motion } from 'motion/react';

interface HeroProps {
  onScrollToCourses: () => void;
}

export default function Hero({ onScrollToCourses }: HeroProps) {
  // Real countdown timer calculations
  const [timeLeft, setTimeLeft] = useState({
    hours: 4,
    minutes: 36,
    seconds: 12
  });

  useEffect(() => {
    const interval = setInterval(() => {
      setTimeLeft(prev => {
        if (prev.seconds > 0) {
          return { ...prev, seconds: prev.seconds - 1 };
        } else if (prev.minutes > 0) {
          return { ...prev, minutes: prev.minutes - 1, seconds: 59 };
        } else if (prev.hours > 0) {
          return { hours: prev.hours - 1, minutes: 59, seconds: 59 };
        } else {
          // Reset just for premium looking endless FOMO
          return { hours: 5, minutes: 42, seconds: 15 };
        }
      });
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="relative overflow-hidden bg-cream-texture pb-20 pt-16 lg:pb-28 lg:pt-24 border-b border-[#E5E5E0]" id="hero-section">
      {/* Decorative Bento Dot Grid pattern backdrop specified in the design HTML */}
      <div className="dot-grid opacity-30" />
      
      {/* Decorative Orbs resembling dynamic warmth */}
      <div className="absolute top-1/2 left-0 -translate-y-1/2 w-[340px] h-[340px] bg-[#FF5C35]/6 blur-[100px] rounded-full pointer-events-none" />
      <div className="absolute top-12 right-0 w-[420px] h-[420px] bg-amber-500/5 blur-[120px] rounded-full pointer-events-none" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Column 1: Copywriting + Trust badges */}
          <div className="lg:col-span-7 flex flex-col items-start gap-6 text-left">
            {/* Tag Coder */}
            <div className="inline-flex items-center gap-2 rounded-full border border-orange-250 bg-orange-100/65 px-3.5 py-1 text-xs font-semibold text-[#FF5C35]">
              <Flame className="h-4 w-4 fill-current animate-pulse text-[#FF5C35]" />
              <span>TEMPORADA INVERNAL • CAMPAÑA ACTIVA "HOT CODER"</span>
            </div>

            {/* Giant Title with Emotional Hook */}
            <h1 className="font-display text-4xl sm:text-5xl lg:text-6.5xl font-black tracking-tight text-gray-950 leading-none">
              ❄️ ¡NO TE CONGELES! <br className="hidden sm:inline" />
              Aprovecha hasta <br className="hidden sm:inline" />
              <span className="relative inline-block text-transparent bg-clip-text bg-gradient-to-r from-[#FF5C35] to-red-500">
                70% de Descuento
              </span>
            </h1>

            {/* Subtitle */}
            <p className="max-w-xl text-base sm:text-lg text-gray-700 leading-relaxed font-sans mt-2">
              Transforma tu futuro laboral estudiando en vivo con expertos en tecnología y diseño. Obtén una doble certificación internacional sin comprometer tus finanzas. Sin excusas.
            </p>

            {/* Financial Incentives Highlighted */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 w-full max-w-xl mt-2">
              <div className="rounded-2xl bg-white border border-[#E5E5E0] p-4 flex flex-col justify-center shadow-xs">
                <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">BECA GARANTIZADA</span>
                <span className="font-display text-3xl font-extrabold text-[#FF5C35] leading-none mt-1">70% OFF</span>
                <span className="text-xs text-gray-500 mt-1">En todas las carreras</span>
              </div>
              <div className="rounded-2xl bg-white border border-[#E5E5E0] p-4 flex flex-col justify-center shadow-xs">
                <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">FINANCIAMIENTO</span>
                <span className="font-display text-2.5xl font-extrabold text-gray-900 leading-none mt-1">+12 Meses</span>
                <span className="text-xs text-gray-500 mt-1">Sin intereses con tarjetas</span>
              </div>
              <div className="rounded-2xl bg-[#1A1A1A] p-4 grid-cols-1 hidden sm:flex flex-col justify-center text-white border border-black shadow-xs">
                <span className="text-[10px] font-bold text-gray-400 tracking-wider">RESTRICCIÓN</span>
                <span className="font-mono text-sm font-bold text-orange-400 leading-tight mt-1.5">&#62;_ PRIMERAS 50 Vacantes</span>
              </div>
            </div>

            {/* Simulated Live Action CTA & Timer */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 w-full mt-2">
              <button
                onClick={onScrollToCourses}
                className="flex items-center justify-center gap-3 rounded-2xl bg-[#FF5C35] px-8 py-4.5 text-base font-bold text-white shadow-md hover:bg-[#E04825] hover:-translate-y-0.5 active:scale-98 transition-all duration-200 cursor-pointer"
                id="hero-primary-cta"
              >
                Inscribirme con Descuento
                <ArrowRight className="h-5 w-5" />
              </button>

              {/* Countdown Timer with Border Accents */}
              <div className="rounded-2xl border border-dashed border-[#FF5C35] bg-[#FF5C35]/5 px-4.5 py-2.5 flex items-center justify-between gap-4">
                <div className="flex flex-col">
                  <span className="text-[9px] font-bold text-orange-600 tracking-widest uppercase">LA OFERTA EXPIRA EN:</span>
                  <div className="flex items-center gap-1.5 mt-0.5">
                    <span className="font-mono text-lg font-extrabold text-[#FF5C35] select-all">0{timeLeft.hours}h</span>
                    <span className="text-xs text-orange-400 font-bold">:</span>
                    <span className="font-mono text-lg font-extrabold text-[#FF5C35] select-all">{timeLeft.minutes < 10 ? `0${timeLeft.minutes}` : timeLeft.minutes}m</span>
                    <span className="text-xs text-orange-400 font-bold">:</span>
                    <span className="font-mono text-lg font-extrabold text-[#FF5C35] select-all">{timeLeft.seconds < 10 ? `0${timeLeft.seconds}` : timeLeft.seconds}s</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Dynamic Checkmarks showing Trust Signals */}
            <div className="flex flex-wrap items-center gap-x-6 gap-y-2 mt-4 text-xs font-medium text-gray-500">
              <span className="flex items-center gap-1.5">
                <CheckCircle className="h-4 w-4 text-green-600 shrink-0" /> Garantía de Devolución de 15 días
              </span>
              <span className="flex items-center gap-1.5">
                <Shield className="h-4 w-4 text-indigo-600 shrink-0" /> Clases en vivo de alta definición
              </span>
            </div>
          </div>

          {/* Column 2: Visual Concept Composition Card (The Campaign Hero Image) */}
          <div className="lg:col-span-5 flex justify-center">
            <div className="relative w-full max-w-sm sm:max-w-md bg-white border border-[#E5E5E0] rounded-3xl p-6 shadow-sm hover:shadow-md transition-shadow">
              {/* Badge */}
              <span className="absolute -top-3 -right-3 rotate-12 inline-flex items-center gap-1.5 bg-[#FF5C35] text-white font-display text-xs font-black tracking-wider shadow-md px-3.5 py-1.5 rounded-full">
                <Award className="h-4 w-4 text-amber-300" /> TOP RATED LATAM
              </span>

              {/* Main Content inside the Promo Box */}
              <div className="h-56 w-full rounded-2xl bg-gradient-to-tr from-amber-500 via-[#FF5C35] to-red-600 flex flex-col justify-between p-5 text-white relative overflow-hidden">
                <div className="absolute inset-0 bg-[radial-gradient(#ffffff12_1px,transparent_1px)] bg-[size:16px_16px] pointer-events-none" />
                
                {/* Floating tags */}
                <div className="flex items-center justify-between">
                  <span className="bg-white/20 text-white font-mono text-[9px] font-bold px-2 py-1 rounded-sm tracking-wider uppercase backdrop-blur-xs">CODERBECA</span>
                  <span className="bg-white text-[#FF5C35] text-[10px] font-bold px-2.5 py-1 rounded-full shadow-xs">HOT CODER ❄️🔥</span>
                </div>

                <div className="flex flex-col">
                  <span className="text-sm font-semibold tracking-wide text-amber-200 leading-none">Abono Mensual Estimado</span>
                  <span className="text-4xl sm:text-5xl font-display font-black tracking-tight mt-1 leading-none">
                    $495<span className="text-xl font-normal text-white/80"> MXN/mes</span>
                  </span>
                  <span className="text-xs text-white/80 mt-1">Financiado a 12 cuotas sin recargos.</span>
                </div>
              </div>

              {/* Quick interactive calculator simulation */}
              <div className="mt-5 space-y-4">
                <div className="flex items-center justify-between pb-3 border-b border-gray-100">
                  <div>
                    <div className="text-xs font-bold text-gray-500 uppercase tracking-widest">¿Por qué de CoderHub?</div>
                    <div className="text-xs text-gray-400 mt-0.5">Metodología Coderhouse adaptada</div>
                  </div>
                  <div className="text-right">
                    <span className="font-display text-sm font-black text-gray-800">COHORTES EN VIVO</span>
                  </div>
                </div>

                <div className="space-y-2.5 text-left">
                  <div className="flex items-center justify-between bg-[#F5F5F0] rounded-xl p-2.5 border border-[#E5E5E0]">
                    <div className="flex items-center gap-2">
                      <span className="flex h-6 w-6 items-center justify-center rounded bg-orange-100 text-[#FF5C35] text-[10px] font-bold animate-pulse">1</span>
                      <span className="text-xs font-semibold text-gray-700">Tutor asignado permanente</span>
                    </div>
                    <span className="text-[10px] font-bold text-green-600 bg-green-50 px-2 py-0.5 rounded-full">SOPORTE 1A1</span>
                  </div>
                  <div className="flex items-center justify-between bg-[#F5F5F0] rounded-xl p-2.5 border border-[#E5E5E0]">
                    <div className="flex items-center gap-2">
                      <span className="flex h-6 w-6 items-center justify-center rounded bg-indigo-100 text-indigo-600 text-[10px] font-bold">2</span>
                      <span className="text-xs font-semibold text-gray-700">Bolsa de empleo y reclutamiento</span>
                    </div>
                    <span className="text-[10px] font-bold text-indigo-600 bg-indigo-50 px-2 py-0.5 rounded-full">CODER MATCH</span>
                  </div>
                  <div className="flex items-center justify-between bg-[#F5F5F0] rounded-xl p-2.5 border border-[#E5E5E0]">
                    <div className="flex items-center gap-2">
                      <span className="flex h-6 w-6 items-center justify-center rounded bg-amber-100 text-amber-600 text-[10px] font-bold">3</span>
                      <span className="text-xs font-semibold text-gray-700">Tutor inteligente IA activo 24/7</span>
                    </div>
                    <span className="text-[10px] font-bold text-amber-600 bg-amber-50 px-2 py-0.5 rounded-full">IA CHAT</span>
                  </div>
                </div>

                {/* Micro interactivity showing dynamic simulated slots */}
                <div className="pt-2 text-center">
                  <div className="text-[10px] text-red-500 font-bold tracking-wider animate-pulse uppercase">⚠️ Quedan solo 7 vacantes para el Curso de IA</div>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
