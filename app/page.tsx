"use client";

import React, { useState, useEffect, useRef } from 'react';
import { motion, useScroll, useTransform, AnimatePresence, useInView, Variants } from 'framer-motion';
import { 
  Check, Gavel, ArrowRight, ShieldCheck, Globe, X, Sparkles, Star, 
  TrendingUp, Users, Phone, MessageCircle, Zap, Award, Clock, 
  ChevronDown, Play, Linkedin, Instagram, Mail 
} from 'lucide-react';
import VisitTracker from './components/VisitsTracker';
import { useSectionTracker } from './components/useSectionTracker';
import SistemaSection from './components/sistemasection/SistemaSection';
import PricingSection from './components/pricingsection/PricingSection';

// ==========================================
// 🌐 TIPOS GLOBALES PARA GTAG
// ==========================================
declare global {
  interface Window {
    gtag?: (command: string, eventName: string, params: Record<string, unknown>) => void;
  }
}

// ==========================================
// 🍞 TOAST PREMIUM CON ANIMACIONES
// ==========================================
interface ToastProps {
  message: string;
  type: 'success' | 'error' | 'info';
  onClose: () => void;
}

const PremiumToast: React.FC<ToastProps> = ({ message, type, onClose }) => {
  useEffect(() => {
    const timer = setTimeout(() => onClose(), 6000);
    return () => clearTimeout(timer);
  }, [onClose]);

  const variants: Variants = {
    hidden: { opacity: 0, x: 200, scale: 0.9 },
    visible: { opacity: 1, x: 0, scale: 1, transition: { type: "spring", stiffness: 300, damping: 25 }},
    exit: { opacity: 0, x: 200, scale: 0.9, transition: { duration: 0.2 }}
  };

  const styles = {
    success: 'border-amber-500/60 bg-gradient-to-br from-slate-900/95 via-slate-800/95 to-amber-950/30',
    error: 'border-red-500/60 bg-gradient-to-br from-slate-900/95 via-slate-800/95 to-red-950/30',
    info: 'border-blue-500/60 bg-gradient-to-br from-slate-900/95 via-slate-800/95 to-blue-950/30',
  };

  const icons = {
    success: <Check className="w-5 h-5 text-amber-400" />,
    error: <X className="w-5 h-5 text-red-400" />,
    info: <Sparkles className="w-5 h-5 text-blue-400" />,
  };

  return (
    <AnimatePresence>
      <motion.div
        initial="hidden" animate="visible" exit="exit" variants={variants}
        className={`fixed top-6 right-6 z-[100] flex items-start gap-4 p-5 rounded-lg border shadow-2xl shadow-black/60 backdrop-blur-2xl min-w-[340px] max-w-md ${styles[type]}`}
      >
        <motion.div className={`absolute inset-0 rounded-lg border ${type === 'success' ? 'border-amber-500/30' : type === 'error' ? 'border-red-500/30' : 'border-blue-500/30'}`}
          animate={{ boxShadow: ["0 0 0 0 rgba(217,119,6,0)", "0 0 0 2px rgba(217,119,6,0.1)", "0 0 0 0 rgba(217,119,6,0)"]}}
          transition={{ duration: 2, repeat: Infinity }} />
        
        <motion.div className={`w-1 self-stretch rounded-full ${type === 'success' ? 'bg-gradient-to-b from-amber-400 to-amber-600' : type === 'error' ? 'bg-gradient-to-b from-red-400 to-red-600' : 'bg-gradient-to-b from-blue-400 to-blue-600'}`}
          initial={{ height: 0 }} animate={{ height: "100%" }} transition={{ duration: 0.4 }} />

        <div className="flex-1 relative z-10">
          <motion.div className="flex items-center gap-2 mb-2" initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
            {icons[type]}
            <span className="font-serif text-sm font-bold text-white uppercase tracking-wider">
              {type === 'success' ? 'Confirmado' : type === 'error' ? 'Atención' : 'Información'}
            </span>
          </motion.div>
          <motion.p className="text-slate-200 text-sm leading-relaxed" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2 }}>
            {message}
          </motion.p>
        </div>

        <motion.button onClick={onClose} className="text-slate-400 hover:text-white transition-colors p-1 relative z-10" whileHover={{ scale: 1.1, rotate: 90 }} whileTap={{ scale: 0.9 }}>
          <X className="w-4 h-4" />
        </motion.button>
      </motion.div>
    </AnimatePresence>
  );
};

