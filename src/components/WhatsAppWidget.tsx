/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { MessageCircle, X, Check, ArrowRight, UserCheck } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function WhatsAppWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [selectedResponse, setSelectedResponse] = useState<string | null>(null);

  const handleResponse = (option: string) => {
    setSelectedResponse(option);
    setTimeout(() => {
      // Simulate redirection
      window.open('https://api.whatsapp.com/send?phone=5215512345678&text=Hola%20CoderHub!%20Me%20interesa%20conocer%20los%20requisitos%20de%20la%20CoderBeca%20del%2070%20por%20ciento', '_blank');
      setIsOpen(false);
      setSelectedResponse(null);
    }, 2000);
  };

  return (
    <div className="fixed bottom-6 right-6 z-[90]" id="whatsapp-floating-widget">
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            transition={{ duration: 0.2 }}
            className="absolute bottom-16 right-0 w-80 bg-white border border-[#E5E5E0] rounded-3xl shadow-2xl overflow-hidden text-left"
          >
            {/* Header section WhatsApp style */}
            <div className="bg-[#075E54] p-4 text-white flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <div className="relative">
                  <div className="h-9 w-9 bg-emerald-100 rounded-full flex items-center justify-center text-[#075E54] font-bold font-display text-lg">C</div>
                  <span className="absolute bottom-0 right-0 h-2.5 w-2.5 rounded-full bg-green-500 border-2 border-white" />
                </div>
                <div>
                  <h4 className="text-xs font-bold font-display leading-tight">Asesoría de Admisiones</h4>
                  <p className="text-[10px] text-emerald-100 mt-0.5">Soporte en Vivo • CoderHub</p>
                </div>
              </div>
              <button 
                onClick={() => setIsOpen(false)} 
                className="text-white/80 hover:text-white pointer-events-auto"
                aria-label="Cerrar chat"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Bubble contents Area */}
            <div className="p-4 bg-[#ECE5DD] space-y-3 max-h-72 overflow-y-auto">
              <div className="bg-white rounded-2xl rounded-tl-none p-3 shadow-xs text-xs text-gray-700 leading-relaxed max-w-[90%]">
                👋 ¡Hola! Soy Mateo, tu asesor de Admisiones en línea.
                <br className="my-1" />
                ¿Te gustaría consultar si tu perfil califica para el **70% de CoderBeca** y las cuotas sin interés?
              </div>

              {selectedResponse && (
                <div className="bg-[#DCF8C6] rounded-2xl rounded-tr-none p-3 shadow-xs text-xs text-gray-800 leading-relaxed max-w-[90%] self-end ml-auto text-right font-medium">
                  {selectedResponse}
                </div>
              )}
            </div>

            {/* Interaction Options footer */}
            <div className="p-3 bg-white border-t border-gray-100 space-y-2">
              {selectedResponse ? (
                <div className="flex items-center gap-1.5 justify-center py-2 text-xs font-semibold text-emerald-600">
                  <UserCheck className="h-4 w-4" />
                  <span>Abriendo WhatsApp de Admisiones...</span>
                </div>
              ) : (
                <div className="flex flex-col gap-1.5">
                  <button
                    onClick={() => handleResponse('🙋‍♂️ Sí, quiero saber si soy apto para el 70%')}
                    className="w-full text-left text-xs bg-emerald-50 hover:bg-[#DCF8C6] border border-emerald-200 text-emerald-800 rounded-xl p-2.5 transition font-semibold"
                  >
                    🚀 Consultar Requisitos (70% OFF)
                  </button>
                  <button
                    onClick={() => handleResponse('💬 Quiero hablar con un tutor sobre formas de pago')}
                    className="w-full text-left text-xs bg-[#F5F5F0] hover:bg-gray-100 border border-[#E5E5E0] text-gray-700 rounded-xl p-2.5 transition font-medium"
                  >
                    💳 Métodos de pago y Financiamiento
                  </button>
                </div>
              )}
            </div>

          </motion.div>
        )}
      </AnimatePresence>

      {/* Main trigger button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex h-14 w-14 items-center justify-center rounded-all shadow-lg text-white bg-[#25D366] hover:bg-[#128C7E] border-none scale-100 hover:scale-105 active:scale-95 transition-all duration-200 cursor-pointer rounded-full"
        aria-label="Contactar soporte por WhatsApp"
        id="whatsapp-widget-trigger"
      >
        <MessageCircle className="h-7 w-7 fill-current" />
      </button>
    </div>
  );
}
