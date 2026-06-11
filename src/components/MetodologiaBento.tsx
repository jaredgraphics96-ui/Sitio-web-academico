/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from 'react';
import { Play, Send, Sparkles, MessageSquare, Terminal, HelpCircle, Code, Plus, Check, Laptop, RefreshCw, Layers } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { SIMULATION_FAQ, PLAYGROUND_SKILLS } from '../data';

export default function MetodologiaBento() {
  // Live Class Simulator State
  const [liveChats, setLiveChats] = useState([
    { id: 1, user: 'Alex G.', text: 'Hola profe, ¿el examen es individual?' },
    { id: 2, user: 'Sergio (Profe)', text: '¡Buenas! Sí, el proyecto integrador final es individual pero se co-diseña en equipo.' },
  ]);
  const [liveChatIndex, setLiveChatIndex] = useState(0);

  // Live class simulated feed
  useEffect(() => {
    const extraChats = [
      { user: 'Sofía D.', text: '¡La demo de AutoLayout de Figma me voló la cabeza! ✨' },
      { user: 'Marcos R.', text: '¿Habrá grabación por si tengo que ausentarme en mi trabajo?' },
      { user: 'Sergio (Profe)', text: '¡Sí Marcos! Todas las clases se graban y se suben al campus en 2 horas.' },
      { user: 'Laura V.', text: '¿Para el descuento de la CoderBeca nos piden promedio?' },
      { user: 'Tutora Belén', text: 'Hola Laura! El único requisito es entregar los desafíos en tiempo y forma 👍.' },
      { user: 'Nicolás P.', text: '¿Cuándo empezamos la parte práctica de React?' },
    ];

    const chatTimer = setInterval(() => {
      setLiveChats(prev => {
        if (prev.length > 5) {
          // Keep scrolling
          return [...prev.slice(1), { id: Date.now(), ...extraChats[liveChatIndex % extraChats.length] }];
        }
        return [...prev, { id: Date.now(), ...extraChats[liveChatIndex % extraChats.length] }];
      });
      setLiveChatIndex(prev => prev + 1);
    }, 4500);

    return () => clearInterval(chatTimer);
  }, [liveChatIndex]);


  // Active Quiz State (Prática Constante)
  const [quizState, setQuizState] = useState<'unsolved' | 'correct' | 'incorrect'>('unsolved');
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);

  const handleQuizAnswer = (ans: 'A' | 'B' | 'C') => {
    setSelectedAnswer(ans);
    if (ans === 'B') {
      setQuizState('correct');
    } else {
      setQuizState('incorrect');
    }
  };

  const resetQuiz = () => {
    setSelectedAnswer(null);
    setQuizState('unsolved');
  };


  // Acompañamiento Mentor Chat State
  const [mentorDialogs, setMentorDialogs] = useState<Array<{ sender: 'std' | 'mentor'; text: string; time: string }>>([
    { sender: 'std', text: '¡Hola! Subí mi pre-entrega de CSS Grid pero el footer se me está encimando en mobile. ¿Me podrías guiar?', time: '14:20' },
    { sender: 'mentor', text: '¡Hola Sofi! Qué bueno ver tu entrega. La superposición ocurre porque pusiste un alto fijo en tu contenedor padre. Prueba quitando la clase "h-96" y cámbiala por "min-h-screen" o métele "flex-wrap"... prueba y me cuentas.', time: '14:24' }
  ]);
  const [isMentorTyping, setIsMentorTyping] = useState(false);

  const triggerMentorScenario = (scenario: 'entrega' | 'dificil' | 'reunirse') => {
    setIsMentorTyping(true);
    let studentText = '';
    let mentorAnswer = '';

    if (scenario === 'entrega') {
      studentText = '¿Me revisas mi Figma antes de la presentación final de UX?';
      mentorAnswer = '¡Por supuesto! Vi tus wireframes corregidos y están de 10. Agregaste más contraste en los botones principales. Te liberé la aprobación para pasar a fase de prototipo final.';
    } else if (scenario === 'dificil') {
      studentText = 'Estoy confundida con Map y Filter en JS, siento que me trabé.';
      mentorAnswer = 'No te frustres, es de los temas más abstractos. Hagamos esto: hoy nos sumamos a una sala de Zoom de soporte de 18:00 a 19:00, resolvemos tus dudas en vivo código en mano.';
    } else if (scenario === 'reunirse') {
      studentText = '¿Puedo pedir tutorías uno a uno esta semana?';
      mentorAnswer = '¡Claro que sí! Tienes derecho a 2 sesiones personalizadas cada mes. Te paso mi enlace de calendario para que apartes tu bloque de 30 minutos.';
    }

    setMentorDialogs(prev => [...prev, { sender: 'std', text: studentText, time: 'Hace un momento' }]);

    setTimeout(() => {
      setMentorDialogs(prev => [...prev, { sender: 'mentor', text: mentorAnswer, time: 'Hace unos segundos' }]);
      setIsMentorTyping(false);
    }, 1500);
  };


  // Tutor IA 24/7 State
  const [iaResponse, setIaResponse] = useState<string>('¡Hola! Soy tu asistente de estudio IA. Selecciona alguno de los temas rápidos de abajo o escribe tu pregunta. ¡Te responderé con ejemplos prácticos y código limpio al instante!');
  const [isIaThinking, setIsIaThinking] = useState(false);
  const [typedQuestion, setTypedQuestion] = useState('');

  const askIaQuestion = (keywordsOrQuestion: string) => {
    setIsIaThinking(true);
    setIaResponse('');

    setTimeout(() => {
      // Search matching predefined keywords
      const matched = SIMULATION_FAQ.find(faq => 
        faq.keywords.some(kw => keywordsOrQuestion.toLowerCase().includes(kw))
      );

      if (matched) {
        setIaResponse(matched.response);
      } else {
        // Build customized default answering template based on what they wrote
        setIaResponse(`### 🤖 Respuesta Dinámica CoderHub

Has preguntado sobre: **"${keywordsOrQuestion}"**

Excelente consulta. Dentro de nuestras formaciones cubrimos este concepto a fondo siguiendo estos pilares del código limpio:

1. **Separación de responsabilidades:** Asegúrate de que tus lógica de lógica de renderizado esté desacoplada de la adquisición dinámica.
2. **Reusabilidad:** Si repites más de dos veces la misma estructura en tu maqueta, conviértelo en componente modular.
3. **Ecoeficiencia:** Evita renderizados repetitivos o pautas publicitarias sin segmentaciones precisas.

¿Quisieras consultar sobre otro concepto en particular como **Flexbox, React Hooks, Figma** o **Estrategias SEO**? ¡Haz clic en los atajos!`);
      }
      setIsIaThinking(false);
    }, 1200);
  };

  const handleIaSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!typedQuestion.trim()) return;
    askIaQuestion(typedQuestion);
    setTypedQuestion('');
  };


  // Playground Course Builder State
  const [selectedSkills, setSelectedSkills] = useState<string[]>(['react', 'figma']);
  const [isGeneratingSyllabus, setIsGeneratingSyllabus] = useState(false);
  const [syllabusResult, setSyllabusResult] = useState<any | null>(null);

  const toggleSkill = (skillId: string) => {
    if (selectedSkills.includes(skillId)) {
      if (selectedSkills.length > 1) {
        setSelectedSkills(selectedSkills.filter(id => id !== skillId));
      }
    } else {
      if (selectedSkills.length < 4) {
        setSelectedSkills([...selectedSkills, skillId]);
      }
    }
  };

  const generateSyllabus = () => {
    setIsGeneratingSyllabus(true);
    setSyllabusResult(null);

    setTimeout(() => {
      // Formulate customized curriculum
      const activeSkills = PLAYGROUND_SKILLS.filter(s => selectedSkills.includes(s.id));
      const skillNames = activeSkills.map(s => s.name);
      
      let title = `Taller Integrador de ${skillNames.join(' y ')}`;
      if (activeSkills.length > 2) {
        title = `Bootcamp de Especialización Multidisciplinaria: ${activeSkills.slice(0,2).map(s => s.name).join(', ')} & more`;
      }

      setSyllabusResult({
        title,
        duration: `${selectedSkills.length * 3} Semanas de Mentoría Inteligente`,
        modalidad: 'Clases híbridas en vivo + Retos prácticos semanales',
        modules: activeSkills.map((sk, idx) => ({
          num: idx + 1,
          name: `Módulo ${idx + 1}: Implementación Avanzada de ${sk.name}`,
          desc: `Integración profunda de ${sk.name} en casos reales de la industria tecnológica, desarrollando proyectos aptos para tu portafolio laboral.`
        })),
        careerOutput: `Apto para perfiles de: ${activeSkills.map(s => s.category).filter((v, i, a) => a.indexOf(v) === i).join(', ')}`
      });
      setIsGeneratingSyllabus(false);
    }, 1800);
  };

  return (
    <section className="bg-cream-texture py-20 border-b border-[#E5E5E0] relative overflow-hidden" id="methodology-section">
      <div className="dot-grid opacity-25" />
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Title Heading */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-bold text-[#FF5C35] bg-[#FF5C35]/10 px-3 py-1 rounded-full uppercase tracking-wider">
            NUESTRO EXTRAORDINARIO VALOR ACTIVO
          </span>
          <h2 className="font-display text-3xl sm:text-4.5xl font-black text-gray-950 tracking-tight mt-3">
            Alcanza tus metas con nuestra metodología
          </h2>
          <p className="font-sans text-gray-600 mt-3 text-base sm:text-lg">
            No grabaciones aburridas que abandonas. Combinamos interacción humana sincera con herramientas de IA avanzadas disponibles las 24 horas del día.
          </p>
        </div>

        {/* Bento Grid layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          
          {/* Card 1: Live Class Video simulator (6 cols on lg) */}
          <div className="lg:col-span-6 rounded-3xl border border-[#E5E5E0] bg-white p-6 flex flex-col justify-between text-left relative overflow-hidden" id="bento-clases-vivo">
            <div>
              <div className="flex items-center gap-2">
                <span className="flex h-2.5 w-2.5 rounded-full bg-red-500 animate-ping" />
                <span className="text-[10px] font-bold text-red-600 tracking-wider uppercase">CLASE EN VIVO SIMULADOR</span>
              </div>
              <h3 className="font-display text-lg font-extrabold text-[#111] mt-2">Clases en Vivo Interactivas</h3>
              <p className="text-xs text-gray-500 mt-1">Interacción constante con profesores de talla internacional y debates activos mediante chat en tiempo real.</p>
            </div>

            {/* Simulated Stream Layout container */}
            <div className="mt-6 bg-[#111111] rounded-2xl p-4 text-white shadow-sm font-sans flex flex-col h-64 justify-between relative">
              
              {/* Screen grid of video streams */}
              <div className="grid grid-cols-3 gap-2">
                <div className="relative rounded-lg bg-gray-800 h-16 flex items-center justify-center overflow-hidden border border-[#FF5C35]">
                  <img src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=100" alt="Sergio" className="w-full h-full object-cover opacity-90" referrerPolicy="no-referrer" />
                  <span className="absolute bottom-1 left-1.5 text-[8px] bg-black/60 px-1 py-0.5 rounded leading-none font-bold text-orange-400 flex items-center gap-0.5">
                    🎤 Sergio (Profe)
                  </span>
                  <div className="absolute top-1 right-1 flex gap-0.5">
                    <span className="h-1.5 w-1 bg-orange-400 rounded-xs animate-bounce" />
                    <span className="h-2 w-1 bg-orange-400 rounded-xs animate-bounce delay-75" />
                  </div>
                </div>

                <div className="relative rounded-lg bg-gray-800 h-16 flex items-center justify-center overflow-hidden">
                  <img src="https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=100" alt="Laura" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                  <span className="absolute bottom-1 left-1.5 text-[8px] bg-black/60 px-1 py-0.5 rounded leading-none">Laura V.</span>
                </div>

                <div className="relative rounded-lg bg-gray-800 h-16 flex items-center justify-center overflow-hidden">
                  <img src="https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&q=80&w=100" alt="Marcos" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                  <span className="absolute bottom-1 left-1.5 text-[8px] bg-black/60 px-1 py-0.5 rounded leading-none">Marcos R.</span>
                </div>
              </div>

              {/* Scrolling Chat Timeline */}
              <div className="bg-[#1C1C1E] rounded-xl p-3 flex-1 mt-3 flex flex-col justify-end gap-1.5 overflow-hidden">
                <div className="text-[9px] text-[#FF5C35] font-bold tracking-wider uppercase border-b border-white/5 pb-1">SALA DE CHAT GENERAL:</div>
                <div className="space-y-1.5 text-[11px] overflow-y-auto max-h-[110px] pr-1">
                  {liveChats.map((chat) => (
                    <div key={chat.id} className="leading-tight animate-fade-in flex items-start gap-1">
                      <strong className={chat.user.includes('Profe') ? 'text-orange-400' : 'text-indigo-300'}>{chat.user}:</strong>
                      <span className="text-gray-300">{chat.text}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Card 2: Interactive CSS Quiz Box (6 cols on lg) */}
          <div className="lg:col-span-6 rounded-3xl border border-[#E5E5E0] bg-white p-6 flex flex-col justify-between text-left" id="bento-quiz-practica">
            <div>
              <span className="text-[10px] font-bold text-indigo-600 tracking-wider uppercase inline-flex items-center gap-1">
                <Code className="h-3 w-3" /> PRÁCTICA REAL CONSTANTE
              </span>
              <h3 className="font-display text-lg font-extrabold text-[#111] mt-2">Retos Prácticos & Feedback</h3>
              <p className="text-xs text-gray-500 mt-1">Simulador de desafíos rápidos. Resuelve la siguiente consulta técnica para validar tu lógica.</p>
            </div>

            {/* Quiz board simulator */}
            <div className="mt-6 bg-white border border-[#E5E5E0] rounded-2xl p-5 shadow-xs flex-1 flex flex-col justify-between">
              
              {/* Question header */}
              <div className="space-y-2">
                <div className="flex items-center justify-between text-xs font-mono text-gray-400">
                  <span>🚀 RETO DE MAQUETADO</span>
                  <span className="text-indigo-600 font-bold">100 PUNTOS</span>
                </div>
                <div className="text-sm font-semibold text-gray-800">
                  ¿Cuál propiedad de Flexbox reparte el espacio restante uniformemente, dejando el primer elemento al inicio y el último al final?
                </div>
              </div>

              {/* Options */}
              <div className="space-y-2 mt-4">
                <button
                  onClick={() => handleQuizAnswer('A')}
                  disabled={quizState !== 'unsolved'}
                  className={`w-full text-left p-3 text-xs rounded-xl border transition-all flex items-center justify-between cursor-pointer ${selectedAnswer === 'A' ? 'bg-red-50 border-red-300 text-red-800' : 'bg-[#F5F5F0] border-[#E5E5E0] text-gray-700 hover:bg-[#E5E5E0]'}`}
                >
                  <span>A) <code className="font-mono bg-gray-150 px-1 py-0.5 rounded text-red-750">align-items: center;</code></span>
                  {selectedAnswer === 'A' && <span className="font-bold">✕ Incorrecto</span>}
                </button>

                <button
                  onClick={() => handleQuizAnswer('B')}
                  disabled={quizState !== 'unsolved'}
                  className={`w-full text-left p-3 text-xs rounded-xl border transition-all flex items-center justify-between cursor-pointer ${selectedAnswer === 'B' ? 'bg-green-50 border-green-300 text-green-800 font-semibold' : 'bg-[#F5F5F0] border-[#E5E5E0] text-gray-700 hover:bg-[#E5E5E0]'}`}
                >
                  <span>B) <code className="font-mono bg-gray-150 px-1 py-0.5 rounded text-green-755">justify-content: space-between;</code></span>
                  {selectedAnswer === 'B' && <span className="font-bold">✓ ¡Correcto!</span>}
                </button>

                <button
                  onClick={() => handleQuizAnswer('C')}
                  disabled={quizState !== 'unsolved'}
                  className={`w-full text-left p-3 text-xs rounded-xl border transition-all flex items-center justify-between cursor-pointer ${selectedAnswer === 'C' ? 'bg-red-50 border-red-300 text-red-800' : 'bg-[#F5F5F0] border-[#E5E5E0] text-gray-700 hover:bg-[#E5E5E0]'}`}
                >
                  <span>C) <code className="font-mono bg-gray-100 px-1 py-0.5 rounded text-red-700">display:-webkit-grid;</code></span>
                  {selectedAnswer === 'C' && <span className="font-bold">✕ Incorrecto</span>}
                </button>
              </div>

              {/* Result board */}
              {quizState !== 'unsolved' && (
                <div className="mt-4 pt-3 border-t border-gray-100 flex items-center justify-between">
                  <p className="text-xs text-gray-500 font-medium">
                    {quizState === 'correct' ? '🎉 ¡Fantástico! Dominas Flexbox.' : '🍿 ¡Ups! Flexbox distribuye el eje principal.'}
                  </p>
                  <button 
                    onClick={resetQuiz}
                    className="text-xs font-bold text-indigo-600 bg-indigo-50 hover:bg-indigo-100 px-3 py-1.5 rounded-lg flex items-center gap-1 cursor-pointer transition-colors"
                  >
                    <RefreshCw className="h-3 w-3 animate-spin-reverse" />
                    Reintentar
                  </button>
                </div>
              )}

            </div>
          </div>

          {/* Card 3: Interactive Mentor Dialogue Selector (5 cols on lg) */}
          <div className="lg:col-span-5 rounded-3xl border border-[#E5E5E0] bg-white p-6 flex flex-col justify-between text-left" id="bento-mentores-acompanamiento">
            <div>
              <span className="text-[10px] font-bold text-amber-605 tracking-wider uppercase inline-flex items-center gap-1">
                ⭐ ACCESO HUMANO ILIMITADO
              </span>
              <h3 className="font-display text-lg font-extrabold text-[#111] mt-2">Acompañamiento Técnico 1a1</h3>
              <p className="text-xs text-gray-500 mt-1">Conéctate con tu tutor asignado en cualquier instante para aprobaciones, consultas de entregas o destrabar código.</p>
            </div>

            {/* Simulated messenger feed inside card */}
            <div className="mt-6 bg-white border border-[#E5E5E0] rounded-2xl p-4 shadow-xs flex-1 flex flex-col justify-between">
              
              {/* Message Streams list */}
              <div className="space-y-3.5 max-h-[220px] overflow-y-auto pr-1">
                {mentorDialogs.map((msg, index) => (
                  <div key={index} className={`flex flex-col ${msg.sender === 'mentor' ? 'items-start' : 'items-end'}`}>
                    <div className="flex items-center gap-1.5 text-[9px] font-mono text-gray-400 mb-0.5">
                      <span>{msg.sender === 'mentor' ? 'Tutor Nahuel' : 'Tú (Sofía)'}</span>
                      <span>•</span>
                      <span>{msg.time}</span>
                    </div>
                    <div className={`text-xs p-3 rounded-2xl max-w-[85%] leading-relaxed ${msg.sender === 'mentor' ? 'bg-[#F5F5F0] border border-[#E5E5E0] text-gray-700 rounded-tl-sm' : 'bg-[#FF5C35] text-white rounded-tr-sm font-medium'}`}>
                      {msg.text}
                    </div>
                  </div>
                ))}

                {isMentorTyping && (
                  <div className="flex flex-col items-start">
                    <div className="text-[9px] font-mono text-gray-400 mb-0.5">Nahuel está escribiendo...</div>
                    <div className="bg-[#F5F5F0] border border-[#E5E5E0] p-3 rounded-2xl flex gap-1 items-center">
                      <span className="w-1.5 h-1.5 bg-[#FF5C35] rounded-full animate-bounce" />
                      <span className="w-1.5 h-1.5 bg-[#FF5C35] rounded-full animate-bounce delay-100" />
                      <span className="w-1.5 h-1.5 bg-[#FF5C35] rounded-full animate-bounce delay-200" />
                    </div>
                  </div>
                )}
              </div>

              {/* Action buttons allowing simulation */}
              <div className="mt-4 pt-3 border-t border-gray-100 space-y-2">
                <span className="text-[9px] font-bold text-gray-400 uppercase tracking-widest block">HAZLE UNA CONSULTA REAL AL TUTOR:</span>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
                  <button 
                    onClick={() => triggerMentorScenario('entrega')}
                    disabled={isMentorTyping}
                    className="text-left text-[10px] p-2 rounded-lg bg-[#F5F5F0] hover:bg-[#E5E5E0] border border-[#E5E5E0] text-gray-700 font-semibold transition cursor-pointer"
                  >
                    🙋‍♂️ "Revisar mi entrega final"
                  </button>
                  <button 
                    onClick={() => triggerMentorScenario('dificil')}
                    disabled={isMentorTyping}
                    className="text-left text-[10px] p-2 rounded-lg bg-[#F5F5F0] hover:bg-[#E5E5E0] border border-[#E5E5E0] text-gray-700 font-semibold transition cursor-pointer"
                  >
                    🧩 "Me trabé con JavaScript"
                  </button>
                </div>
              </div>

            </div>
          </div>

          {/* Card 4: Simulated AI Tutor 24/7 (7 cols on lg) */}
          <div className="lg:col-span-7 rounded-3xl border border-[#E5E5E0] bg-white p-6 flex flex-col justify-between text-left" id="bento-tutor-ia">
            <div>
              <div className="flex items-center gap-2">
                <Sparkles className="h-4 w-4 text-[#FF5C35] animate-pulse" />
                <span className="text-[10px] font-bold text-[#FF5C35] tracking-wider uppercase">TUTOR INTELIGENTE IA 24/7</span>
              </div>
              <h3 className="font-display text-lg font-extrabold text-[#111] mt-2">Tutor Copiloto Técnico</h3>
              <p className="text-xs text-gray-500 mt-1">Escribe tu duda técnica al instante y recibe explicaciones conceptuales interactivas paso a paso.</p>
            </div>

            {/* Chat board */}
            <div className="mt-6 bg-[#111] rounded-2xl p-4 flex-1 flex flex-col h-80 justify-between text-white font-sans border border-black relative overflow-hidden">
              <div className="absolute top-2 right-2 bg-white/10 text-white/50 px-2 py-0.5 rounded text-[8px] font-mono select-none">
                MODEL: GEMINI-3.5-FLASH
              </div>

              {/* Messages timeline */}
              <div className="flex-1 overflow-y-auto mb-4 space-y-3.5 max-h-[220px] pr-1 scrollbar-thin scrollbar-thumb-neutral-800 text-left">
                <div className="space-y-1">
                  <div className="text-[10px] font-mono text-[#FF5C35] font-bold">🤖 CODER COPILOT:</div>
                  <div className="text-xs leading-relaxed text-gray-100 whitespace-pre-wrap font-sans">
                    {isIaThinking ? (
                      <div className="flex items-center gap-2 py-2">
                        <span className="inline-block h-3 w-3 rounded-full border-2 border-[#FF5C35] border-t-transparent animate-spin" />
                        <span className="text-xs text-gray-400 font-mono italic animate-pulse">Estructurando explicativa técnica...</span>
                      </div>
                    ) : (
                      // Super simplified markdown-like text renderer
                      iaResponse
                    )}
                  </div>
                </div>
              </div>

              {/* Predefined helpful hot chips triggers */}
              <div className="space-y-2 border-t border-white/5 pt-3">
                <div className="flex items-center gap-1.5 text-[9px] font-bold text-gray-400 uppercase tracking-widest leading-none">
                  <Terminal className="h-3 w-3" /> ATAJOS DE ESTUDIO CODER:
                </div>
                <div className="flex flex-wrap gap-1.5">
                  <button 
                    onClick={() => askIaQuestion('Grid')}
                    className="text-[10px] bg-white/10 hover:bg-white/20 px-2.5 py-1 rounded-lg text-orange-200 transition-colors cursor-pointer"
                  >
                    🗺️ CSS Grid vs Flexbox
                  </button>
                  <button 
                    onClick={() => askIaQuestion('React')}
                    className="text-[10px] bg-white/10 hover:bg-white/20 px-2.5 py-1 rounded-lg text-indigo-200 transition-colors cursor-pointer"
                  >
                    ⚛️ useState vs useEffect
                  </button>
                  <button 
                    onClick={() => askIaQuestion('Figma')}
                    className="text-[10px] bg-white/10 hover:bg-white/20 px-2.5 py-1 rounded-lg text-amber-200 transition-colors cursor-pointer"
                  >
                    🎨 Auto-Layout Figma
                  </button>
                  <button 
                    onClick={() => askIaQuestion('convertir')}
                    className="text-[10px] bg-white/10 hover:bg-white/20 px-2.5 py-1 rounded-lg text-green-200 transition-colors cursor-pointer"
                  >
                    📈 Optimizar Conversión
                  </button>
                </div>

                {/* Form asking free input */}
                <form onSubmit={handleIaSubmit} className="flex gap-2 mt-2">
                  <input 
                    type="text" 
                    placeholder="Escribe otra pregunta... (ej. ¿Qué es JS, qué es SEO?)"
                    value={typedQuestion}
                    onChange={(e) => setTypedQuestion(e.target.value)}
                    className="flex-1 bg-white/5 border border-white/10 rounded-xl px-3.5 py-2 text-xs text-white placeholder-gray-500 focus:outline-none focus:border-[#FF5C35] focus:bg-white/10 transition"
                  />
                  <button 
                    type="submit" 
                    className="bg-[#FF5C35] hover:bg-[#E04825] text-white p-2.5 rounded-xl transition cursor-pointer"
                  >
                    <Send className="h-3.5 w-3.5" />
                  </button>
                </form>
              </div>

            </div>
          </div>

          {/* Card 5: Interactive Custom Playground Builder (Full 12 cols on lg) */}
          <div className="lg:col-span-12 rounded-3xl border border-[#E5E5E0] bg-white p-6 lg:p-8 text-left space-y-6" id="bento-playground-cursos">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div>
                <span className="text-[10px] font-bold text-indigo-600 tracking-wider uppercase inline-flex items-center gap-1.5">
                  <Layers className="h-3.5 w-3.5" /> IA PLAYGROUND CREATOR
                </span>
                <h3 className="font-display text-xl sm:text-2xl font-black text-[#111111] mt-1.5">Playground: Diseña tu Ruta Ideal</h3>
                <p className="text-xs sm:text-sm text-gray-500 mt-1">Selecciona las habilidades y tecnologías que te interesan y deja que nuestra IA genere un syllabus de taller personalizado al instante.</p>
              </div>

              {/* Highlight badge */}
              <span className="bg-[#111] text-xs font-mono font-bold text-orange-400 px-3 py-1.5 rounded-lg border border-black shadow-xs">
                🎓 GENERACIÓN CURRICULAR DINÁMICA
              </span>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
              
              {/* Selectors Column */}
              <div className="lg:col-span-5 space-y-4 flex flex-col justify-between">
                <div>
                  <span className="text-xs font-bold text-gray-400 uppercase tracking-widest block mb-2">Paso 1: Selecciona de 2 a 4 competencias de interés</span>
                  <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-2 gap-2">
                    {PLAYGROUND_SKILLS.map(skill => {
                      const isSelected = selectedSkills.includes(skill.id);
                      return (
                        <button
                          key={skill.id}
                          onClick={() => toggleSkill(skill.id)}
                          className={`flex items-center justify-between p-3 rounded-xl border text-left cursor-pointer transition-all ${isSelected ? 'bg-gradient-to-r from-orange-50 to-orange-100 border-[#FF5C35] text-gray-900 font-semibold' : 'bg-white border-[#E5E5E0] text-gray-700 hover:bg-gray-100'}`}
                        >
                          <span className="text-xs sm:text-sm flex items-center gap-2">
                            <span>{skill.icon}</span>
                            <span>{skill.name}</span>
                          </span>
                          {isSelected ? (
                            <Check className="h-4 w-4 text-[#FF5C35] shrink-0" />
                          ) : (
                            <Plus className="h-3.5 w-3.5 text-gray-400 shrink-0" />
                          )}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Generate Action CTA */}
                <button
                  onClick={generateSyllabus}
                  disabled={isGeneratingSyllabus || selectedSkills.length < 2}
                  className="w-full flex items-center justify-center gap-2 rounded-2xl bg-[#FF5C35] disabled:bg-gray-200 disabled:text-gray-400 hover:bg-[#E04825] text-white py-4 font-bold text-sm tracking-wide shadow-md active:scale-98 transition-all cursor-pointer mt-4"
                >
                  <Sparkles className="h-4 w-4" />
                  {isGeneratingSyllabus ? 'Configurando Módulos Dinámicos...' : 'Construir Taller con IA'}
                </button>
              </div>

              {/* Dynamic Output Box Column */}
              <div className="lg:col-span-7 bg-white rounded-2xl border border-[#E5E5E0] p-5 sm:p-6 shadow-xs flex flex-col justify-center min-h-[320px] relative">
                
                {isGeneratingSyllabus && (
                  <div className="text-center py-12 space-y-4">
                    <div className="flex h-12 w-12 items-center justify-center rounded-full bg-orange-50 border border-orange-100 text-[#FF5C35] mx-auto animate-spin">
                      <RefreshCw className="h-6 w-6" />
                    </div>
                    <div>
                      <h4 className="font-display text-base font-bold text-gray-800">Analizando sinergias metodológicas...</h4>
                      <p className="text-xs text-gray-400 mt-1">Estructurando proyecto final de integración multidisplinar.</p>
                    </div>
                  </div>
                )}

                {!isGeneratingSyllabus && !syllabusResult && (
                  <div className="text-center py-12 space-y-4">
                    <Laptop className="h-10 w-10 text-gray-300 mx-auto" />
                    <div>
                      <h4 className="font-display text-base font-bold text-gray-800">Syllabus Inteligente Disponible</h4>
                      <p className="text-xs text-gray-400 mt-1">Haz clic en "Construir Taller con IA" para armar los descriptores y el plan de módulos personalizado.</p>
                    </div>
                  </div>
                )}

                {/* Result Block */}
                {!isGeneratingSyllabus && syllabusResult && (
                  <div className="space-y-4 animate-fade-in text-left">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b pb-3 border-gray-100 gap-2">
                      <div>
                        <span className="text-[9px] font-bold text-indigo-600 tracking-wider bg-indigo-50 px-2 py-0.5 rounded uppercase">TIPO: PLAN PERSONALIZADO</span>
                        <h4 className="font-display text-md sm:text-lg font-black text-gray-900 mt-1">{syllabusResult.title}</h4>
                      </div>
                      <div className="text-left sm:text-right shrink-0">
                        <span className="text-xs font-extrabold text-[#FF5C35] block">{syllabusResult.duration}</span>
                        <span className="text-[10px] text-gray-400">{syllabusResult.modalidad}</span>
                      </div>
                    </div>

                    {/* Mapped dynamic modules */}
                    <div className="space-y-3.5 max-h-[180px] overflow-y-auto pr-1">
                      {syllabusResult.modules.map((mod: any) => (
                        <div key={mod.num} className="bg-[#F5F5F0] border border-[#E5E5E0] p-3 rounded-xl">
                          <div className="font-display text-xs font-bold text-[#FF5C35]">{mod.name}</div>
                          <p className="text-xs text-gray-650 mt-1 leading-relaxed">{mod.desc}</p>
                        </div>
                      ))}
                      {selectedSkills.includes('figma') && <span className="text-xs text-[#FF5C35] font-bold">#Figma 🎨</span>}
                    </div>

                    <div className="pt-3 border-t border-gray-100 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
                      <div>
                        <span className="text-[10px] text-gray-400 uppercase tracking-widest block font-bold">Incursión Profesional:</span>
                        <span className="text-xs font-semibold text-gray-700">{syllabusResult.careerOutput}</span>
                      </div>
                      {/* Anchor CTA to trigger conversion */}
                      <button 
                        onClick={() => {
                          const courseSection = document.getElementById('courses-section');
                          if (courseSection) courseSection.scrollIntoView({ behavior: 'smooth' });
                        }}
                        className="rounded-xl bg-[#111111] hover:bg-black text-white text-xs font-bold px-4 py-2.5 flex items-center gap-1 cursor-pointer transition-colors"
                      >
                        Inscribirse al Plan Certificado
                      </button>
                    </div>
                  </div>
                )}

              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