// ==========================================
// ✨ PARTÍCULAS DORADAS DE FONDO
// ==========================================
const GoldParticles = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let particles: Array<{ x: number; y: number; size: number; speedX: number; speedY: number; opacity: number }> = [];

    const resize = () => { canvas.width = window.innerWidth; canvas.height = window.innerHeight; };
    resize();
    window.addEventListener('resize', resize);

    for (let i = 0; i < 50; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        size: Math.random() * 2 + 0.5,
        speedX: (Math.random() - 0.5) * 0.3,
        speedY: (Math.random() - 0.5) * 0.3,
        opacity: Math.random() * 0.5 + 0.1
      });
    }

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      particles.forEach(p => {
        p.x += p.speedX; p.y += p.speedY;
        if (p.x < 0 || p.x > canvas.width) p.speedX *= -1;
        if (p.y < 0 || p.y > canvas.height) p.speedY *= -1;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(217, 119, 6, ${p.opacity})`;
        ctx.fill();
        ctx.shadowBlur = 15;
        ctx.shadowColor = 'rgba(217, 119, 6, 0.5)';
      });
      ctx.shadowBlur = 0;
      animationFrameId = requestAnimationFrame(animate);
    };
    animate();

    return () => {
      window.removeEventListener('resize', resize);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return <canvas ref={canvasRef} className="fixed inset-0 pointer-events-none z-0 opacity-40" style={{ background: 'transparent' }} />;
};

// ==========================================
// 🧲 BOTÓN MAGNÉTICO PREMIUM
// ==========================================
const MagneticButton: React.FC<{ children: React.ReactNode; href: string; className?: string; onClick?: () => void }> = ({ children, href, className = '', onClick }) => {
  const ref = useRef<HTMLAnchorElement>(null);
  const [position, setPosition] = useState({ x: 0, y: 0 });

  const handleMouse = (e: React.MouseEvent) => {
    const rect = ref.current?.getBoundingClientRect();
    if (!rect) return;
    const x = (e.clientX - (rect.left + rect.width / 2)) * 0.3;
    const y = (e.clientY - (rect.top + rect.height / 2)) * 0.3;
    setPosition({ x, y });
  };

  const handleMouseLeave = () => setPosition({ x: 0, y: 0 });

  return (
    <motion.a ref={ref} href={href} onClick={onClick} className={`relative inline-flex items-center gap-2 overflow-hidden ${className}`}
      style={{ x: position.x, y: position.y }} onMouseMove={handleMouse} onMouseLeave={handleMouseLeave}
      whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} transition={{ type: "spring", stiffness: 400, damping: 17 }}>
      {children}
    </motion.a>
  );
};

// ==========================================
// 🎬 ANIMACIONES DE REVELADO AL SCROLL
// ==========================================
const FadeInUp: React.FC<{ children: React.ReactNode; delay?: number; className?: string }> = ({ children, delay = 0, className = '' }) => (
  <motion.div initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-100px" }}
    transition={{ duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] }} className={className}>
    {children}
  </motion.div>
);

// ==========================================
// 🎯 CTA DE ÚLTIMA GENERACIÓN - HERO
// ==========================================
const HeroCTA = ({ onClick }: { onClick: () => void }) => {
  const [isHovered, setIsHovered] = useState(false);
  
  return (
    <motion.button
      onClick={onClick}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="group relative overflow-hidden bg-gradient-to-r from-amber-600 via-amber-500 to-amber-600 text-white px-8 py-4 rounded-2xl font-semibold text-lg shadow-2xl shadow-amber-900/40"
      whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.98 }}
    >
      {/* Efecto de brillo animado */}
      <motion.div 
        className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full"
        animate={{ x: isHovered ? "200%" : "-100%" }}
        transition={{ duration: 0.6 }}
      />
      
      {/* Partículas flotantes */}
      <div className="absolute inset-0 overflow-hidden">
        {[...Array(3)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 bg-white/60 rounded-full"
            initial={{ x: Math.random() * 200 - 100, y: 20, opacity: 0 }}
            animate={{ 
              y: -100, 
              opacity: [0, 1, 0],
              x: Math.random() * 40 - 20
            }}
            transition={{ 
              duration: 2 + Math.random(), 
              repeat: Infinity, 
              delay: i * 0.5,
              ease: "easeOut"
            }}
          />
        ))}
      </div>

      <span className="relative z-10 flex items-center gap-3">
        <Zap className="w-5 h-5" />
        Iniciar Proceso para tu Web
        <motion.div animate={{ x: isHovered ? 5 : 0 }} transition={{ type: "spring", stiffness: 400 }}>
          <ArrowRight className="w-5 h-5" />
        </motion.div>
      </span>

      {/* Glow exterior */}
      <motion.div 
        className="absolute -inset-1 bg-gradient-to-r from-amber-400 to-amber-600 rounded-2xl blur-lg opacity-0 group-hover:opacity-70 transition-opacity duration-500 -z-10"
      />
    </motion.button>
  );
};

// ==========================================
// 🏠 COMPONENTE PRINCIPAL
// ==========================================
export default function Home() {
  const [formData, setFormData] = useState({ nombre: '', ciudad: '', telefono: '', especialidad: '' });
  const [loading, setLoading] = useState(false);
  const [toast, setToast] = useState<{ message: string, type: 'success' | 'error' | 'info' } | null>(null);
  const { scrollYProgress } = useScroll();
  const heroRef = useRef<HTMLElement>(null);
  const isHeroVisible = useInView(heroRef, { once: false, amount: 0.3 });

  // ==========================================
  // ✅ CONVERSIÓN GOOGLE ADS - VISTA DE PÁGINA
  // ==========================================
  useEffect(() => {
    if (typeof window !== 'undefined' && window.gtag) {
      window.gtag('event', 'conversion', {
        send_to: 'AW-18104982319/qkseCI_XmJ8cEK-2kLlD',
        value: 1.0,
        currency: 'ARS',
        transaction_id: `pageview_${Date.now()}`
      });
    }
  }, []);

  // Efectos parallax
  const heroY = useTransform(scrollYProgress, [0, 0.2], [0, -50]);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.15], [1, 0]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const showToast = (message: string, type: 'success' | 'error' | 'info') => {
    setToast({ message, type });
  };

  const handleConsultarClick = () => {
    // 🔥 Micro-conversión: Click en CTA Hero
    if (typeof window !== 'undefined' && window.gtag) {
      window.gtag('event', 'click_cta', {
        event_category: 'engagement',
        event_label: 'hero_principal',
        send_to: 'AW-18104982319'
      });
    }
    document.getElementById('contacto-black-label')?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);

    const mensajeWhatsApp = `
*👋 Solicitud de Web Jurídica para Abogados*
--------------------------------
👤 *Estudio/Abogado:* ${formData.nombre}
📍 *Ciudad:* ${formData.ciudad}
📱 *Teléfono:* ${formData.telefono}
⚖️ *Especialidad:* ${formData.especialidad}
--------------------------------
_Interesado en diseño web premium para abogados._
    `.trim();

    const urlWhatsApp = `https://wa.me/5491141461312?text=${encodeURIComponent(mensajeWhatsApp)}`;

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      const result = await response.json();
      if (!response.ok) throw new Error(result.message || 'Error al enviar');

      // ✅ CONVERSIÓN PRINCIPAL - Formulario enviado
      if (typeof window !== 'undefined' && window.gtag) {
        window.gtag('event', 'conversion', {
          send_to: 'AW-18104982319/qkseCI_XmJ8cEK-2kLlD',
          value: 1.0,
          currency: 'ARS',
          transaction_id: `form_${Date.now()}`
        });
      }

      window.open(urlWhatsApp, '_blank');
      setFormData({ nombre: '', ciudad: '', telefono: '', especialidad: '' });
      showToast("✅ Solicitud enviada. Te contactamos en WhatsApp en minutos.", 'success');

    } catch (error) {
      window.open(urlWhatsApp, '_blank');
      showToast("📱 Redirigiendo a WhatsApp para asegurar tu consulta.", 'info');
    } finally {
      setLoading(false);
    }
  };

  // Trackers de sección
  const { ref: beneficiosRef } = useSectionTracker({ sectionId: 'beneficios', sectionName: 'beneficios-principales', minReadTime: 3000 });
  const { ref: contactoRef } = useSectionTracker({ sectionId: 'contacto', sectionName: 'formulario-contacto', minReadTime: 5000 });

  return (
    <main className="min-h-screen bg-slate-950 font-sans text-slate-300 selection:bg-amber-600/30 selection:text-amber-100 overflow-x-hidden">
      <GoldParticles />
      
      {/* Barra de progreso */}
      <motion.div className="fixed top-0 left-0 right-0 h-1 bg-gradient-to-r from-amber-600 via-amber-400 to-amber-600 z-[60] origin-left" style={{ scaleX: scrollYProgress }} />
      
      {/* Toast */}
      <AnimatePresence>{toast && <PremiumToast message={toast.message} type={toast.type} onClose={() => setToast(null)} />}</AnimatePresence>

      {/* NAV PREMIUM */}
      <motion.nav className="fixed top-0 left-0 right-0 z-50" initial={{ y: -100 }} animate={{ y: 0 }} transition={{ type: "spring", stiffness: 100 }}>
        <div className="relative mx-4 mt-4 rounded-2xl border border-white/10 bg-slate-950/60 backdrop-blur-2xl shadow-2xl">
          <div className="absolute -inset-px rounded-2xl bg-gradient-to-r from-transparent via-amber-500/20 to-transparent opacity-50" />
          <div className="relative max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
            <motion.a href="#" className="flex items-center gap-3" whileHover={{ scale: 1.02 }}>
              <div className="relative">
                <img src="/logo-removebg-preview.png" alt="Logo" className="w-14 h-auto object-contain drop-shadow-2xl" />
                <motion.div className="absolute inset-0 bg-amber-500/30 blur-xl rounded-full -z-10" animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.6, 0.3] }} transition={{ duration: 3, repeat: Infinity }} />
              </div>
              <span className="hidden md:block font-serif text-lg font-bold text-white">
                <span className="text-amber-400">ABOGADOS</span> ONLINE
              </span>
            </motion.a>
            <MagneticButton href="/contact" className="group px-6 py-3 rounded-xl border border-amber-500/30 text-amber-300 font-medium hover:text-white transition-all">
              <span className="flex items-center gap-2">
                <MessageCircle className="w-4 h-4" />
              Mandanos un correo
              </span>
            </MagneticButton>
            
            <MagneticButton href="https://wa.me/5491141461312" className="group px-6 py-3 rounded-xl border border-amber-500/30 text-amber-300 font-medium hover:text-white transition-all">
              <span className="flex items-center gap-2">
                <MessageCircle className="w-4 h-4" />
                Consultar por WhatsApp
              </span>
            </MagneticButton>
          </div>
        </div>
      </motion.nav>

      {/* HERO CINEMÁTICO */}
      <section ref={heroRef} id="hero" className="relative min-h-screen flex items-center justify-center overflow-hidden pt-24">
        <motion.div className="absolute inset-0 bg-gradient-to-br from-slate-950 via-slate-900 to-amber-950/20"
          animate={{ background: ["radial-gradient(ellipse at top, rgba(217,119,6,0.1) 0%, transparent 50%)", "radial-gradient(ellipse at bottom, rgba(217,119,6,0.1) 0%, transparent 50%)"] }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }} />

        <VisitTracker pageName="home-web-para-abogados" showCTA={true} />

        <motion.div style={{ y: heroY, opacity: heroOpacity }} className="relative max-w-5xl mx-auto px-6 text-center z-10">
          <FadeInUp delay={0.1}>
            <motion.span className="inline-flex items-center gap-2 py-2 px-5 rounded-full bg-gradient-to-r from-amber-500/10 to-amber-600/10 border border-amber-500/30 text-amber-400 text-xs font-bold tracking-widest uppercase mb-8"
              initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.2 }}>
              <Star className="w-3 h-3" /> WEB PARA ABOGADOS
            </motion.span>
          </FadeInUp>

          <FadeInUp delay={0.2}>
            <motion.h1 className="font-serif text-5xl md:text-7xl lg:text-8xl font-medium leading-none mb-10 text-white"
              initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3, duration: 0.8 }}>
              La excelencia digital <br />
              <motion.span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-300 via-amber-400 to-amber-500 italic"
                animate={{ backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"] }} transition={{ duration: 5, repeat: Infinity }} style={{ backgroundSize: "200% 200%" }}>
                que su firma merece.
              </motion.span>
            </motion.h1>
          </FadeInUp>

          <FadeInUp delay={0.3}>
            <motion.p className="text-lg md:text-xl text-slate-400 mb-12 max-w-3xl mx-auto font-light leading-relaxed" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5 }}>
              Diseñamos experiencias web que transmiten <span className="text-amber-400/90 font-normal">autoridad inquebrantable</span>,
              <span className="text-amber-400/90 font-normal"> confianza absoluta</span> y
              <span className="text-amber-400/90 font-normal"> excelencia sin compromisos</span>.
            </motion.p>
          </FadeInUp>

          <FadeInUp delay={0.4}>
            <div className="flex flex-col md:flex-row gap-5 justify-center items-center">
              <HeroCTA onClick={handleConsultarClick} />
              <motion.div className="flex items-center gap-2 text-slate-500 text-sm" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.8 }}>
                <ShieldCheck className="w-4 h-4 text-amber-500/70" />
                <span>Garantía de excelencia • Entrega en 48hs</span>
              </motion.div>
            </div>
          </FadeInUp>

          {/* Trust Badges */}
          <FadeInUp delay={0.6}>
            <motion.div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-16" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.6 }}>
              {[
                { icon: <Award className="w-5 h-5" />, text: "+150 estudios" },
                { icon: <Clock className="w-5 h-5" />, text: "Entrega 48hs" },
                { icon: <ShieldCheck className="w-5 h-5" />, text: "SEO incluido" },
                { icon: <Phone className="w-5 h-5" />, text: "Soporte 24/7" }
              ].map((item, i) => (
                <motion.div key={i} className="flex items-center justify-center gap-2 bg-white/5 backdrop-blur-sm px-4 py-3 rounded-xl border border-white/10"
                  whileHover={{ scale: 1.05, borderColor: "rgba(217,119,6,0.5)" }} transition={{ type: "spring", stiffness: 400 }}>
                  <span className="text-amber-400">{item.icon}</span>
                  <span className="text-sm font-medium text-white">{item.text}</span>
                </motion.div>
              ))}
            </motion.div>
          </FadeInUp>
        </motion.div>

        {/* Scroll indicator */}
        <motion.div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-slate-500 cursor-pointer"
          animate={{ y: [0, 10, 0] }} transition={{ duration: 2, repeat: Infinity }}
          onClick={() => document.getElementById('beneficios')?.scrollIntoView({ behavior: 'smooth' })}>
          <span className="text-xs tracking-widest uppercase">Explorar</span>
          <ChevronDown className="w-5 h-5" />
        </motion.div>
      </section>

      <SistemaSection />

      {/* BENEFICIOS */}
      <section ref={beneficiosRef} id="beneficios" className="py-32 px-6 relative">
        <div className="absolute inset-0 bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_1px_1px,rgba(217,119,6,0.03)_1px,transparent_0)] bg-[length:40px_40px]" />

        <div className="relative max-w-7xl mx-auto">
          <FadeInUp>
            <div className="text-center mb-20">
              <motion.span className="inline-block py-1 px-4 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-400 text-xs font-bold tracking-widest uppercase mb-6">
                Diferenciales Premium
              </motion.span>
              <motion.h2 className="font-serif text-4xl md:text-5xl text-white mb-6" initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
                Excelencia en cada <span className="text-amber-400 italic">detalle</span>
              </motion.h2>
              <motion.p className="text-slate-400 max-w-2xl mx-auto text-lg">
                Su imagen es su activo más valioso. No permita que una presencia digital amateur comprometa la percepción de excelencia que sus clientes esperan.
              </motion.p>
            </div>
          </FadeInUp>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              { icon: <Gavel className="w-9 h-9" />, title: "Autoridad Visual", desc: "Diseño sobrio y elegante que refleja la seriedad y prestigio de su despacho.", stat: "100% Personalizado" },
              { icon: <Globe className="w-9 h-9" />, title: "Dominio Digital", desc: "SEO de élite para posicionarse primero en búsquedas locales de su zona.", stat: "Top 3 en Google" },
              { icon: <ShieldCheck className="w-9 h-9" />, title: "Confianza Absoluta", desc: "Sitio ultrarrápido, seguro y optimizado para todos los dispositivos.", stat: "99.9% Uptime" }
            ].map((item, idx) => (
              <FadeInUp key={idx} delay={idx * 0.15}>
                <motion.div className="group relative bg-gradient-to-br from-slate-900/80 to-slate-950/80 p-8 rounded-2xl border border-white/5 hover:border-amber-500/30 transition-all duration-500" whileHover={{ y: -5 }}>
                  <motion.div className="relative mb-7 w-16 h-16 rounded-2xl bg-gradient-to-br from-amber-500/20 to-amber-600/10 flex items-center justify-center border border-amber-500/20" whileHover={{ scale: 1.1, rotate: 2 }}>
                    <motion.div className="text-amber-400" animate={{ scale: [1, 1.1, 1], opacity: [1, 0.8, 1] }} transition={{ duration: 3, repeat: Infinity }}>{item.icon}</motion.div>
                  </motion.div>
                  <h3 className="font-serif text-xl font-bold text-white mb-3 group-hover:text-amber-300 transition-colors">{item.title}</h3>
                  <p className="text-slate-400 leading-relaxed mb-5">{item.desc}</p>
                  <div className="inline-flex items-center gap-2 py-2 px-4 rounded-lg bg-amber-500/10 border border-amber-500/20">
                    <TrendingUp className="w-4 h-4 text-amber-400" />
                    <span className="text-amber-300 text-sm font-medium">{item.stat}</span>
                  </div>
                </motion.div>
              </FadeInUp>
            ))}
          </div>
        </div>
      </section>

      {/* GOOGLE ADS SECTION */}
      <section className="py-24 px-6 relative">
        <div className="max-w-6xl mx-auto text-center">
          <h2 className="font-serif text-4xl md:text-5xl text-white mb-6">
            Clientes todos los meses con <span className="text-amber-400">Google Ads</span>
          </h2>
          <p className="text-slate-400 max-w-2xl mx-auto mb-16 text-lg">
            No se trata solo de tener una web. Creamos campañas que ponen tu estudio frente a personas que ya están buscando un abogado en tu zona.
          </p>

          <div className="grid md:grid-cols-3 gap-8 text-left">
            {[
              { title: "🎯 Clientes listos para atender", desc: "Aparecés en Google justo cuando alguien busca tu servicio" },
              { title: "📲 Consultas directas por WhatsApp", desc: "Los clientes te escriben directamente sin formularios complicados" },
              { title: "📈 Resultados medibles", desc: "Sabés cuántas personas te contactan y cuánto estás ganando" }
            ].map((item, i) => (
              <motion.div key={i} className="bg-slate-900/70 p-6 rounded-xl border border-slate-800 hover:border-amber-500/30 transition-colors" whileHover={{ scale: 1.02 }}>
                <h3 className="text-white font-bold text-lg mb-2">{item.title}</h3>
                <p className="text-slate-400 text-sm">{item.desc}</p>
              </motion.div>
            ))}
          </div>

          <div className="mt-16 bg-gradient-to-r from-amber-600/20 to-amber-400/10 border border-amber-500/20 rounded-xl p-8">
            <p className="text-white text-lg">💡 <strong>No vendemos páginas web.</strong><br />Te entregamos un sistema completo para generar clientes todos los meses.</p>
          </div>

          <motion.div className="mt-12" whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
            <MagneticButton href="#contacto-black-label" className="inline-block bg-amber-600 hover:bg-amber-500 text-white px-8 py-4 rounded-xl font-semibold transition">
              Quiero más clientes →
            </MagneticButton>
          </motion.div>
        </div>
      </section>

      <PricingSection />

      {/* FORMULARIO - EXPERIENCIA DE CONCIERGE */}
      <section ref={contactoRef} id="contacto-black-label" className="py-16 sm:py-20 md:py-32 px-4 sm:px-6 relative">
        <div className="absolute inset-0 bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950" />

        <div className="relative max-w-2xl mx-auto">
          <FadeInUp>
            <motion.div className="bg-gradient-to-br from-slate-900/90 via-slate-900/70 to-slate-950/90 p-5 sm:p-8 md:p-10 lg:p-14 rounded-2xl sm:rounded-3xl border border-white/10 shadow-2xl shadow-black/40 relative overflow-hidden mx-2 sm:mx-0"
              initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
              
              <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-amber-500 to-transparent" />

              <div className="relative z-10 text-center mb-8 sm:mb-12 px-2">
                <motion.span className="inline-block py-1.5 px-4 sm:px-5 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-400 text-[10px] sm:text-xs font-bold tracking-widest uppercase mb-4 sm:mb-5">
                  Inicio de Expediente Digital
                </motion.span>
                <motion.h2 className="font-serif text-2xl sm:text-3xl md:text-4xl text-white mb-2 sm:mb-3 leading-tight">
                  Solicitud de Diseño <span className="text-amber-400">para tu web</span>
                </motion.h2>
                <motion.p className="text-slate-500 text-xs sm:text-sm px-2">
                  Complete los datos para iniciar su expediente digital con nuestro equipo de élite.
                </motion.p>
              </div>

              <form onSubmit={handleSubmit} className="relative z-10 flex flex-col gap-4 sm:gap-6">
                {[
                  { name: 'nombre', label: 'Nombre del Estudio / Abogado', placeholder: 'Ej. Estudio Rodríguez & Asociados', type: 'text', grid: 'full' },
                  { name: 'ciudad', label: 'Ciudad', placeholder: 'Ej. Buenos Aires', type: 'text', grid: 'half' },
                  { name: 'telefono', label: 'Teléfono', placeholder: '+54 9 11...', type: 'tel', grid: 'half' },
                  { name: 'especialidad', label: 'Especialidad Principal', placeholder: 'Ej. Derecho Civil, Penal...', type: 'text', grid: 'full' }
                ].map((field, idx) => (
                  <FadeInUp key={field.name} delay={0.3 + idx * 0.1}>
                    {field.grid === 'half' && field.name === 'ciudad' ? (
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                        {['ciudad', 'telefono'].map((fieldName) => {
                          const f = fieldName === 'ciudad' ? { name: 'ciudad', label: 'Ciudad', placeholder: 'Ej. Buenos Aires', type: 'text' } : { name: 'telefono', label: 'Teléfono', placeholder: '+54 9 11...', type: 'tel' };
                          return (
                            <div key={fieldName} className="space-y-2">
                              <label className="text-[10px] sm:text-xs font-bold text-slate-500 uppercase tracking-wider text-left block">{f.label}</label>
                              <input type={f.type} name={f.name} required value={formData[f.name as keyof typeof formData]} onChange={handleChange}
                                className="w-full bg-slate-950/50 border border-slate-700/50 px-4 py-3.5 sm:py-4 rounded-xl focus:outline-none focus:border-amber-500/60 focus:ring-2 focus:ring-amber-500/20 transition-all text-white placeholder-slate-600 text-sm sm:text-base"
                                placeholder={f.placeholder} style={{ fontSize: '16px' }} />
                            </div>
                          );
                        })}
                      </div>
                    ) : field.grid === 'full' ? (
                      <div className="space-y-2">
                        <label className="text-[10px] sm:text-xs font-bold text-slate-500 uppercase tracking-wider text-left block">{field.label}</label>
                        <input type={field.type} name={field.name} required value={formData[field.name as keyof typeof formData]} onChange={handleChange}
                          className="w-full bg-slate-950/50 border border-slate-700/50 px-4 py-3.5 sm:py-4 rounded-xl focus:outline-none focus:border-amber-500/60 focus:ring-2 focus:ring-amber-500/20 transition-all text-white placeholder-slate-600 text-sm sm:text-base"
                          placeholder={field.placeholder} style={{ fontSize: '16px' }} />
                      </div>
                    ) : null}
                  </FadeInUp>
                ))}

                <FadeInUp delay={0.7}>
                  <motion.button type="submit" disabled={loading}
                    className="mt-2 sm:mt-4 w-full bg-gradient-to-r from-amber-600 to-amber-500 text-white font-serif text-base sm:text-lg py-4 sm:py-5 rounded-xl hover:from-amber-500 hover:to-amber-400 transition-all duration-500 shadow-xl shadow-amber-900/30 disabled:opacity-50 disabled:cursor-not-allowed flex justify-center items-center gap-2 sm:gap-3"
                    whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                    {loading ? (
                      <><motion.span className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full" animate={{ rotate: 360 }} transition={{ duration: 1, repeat: Infinity }} /><span>Procesando...</span></>
                    ) : (
                      <><span>Enviar Solicitud para tu web</span><ArrowRight className="w-4 h-4 sm:w-5 sm:h-5" /></>
                    )}
                  </motion.button>
                </FadeInUp>

                <motion.p className="text-[10px] sm:text-xs text-center text-slate-600 mt-3 sm:mt-4 px-4 leading-relaxed" initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ delay: 0.8 }}>
                  <ShieldCheck className="w-3 h-3 inline mr-1 flex-shrink-0" />
                  Al enviar, se abrirá WhatsApp para confirmar los detalles con nuestro equipo.
                </motion.p>
              </form>
            </motion.div>
          </FadeInUp>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="relative bg-slate-950 border-t border-slate-800/50 py-16">
        <div className="max-w-6xl mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-6">
            <div className="text-center md:text-left">
              <p className="font-serif text-white font-bold text-xl mb-1">WEB PARA ABOGADOS</p>
              <p className="text-slate-500 text-sm">Diseño Web para Estudios Jurídicos</p>
            </div>
            <div className="flex items-center gap-6">
              <a href="https://wa.me/5491141461312" className="hover:text-amber-400 transition-colors"><Phone className="w-5 h-5" /></a>
              <a href="mailto:hola@tumarca.ar" className="hover:text-amber-400 transition-colors"><Mail className="w-5 h-5" /></a>
              <a href="https://linkedin.com" target="_blank" className="hover:text-amber-400 transition-colors"><Linkedin className="w-5 h-5" /></a>
              <a href="https://instagram.com" target="_blank" className="hover:text-amber-400 transition-colors"><Instagram className="w-5 h-5" /></a>
            </div>
          </div>
          <div className="mt-10 pt-8 border-t border-slate-800/50 text-center">
            <p className="text-slate-600 text-xs">© {new Date().getFullYear()} <a href="https://www.tumarca.ar" className="hover:text-amber-400 transition-colors">Tu Marca AR</a> • Desarrollado para estudios que exigen excelencia.</p>
          </div>
        </div>
      </footer>
    </main>
  );
}