/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Award, ShieldCheck, Play, ArrowRight, Star, Heart, Volume2 } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

const TESTIMONIAL_VIDEOS = [
  {
    id: 'vid-1',
    company: 'Mercado Libre',
    name: 'Paula Estévez',
    role: 'Head of Talent Acquisition',
    quote: '"El plan educativo de CoderHub responde exactamente a lo que buscamos en candidatos React Jr: rapidez de despliegue, entendimiento del negocio y trabajo ágil en equipo. Es un aval de contratación inmediato."',
    tag: 'DISEÑO & CODING',
    avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&q=80&w=150',
    stat: '94% de retención en equipos'
  },
  {
    id: 'vid-2',
    company: 'Rappi México',
    name: 'Santiago Benavidez',
    role: 'Growth Marketing Director',
    quote: '"La metodología intensiva con entregables auditados por expertos forma egresados listos para optimizar pautas en Meta Ads y analizar embudos GA4. Sabemos que lo que aprenden es aplicable desde el día uno."',
    tag: 'MARKETING & ANALÍTICA',
    avatar: 'https://images.unsplash.com/photo-1542178243-fcb159518574?auto=format&fit=crop&q=80&w=150',
    stat: '+40 egresados activos'
  },
  {
    id: 'vid-3',
    company: 'Globant',
    name: 'Andrés Villalobos',
    role: 'Technical Partner',
    quote: '"Para nosotros, que un egresado sepa no solo codificar sino defender su proyecto ante un jurado y tutores con feedback dinámico, es la diferencia clave en reclutamiento de tecnología."',
    tag: 'TECH & DEV',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=150',
    stat: 'Reclutamientos constantes'
  }
];

