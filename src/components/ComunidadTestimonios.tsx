/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { LINKEDIN_TESTIMONIALS } from '../data';
import { ThumbsUp, MessageSquare, Share2, Send, Heart, Award, CheckCircle } from 'lucide-react';
import { motion } from 'motion/react';

export default function ComunidadTestimonios() {
  const [likesState, setLikesState] = useState<Record<string, number>>(() => {
    const initialLikes: Record<string, number> = {};
    LINKEDIN_TESTIMONIALS.forEach(t => {
      initialLikes[t.id] = t.likesCount;
    });
    return initialLikes;
  });

  const [hasLiked, setHasLiked] = useState<Record<string, boolean>>({});

  const toggleReact = (id: string) => {
    if (hasLiked[id]) {
      setLikesState(prev => ({ ...prev, [id]: prev[id] - 1 }));
      setHasLiked(prev => ({ ...prev, [id]: false }));
    } else {
      setLikesState(prev => ({ ...prev, [id]: prev[id] + 1 }));
      setHasLiked(prev => ({ ...prev, [id]: true }));
    }
  };

  return (
    <section className="bg-cream-texture py-20 border-b border-[#E5E5E0] relative overflow-hidden" id="testimonials-section">
      <div className="dot-grid opacity-25" />
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-bold text-[#FF5C35] bg-[#FF5C35]/10 px-3 py-1 rounded-full uppercase tracking-wider">
            NUESTROS GRADUADOS COMPARTEN SU LOGRO
          </span>
          <h2 className="font-display text-3xl sm:text-4.5xl font-black text-gray-950 tracking-tight mt-3">
            La comunidad de graduados más grande de Latinoamérica
          </h2>
          <p className="font-sans text-gray-600 mt-3 text-base sm:text-lg">
            No vendemos humo. Aquí están las publicaciones reales de nuestros alumnos celebrando sus diplomas, ascensos y transiciones laborales en LinkedIn.
          </p>
        </div>

        {/* Masonry-inspired staggered Grid layouts */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-start">
          {LINKEDIN_TESTIMONIALS.map((post) => {
            const liked = hasLiked[post.id];
            
            return (
              <div 
                key={post.id}
                className="bg-white border border-[#E5E5E0] rounded-2xl p-5 text-left shadow-sm hover:shadow-md transition-shadow relative"
                id={`linkedin-post-${post.id}`}
              >
                {/* LinkedIn style Top Header */}
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-3">
                    <div className="h-11 w-11 rounded-full overflow-hidden border border-gray-200">
                      <img src={post.avatar} alt={post.studentName} className="h-full w-full object-cover" referrerPolicy="no-referrer" />
                    </div>
                    <div>
                      <h4 className="text-sm font-bold text-gray-950 flex items-center gap-1">
                        {post.studentName} 
                        <span className="text-[10px] bg-blue-50 text-blue-600 px-1 py-0.5 rounded font-mono font-bold">1er</span>
                      </h4>
                      <p className="text-[11px] text-gray-400 font-sans leading-none mt-1">
                        {post.role} @ <strong className="text-gray-700">{post.company}</strong>
                      </p>
                      <p className="text-[9px] text-gray-400 mt-0.5">Publicado • {post.cohortDate}</p>
                    </div>
                  </div>

                  {/* Connect Blue state indicator */}
                  <span className="text-xs font-semibold text-blue-600 bg-blue-50 px-3 py-1 rounded-full border border-blue-100 uppercase tracking-wide">
                    ✓ Graduado Coder
                  </span>
                </div>

                {/* Body paragraph copy of post */}
                <p className="text-xs sm:text-sm text-gray-600 leading-relaxed font-sans mt-4 whitespace-pre-wrap">
                  {post.postContent}
                </p>

                {/* Embedded Certificate Visual representation */}
                <div className="mt-4 bg-[#F5F5F0] border border-[#E5E5E0] rounded-2xl p-4 flex items-center justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <div className="h-10 w-10 rounded-xl bg-orange-100 flex items-center justify-center text-[#FF5C35] shrink-0">
                      <Award className="h-5.5 w-5.5" />
                    </div>
                    <div>
                      <span className="text-[9px] font-bold text-[#FF5C35] uppercase tracking-widest block leading-none">CERTIFICATE ID: CH-{Math.floor(Math.random() * 800) + 100}</span>
                      <h5 className="font-display text-xs sm:text-sm font-extrabold text-[#111] leading-tight mt-1">{post.certificateTitle}</h5>
                      <span className="text-[10px] text-gray-400 flex items-center gap-1 mt-0.5">
                        <CheckCircle className="h-3 w-3 text-green-600" /> Acreditación oficial Blockchain
                      </span>
                    </div>
                  </div>
                  <span className="text-[10px] font-bold text-gray-400 border border-[#E5E5E0] bg-white rounded-lg px-2 py-1 shrink-0 select-all font-mono">VER QR</span>
                </div>

                {/* Reaction count row */}
                <div className="border-b border-gray-100 py-3 mt-4 flex items-center justify-between text-xs text-gray-400">
                  <span className="flex items-center gap-1">
                    <span className="inline-flex h-4 w-4 items-center justify-center rounded-full bg-blue-500 text-white text-[9px] font-bold">👍</span>
                    <span className="inline-flex h-4 w-4 items-center justify-center rounded-full bg-red-500 text-white text-[9px] font-bold -ml-1.5">❤️</span>
                    <span className="font-medium text-gray-550">{likesState[post.id]} reacciones</span>
                  </span>
                  <span>{post.commentsCount} comentarios</span>
                </div>

                {/* Action Interactive Bar */}
                <div className="flex items-center justify-around pt-2 text-xs font-semibold text-gray-500">
                  <button 
                    onClick={() => toggleReact(post.id)}
                    className={`flex items-center gap-1 px-3 py-1.5 rounded-lg hover:bg-gray-50 transition cursor-pointer ${liked ? 'text-blue-600' : ''}`}
                  >
                    <ThumbsUp className={`h-4 w-4 ${liked ? 'fill-current text-blue-600' : ''}`} />
                    <span>Sustentar</span>
                  </button>
                  <button className="flex items-center gap-1 px-3 py-1.5 rounded-lg hover:bg-gray-50 transition">
                    <MessageSquare className="h-4 w-4" />
                    <span>Opinar</span>
                  </button>
                  <button className="flex items-center gap-1 px-3 py-1.5 rounded-lg hover:bg-gray-50 transition">
                    <Share2 className="h-4 w-4" />
                    <span>Compartir</span>
                  </button>
                </div>

              </div>
            );
          })}
        </div>

        {/* Summary metric callout */}
        <div className="mt-12 bg-white rounded-2xl border border-[#E5E5E0] p-6 text-center max-w-xl mx-auto shadow-sm">
          <div className="font-display text-3xl font-black text-[#FF5C35]">+45,000 Alumnos</div>
          <div className="text-sm font-semibold text-gray-990 mt-1">Conectados activamente en los canales del Metaverso CoderHub</div>
          <div className="text-xs text-gray-400 mt-1.5">¡Reclutadores revisando perfiles de graduados en el canal de bolsa de trabajo a diario!</div>
        </div>

      </div>
    </section>
  );
}
