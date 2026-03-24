"use client";
import React, { useState, useEffect, useRef } from 'react';
import { motion, useScroll, useTransform, AnimatePresence } from 'framer-motion';
import { Check, Gavel, ArrowRight, ShieldCheck, Globe, X, Sparkles, Star, TrendingUp, Users } from 'lucide-react';
import VisitTracker from './components/VisitsTracker';
import { useSectionTracker } from './components/useSectionTracker';
import SistemaSection from './components/sistemasection/SistemaSection';

// ==========================================
// 🍞 TOAST PREMIUM CON ANIMACIONES FRAMER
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

  const variants = {
    hidden: { opacity: 0, x: 200, scale: 0.9 },
    visible: {
      opacity: 1,
      x: 0,
      scale: 1,
      transition: { type: "spring" as const, stiffness: 300, damping: 25 }
    },
    exit: {
      opacity: 0,
      x: 200,
      scale: 0.9,
      transition: { duration: 0.2 }
    }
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
        initial="hidden"
        animate="visible"
        exit="exit"
        variants={variants}
        className={`
          fixed top-6 right-6 z-[100] flex items-start gap-4 p-5 rounded-lg border 
          shadow-2xl shadow-black/60 backdrop-blur-2xl min-w-[340px] max-w-md
          ${styles[type]}
        `}
      >
        {/* Borde animado */}
        <motion.div
          className={`absolute inset-0 rounded-lg border ${type === 'success' ? 'border-amber-500/30' : type === 'error' ? 'border-red-500/30' : 'border-blue-500/30'
            }`}
          animate={{
            boxShadow: [
              "0 0 0 0 rgba(217, 119, 6, 0)",
              "0 0 0 2px rgba(217, 119, 6, 0.1)",
              "0 0 0 0 rgba(217, 119, 6, 0)"
            ]
          }}
          transition={{ duration: 2, repeat: Infinity }}
        />

        {/* Línea decorativa lateral con gradiente animado */}
        <motion.div
          className={`w-1 self-stretch rounded-full ${type === 'success' ? 'bg-gradient-to-b from-amber-400 to-amber-600' :
            type === 'error' ? 'bg-gradient-to-b from-red-400 to-red-600' :
              'bg-gradient-to-b from-blue-400 to-blue-600'
            }`}
          initial={{ height: 0 }}
          animate={{ height: "100%" }}
          transition={{ duration: 0.4, ease: "easeOut" }}
        />

        <div className="flex-1 relative z-10">
          <motion.div
            className="flex items-center gap-2 mb-2"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
          >
            {icons[type]}
            <span className="font-serif text-sm font-bold text-white uppercase tracking-wider">
              {type === 'success' ? 'Confirmado' : type === 'error' ? 'Atención' : 'Información'}
            </span>
          </motion.div>
          <motion.p
            className="text-slate-200 text-sm leading-relaxed"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
          >
            {message}
          </motion.p>
        </div>

        <motion.button
          onClick={onClose}
          className="text-slate-400 hover:text-white transition-colors p-1 relative z-10"
          whileHover={{ scale: 1.1, rotate: 90 }}
          whileTap={{ scale: 0.9 }}
        >
          <X className="w-4 h-4" />
        </motion.button>
      </motion.div>
    </AnimatePresence>
  );
};

// ==========================================
// ✨ PARTICULAS DORADAS DE FONDO
// ==========================================
const GoldParticles = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let particles: Array<{
      x: number;
      y: number;
      size: number;
      speedX: number;
      speedY: number;
      opacity: number;
    }> = [];

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    resize();
    window.addEventListener('resize', resize);

    // Crear partículas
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
        p.x += p.speedX;
        p.y += p.speedY;

        // Rebote en bordes
        if (p.x < 0 || p.x > canvas.width) p.speedX *= -1;
        if (p.y < 0 || p.y > canvas.height) p.speedY *= -1;

        // Dibujar partícula con glow
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(217, 119, 6, ${p.opacity})`;
        ctx.fill();

        // Glow effect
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

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none z-0 opacity-40"
      style={{ background: 'transparent' }}
    />
  );
};

// ==========================================
// 🧲 BOTÓN MAGNÉTICO PREMIUM
// ==========================================
const MagneticButton: React.FC<{
  children: React.ReactNode;
  href: string;
  className?: string;
}> = ({ children, href, className = '' }) => {
  const ref = useRef<HTMLAnchorElement>(null);
  const [position, setPosition] = useState({ x: 0, y: 0 });

  const handleMouse = (e: React.MouseEvent) => {
    const { clientX, clientY } = e;
    const rect = ref.current?.getBoundingClientRect();
    if (!rect) return;

    const { left, top, width, height } = rect;
    const x = (clientX - (left + width / 2)) * 0.3;
    const y = (clientY - (top + height / 2)) * 0.3;
    setPosition({ x, y });
  };

  const handleMouseLeave = () => setPosition({ x: 0, y: 0 });

  return (
    <motion.a
      ref={ref}
      href={href}
      className={`relative inline-flex items-center gap-2 overflow-hidden ${className}`}
      style={{ x: position.x, y: position.y }}
      onMouseMove={handleMouse}
      onMouseLeave={handleMouseLeave}
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      transition={{ type: "spring", stiffness: 400, damping: 17 }}
    >
      {children}
    </motion.a>
  );
};

// ==========================================
// 🎬 ANIMACIONES DE REVELADO AL SCROLL
// ==========================================
const FadeInUp: React.FC<{ children: React.ReactNode; delay?: number; className?: string }> = ({
  children,
  delay = 0,
  className = ''
}) => (
  <motion.div
    initial={{ opacity: 0, y: 40 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: "-100px" }}
    transition={{ duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] }}
    className={className}
  >
    {children}
  </motion.div>
);

// ==========================================
// 🏠 COMPONENTE PRINCIPAL - BLACK LABEL
// ==========================================
export default function Home() {
  const [formData, setFormData] = useState({
    nombre: '',
    ciudad: '',
    telefono: '',
    especialidad: ''
  });

  const [loading, setLoading] = useState(false);
  const [toast, setToast] = useState<{ message: string, type: 'success' | 'error' | 'info' } | null>(null);
  const { scrollYProgress } = useScroll();

  // Efecto parallax en el hero
  const heroY = useTransform(scrollYProgress, [0, 0.2], [0, -50]);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.15], [1, 0]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const showToast = (message: string, type: 'success' | 'error' | 'info') => {
    setToast({ message, type });
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);

    // --- A. PREPARAR MENSAJE DE WHATSAPP ---
    const mensajeWhatsApp = `
