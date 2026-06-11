/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { BookOpen, MapPin, Menu, X, ArrowRight, Sparkles, ChevronDown } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface HeaderProps {
  onScrollToCourses: () => void;
  onScrollToMethodology: () => void;
  onScrollToTestimonials: () => void;
}

const COUNTRIES = [
  { code: 'MX', name: 'México', flag: '🇲🇽' },
  { code: 'AR', name: 'Argentina', flag: '🇦🇷' },
  { code: 'CO', name: 'Colombia', flag: '🇨🇴' },
  { code: 'CL', name: 'Chile', flag: '🇨🇱' },
  { code: 'PE', name: 'Perú', flag: '🇵🇪' },
];

export default function Header({ onScrollToCourses, onScrollToMethodology, onScrollToTestimonials }: HeaderProps) {
  const [selectedCountry, setSelectedCountry] = useState(COUNTRIES[0]);
  const [isCountryDropdownOpen, setIsCountryDropdownOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<'cursos' | 'carreras' | 'diplomaturas' | null>(null);

  const toggleDropdown = (type: 'cursos' | 'carreras' | 'diplomaturas') => {
    setActiveDropdown(activeDropdown === type ? null : type);
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b border-[#E5E5E0] bg-white/95 backdrop-blur-md">
      {/* Top Banner Alert for High Conversion */}
      <div className="bg-[#111111] py-2 text-center text-xs font-medium text-white px-4 flex items-center justify-center gap-2">
        <span className="inline-flex items-center gap-1 rounded bg-[#FF5C35] px-1.5 py-0.5 text-[10px] font-bold tracking-wider text-white">HOY</span>
        <span>🔥 <strong>HOT CODER:</strong> Hasta 70% OFF + 12 meses sin intereses. ¡Termina pronto!</span>
      </div>

      <div className="mx-auto flex h-18 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Left Side: Logo */}
        <div className="flex items-center gap-8">
          <a href="#" className="flex items-center gap-2" id="header-logo-container">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#FF5C35] text-white shadow-sm">
              <span className="font-display text-2xl font-black italic tracking-tighter">C</span>
            </div>
            <div className="flex flex-col">
              <span className="font-display text-xl font-extrabold tracking-tight text-[#111] leading-none">Coder<span className="text-[#FF5C35]">Hub</span></span>
              <span className="font-mono text-[9px] tracking-widest text-gray-500 uppercase">ACADEMIA</span>
            </div>
          </a>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-1">
            {/* Cursos Selector */}
            <div className="relative">
              <button 
                onClick={() => toggleDropdown('cursos')}
                className="flex items-center gap-1 rounded-lg px-3 py-2 text-sm font-medium text-gray-700 hover:bg-[#F2EFE8] transition-colors"
                id="header-nav-cursos"
              >
                Cursos
                <ChevronDown className={`h-4 w-4 text-gray-400 transition-transform duration-200 ${activeDropdown === 'cursos' ? 'rotate-180' : ''}`} />
              </button>
              {activeDropdown === 'cursos' && (
                <>
                  <div className="fixed inset-0 z-10" onClick={() => setActiveDropdown(null)} />
                  <div className="absolute left-0 mt-2 w-64 rounded-xl border border-[#E5E2DA] bg-white p-2 shadow-lg z-20">
                    <div className="p-2 text-xs font-bold text-gray-400 uppercase tracking-wider">Cursos Cortos</div>
                    <button onClick={() => { onScrollToCourses(); setActiveDropdown(null); }} className="flex w-full items-center gap-3 rounded-lg p-2 text-left text-sm text-gray-700 hover:bg-[#FCFAF6] transition-colors">
                      <span className="text-lg">🤖</span>
                      <div>
                        <div className="font-semibold">Inteligencia Artificial</div>
                        <div className="text-xs text-gray-400">Prompting y Agentes autónomos</div>
                      </div>
                    </button>
                    <button onClick={() => { onScrollToCourses(); setActiveDropdown(null); }} className="flex w-full items-center gap-3 rounded-lg p-2 text-left text-sm text-gray-700 hover:bg-[#FCFAF6] transition-colors">
                      <span className="text-lg">🎨</span>
                      <div>
                        <div className="font-semibold">Diseño UX/UI Avanzado</div>
                        <div className="text-xs text-gray-400">Figma, prototipos e investigación</div>
                      </div>
                    </button>
                    <button onClick={() => { onScrollToCourses(); setActiveDropdown(null); }} className="flex w-full items-center gap-3 rounded-lg p-2 text-left text-sm text-gray-700 hover:bg-[#FCFAF6] transition-colors">
                      <span className="text-lg">📊</span>
                      <div>
                        <div className="font-semibold">Analítica de Datos</div>
                        <div className="text-xs text-gray-400">SQL, Python y Power BI dashboards</div>
                      </div>
                    </button>
                  </div>
                </>
              )}
            </div>

            {/* Carreras */}
            <div className="relative">
              <button 
                onClick={() => toggleDropdown('carreras')}
                className="flex items-center gap-1 rounded-lg px-3 py-2 text-sm font-medium text-gray-700 hover:bg-[#F2EFE8] transition-colors"
                id="header-nav-carreras"
              >
                Carreras
                <ChevronDown className={`h-4 w-4 text-gray-400 transition-transform duration-200 ${activeDropdown === 'carreras' ? 'rotate-180' : ''}`} />
              </button>
              {activeDropdown === 'carreras' && (
                <>
                  <div className="fixed inset-0 z-10" onClick={() => setActiveDropdown(null)} />
                  <div className="absolute left-0 mt-2 w-72 rounded-xl border border-[#E5E2DA] bg-white p-2 shadow-lg z-20">
                    <div className="p-2 text-xs font-bold text-gray-400 uppercase tracking-wider">Trayectos Completos</div>
                    <button onClick={() => { onScrollToCourses(); setActiveDropdown(null); }} className="flex w-full items-center gap-3 rounded-lg p-2.5 text-left text-sm text-gray-700 hover:bg-[#FCFAF6] transition-colors">
                      <span className="text-lg">💻</span>
                      <div>
                        <div className="font-semibold">Desarrollo Web Full Stack</div>
                        <div className="text-xs text-gray-500">React, Node, Mongo, metodologías ágiles</div>
                      </div>
                    </button>
                    <button onClick={() => { onScrollToCourses(); setActiveDropdown(null); }} className="flex w-full items-center gap-3 rounded-lg p-2.5 text-left text-sm text-gray-700 hover:bg-[#FCFAF6] transition-colors">
                      <span className="text-lg">🚀</span>
                      <div>
                        <div className="font-semibold">Growth Marketing & Analytics</div>
                        <div className="text-xs text-gray-500">Adquisición avanzada, CRO y embudos</div>
                      </div>
                    </button>
                  </div>
                </>
              )}
            </div>

            <button onClick={onScrollToMethodology} className="rounded-lg px-3 py-2 text-sm font-medium text-gray-700 hover:bg-[#E5E5E0]/50 transition-colors">
              Metodología
            </button>
            <button onClick={onScrollToTestimonials} className="rounded-lg px-3 py-2 text-sm font-medium text-gray-700 hover:bg-[#E5E5E0]/50 transition-colors">
              Graduados
            </button>
            <span className="inline-flex items-center gap-1 rounded bg-[#FF5C35]/10 px-2 py-0.5 text-xs font-bold text-[#FF5C35]">
              <Sparkles className="h-3 w-3" />
              Tutor IA
            </span>
          </nav>
        </div>

        {/* Right Side: Country & CTA & Mobile menu toggle */}
        <div className="flex items-center gap-4">
          {/* Country Selector (Desktop) */}
          <div className="relative hidden md:block">
            <button
              onClick={() => setIsCountryDropdownOpen(!isCountryDropdownOpen)}
              className="flex items-center gap-2 rounded-lg border border-[#E5E5E0] bg-white px-3 py-1.5 text-sm font-medium text-gray-700 hover:bg-[#F5F5F0]"
              id="country-selector-btn"
            >
              <span>{selectedCountry.flag}</span>
              <span>{selectedCountry.code}</span>
              <ChevronDown className="h-4 w-4 text-gray-400" />
            </button>

            {isCountryDropdownOpen && (
              <>
                <div className="fixed inset-0 z-10" onClick={() => setIsCountryDropdownOpen(false)} />
                <div className="absolute right-0 mt-2 w-40 rounded-xl border border-[#E5E5E0] bg-white p-1 shadow-lg z-20">
                  {COUNTRIES.map((country) => (
                    <button
                      key={country.code}
                      onClick={() => {
                        setSelectedCountry(country);
                        setIsCountryDropdownOpen(false);
                      }}
                      className="flex w-full items-center gap-3 rounded-lg px-3 py-2 text-left text-sm text-gray-700 hover:bg-[#F5F5F0] transition-colors"
                    >
                      <span className="text-base">{country.flag}</span>
                      <span className="font-medium">{country.name}</span>
                    </button>
                  ))}
                </div>
              </>
            )}
          </div>

          {/* Featured Header Button CTA */}
          <button
            onClick={onScrollToCourses}
            className="hidden sm:inline-flex items-center justify-center gap-2 rounded-xl bg-[#FF5C35] px-5 py-2.5 text-sm font-bold text-white shadow-sm hover:bg-[#E04825] active:scale-98 transition-all cursor-pointer"
            id="register-header-cta"
          >
            Ver Formaciones
            <ArrowRight className="h-4 w-4" />
          </button>

          {/* Mobile Hamburguer */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="rounded-xl border border-[#E5E5E0] p-2.5 lg:hidden bg-white hover:bg-[#F5F5F0]"
            aria-label="Toggle menu"
            id="mobile-drawer-toggle"
          >
            {isMobileMenuOpen ? <X className="h-5 w-5 text-gray-700" /> : <Menu className="h-5 w-5 text-gray-700" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer (AnimatePresence) */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.4 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 top-[114px] z-40 bg-black/60 lg:hidden"
              onClick={() => setIsMobileMenuOpen(false)}
            />
            <motion.div
              initial={{ y: -30, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -30, opacity: 0 }}
              transition={{ duration: 0.15 }}
              className="absolute left-0 right-0 top-[114px] z-50 border-b border-[#E5E2DA] bg-[#FCFAF6] p-6 shadow-xl lg:hidden max-h-[80vh] overflow-y-auto"
            >
              <div className="space-y-4">
                <div className="font-display text-xs font-bold text-gray-400 uppercase tracking-widest border-b border-gray-200 pb-1">
                  Nuestras Formaciones
                </div>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    onClick={() => { onScrollToCourses(); setIsMobileMenuOpen(false); }}
                    className="flex flex-col gap-1 rounded-xl border border-[#E5E2DA] bg-white p-3 text-left hover:border-[#FF5A36]"
                  >
                    <span className="text-xl">🤖</span>
                    <span className="font-semibold text-sm">IA Avanzada</span>
                  </button>
                  <button
                    onClick={() => { onScrollToCourses(); setIsMobileMenuOpen(false); }}
                    className="flex flex-col gap-1 rounded-xl border border-[#E5E2DA] bg-white p-3 text-left hover:border-[#FF5A36]"
                  >
                    <span className="text-xl">💻</span>
                    <span className="font-semibold text-sm">Programación</span>
                  </button>
                  <button
                    onClick={() => { onScrollToCourses(); setIsMobileMenuOpen(false); }}
                    className="flex flex-col gap-1 rounded-xl border border-[#E5E2DA] bg-white p-3 text-left hover:border-[#FF5A36]"
                  >
                    <span className="text-xl">🎨</span>
                    <span className="font-semibold text-sm">Diseño UX/UI</span>
                  </button>
                  <button
                    onClick={() => { onScrollToCourses(); setIsMobileMenuOpen(false); }}
                    className="flex flex-col gap-1 rounded-xl border border-[#E5E2DA] bg-white p-3 text-left hover:border-[#FF5A36]"
                  >
                    <span className="text-xl">📊</span>
                    <span className="font-semibold text-sm">Data Science</span>
                  </button>
                </div>

                <div className="space-y-2 pt-2">
                  <button
                    onClick={() => { onScrollToMethodology(); setIsMobileMenuOpen(false); }}
                    className="flex w-full items-center justify-between rounded-xl px-4 py-3 text-left font-medium text-gray-700 bg-white border border-[#E5E2DA]"
                  >
                    <span>🎯 Metodología Coder</span>
                    <ArrowRight className="h-4 w-4 text-gray-400" />
                  </button>
                  <button
                    onClick={() => { onScrollToTestimonials(); setIsMobileMenuOpen(false); }}
                    className="flex w-full items-center justify-between rounded-xl px-4 py-3 text-left font-medium text-gray-700 bg-white border border-[#E5E2DA]"
                  >
                    <span>💬 Testimonios de Egresados</span>
                    <ArrowRight className="h-4 w-4 text-gray-400" />
                  </button>
                </div>

                <div className="border-t border-[#E5E2DA] pt-4 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-semibold text-gray-500">Ubícate:</span>
                    <div className="flex gap-1.5">
                      {COUNTRIES.map(c => (
                        <button
                          key={c.code}
                          onClick={() => setSelectedCountry(c)}
                          className={`rounded-lg px-2.5 py-1 text-xs font-bold transition-all ${selectedCountry.code === c.code ? 'bg-[#FF5A36] text-white' : 'bg-white text-gray-700 border border-[#E5E2DA]'}`}
                        >
                          {c.flag} {c.code}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                <button
                  onClick={() => { onScrollToCourses(); setIsMobileMenuOpen(false); }}
                  className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#FF5A36] py-3.5 text-center font-bold text-white shadow-sm hover:bg-[#E04825]"
                >
                  Inscribirse con CoderBeca
                  <ArrowRight className="h-5 w-5" />
                </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </header>
  );
}