export default function CertificacionesAval() {
  const [activeVideo, setActiveVideo] = useState(TESTIMONIAL_VIDEOS[0]);
  const [likes, setLikes] = useState<Record<string, number>>({
    'vid-1': 112,
    'vid-2': 89,
    'vid-3': 142
  });
  const [hasLiked, setHasLiked] = useState<Record<string, boolean>>({});

  const handleLike = (id: string) => {
    if (hasLiked[id]) return;
    setLikes(prev => ({ ...prev, [id]: prev[id] + 1 }));
    setHasLiked(prev => ({ ...prev, [id]: true }));
  };

  return (
    <section className="bg-white py-20 border-b border-[#E5E5E0] relative overflow-hidden" id="accreditation-section">
      <div className="dot-grid opacity-20" />
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Giant Highlight Banner (Official Badge) */}
        <div className="bg-[#FF5C35] rounded-3xl p-8 sm:p-12 text-white text-left relative overflow-hidden shadow-sm mb-16">
          {/* Decorative background circle */}
          <div className="absolute top-1/2 right-0 -translate-y-1/2 w-[380px] h-[380px] bg-white/[0.04] rounded-full pointer-events-none" />
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center relative z-10">
            <div className="lg:col-span-8 space-y-4">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-white/20 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-white backdrop-blur-xs">
                <ShieldCheck className="h-4 w-4 text-emerald-300" /> VALIDEZ INTERNACIONAL VERIFICADA
              </span>
              <h2 className="font-display text-2.5xl sm:text-4xl font-black tracking-tight leading-tight">
                Certificaciones oficiales por empresas líderes
              </h2>
              <p className="font-sans text-white/95 text-sm sm:text-base max-w-2xl leading-relaxed">
                Tus diplomas no solo llevan el sello de CoderHub. Al egresar, obtienes una doble certificación aprobada por partners tecnológicos y académicos, con un código QR único en el Blockchain para verificación inmediata en LinkedIn o cualquier portal de talentos.
              </p>
              
              {/* Seals info */}
              <div className="flex flex-wrap items-center gap-x-6 gap-y-3 pt-2 text-xs font-semibold text-white/90">
                <span className="flex items-center gap-1.5 bg-[#111]/25 px-3 py-1.5 rounded-xl">🛡️ Aprobación curricular externa</span>
                <span className="flex items-center gap-1.5 bg-[#111]/25 px-3 py-1.5 rounded-xl">🔗 Registro imborrable QR</span>
                <span className="flex items-center gap-1.5 bg-[#111]/25 px-3 py-1.5 rounded-xl">🏆 Válido para bolsa CODER MATCH</span>
              </div>
            </div>

            <div className="lg:col-span-4 flex flex-col items-start lg:items-end justify-center">
              <div className="bg-white text-gray-900 rounded-2xl p-6 self-stretch border border-orange-400/20 shadow-md font-display text-left">
                <div className="text-xs font-mono font-bold text-gray-400">DOUBLE CERTIFICATE</div>
                <div className="text-xl font-black mt-1 text-[#111111] leading-tight">Cofundado en la Excelencia Académica</div>
                <div className="text-xs text-gray-500 mt-2">Dedicados a formar los perfiles técnicos de alto calibre que buscan los startups unicornios en LATAM.</div>
                
                <div className="flex items-center gap-2 mt-4 pt-4 border-t border-gray-100">
                  <span className="text-2xl font-sans">🇲🇽</span>
                  <div className="text-[10px] font-bold text-gray-400 leading-none uppercase">REGISTRO DE VALIDEZ OFICIAL EN MÉXICO</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Dynamic Video Testimonials Area */}
        <div className="text-left space-y-6">
          <div>
            <span className="text-xs font-bold text-[#FF5C35] uppercase tracking-wider">RECURSOS HUMANOS AVALA NUESTRO MÁSTER</span>
            <h3 className="font-display text-xl sm:text-2xl font-black text-gray-955 tracking-tight mt-1">
              Testimonios de empresas aliadas que contratan
            </h3>
            <p className="text-xs sm:text-sm text-gray-400 max-w-2xl mt-1">Navega por las opiniones directas de reclutadores y directores de pauta que reclutan talento egresado.</p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch pt-2">
            
            {/* Interactive video simulator (Live quote highlight) (5 cols on lg) */}
            <div className="lg:col-span-5 bg-gradient-to-br from-[#111111] to-neutral-950 text-white rounded-3xl p-6 flex flex-col justify-between relative overflow-hidden shadow-sm border border-neutral-800">
              <div className="absolute inset-0 bg-[#FF5C35]/6 blur-[80px] pointer-events-none" />
              
              <div className="flex items-center justify-between border-b border-white/5 pb-4">
                <div className="flex items-center gap-2.5">
                  <div className="h-10 w-10 rounded-full border border-[#FF5C35] overflow-hidden">
                    <img src={activeVideo.avatar} alt={activeVideo.name} className="h-full w-full object-cover" referrerPolicy="no-referrer" />
                  </div>
                  <div>
                    <h4 className="font-display text-sm font-bold">{activeVideo.name}</h4>
                    <p className="text-[10px] text-gray-400">{activeVideo.role} @ <strong>{activeVideo.company}</strong></p>
                  </div>
                </div>
                <span className="text-xs font-bold text-amber-400 bg-amber-400/15 px-2 py-0.5 rounded uppercase">{activeVideo.tag}</span>
              </div>

              {/* Quotes */}
              <div className="my-6 space-y-4">
                <div className="text-white/40 font-serif text-5xl leading-none select-none">“</div>
                <p className="font-sans text-sm sm:text-base leading-relaxed text-gray-200 italic -mt-4">
                  {activeVideo.quote}
                </p>
                <div className="flex items-center gap-1.5 text-xs font-mono text-[#FF5C35]">
                  <Volume2 className="h-4 w-4" />
                  <span>{activeVideo.stat}</span>
                </div>
              </div>

              {/* Simulated Reactions */}
              <div className="border-t border-white/5 pt-4 flex items-center justify-between">
                <button 
                  onClick={() => handleLike(activeVideo.id)}
                  className={`flex items-center gap-1.5 text-xs font-bold px-3.5 py-1.5 rounded-lg transition ${hasLiked[activeVideo.id] ? 'text-[#FF5C35] bg-[#FF5C35]/10' : 'text-gray-400 bg-white/5 hover:bg-white/10'}`}
                >
                  <Heart className={`h-3.5 w-3.5 ${hasLiked[activeVideo.id] ? 'fill-current' : ''}`} />
                  <span>Sustentar ({likes[activeVideo.id]} Reclutadores)</span>
                </button>
                <span className="text-[10px] text-gray-500 font-mono">AVAL CONFIRMADO 👤</span>
              </div>
            </div>

            {/* Selector list (7 cols on lg) */}
            <div className="lg:col-span-7 flex flex-col justify-center gap-4 text-left">
              <span className="text-xs font-bold text-gray-400 uppercase tracking-widest block mb-1">Paso 2: Selecciona para escuchar su testimonio de negocio</span>
              <div className="space-y-3">
                {TESTIMONIAL_VIDEOS.map((item) => {
                  const isSelected = activeVideo.id === item.id;
                  return (
                    <button
                      key={item.id}
                      onClick={() => setActiveVideo(item)}
                      className={`w-full p-4.5 rounded-2xl border text-left flex items-start sm:items-center justify-between gap-4 cursor-pointer transition-all ${isSelected ? 'bg-orange-50/70 border-[#FF5C35] shadow-xs font-medium' : 'bg-white hover:bg-gray-50 border-[#E5E5E0]'}`}
                    >
                      <div className="flex items-center gap-4">
                        {/* Play button simulated thumbnail */}
                        <div className={`h-11 w-11 rounded-full flex items-center justify-center shrink-0 border transition-all ${isSelected ? 'bg-[#FF5C35] border-[#FF5C35] text-white' : 'bg-[#F5F5F0] border-[#E5E5E0] text-gray-600'}`}>
                          <Play className={`h-4.5 w-4.5 ${isSelected ? 'fill-current' : ''}`} />
                        </div>

                        <div>
                          <div className="text-xs font-bold text-gray-400 uppercase tracking-wider">{item.company}</div>
                          <h4 className="font-display text-sm sm:text-base font-black text-[#111] mt-0.5">{item.name}</h4>
                          <p className="text-xs text-gray-500">{item.role}</p>
                        </div>
                      </div>

                      <div className="text-right shrink-0">
                        <span className={`text-[10px] font-bold px-2.5 py-1 rounded-full ${isSelected ? 'bg-[#FF5C35] text-white' : 'bg-gray-105 text-gray-500'}`}>
                          {isSelected ? 'ESCUCHANDO 🔊' : 'PRESIONAR'}
                        </span>
                      </div>
                    </button>
                  );
                })}
              </div>

              {/* Final statistics row of trust */}
              <div className="grid grid-cols-2 gap-4 mt-2">
                <div className="p-3 border border-dashed border-[#E5E5E0] rounded-xl text-left bg-[#F5F5F0]">
                  <span className="text-2xl">🚀</span>
                  <div className="text-lg font-bold text-gray-950 mt-1 leading-none">9/10 Alumnos</div>
                  <div className="text-[10px] text-gray-400 mt-1">Mejoran significativamente sus métricas laborales al egresar de CoderHub.</div>
                </div>
                <div className="p-3 border border-dashed border-[#E5E5E0] rounded-xl text-left bg-[#F5F5F0]">
                  <span className="text-2xl">💼</span>
                  <div className="text-lg font-bold text-gray-955 mt-1 leading-none">+80 Partners</div>
                  <div className="text-[10px] text-gray-400 mt-1">Empresas que reclutan egresados directamente en sus equipos internos.</div>
                </div>
              </div>

            </div>

          </div>
        </div>

      </div>
    </section>
  );
}
