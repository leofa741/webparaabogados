// utils/trackVisit.ts


export function getOrCreateVisitorId(): string {
  const key = 'tumarca_visitor_id';
  
  let id = localStorage.getItem(key);
  
  if (!id) {
    // ✅ Genera UUID v4 simple sin dependencias externas
    id = 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, (c) => {
      const r = Math.random() * 16 | 0;
      const v = c === 'x' ? r : (r & 0x3 | 0x8);
      return v.toString(16);
    });
    localStorage.setItem(key, id);
  }
  
  return id;
}


export async function trackVisit(pageName: string) {
  // ✅ Verifica si ya registró visita HOY para esta página
  const visitKey = `visited_${pageName}_${new Date().toISOString().slice(0, 10)}`;
  if (localStorage.getItem(visitKey)) {
    return { skipped: true, reason: 'ya_registrado_hoy' };
  }

  const visitorId = getOrCreateVisitorId();
  
  try {
    const res = await fetch('/api/visits', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ pageName, visitorId })
    });
    
    const data = await res.json();
    
    // ✅ Marca como visitado HOY para evitar re-envíos
    if (res.ok && !data.alreadyCounted) {
      localStorage.setItem(visitKey, '1');
    }
    
    return { success: true, data };
  } catch (err) {
    console.error('Error tracking visit:', err);
    return { success: false, error: err };
  }
}