// components/ReturningVisitorCTA.tsx
'use client';

import { useState, useEffect } from 'react';

interface Props {
  pageName: string;
  onContactClick?: () => void;
}

export default function ReturningVisitorCTA({ pageName, onContactClick }: Props) {
  const [show, setShow] = useState(false);
  const [isReturning, setIsReturning] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined') return;

    const today = new Date().toISOString().slice(0, 10);
    const visitKey = `visited_${pageName}_${today}`;
    const hasVisitedBefore = localStorage.getItem(visitKey);
    
    // ✅ Solo mostramos si YA visitó esta página hoy (retorno)
    // O si tiene un visitorId previo (reconocemos su navegador)
    const visitorId = localStorage.getItem('tumarca_visitor_id');
    
    if (hasVisitedBefore || visitorId) {
      setIsReturning(true);
      // Pequeño delay para que no aparezca de golpe
      const timer = setTimeout(() => setShow(true), 2000);
      return () => clearTimeout(timer);
    }
  }, [pageName]);

  const handleClose = () => {
    setShow(false);
    // Opcional: guardar que el usuario cerró el banner para no mostrarlo de nuevo hoy
    localStorage.setItem(`cta_dismissed_${pageName}`, '1');
  };

  if (!show || !isReturning) return null;

  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 animate-slide-up">
      <div className="max-w-4xl mx-auto px-4 pb-4">
        <div className="relative bg-slate-900/95 backdrop-blur-sm border border-amber-500/30 rounded-t-xl shadow-2xl overflow-hidden">
          {/* ✨ Barra decorativa superior */}
          <div className="h-1 bg-gradient-to-r from-amber-500 via-amber-400 to-amber-500" />
          
          <div className="p-4 md:p-5 flex flex-col md:flex-row items-start md:items-center gap-4">
            {/* Icono */}
            <div className="flex-shrink-0 w-10 h-10 rounded-full bg-amber-500/10 flex items-center justify-center">
              <svg className="w-5 h-5 text-amber-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
              </svg>
            </div>
            
            {/* Mensaje */}
            <div className="flex-1 min-w-0">
              <p className="text-white font-medium text-sm md:text-base">
                ¿Ya estás listo para llevar tu estudio al siguiente nivel?
              </p>
              <p className="text-slate-400 text-xs md:text-sm mt-1">
                No lo dudes: <span className="text-amber-400">hablemos hoy mismo</span> y diseñemos tu presencia digital.
              </p>
            </div>
            
            {/* Botones de acción */}
            <div className="flex items-center gap-3 flex-shrink-0 w-full md:w-auto">
              <a
                href="https://wa.me/5491141461312?text=Hola,%20vi%20su%20web%20para%20abogados%20y%20me%20interesa%20consultar..."
                target="_blank"
                rel="noopener noreferrer"
                onClick={onContactClick}
                className="flex-1 md:flex-none inline-flex items-center justify-center gap-2 px-4 py-2.5 bg-amber-500 hover:bg-amber-400 text-slate-950 font-semibold text-sm rounded-lg transition-all shadow-lg shadow-amber-500/20 hover:shadow-amber-400/40"
              >
                {/* WhatsApp icon */}
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                </svg>
                WhatsApp
              </a>
              
              <button
                onClick={handleClose}
                className="p-2 text-slate-500 hover:text-slate-300 transition-colors"
                aria-label="Cerrar"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}