// components/VisitTracker.tsx (versión con CTA integrado)
'use client';

import { useEffect, useState } from 'react';

function getOrCreateVisitorId(): string {
  const key = 'tumarca_visitor_id';
  let id = localStorage.getItem(key);
  if (!id) {
    id = 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, (c) => {
      const r = (Math.random() * 16) | 0;
      const v = c === 'x' ? r : (r & 0x3) | 0x8;
      return v.toString(16);
    });
    localStorage.setItem(key, id);
  }
  return id;
}

export default function VisitTracker({ 
  pageName, 
  showCTA = true // ✅ Prop para activar/desactivar el banner
}: { 
  pageName: string;
  showCTA?: boolean;
}) {
  const [showBanner, setShowBanner] = useState(false);
  
  useEffect(() => {
    if (typeof window === 'undefined') return;

    const today = new Date().toISOString().slice(0, 10);
    const visitKey = `visited_${pageName}_${today}`;
    
    // ✅ Verificar si ya visitó hoy
    if (localStorage.getItem(visitKey)) {
      // 🎯 Es un retorno: mostrar CTA si está habilitado
      if (showCTA && !localStorage.getItem(`cta_dismissed_${pageName}`)) {
        setTimeout(() => setShowBanner(true), 2500);
      }
      return; // No enviamos POST otra vez
    }

    // ✅ Primera visita del día: registrar en backend
    const visitorId = getOrCreateVisitorId();
    localStorage.setItem(visitKey, '1');

    fetch('/api/visits', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ pageName, visitorId }),
      keepalive: true
    })
    .then(res => res.json())
    .then(data => {
      if (data.alreadyCounted) {
        localStorage.removeItem(visitKey);
      }
    })
    .catch(err => {
      localStorage.removeItem(visitKey);
      console.warn('[VisitTracker] Error:', err);
    });
  }, [pageName, showCTA]);

  // 🎨 Renderizar banner si corresponde
  if (showBanner) {
    return (
      <div className="fixed bottom-0 left-0 right-0 z-50 animate-slide-up">
        <div className="max-w-4xl mx-auto px-4 pb-4">
          <div className="bg-slate-900/95 backdrop-blur-sm border border-amber-500/30 rounded-t-xl shadow-2xl">
            <div className="h-1 bg-gradient-to-r from-amber-500 via-amber-400 to-amber-500" />
            <div className="p-4 flex flex-col md:flex-row items-center gap-4">
              <div className="flex-1">
                <p className="text-white font-medium text-sm">
                  ¿Listo para transformar tu estudio?
                </p>
                <p className="text-slate-400 text-xs mt-1">
                  Hablemos hoy y diseñemos tu web profesional.
                </p>
              </div>
              <div className="flex items-center gap-3">
                <a
                  href="https://wa.me/5491141461312?text=Hola,%20consulto%20por%20la%20web%20para%20abogados..."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-2 bg-amber-500 hover:bg-amber-400 text-slate-950 font-semibold text-sm rounded-lg transition-colors"
                >
                  Contactar por WhatsApp
                </a>
                <button
                  onClick={() => {
                    setShowBanner(false);
                    localStorage.setItem(`cta_dismissed_${pageName}`, '1');
                  }}
                  className="text-slate-500 hover:text-slate-300"
                >
                  ✕
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return null;
}