*👋 Solicitud de Web Jurídica para Abogados*
--------------------------------
👤 *Estudio/Abogado:* ${formData.nombre}
📍 *Ciudad:* ${formData.ciudad}
📱 *Teléfono:* ${formData.telefono}
⚖️ *Especialidad:* ${formData.especialidad}
--------------------------------
_Interesado en el diseño de página web para abogados de $120.000 ARS._
  `.trim();

    const tuNumeroWhatsApp = "5491141461312";
    const urlWhatsApp = `https://wa.me/${tuNumeroWhatsApp}?text=${encodeURIComponent(mensajeWhatsApp)}`;

    try {
      // --- B. ENVIAR EMAIL VIA API ROUTE (SEGURO) ---
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || 'Error al enviar email');
      }

      // --- C. ABRIR WHATSAPP ---
      window.open(urlWhatsApp, '_blank');

      // Resetear formulario y mostrar éxito
      setFormData({ nombre: '', ciudad: '', telefono: '', especialidad: '' });

      showToast(
        "Su solicitud ha sido procesada con éxito. Hemos iniciado la conversación en WhatsApp y enviado los detalles a nuestro equipo.",
        'success'
      );

    } catch (error) {
      console.error("Error:", error);

      // Fallback: al menos abrir WhatsApp aunque falle el email
      window.open(urlWhatsApp, '_blank');

      showToast(
        "Hemos redirigido a WhatsApp para asegurar su consulta. Nuestro equipo de élite le asistirá inmediatamente.",
        'info'
      );
    } finally {
      setLoading(false);
    }
  };

  // Trackers de sección
  const { ref: heroRef } = useSectionTracker({ sectionId: 'hero-black-label', sectionName: 'hero-black-label', minReadTime: 2000 });
  const { ref: beneficiosRef } = useSectionTracker({ sectionId: 'beneficios-black-label', sectionName: 'beneficios-black-label', minReadTime: 2000 });
  const { ref: pricingRef } = useSectionTracker({ sectionId: 'pricing-black-label', sectionName: 'pricing-black-label', minReadTime: 2000 });
  const { ref: contactoRef } = useSectionTracker({ sectionId: 'contacto-black-label', sectionName: 'contacto-black-label', minReadTime: 2000 });



  return (
    <main className="min-h-screen bg-slate-950 font-sans text-slate-300 selection:bg-amber-600/30 selection:text-amber-100 overflow-x-hidden">

      {/* 🌌 FONDO DE PARTÍCULAS DORADAS */}
      <GoldParticles />

      {/* 📊 BARRA DE PROGRESO DE SCROLL */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-0.5 bg-gradient-to-r from-amber-600 via-amber-400 to-amber-600 z-[60] origin-left"
        style={{ scaleX: scrollYProgress }}
      />

      {/* 🍞 TOAST CONTAINER */}
      <AnimatePresence>
        {toast && (
          <PremiumToast
            message={toast.message}
            type={toast.type}
            onClose={() => setToast(null)}
          />
        )}
      </AnimatePresence>

      {/* 🧭 NAV ULTRA PREMIUM */}
      <motion.nav
        className="fixed top-0 left-0 right-0 z-50 transition-all duration-500"
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ type: "spring", stiffness: 100, damping: 20 }}
      >
        {/* Glassmorphism avanzado con border animado */}
        <div className="relative mx-4 mt-4 rounded-2xl border border-white/10 bg-slate-950/60 backdrop-blur-2xl shadow-2xl shadow-black/40">
          {/* Borde superior con gradiente animado */}
          <div className="absolute -inset-px rounded-2xl bg-gradient-to-r from-transparent via-amber-500/20 to-transparent opacity-50" />

          <div className="relative max-w-7xl mx-auto px-6 py-4">
            <div className="flex justify-between items-center">

              {/* LOGO CON EFECTO HOVER */}
              <motion.a
                href="#"
                className="group flex items-center gap-3"
                whileHover={{ scale: 1.02 }}
                transition={{ type: "spring", stiffness: 400 }}
              >
                <div className="relative">
                  <img
                    src="logo-removebg-preview.png"
                    alt="Logo Black Label"
                    className="w-16 h-auto object-contain transition-transform duration-700 group-hover:scale-110 drop-shadow-2xl"
                  />
                  {/* Glow dorado pulsante */}
                  <motion.div
                    className="absolute inset-0 bg-amber-500/30 blur-2xl rounded-full -z-10"
                    animate={{
                      scale: [1, 1.2, 1],
                      opacity: [0.3, 0.6, 0.3]
                    }}
                    transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                  />
                </div>
                <span className="hidden md:block font-serif text-lg font-bold tracking-tight text-white">
                  WEB<span className="text-amber-400">ABOGADOS</span>
                </span>
              </motion.a>

              {/* CTA MAGNÉTICO */}
              <MagneticButton
                href="https://wa.me/5491141461312"
                className="group relative px-7 py-3 rounded-xl border border-amber-500/30 text-amber-300 font-medium text-sm tracking-wide hover:text-white transition-all duration-500"
              >
                <span className="relative z-10 flex items-center gap-2">
                  Solicitar Consultoría Privada
                  <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
                </span>
                {/* Efecto hover: gradiente animado */}
                <motion.span
                  className="absolute inset-0 rounded-xl bg-gradient-to-r from-amber-600/20 via-amber-500/10 to-transparent opacity-0"
                  whileHover={{ opacity: 1 }}
                  transition={{ duration: 0.3 }}
                />
              </MagneticButton>

            </div>
          </div>
        </div>
      </motion.nav>

      {/* 🎬 HERO CINEMÁTICO */}
      <motion.section
        ref={heroRef}
        id="hero-black-label"
        className="relative min-h-screen flex items-center justify-center overflow-hidden pt-24"
      >
        {/* Fondo con gradiente animado */}
        <motion.div
          className="absolute inset-0 bg-gradient-to-br from-slate-950 via-slate-900 to-amber-950/20"
          animate={{
            background: [
              "radial-gradient(ellipse at top, rgba(217,119,6,0.1) 0%, transparent 50%), radial-gradient(ellipse at bottom, rgba(217,119,6,0.05) 0%, transparent 50%)",
              "radial-gradient(ellipse at bottom, rgba(217,119,6,0.1) 0%, transparent 50%), radial-gradient(ellipse at top, rgba(217,119,6,0.05) 0%, transparent 50%)",
              "radial-gradient(ellipse at top, rgba(217,119,6,0.1) 0%, transparent 50%), radial-gradient(ellipse at bottom, rgba(217,119,6,0.05) 0%, transparent 50%)"
            ]
          }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
        />

        <VisitTracker pageName="home-web-para-abogados" showCTA={true} />

        <motion.div
          style={{ y: heroY, opacity: heroOpacity }}
          className="relative max-w-5xl mx-auto px-6 text-center z-10"
        >
          {/* Badge premium */}
          <FadeInUp delay={0.1}>
            <br />
            <br />
            <motion.span
              className="inline-flex items-center gap-2 py-2 px-5 rounded-full bg-gradient-to-r from-amber-500/10 to-amber-600/10 border border-amber-500/30 text-amber-400 text-xs font-bold tracking-widest uppercase mb-8"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2, duration: 0.5 }}
            >
              <Star className="w-3 h-3" />
              WEB PARA ABOGADOS

            </motion.span>
          </FadeInUp>

          {/* Título principal con animación de texto */}
          <FadeInUp delay={0.2}>
            <motion.h1
              className="font-serif text-5xl md:text-7xl lg:text-8xl font-medium leading-none mb-10 text-white"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            >
              La excelencia digital <br />
              <motion.span
                className="text-transparent bg-clip-text bg-gradient-to-r from-amber-300 via-amber-400 to-amber-500 italic"
                animate={{
                  backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"]
                }}
                transition={{ duration: 5, repeat: Infinity, ease: "linear" }}
                style={{ backgroundSize: "200% 200%" }}
              >
                que su firma merece.
              </motion.span>
            </motion.h1>
          </FadeInUp>

          {/* Subtítulo */}
          <FadeInUp delay={0.3}>
            <motion.p
              className="text-lg md:text-xl text-slate-400 mb-12 max-w-3xl mx-auto font-light leading-relaxed"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5, duration: 0.6 }}
            >
              Diseñamos experiencias web que transmiten <span className="text-amber-400/90 font-normal">autoridad inquebrantable</span>,
              <span className="text-amber-400/90 font-normal"> confianza absoluta</span> y
              <span className="text-amber-400/90 font-normal"> excelencia sin compromisos</span>.
              Posicione su estudio entre la élite jurídica en 48 horas.
            </motion.p>
          </FadeInUp>

          {/* CTA Principal */}
          <FadeInUp delay={0.4}>
            <motion.div
              className="flex flex-col md:flex-row gap-5 justify-center items-center"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6, duration: 0.5 }}
            >
              <MagneticButton
                href="#contacto-black-label"
                className="group bg-gradient-to-r from-amber-600 to-amber-500 hover:from-amber-500 hover:to-amber-400 text-white px-10 py-5 rounded-xl text-base font-semibold transition-all duration-500 flex items-center gap-3 shadow-2xl shadow-amber-900/40"
              >
                Iniciar Proceso para tu web
                <ArrowRight className="w-5 h-5 transition-transform duration-300 group-hover:translate-x-1" />
              </MagneticButton>

              {/* Badge de confianza */}
              <motion.div
                className="flex items-center gap-2 text-slate-500 text-sm"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.8 }}
              >
                <ShieldCheck className="w-4 h-4 text-amber-500/70" />
                <span>Garantía de excelencia • 48h de entrega</span>
              </motion.div>
            </motion.div>
          </FadeInUp>
        </motion.div>

        {/* Indicador de scroll */}
        <motion.div
          className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-slate-500"
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <span className="text-xs tracking-widest uppercase">Explorar</span>
          <div className="w-px h-12 bg-gradient-to-b from-amber-500/50 to-transparent" />
        </motion.div>
      </motion.section>


      <SistemaSection />

      {/* 💎 BENEFICIOS - GRID DE LUJO */}
      <section
        ref={beneficiosRef}
        id="beneficios-black-label"
        className="py-32 px-6 relative"
      >
        {/* Fondo con patrón sutil */}
        <div className="absolute inset-0 bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_1px_1px,rgba(217,119,6,0.03)_1px,transparent_0)] bg-[length:40px_40px]" />

        <div className="relative max-w-7xl mx-auto">
          <FadeInUp>
            <div className="text-center mb-20">
              <motion.span
                className="inline-block py-1 px-4 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-400 text-xs font-bold tracking-widest uppercase mb-6"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
              >
                Diferenciales para tu web
              </motion.span>
              <motion.h2
                className="font-serif text-4xl md:text-5xl text-white mb-6"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 }}
              >
                Excelencia en cada <span className="text-amber-400 italic">detalle</span>
              </motion.h2>
              <motion.p
                className="text-slate-400 max-w-2xl mx-auto text-lg"
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 }}
              >
                Su imagen es su activo más valioso. No permita que una presencia digital amateur
                comprometa la percepción de excelencia que sus clientes esperan.
              </motion.p>
            </div>
          </FadeInUp>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: <Gavel className="w-9 h-9" />,
                title: "Autoridad Visual",
                desc: "Diseño sobrio y elegante que refleja la seriedad, experiencia y prestigio de su despacho. Cada elemento comunica profesionalismo.",
                stat: "100% Personalizado"
              },
              {
                icon: <Globe className="w-9 h-9" />,
                title: "Dominio Digital",
                desc: "Optimización SEO de élite para posicionarse primero en búsquedas locales. Sus clientes ideales lo encontrarán antes que a la competencia.",
                stat: "Top 3 en Google"
              },
              {
                icon: <ShieldCheck className="w-9 h-9" />,
                title: "Confianza Absoluta",
                desc: "Sitio ultrarrápido, seguro y optimizado para todos los dispositivos. La tecnología que respalda su reputación.",
                stat: "99.9% Uptime"
              }
            ].map((item, idx) => (
              <FadeInUp key={idx} delay={idx * 0.15}>
                <motion.div
                  className="group relative bg-gradient-to-br from-slate-900/80 to-slate-950/80 p-8 rounded-2xl border border-white/5 hover:border-amber-500/30 transition-all duration-500 overflow-hidden"
                  whileHover={{ y: -5 }}
                >
                  {/* Efecto hover: glow sutil */}
                  <motion.div
                    className="absolute inset-0 bg-gradient-to-br from-amber-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                  />

                  {/* Icono con animación */}
                  <motion.div
                    className="relative mb-7 w-16 h-16 rounded-2xl bg-gradient-to-br from-amber-500/20 to-amber-600/10 flex items-center justify-center border border-amber-500/20 group-hover:border-amber-500/40 transition-colors"
                    whileHover={{ scale: 1.1, rotate: 2 }}
                  >
                    <motion.div
                      className="text-amber-400"
                      animate={{
                        scale: [1, 1.1, 1],
                        opacity: [1, 0.8, 1]
                      }}
                      transition={{ duration: 3, repeat: Infinity }}
                    >
                      {item.icon}
                    </motion.div>
                  </motion.div>

                  <h3 className="font-serif text-xl font-bold text-white mb-3 group-hover:text-amber-300 transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-slate-400 leading-relaxed mb-5">{item.desc}</p>

                  {/* Badge estadístico */}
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


      <section className="py-24 px-6 relative">
        <div className="max-w-6xl mx-auto text-center">

          {/* TITULO */}
          <h2 className="font-serif text-4xl md:text-5xl text-white mb-6">
            Clientes todos los meses con <span className="text-amber-400">Google Ads</span>
          </h2>

          {/* SUBTITULO */}
          <p className="text-slate-400 max-w-2xl mx-auto mb-16 text-lg">
            No se trata solo de tener una web. Creamos campañas que ponen tu clínica
            frente a personas que ya están buscando un dentista en tu zona.
          </p>

          {/* GRID */}
          <div className="grid md:grid-cols-3 gap-8 text-left">

            {/* ITEM 1 */}
            <div className="bg-slate-900/70 p-6 rounded-xl border border-slate-800">
              <h3 className="text-white font-bold text-lg mb-2">
                🎯 Clientes listos para atender
              </h3>
              <p className="text-slate-400 text-sm">
                Aparecés en Google justo cuando alguien busca tu servicio
              </p>
            </div>

            {/* ITEM 2 */}
            <div className="bg-slate-900/70 p-6 rounded-xl border border-slate-800">
              <h3 className="text-white font-bold text-lg mb-2">
                📲 Consultas directas por WhatsApp
              </h3>
              <p className="text-slate-400 text-sm">
                Los clientes te escriben directamente sin formularios complicados.
              </p>
            </div>

            {/* ITEM 3 */}
            <div className="bg-slate-900/70 p-6 rounded-xl border border-slate-800">
              <h3 className="text-white font-bold text-lg mb-2">
                📈 Resultados medibles
              </h3>
              <p className="text-slate-400 text-sm">
                Sabés cuántas personas te contactan y cuánto estás ganando.
              </p>
            </div>

          </div>

          {/* BLOQUE DIFERENCIAL */}
          <div className="mt-16 bg-gradient-to-r from-amber-600/20 to-amber-400/10 border border-amber-500/20 rounded-xl p-8">
            <p className="text-white text-lg">
              💡 <strong>No vendemos páginas web.</strong><br />
              Te entregamos un sistema completo para generar clientes todos los meses.
            </p>
          </div>

          {/* CTA */}
          <div className="mt-12">
            <a
              href="#contacto-dental-premium"
              className="inline-block bg-amber-600 hover:bg-amber-500 text-white px-8 py-4 rounded-xl font-semibold transition"
            >
              Quiero más clientes
            </a>
          </div>

        </div>
      </section>


      <section className="py-24 px-6 relative">
  <div className="max-w-6xl mx-auto text-center">

    {/* TITULO */}
    <h2 className="font-serif text-4xl md:text-5xl text-white mb-6">
      Tu estudio en el celular de tus clientes 📲
    </h2>

    {/* SUBTITULO */}
    <p className="text-slate-400 max-w-2xl mx-auto mb-16 text-lg">
      Incluimos una app instalable para Android que permite a tus clientes
      agendar turnos, contactarte y volver más seguido.
    </p>

    {/* GRID */}
    <div className="grid md:grid-cols-3 gap-8 text-left">

      {/* ITEM 1 */}
      <div className="bg-slate-900/70 p-6 rounded-xl border border-slate-800">
        <h3 className="text-white font-bold text-lg mb-2">
          📲 Instalación en un clic
        </h3>
        <p className="text-slate-400 text-sm">
          Los clientes pueden instalar tu estudio como app directamente en su celular.
        </p>
      </div>

      {/* ITEM 2 */}
      <div className="bg-slate-900/70 p-6 rounded-xl border border-slate-800">
        <h3 className="text-white font-bold text-lg mb-2">
          ⏰ Más turnos y recordatorios
        </h3>
        <p className="text-slate-400 text-sm">
          Aumentá la asistencia con recordatorios y acceso rápido a turnos.
        </p>
      </div>

      {/* ITEM 3 */}
      <div className="bg-slate-900/70 p-6 rounded-xl border border-slate-800">
        <h3 className="text-white font-bold text-lg mb-2">
          🔁 clientes recurrentes
        </h3>
        <p className="text-slate-400 text-sm">
          Tu estudio siempre visible en el celular → más visitas repetidas.
        </p>
      </div>

    </div>

    {/* BLOQUE DIFERENCIAL */}
    <div className="mt-16 bg-gradient-to-r from-emerald-600/20 to-emerald-400/10 border border-emerald-500/20 rounded-xl p-8">
      <p className="text-white text-lg">
        💡 <strong>No es solo una web.</strong><br />
        Es una herramienta para que tus clientes vuelvan y recomienden tu estudio
      </p>
    </div>

    {/* CTA */}
    <div className="mt-12">
      <a
        href="#contacto-dental-premium"
        className="inline-block bg-emerald-600 hover:bg-emerald-500 text-white px-8 py-4 rounded-xl font-semibold transition"
      >
        Quiero más clientes
      </a>
    </div>

  </div>
</section>

      {/* 💰 PRICING - TARJETA DE LUJO (Mobile Perfect) */}
      <section
        ref={pricingRef}
        id="pricing-black-label"
        className="py-20 sm:py-24 md:py-32 px-4 sm:px-6 relative overflow-hidden"
      >
        {/* Fondo con efecto de profundidad */}
        <div className="absolute inset-0 bg-gradient-to-b from-slate-950 via-amber-950/5 to-slate-950" />

        <div className="relative max-w-4xl mx-auto">
          <FadeInUp>
            <div className="text-center mb-12 sm:mb-16 px-2">
              <motion.span
                className="inline-block py-1.5 px-4 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-400 text-[10px] sm:text-xs font-bold tracking-widest uppercase mb-4 sm:mb-6"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
              >
                Inversión Exclusiva 
              </motion.span>
              <motion.h2
                className="font-serif text-3xl sm:text-4xl md:text-5xl text-white mb-4 sm:mb-6 leading-tight"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
              >
                Inversión en su{" "}
                <span className="text-amber-400 italic">legado digital</span>
              </motion.h2>
            </div>
          </FadeInUp>

          <FadeInUp delay={0.2}>
            <motion.div
              className="relative bg-gradient-to-br from-slate-900/90 via-slate-900/70 to-amber-950/20 border border-amber-500/20 rounded-2xl sm:rounded-3xl p-6 sm:p-8 md:p-10 lg:p-12 overflow-hidden mx-2 sm:mx-0"
              initial={{ opacity: 0, scale: 0.98 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, amount: 0.2 }}
              whileHover={{ borderColor: "rgba(217, 119, 6, 0.4)" }}
              transition={{ duration: 0.5 }}
            >
              {/* Borde animado con gradiente (desactivado en móvil para performance) */}
              <motion.div
                className="hidden sm:block absolute inset-0 rounded-3xl"
                animate={{
                  background: [
                    "linear-gradient(45deg, transparent, rgba(217,119,6,0.1), transparent)",
                    "linear-gradient(135deg, transparent, rgba(217,119,6,0.1), transparent)",
                    "linear-gradient(225deg, transparent, rgba(217,119,6,0.1), transparent)",
                    "linear-gradient(315deg, transparent, rgba(217,119,6,0.1), transparent)",
                    "linear-gradient(45deg, transparent, rgba(217,119,6,0.1), transparent)"
                  ]
                }}
                transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
              />

              {/* Badge "Black Label" - Posicionamiento responsive */}
              <div className="absolute -top-3 sm:-top-4 left-1/2 sm:left-auto sm:right-6 -translate-x-1/2 sm:translate-x-0 z-20">
                <br />
                <span className="inline-flex items-center gap-1.5 py-1.5 px-4 rounded-full bg-gradient-to-r from-amber-500 to-amber-600 text-slate-950 text-[10px] sm:text-xs font-bold tracking-wide whitespace-nowrap shadow-lg shadow-amber-900/30">
                  <Star className="w-3 h-3 flex-shrink-0" />
                  WEB PARA ABOGADOS
                </span>
              </div>

              <div className="relative z-10">
                <p className="text-slate-400 uppercase tracking-widest text-[10px] sm:text-sm mb-5 sm:mb-6 text-center font-medium">
                 Sistema completo para conseguir pacientes
                </p>

                {/* Precio - Tipografía fluida con clamp */}
                <div className="flex flex-col sm:flex-row items-center justify-center gap-2 sm:gap-3 mb-7 sm:mb-8">
                  <motion.span
                    className="font-serif font-bold text-white"
                    style={{
                      fontSize: "clamp(2.5rem, 8vw, 4.5rem)",
                      lineHeight: "1"
                    }}
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.3, type: "spring", stiffness: 200 }}
                  >
                    $320.000
                  </motion.span>
                  <span className="text-slate-500 text-sm sm:text-lg font-medium">/ pago único</span>
                </div>

                {/* Features - Optimizado para móvil */}
                <ul className="text-left space-y-3.5 sm:space-y-4 max-w-md mx-auto mb-8 sm:mb-10 px-1">
                  {[
                    "Diseño Web 100% a Medida (Cero plantillas)",
                    "Integración Premium con WhatsApp Business",
                    "Sección de Áreas de Práctica con SEO",
                    "Optimización para Google Maps & Local Pack",
                    "Entrega Express en 7 Días Hábiles",
                    "Soporte Prioritario Post-Entrega"
                  ].map((feature, i) => (
                    <motion.li
                      key={i}
                      className="flex items-start sm:items-center gap-3 sm:gap-4 text-slate-300 text-sm sm:text-base"
                      initial={{ opacity: 0, x: -15 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.4 + i * 0.08 }}
                    >
                      <motion.div
                        className="flex-shrink-0 w-5 h-5 sm:w-6 sm:h-6 rounded-full bg-gradient-to-br from-amber-500 to-amber-600 flex items-center justify-center mt-0.5 sm:mt-0"
                        whileHover={{ scale: 1.2, rotate: 15 }}
                        whileTap={{ scale: 0.9 }}
                      >
                        <Check className="w-3 h-3 sm:w-4 sm:h-4 text-slate-950" />
                      </motion.div>
                      <span className="leading-snug sm:leading-normal">{feature}</span>
                    </motion.li>
                  ))}
                </ul>

                {/* CTA - Área de toque optimizada para móvil */}
                <MagneticButton
                  href="#contacto-black-label"
                  className="group w-full bg-white text-slate-950 font-bold py-4 sm:py-5 rounded-xl hover:bg-slate-100 transition-all duration-300 flex items-center justify-center gap-2 shadow-xl shadow-black/20 min-h-[52px] sm:min-h-[60px] active:scale-[0.98]"
                >
                  <span className="text-sm sm:text-base">Reservar mi Diseño</span>
                  <ArrowRight className="w-4 h-4 sm:w-5 sm:h-5 transition-transform duration-300 group-hover:translate-x-1" />
                </MagneticButton>

                <p className="mt-5 sm:mt-6 text-[10px] sm:text-xs text-center text-slate-500 leading-relaxed">
                  <ShieldCheck className="w-3 h-3 inline mr-1 flex-shrink-0" />
                  Garantía de satisfacción o reembolso del 100%
                </p>
              </div>
            </motion.div>
          </FadeInUp>
        </div>
      </section>




      {/* 📝 FORMULARIO - EXPERIENCIA DE CONCIERGE (Mobile Perfect) */}
      <section
        ref={contactoRef}
        id="contacto-black-label"
        className="py-16 sm:py-20 md:py-32 px-4 sm:px-6 relative"
      >
        <div className="absolute inset-0 bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950" />

        <div className="relative max-w-2xl mx-auto">
          <FadeInUp>
            <motion.div
              className="bg-gradient-to-br from-slate-900/90 via-slate-900/70 to-slate-950/90 p-5 sm:p-8 md:p-10 lg:p-14 rounded-2xl sm:rounded-3xl border border-white/10 shadow-2xl shadow-black/40 relative overflow-hidden mx-2 sm:mx-0"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
            >
              {/* Borde superior dorado */}
              <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-amber-500 to-transparent" />

              {/* Decoración de esquina - Oculta en móvil muy pequeño */}
              <div className="hidden sm:block absolute top-6 right-6 w-20 h-20 border border-amber-500/10 rounded-full" />
              <div className="hidden sm:block absolute bottom-6 left-6 w-16 h-16 border border-amber-500/10 rounded-full" />

              {/* Versión móvil de decoración (más sutil) */}
              <div className="sm:hidden absolute top-4 right-4 w-12 h-12 border border-amber-500/5 rounded-full" />

              <div className="relative z-10 text-center mb-8 sm:mb-12 px-2">
                <motion.span
                  className="inline-block py-1.5 px-4 sm:px-5 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-400 text-[10px] sm:text-xs font-bold tracking-widest uppercase mb-4 sm:mb-5"
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                >
                  Inicio de Expediente Digital
                </motion.span>
                <motion.h2
                  className="font-serif text-2xl sm:text-3xl md:text-4xl text-white mb-2 sm:mb-3 leading-tight"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.1 }}
                >
                  Solicitud de Diseño{" "}
                  <span className="text-amber-400">para tu web</span>
                </motion.h2>
                <motion.p
                  className="text-slate-500 text-xs sm:text-sm px-2"
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.2 }}
                >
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

                    {/* CASO 1: Campos de media columna (ciudad + teléfono juntos) */}
                    {field.grid === 'half' && field.name === 'ciudad' && (
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                        {/* Ciudad */}
                        <div className="space-y-2">
                          <label className="text-[10px] sm:text-xs font-bold text-slate-500 uppercase tracking-wider text-left block">
                            Ciudad
                          </label>
                          <input
                            type="text"
                            name="ciudad"
                            required
                            value={formData.ciudad}
                            onChange={handleChange}
                            className="w-full bg-slate-950/50 border border-slate-700/50 px-4 py-3.5 sm:py-4 rounded-xl focus:outline-none focus:border-amber-500/60 focus:ring-2 focus:ring-amber-500/20 transition-all text-white placeholder-slate-600 text-sm sm:text-base min-h-[48px] sm:min-h-[52px]"
                            placeholder="Ej. Buenos Aires"
                            style={{ fontSize: '16px' }}
                          />
                        </div>

                        {/* Teléfono */}
                        <div className="space-y-2">
                          <label className="text-[10px] sm:text-xs font-bold text-slate-500 uppercase tracking-wider text-left block">
                            Teléfono
                          </label>
                          <input
                            type="tel"
                            name="telefono"
                            required
                            value={formData.telefono}
                            onChange={handleChange}
                            className="w-full bg-slate-950/50 border border-slate-700/50 px-4 py-3.5 sm:py-4 rounded-xl focus:outline-none focus:border-amber-500/60 focus:ring-2 focus:ring-amber-500/20 transition-all text-white placeholder-slate-600 text-sm sm:text-base min-h-[48px] sm:min-h-[52px]"
                            placeholder="+54 9 11..."
                            style={{ fontSize: '16px' }}
                          />
                        </div>
                      </div>
                    )}

                    {/* CASO 2: Campo nombre (full width) - SOLO si es nombre */}
                    {field.grid === 'full' && field.name === 'nombre' && (
                      <div className="space-y-2">
                        <label className="text-[10px] sm:text-xs font-bold text-slate-500 uppercase tracking-wider text-left block">
                          {field.label}
                        </label>
                        <input
                          type={field.type}
                          name={field.name}
                          required
                          value={formData[field.name as keyof typeof formData]}
                          onChange={handleChange}
                          className="w-full bg-slate-950/50 border border-slate-700/50 px-4 py-3.5 sm:py-4 rounded-xl focus:outline-none focus:border-amber-500/60 focus:ring-2 focus:ring-amber-500/20 transition-all text-white placeholder-slate-600 text-sm sm:text-base min-h-[48px] sm:min-h-[52px]"
                          placeholder={field.placeholder}
                          style={{ fontSize: '16px' }}
                        />
                      </div>
                    )}

                    {/* CASO 3: Campo especialidad (full width) - SOLO si es especialidad */}
                    {field.grid === 'full' && field.name === 'especialidad' && (
                      <div className="space-y-2">
                        <label className="text-[10px] sm:text-xs font-bold text-slate-500 uppercase tracking-wider text-left block">
                          {field.label}
                        </label>
                        <input
                          type={field.type}
                          name={field.name}
                          required
                          value={formData[field.name as keyof typeof formData]}
                          onChange={handleChange}
                          className="w-full bg-slate-950/50 border border-slate-700/50 px-4 py-3.5 sm:py-4 rounded-xl focus:outline-none focus:border-amber-500/60 focus:ring-2 focus:ring-amber-500/20 transition-all text-white placeholder-slate-600 text-sm sm:text-base min-h-[48px] sm:min-h-[52px]"
                          placeholder={field.placeholder}
                          style={{ fontSize: '16px' }}
                        />
                      </div>
                    )}

                  </FadeInUp>
                ))}

                <FadeInUp delay={0.7}>
                  <motion.button
                    type="submit"
                    disabled={loading}
                    className="mt-2 sm:mt-4 w-full bg-gradient-to-r from-amber-600 to-amber-500 text-white font-serif text-base sm:text-lg py-4 sm:py-5 rounded-xl hover:from-amber-500 hover:to-amber-400 transition-all duration-500 shadow-xl shadow-amber-900/30 disabled:opacity-50 disabled:cursor-not-allowed flex justify-center items-center gap-2 sm:gap-3 min-h-[52px] sm:min-h-[60px] active:scale-[0.98]"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    {loading ? (
                      <>
                        <motion.span
                          className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full"
                          animate={{ rotate: 360 }}
                          transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                        />
                        <span className="text-sm sm:text-base">Procesando Solicitud...</span>
                      </>
                    ) : (
                      <>
                        <span className="text-sm sm:text-base">Enviar Solicitud para tu web</span>
                        <ArrowRight className="w-4 h-4 sm:w-5 sm:h-5" />
                      </>
                    )}
                  </motion.button>
                </FadeInUp>

                <motion.p
                  className="text-[10px] sm:text-xs text-center text-slate-600 mt-3 sm:mt-4 px-4 leading-relaxed"
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.8 }}
                >
                  <ShieldCheck className="w-3 h-3 inline mr-1 flex-shrink-0" />
                  Al enviar, se abrirá WhatsApp para confirmar los detalles con nuestro equipo de concierge.
                </motion.p>
              </form>
            </motion.div>
          </FadeInUp>
        </div>
      </section>
      {/* 🏛️ FOOTER DE ÉLITE */}
      <footer className="relative bg-slate-950 border-t border-slate-800/50 py-16">
        <div className="max-w-6xl mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-6">
            <div className="text-center md:text-left">
              <p className="font-serif text-white font-bold text-xl mb-1">
                WEB PARA ABOGADOS
              </p>
              <p className="text-slate-500 text-sm">Diseño Web para Abogados</p>
            </div>

            <div className="flex items-center gap-6 text-slate-500 text-sm">
              <a
                href="https://www.tumarca.ar"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-amber-400 transition-colors">
                www.tumarca.ar
              </a>
            </div>
          </div>

          <div className="mt-6 text-center">
            <a
              href="https://www.tumarca.ar"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-amber-400/90 hover:text-amber-300 text-xs font-medium transition-colors">
              <span>✦</span>
              ¿Necesitás una web como esta para tu estudio?
              <span className="underline decoration-amber-400/30">Trabajemos juntos</span>
            </a>
          </div>

          <div className="mt-10 pt-8 border-t border-slate-800/50 text-center">
            <p className="text-slate-600 text-xs">
              © {new Date().getFullYear()}{' '}
              <a
                href="https://www.tumarca.ar"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-amber-400 transition-colors">
                Tu Marca AR
              </a>
              <span className="mx-1 text-slate-700">•</span>
              <span className="text-slate-500">
                Desarrollado por nuestra agencia para estudios que exigen excelencia.
              </span>
              <br className="md:hidden" />
            </p>
          </div>
        </div>
      </footer>

    </main>
  )
}