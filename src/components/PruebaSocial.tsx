/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { COMPANY_PARTNERS } from '../data';
import { Briefcase, ArrowUpRight, TrendingUp } from 'lucide-react';

export default function PruebaSocial() {
  return (
    <section className="bg-white py-12 border-b border-[#E5E2DA]" id="social-proof-section">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Intro sentence alignment */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-8">
          <div className="text-left">
            <span className="text-xs font-bold text-orange-600 tracking-wider uppercase inline-flex items-center gap-1">
              <TrendingUp className="h-3 w-3" />
              EMPLEABILIDAD CODERHUB
            </span>
            <h2 className="font-display text-xl sm:text-2xl font-black text-gray-900 tracking-tight mt-1">
              Únete a los miles de graduados que hoy trabajan en empresas líderes
            </h2>
          </div>
          <div className="flex items-center gap-2 bg-[#F5F5F0] border border-[#E5E5E0] rounded-xl px-4 py-2 self-start lg:self-auto">
            <Briefcase className="h-4 w-4 text-[#FF5C35]" />
            <span className="text-xs font-semibold text-gray-700">🔍 Bolsa de Empleo Activa</span>
          </div>
        </div>

        {/* Company placements grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {COMPANY_PARTNERS.map((partner) => {
            // Get brand-specific colors and letters for beautiful vector logo representation
            let brandColor = 'text-yellow-600';
            let brandBg = 'bg-yellow-50';
            let brandBorder = 'border-yellow-100';
            let logoText = 'Mercado';
            let logoAccent = 'Libre';

            if (partner.logoType === 'mercadolibre') {
              brandColor = 'text-[#ffe600]';
              brandBg = 'bg-[#ffe600]/8';
              brandBorder = 'border-[#ffe600]/20';
              logoText = 'Mercado';
              logoAccent = 'Libre';
            } else if (partner.logoType === 'rappi') {
              brandColor = 'text-[#FF5A19]';
              brandBg = 'bg-[#FF5A19]/5';
              brandBorder = 'border-[#FF5A19]/15';
              logoText = 'Rappi';
              logoAccent = '🍟';
            } else if (partner.logoType === 'globant') {
              brandColor = 'text-[#BFD730]';
              brandBg = 'bg-[#BFD730]/10';
              brandBorder = 'border-[#BFD730]/20';
              logoText = 'Glo';
              logoAccent = 'bant';
            } else if (partner.logoType === 'accenture') {
              brandColor = 'text-[#A100FF]';
              brandBg = 'bg-[#A100FF]/5';
              brandBorder = 'border-[#A100FF]/15';
              logoText = 'Accen';
              logoAccent = 'ture';
            } else if (partner.logoType === 'pedidosya') {
              brandColor = 'text-[#F93C4C]';
              brandBg = 'bg-[#F93C4C]/5';
              brandBorder = 'border-[#F93C4C]/15';
              logoText = 'Pedidos';
              logoAccent = 'Ya';
            } else if (partner.logoType === 'despegar') {
              brandColor = 'text-[#3E0A7F]';
              brandBg = 'bg-[#3E0A7F]/5';
              brandBorder = 'border-[#3E0A7F]/15';
              logoText = 'Despe';
              logoAccent = 'gar';
            }

            return (
              <div 
                key={partner.id} 
                className="group relative flex flex-col justify-between rounded-2xl border border-[#E5E5E0] bg-white p-4 text-left hover:shadow-xs transition duration-200"
                id={`brand-card-${partner.id}`}
              >
                {/* Brand visual simulation */}
                <div className="flex items-center justify-between mb-4">
                  <div className={`px-2.5 py-1.5 rounded-lg text-xs font-bold font-display ${brandBg} ${brandBorder} flex items-center gap-1`}>
                    <span className="text-[#111]">{logoText}</span>
                    <span className="text-orange-500 font-extrabold">{logoAccent}</span>
                  </div>
                  <ArrowUpRight className="h-3.5 w-3.5 text-gray-300 group-hover:text-gray-500 transition-colors" />
                </div>

                <div className="space-y-0.5">
                  <span className="font-sans text-[10px] font-bold text-gray-400 uppercase tracking-wider">Hired Gradates</span>
                  <div className="font-display text-lg font-extrabold text-[#111111]">
                    +{partner.count} Alumnos
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Dynamic global badge */}
        <div className="mt-6 text-center text-xs text-gray-500 font-medium">
          🌎 Alumnos empleados en toda Latinoamérica (México, Colombia, Argentina, Chile, Perú, etc.)
        </div>

      </div>
    </section>
  );
}
