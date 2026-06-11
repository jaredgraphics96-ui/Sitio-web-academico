/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useMemo } from 'react';
import { COURSES } from '../data';
import { Course } from '../types';
import { Search, Star, Clock, Sparkles, AlertCircle, ShoppingCart, CheckCircle2, Award, ChevronRight } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function BuscadorCursos() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<'all' | 'ai' | 'programming' | 'marketing' | 'design' | 'data'>('all');
  
  // Registration checkout simulation
  const [checkoutCourse, setCheckoutCourse] = useState<Course | null>(null);
  const [emailInput, setEmailInput] = useState('');
  const [phoneInput, setPhoneInput] = useState('');
  const [isSuccess, setIsSuccess] = useState(false);

  // Filters logic
  const filteredCourses = useMemo(() => {
    return COURSES.filter(course => {
      const matchSearch = course.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          course.subtitle.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          course.syllabusSummary.some(mod => mod.toLowerCase().includes(searchQuery.toLowerCase()));
      const matchCategory = selectedCategory === 'all' || course.category === selectedCategory;
      return matchSearch && matchCategory;
    });
  }, [searchQuery, selectedCategory]);

  const handleCheckoutSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!emailInput || !phoneInput) return;
    setIsSuccess(true);
    setTimeout(() => {
      setCheckoutCourse(null);
      setIsSuccess(false);
      setEmailInput('');
      setPhoneInput('');
    }, 4000);
  };

  const CATEGORY_TABS = [
    { id: 'all', label: 'Ver Todo', icon: '✨', count: COURSES.length },
    { id: 'ai', label: 'Inteligencia Artificial', icon: '🤖', tag: 'NUEVO', count: COURSES.filter(c => c.category === 'ai').length },
    { id: 'programming', label: 'Programación y Desarrollo', icon: '💻', count: COURSES.filter(c => c.category === 'programming').length },
    { id: 'marketing', label: 'Marketing Digital', icon: '📈', count: COURSES.filter(c => c.category === 'marketing').length },
    { id: 'design', label: 'Diseño UX/UI', icon: '🎨', count: COURSES.filter(c => c.category === 'design').length },
    { id: 'data', label: 'Data Analytics', icon: '📊', count: COURSES.filter(c => c.category === 'data').length },
  ] as const;

  return (
    <section className="bg-cream-texture py-20 border-b border-[#E5E5E0] relative overflow-hidden" id="courses-section">
      <div className="dot-grid opacity-25" />
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Centered Heading */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="text-xs font-bold text-[#FF5C35] bg-[#FF5C35]/10 px-3 py-1 rounded-full uppercase tracking-wider">
            PROGRAMAS ACADÉMICOS DE ALTO ENFOQUE
          </span>
          <h2 className="font-display text-3xl sm:text-4.5xl font-black text-gray-950 tracking-tight mt-3">
            Elige la formación perfecta para ti
          </h2>
          <p className="font-sans text-gray-600 mt-3 text-base sm:text-lg">
            Planes diseñados desde cero para incorporarte al ecosistema digital rápidamente. Filtra por áreas o busca tu tema favorito.
          </p>
        </div>

        {/* Search Bar & Categorization Tabs */}
        <div className="bg-white rounded-2xl border border-[#E5E5E0] p-6 shadow-sm space-y-6 mb-10 text-left">
          
          {/* Quick Search */}
          <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
            <input 
              type="text" 
              placeholder="¿Qué habilidad te gustaría aprender hoy? (ej. React, Figma, Python, SEO...)" 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-12 pr-4 py-4 rounded-xl border border-[#E5E5E0] bg-[#F5F5F0] text-sm text-[#1A1A1A] placeholder-gray-400 focus:outline-none focus:border-[#FF5C35] focus:bg-white transition-all font-sans"
              id="course-search-input"
            />
          </div>

          {/* Category Pills Slider */}
          <div className="flex flex-wrap gap-2 pt-2">
            {CATEGORY_TABS.map(tab => (
              <button
                key={tab.id}
                onClick={() => setSelectedCategory(tab.id)}
                className={`relative flex items-center gap-1.5 px-4 py-2.5 rounded-xl font-medium text-xs sm:text-sm cursor-pointer transition-all duration-200 ${selectedCategory === tab.id ? 'bg-[#FF5C35] text-white shadow-sm' : 'bg-[#F5F5F0] hover:bg-[#E5E5E0] text-gray-700 border border-[#E5E5E0]'}`}
                id={`category-tab-${tab.id}`}
              >
                <span>{tab.icon}</span>
                <span>{tab.label}</span>
                <span className={`text-[10px] px-1.5 py-0.5 rounded-md ${selectedCategory === tab.id ? 'bg-white/20 text-white' : 'bg-gray-200 text-gray-600'}`}>
                  {tab.count}
                </span>

                {'tag' in tab && (
                  <span className="absolute -top-2.5 -right-1 flex h-3.5 items-center justify-center rounded bg-indigo-600 px-1 text-[8px] font-bold text-white uppercase tracking-wider animate-bounce">
                    {tab.tag}
                  </span>
                )}
              </button>
            ))}
          </div>
        </div>

        {/* Dynamic Catalog Grid */}
        <AnimatePresence mode="popLayout">
          {filteredCourses.length > 0 ? (
            <motion.div 
              layout 
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
            >
              {filteredCourses.map((course) => {
                return (
                  <motion.div
                    layout
                    initial={{ opacity: 0, scale: 0.98 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.98 }}
                    transition={{ duration: 0.2 }}
                    key={course.id}
                    className="flex flex-col h-full bg-white border border-[#E5E5E0] rounded-2xl overflow-hidden hover:shadow-sm transition-shadow group relative"
                    id={`course-card-${course.id}`}
                  >
                    {/* Course Header Poster */}
                    <div className="relative h-44 bg-gray-100 overflow-hidden">
                      <img 
                        src={course.image} 
                        alt={course.title}
                        className="w-full h-full object-cover group-hover:scale-102 transition-transform duration-500"
                        referrerPolicy="no-referrer"
                      />
                      
                      {/* Badge Tags on Card */}
                      <div className="absolute top-3 left-3 flex flex-wrap gap-1">
                        {course.tag && (
                          <span className={`px-2.5 py-1 text-[9px] font-bold uppercase tracking-wider rounded-lg text-white ${course.tag === 'NUEVO' ? 'bg-indigo-600' : 'bg-[#FF5C35]'}`}>
                            {course.tag}
                          </span>
                        )}
                        <span className="bg-[#111]/80 backdrop-blur-xs text-white px-2.5 py-1 text-[9px] font-semibold uppercase rounded-lg">
                          CoderBeca 70% incl.
                        </span>
                      </div>

                      {/* Overlaid duration badge */}
                      <div className="absolute bottom-3 right-3 bg-white/90 backdrop-blur-xs text-[#111] px-2.5 py-1 rounded-lg text-[10px] font-semibold flex items-center gap-1 shadow-xs">
                        <Clock className="h-3 w-3 text-orange-500" />
                        {course.duration}
                      </div>
                    </div>

                    {/* Course Metadata Content */}
                    <div className="flex-1 p-5 flex flex-col justify-between text-left">
                      <div>
                        {/* Rating block */}
                        <div className="flex items-center gap-1.5">
                          <div className="flex items-center text-amber-500">
                            {[...Array(5)].map((_, i) => (
                              <Star key={i} className="h-3 w-3 fill-current" />
                            ))}
                          </div>
                          <span className="text-xs font-bold text-gray-700">{course.rating}</span>
                          <span className="text-[10px] text-gray-400">({course.studentsCount} alumnos)</span>
                        </div>

                        {/* Title & Description */}
                        <h3 className="font-display text-lg font-extrabold text-[#111] mt-2 leading-tight group-hover:text-[#FF5C35] transition-colors">{course.title}</h3>
                        <p className="text-xs text-gray-500 mt-1 lines-clamp-2 leading-relaxed h-10 overflow-hidden">{course.subtitle}</p>

                        {/* Syllabus Bulletpoints */}
                        <div className="mt-4 pt-4 border-t border-gray-100 space-y-1.5">
                          <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest block">TEMARIO PRINCIPAL:</span>
                          {course.syllabusSummary.map((bullet, idx) => (
                            <div key={idx} className="flex items-start gap-1.5 text-xs text-gray-650">
                              <span className="text-[#FF5C35] font-bold">✓</span>
                              <span className="truncate">{bullet}</span>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Pricing block + Action CTA */}
                      <div className="mt-6 pt-4 border-t border-gray-100 space-y-4">
                        <div className="flex items-baseline justify-between">
                          <div>
                            <span className="text-[10px] text-gray-400 line-through leading-none block">
                              ${course.originalPrice.toLocaleString('es-MX')} MXN
                            </span>
                            <span className="text-lg font-display font-black text-[#FF5C35]">
                              ${course.currentPrice.toLocaleString('es-MX')} MXN <span className="text-xs text-gray-400 font-normal">unico</span>
                            </span>
                          </div>
                          <div className="text-right">
                            <span className="text-[9px] text-[#FF5C35] font-bold uppercase tracking-widest block">CoderCuotas</span>
                            <span className="text-xl font-display font-black text-[#111]">
                              ${course.monthlyFee} <span className="text-xs text-gray-500 font-normal">MXN/mes</span>
                            </span>
                          </div>
                        </div>

                        {/* CTA button inside Card */}
                        <button
                          onClick={() => setCheckoutCourse(course)}
                          className="w-full flex items-center justify-center gap-2 rounded-xl bg-orange-50 hover:bg-[#FF5C35] hover:text-white text-[#FF5C35] py-3 text-xs font-bold transition-all group-hover:shadow-xs active:scale-98 cursor-pointer"
                        >
                          Inscribirse Ahora
                          <ChevronRight className="h-4 w-4" />
                        </button>
                      </div>

                    </div>
                  </motion.div>
                );
              })}
            </motion.div>
          ) : (
            <div className="text-center bg-white border border-[#E5E2DA] rounded-3xl p-12 max-w-md mx-auto">
              <AlertCircle className="h-10 w-10 text-orange-400 mx-auto mb-3" />
              <h4 className="font-display text-lg font-bold text-gray-800">No encontramos resultados</h4>
              <p className="text-xs text-gray-500 mt-1">Prueba reajustando tu filtro de categorías o busca un término diferente.</p>
              <button 
                onClick={() => { setSearchQuery(''); setSelectedCategory('all'); }} 
                className="mt-4 px-4 py-2 bg-gray-100 text-[#111] rounded-xl text-xs font-bold hover:bg-gray-200"
              >
                Reestablecer Filtros
              </button>
            </div>
          )}
        </AnimatePresence>

        {/* Modal: Interactive Registration Flow */}
        <AnimatePresence>
          {checkoutCourse && (
            <div className="fixed inset-0 z-[100] flex items-center justify-center px-4">
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 0.6 }}
                exit={{ opacity: 0 }}
                className="absolute inset-0 bg-[#111111]"
                onClick={() => { if (!isSuccess) setCheckoutCourse(null); }}
              />

              <motion.div 
                initial={{ transform: 'scale(0.95)', opacity: 0 }}
                animate={{ transform: 'scale(1)', opacity: 1 }}
                exit={{ transform: 'scale(0.95)', opacity: 0 }}
                className="h-auto w-full max-w-lg bg-white rounded-3xl border border-[#E5E2DA] shadow-2xl overflow-hidden relative z-10"
              >
                {/* Modal Header banner */}
                <div className="bg-[#FF5A36] p-6 text-white relative">
                  <span className="inline-flex items-center gap-1 rounded bg-black/20 px-2 py-0.5 text-[9px] font-bold uppercase tracking-widest text-white">CODERBECAS 70%</span>
                  <h3 className="font-display text-xl font-extrabold tracking-tight mt-1">
                    {isSuccess ? '¡Inscripción Exitosa!' : 'Inscripción Especial CoderHouse'}
                  </h3>
                  <p className="text-xs text-white/90 mt-1">Aparta tu vacante inmediata con tarifa de descuento.</p>
                </div>

                <div className="p-6">
                  {isSuccess ? (
                    <div className="text-center py-6 space-y-4">
                      <div className="mx-auto h-16 w-16 bg-green-50 rounded-full flex items-center justify-center text-green-600 border border-green-100">
                        <CheckCircle2 className="h-10 w-10" />
                      </div>
                      <div>
                        <h4 className="font-display text-lg font-bold text-gray-900">¡Vacante Reservada con Éxito!</h4>
                        <p className="text-xs text-gray-500 mt-2">
                          Hemos enviado un mensaje de confirmación para <strong>{emailInput}</strong>. Un tutor de atención se comunicará contigo vía WhatsApp en los próximos 15 minutos para guiarte en el ingreso a la plataforma de clases.
                        </p>
                      </div>
                      <div className="bg-gray-50 border border-gray-100 rounded-2xl p-4 text-xs font-mono text-gray-600 text-left">
                        <div>🛒 ORDEN: #CH-{Math.floor(Math.random() * 90000) + 10000}</div>
                        <div>📚 CURSO: {checkoutCourse.title}</div>
                        <div>💵 IMPORTE TOTAL: ${checkoutCourse.currentPrice.toLocaleString('es-MX')} MXN</div>
                      </div>
                      <p className="text-[10px] text-gray-400">Esta simulación volverá a la landing en unos segundos.</p>
                    </div>
                  ) : (
                    <form onSubmit={handleCheckoutSubmit} className="space-y-4 text-left">
                      {/* Summary card inside form */}
                      <div className="bg-[#FCFAF6] border border-[#E5E2DA] rounded-2xl p-4 flex items-center justify-between gap-4">
                        <div>
                          <div className="text-[10px] text-[#FF5A36] font-bold uppercase tracking-wider">CARRERA SELECCIONADA:</div>
                          <div className="text-sm font-bold text-gray-900 leading-tight mt-0.5">{checkoutCourse.title}</div>
                          <div className="text-xs text-gray-500 mt-0.5">{checkoutCourse.duration} • Clases en vivo</div>
                        </div>
                        <div className="text-right shrink-0">
                          <div className="text-xs text-gray-400 line-through">${checkoutCourse.originalPrice.toLocaleString('es-MX')}</div>
                          <div className="text-base font-display font-black text-[#FF5A36]">${checkoutCourse.currentPrice.toLocaleString('es-MX')}</div>
                        </div>
                      </div>

                      {/* Inputs */}
                      <div className="space-y-3">
                        <div>
                          <label className="block text-[10px] font-bold text-gray-500 uppercase tracking-widest mb-1">Nombre Completo</label>
                          <input 
                            required 
                            type="text" 
                            placeholder="John Doe" 
                            className="w-full rounded-xl border border-[#E5E2DA] p-3 text-sm focus:outline-none focus:border-[#FF5A36] bg-[#FCFAF6] text-[#111]"
                          />
                        </div>

                        <div>
                          <label className="block text-[10px] font-bold text-gray-500 uppercase tracking-widest mb-1">Correo Electrónico de Alumno</label>
                          <input 
                            required 
                            type="email" 
                            value={emailInput}
                            onChange={(e) => setEmailInput(e.target.value)}
                            placeholder="tu@correo.com" 
                            className="w-full rounded-xl border border-[#E5E2DA] p-3 text-sm focus:outline-none focus:border-[#FF5A36] bg-[#FCFAF6] text-[#111]"
                          />
                        </div>

                        <div>
                          <label className="block text-[10px] font-bold text-gray-500 uppercase tracking-widest mb-1">WhatsApp de Contacto (Para Soporte)</label>
                          <input 
                            required 
                            type="tel" 
                            value={phoneInput}
                            onChange={(e) => setPhoneInput(e.target.value)}
                            placeholder="+52 55 1234 5678" 
                            className="w-full rounded-xl border border-[#E5E2DA] p-3 text-sm focus:outline-none focus:border-[#FF5A36] bg-[#FCFAF6] text-[#111]"
                          />
                        </div>
                      </div>

                      <div className="pt-2">
                        <button
                          type="submit"
                          className="w-full flex items-center justify-center gap-2 rounded-2xl bg-[#FF5A36] text-white py-4 font-bold text-sm tracking-wide shadow-md hover:bg-[#E04825] active:scale-98 transition-all"
                        >
                          <ShoppingCart className="h-4 w-4" />
                          Finalizar Pre-inscripción
                        </button>
                        <p className="text-[10px] text-gray-400 text-center mt-2.5">
                          ✓ Al continuar, aceptas los Términos de la CoderBeca. No se realizarán cobros reales en esta interfaz.
                        </p>
                      </div>
                    </form>
                  )}
                </div>
              </motion.div>
            </div>
          )}
        </AnimatePresence>

      </div>
    </section>
  );
}
