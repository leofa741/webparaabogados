// components/VisitTracker.tsx
'use client';

import { useEffect } from 'react';

// ✅ Genera o recupera un visitorId único y persistente (localStorage)
function getOrCreateVisitorId(): string {
  const key = 'tumarca_visitor_id';
  let id = localStorage.getItem(key);
  
  if (!id) {
    // UUID v4 simple sin dependencias externas
    id = 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, (c) => {
      const r = (Math.random() * 16) | 0;
      const v = c === 'x' ? r : (r & 0x3) | 0x8;
      return v.toString(16);
    });
    localStorage.setItem(key, id);
  }
  
  return id;
}

export default function VisitTracker({ pageName }: { pageName: string }) {
  
  useEffect(() => {
    // Solo en cliente
    if (typeof window === 'undefined') return;

    const today = new Date().toISOString().slice(0, 10); // "2026-03-19"
    
    // ✅ Clave única por página + día (en localStorage para persistir entre cierres)
    const visitKey = `visited_${pageName}_${today}`;
    
    // 🚫 Si ya visitó HOY esta página, no enviamos nada (evita duplicados)
    if (localStorage.getItem(visitKey)) return;

    // ✅ Obtenemos o creamos el visitorId único para este navegador
    const visitorId = getOrCreateVisitorId();

    // ✅ Marcamos como visitado ANTES del fetch para evitar re-envíos si falla
    localStorage.setItem(visitKey, '1');

    // ✅ Registramos la visita en el backend
    fetch('/api/visits', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ pageName, visitorId }), // ✅ Enviamos el visitorId
      keepalive: true // ✅ No bloquea si el usuario navega rápido
    })
      .then(res => res.json())
      .then(data => {
        // ✅ Si el backend dice que ya estaba contado, revertimos el flag local
        // (por si cambió de dispositivo o borró datos)
        if (data.alreadyCounted) {
          localStorage.removeItem(visitKey);
        } else {
          console.log('✅ Visita registrada:', data);
        }
      })
      .catch(err => {
        // ❌ Si falla, quitamos el flag para reintentar en la próxima carga
        localStorage.removeItem(visitKey);
        console.warn('⚠️ Error registrando visita (se reintentará):', err);
      });
  }, [pageName]);

  return null;
}