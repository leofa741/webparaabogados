// app/contact/page.tsx
"use client";

import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence, useScroll, useTransform, Variants, MotionProps } from 'framer-motion';
import {
    Check, ShieldCheck, X, Sparkles, ArrowRight, Phone, Mail, MessageCircle,
    Zap, Clock, Award, Linkedin, Instagram, Globe, ChevronLeft
} from 'lucide-react';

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
                className={`fixed top-6 right-6 z-[100] flex items-start gap-4 p-5 rounded-lg border shadow-2xl shadow-black/60 backdrop-blur-2xl min-w-[340px] max-w-md ${styles[type]}`}
            >
                <motion.div
                    className={`absolute inset-0 rounded-lg border ${type === 'success' ? 'border-amber-500/30' :
                            type === 'error' ? 'border-red-500/30' : 'border-blue-500/30'
                        }`}
                    animate={{
                        boxShadow: ["0 0 0 0 rgba(217,119,6,0)", "0 0 0 2px rgba(217,119,6,0.1)", "0 0 0 0 rgba(217,119,6,0)"]
                    }}
                    transition={{ duration: 2, repeat: Infinity }}
                />

                <motion.div
                    className={`w-1 self-stretch rounded-full ${type === 'success' ? 'bg-gradient-to-b from-amber-400 to-amber-600' :
                            type === 'error' ? 'bg-gradient-to-b from-red-400 to-red-600' :
                                'bg-gradient-to-b from-blue-400 to-blue-600'
                        }`}
                    initial={{ height: 0 }}
                    animate={{ height: "100%" }}
                    transition={{ duration: 0.4 }}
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
        let particles: Array<{
            x: number;
            y: number;
            size: number;
            speedX: number;
            speedY: number;
            opacity: number
        }> = [];

        const resize = () => {
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;
        };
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
                p.x += p.speedX;
                p.y += p.speedY;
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
// 🧲 BOTÓN MAGNÉTICO PREMIUM (CORREGIDO)
// ==========================================
interface MagneticButtonProps {
    children: React.ReactNode;
    href?: string;
    className?: string;
    onClick?: () => void;
    type?: 'button' | 'link';
    disabled?: boolean;
    target?: string;
}

const MagneticButton: React.FC<MagneticButtonProps> = ({
    children,
    href = '#',
    className = '',
    onClick,
    type = 'link',
    disabled = false,
    target
}) => {
    const ref = useRef<HTMLAnchorElement | HTMLButtonElement>(null);
    const [position, setPosition] = useState({ x: 0, y: 0 });

    const handleMouse = (e: React.MouseEvent) => {
        if (disabled) return;
        const rect = ref.current?.getBoundingClientRect();
        if (!rect) return;
        const x = (e.clientX - (rect.left + rect.width / 2)) * 0.3;
        const y = (e.clientY - (rect.top + rect.height / 2)) * 0.3;
        setPosition({ x, y });
    };

    const handleMouseLeave = () => setPosition({ x: 0, y: 0 });

    // ✅ TRANSICIÓN CON TIPOS LITERALES (as const) - SOLUCIÓN DE TIPOS
    const springTransition = {
        type: "spring" as const,
        stiffness: 400,
        damping: 17
    } satisfies NonNullable<MotionProps['transition']>;

    const commonClasses = `relative inline-flex items-center justify-center gap-2 overflow-hidden ${className} ${disabled ? 'opacity-50 cursor-not-allowed' : ''}`;
    const commonStyle = { x: position.x, y: position.y };
    const commonHandlers = {
        onMouseMove: handleMouse,
        onMouseLeave: handleMouseLeave,
    };
    const commonAnimations = {
        whileHover: disabled ? undefined : { scale: 1.02 },
        whileTap: disabled ? undefined : { scale: 0.98 },
        transition: springTransition,
    };

    if (type === 'button') {
        return (
            <motion.button
                ref={ref as React.RefObject<HTMLButtonElement>}
                className={commonClasses}
                style={commonStyle}
                {...commonHandlers}
                {...commonAnimations}
                onClick={onClick}
                disabled={disabled}
            >
                {children}
            </motion.button>
        );
    }

    return (
        <motion.a
            ref={ref as React.RefObject<HTMLAnchorElement>}
            href={href}
            target={target}
            rel={target === '_blank' ? 'noopener noreferrer' : undefined}
            className={commonClasses}
            style={commonStyle}
            {...commonHandlers}
            {...commonAnimations}
            onClick={onClick}
        >
            {children}
        </motion.a>
    );
};

// ==========================================
// 🎬 ANIMACIONES DE REVELADO AL SCROLL
// ==========================================
const FadeInUp: React.FC<{
    children: React.ReactNode;
    delay?: number;
    className?: string;
    once?: boolean;
}> = ({ children, delay = 0, className = '', once = true }) => (
    <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once, margin: "-100px" }}
        transition={{ duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] }}
        className={className}
    >
        {children}
    </motion.div>
);

// ==========================================
// 📋 TIPOS DEL FORMULARIO
// ==========================================
interface ContactFormData {
    nombre: string;
    ciudad: string;
    telefono: string;
    especialidad: string;
    mensaje?: string;
    email?: string;
}

// ==========================================
// 🏠 COMPONENTE PRINCIPAL - PÁGINA DE CONTACTO
// ==========================================
export default function ContactPage() {
    const [formData, setFormData] = useState<ContactFormData>({
        nombre: '',
        ciudad: '',
        telefono: '',
        especialidad: '',
        mensaje: '',
        email: ''
    });
    const [loading, setLoading] = useState(false);
    const [toast, setToast] = useState<{ message: string, type: 'success' | 'error' | 'info' } | null>(null);
    const { scrollYProgress } = useScroll();
    const formRef = useRef<HTMLElement>(null);

    // ==========================================
    // ✅ CONVERSIÓN GOOGLE ADS - VISTA DE PÁGINA
    // ==========================================
    useEffect(() => {
        if (typeof window !== 'undefined' && window.gtag) {
            window.gtag('event', 'page_view', {
                page_title: 'Contacto - Web para Abogados',
                page_location: window.location.href,
                send_to: 'AW-18104982319'
            });
        }
    }, []);

    // Efectos parallax para el header
    const headerY = useTransform(scrollYProgress, [0, 0.1], [0, -20]);
    const headerOpacity = useTransform(scrollYProgress, [0, 0.05], [1, 0.9]);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const showToast = (message: string, type: 'success' | 'error' | 'info') => {
        setToast({ message, type });
    };

    const handleWhatsAppRedirect = (data: ContactFormData) => {
        const mensajeWhatsApp = `
*👋 Nueva Solicitud de Contacto - Web Jurídica*
━━━━━━━━━━━━━━━━━━━━━━
👤 *Estudio/Abogado:* ${data.nombre}
📧 *Email:* ${data.email || 'No especificado'}
📍 *Ciudad:* ${data.ciudad}
📱 *Teléfono:* ${data.telefono}
⚖️ *Especialidad:* ${data.especialidad}
💬 *Mensaje:* ${data.mensaje || 'Sin mensaje adicional'}
━━━━━━━━━━━━━━━━━━━━━━
_Interesado en diseño web premium para abogados._
    `.trim();

        return `https://wa.me/5491141461312?text=${encodeURIComponent(mensajeWhatsApp)}`;
    };

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setLoading(true);

        try {
            // 🔥 Intentar enviar al API primero
            const response = await fetch('/api/contact', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(formData),
            });

            const result = await response.json();

            if (!response.ok) {
                throw new Error(result.message || 'Error al procesar la solicitud');
            }

            // ✅ CONVERSIÓN PRINCIPAL - Formulario enviado exitosamente
            if (typeof window !== 'undefined' && window.gtag) {
                window.gtag('event', 'conversion', {
                    send_to: 'AW-18104982319/qkseCI_XmJ8cEK-2kLlD',
                    value: 1.0,
                    currency: 'ARS',
                    transaction_id: `contact_form_${Date.now()}`
                });
            }

            // Redirigir a WhatsApp para confirmación inmediata
            const whatsappUrl = handleWhatsAppRedirect(formData);
            window.open(whatsappUrl, '_blank');

            // Resetear formulario y mostrar éxito
            setFormData({ nombre: '', ciudad: '', telefono: '', especialidad: '', mensaje: '', email: '' });
            showToast("✅ Solicitud recibida. Te contactamos por WhatsApp en minutos.", 'success');

        } catch (error) {
            console.error('Error enviando formulario:', error);

            // Fallback: Redirigir directamente a WhatsApp si falla el API
            const whatsappUrl = handleWhatsAppRedirect(formData);
            window.open(whatsappUrl, '_blank');

            showToast("📱 Redirigiendo a WhatsApp para asegurar tu consulta.", 'info');
        } finally {
            setLoading(false);
        }
    };

    const handleBackToHome = () => {
        window.location.href = '/';
    };

    return (
        <main className="min-h-screen bg-slate-950 font-sans text-slate-300 selection:bg-amber-600/30 selection:text-amber-100 overflow-x-hidden">
            <GoldParticles />

            {/* Barra de progreso de scroll */}
            <motion.div
                className="fixed top-0 left-0 right-0 h-1 bg-gradient-to-r from-amber-600 via-amber-400 to-amber-600 z-[60] origin-left"
                style={{ scaleX: scrollYProgress }}
            />

            {/* Toast notifications */}
            <AnimatePresence>
                {toast && <PremiumToast message={toast.message} type={toast.type} onClose={() => setToast(null)} />}
            </AnimatePresence>

            {/* NAV PREMIUM */}
            <motion.nav
                className="fixed top-0 left-0 right-0 z-50"
                style={{ y: headerY, opacity: headerOpacity }}
                initial={{ y: -100 }}
                animate={{ y: 0 }}
                transition={{ type: "spring" as const, stiffness: 100 }}
            >
                <div className="relative mx-4 mt-4 rounded-2xl border border-white/10 bg-slate-950/80 backdrop-blur-2xl shadow-2xl">
                    <div className="absolute -inset-px rounded-2xl bg-gradient-to-r from-transparent via-amber-500/10 to-transparent opacity-50" />
                    <div className="relative max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
                        <motion.button
                            onClick={handleBackToHome}
                            className="flex items-center gap-3 text-slate-300 hover:text-white transition-colors"
                            whileHover={{ x: -3 }}
                        >
                            <ChevronLeft className="w-5 h-5" />
                            <span className="hidden sm:inline font-medium">Volver al inicio</span>
                        </motion.button>

                        <MagneticButton
                            href="https://wa.me/5491141461312"
                            className="group px-5 py-2.5 rounded-xl border border-amber-500/30 text-amber-300 font-medium hover:text-white transition-all text-sm"
                        >
                            <MessageCircle className="w-4 h-4" />
                            <span className="hidden xs:inline">WhatsApp directo</span>
                        </MagneticButton>
                    </div>
                </div>
            </motion.nav>

            {/* HERO DE CONTACTO */}
            <section className="relative min-h-[60vh] flex items-center justify-center overflow-hidden pt-32 pb-16 px-6">
                <motion.div
                    className="absolute inset-0 bg-gradient-to-br from-slate-950 via-slate-900 to-amber-950/10"
                    animate={{
                        background: [
                            "radial-gradient(ellipse at top, rgba(217,119,6,0.08) 0%, transparent 50%)",
                            "radial-gradient(ellipse at bottom, rgba(217,119,6,0.08) 0%, transparent 50%)"
                        ]
                    }}
                    transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                />

                <div className="relative max-w-4xl mx-auto text-center z-10">
                    <FadeInUp delay={0.1}>
                        <motion.div
                            className="inline-flex items-center gap-2 py-2 px-5 rounded-full bg-gradient-to-r from-amber-500/10 to-amber-600/10 border border-amber-500/30 text-amber-400 text-xs font-bold tracking-widest uppercase mb-6"
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ delay: 0.2 }}
                        >
                            <MessageCircle className="w-3 h-3" />
                            CONTACTO DIRECTO
                        </motion.div>
                    </FadeInUp>

                    <FadeInUp delay={0.2}>
                        <motion.h1
                            className="font-serif text-4xl md:text-6xl lg:text-7xl font-medium leading-tight mb-6 text-white"
                            initial={{ opacity: 0, y: 30 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.3, duration: 0.8 }}
                        >
                            Hablemos de tu <br />
                            <motion.span
                                className="text-transparent bg-clip-text bg-gradient-to-r from-amber-300 via-amber-400 to-amber-500 italic"
                                animate={{ backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"] }}
                                transition={{ duration: 5, repeat: Infinity }}
                                style={{ backgroundSize: "200% 200%" }}
                            >
                                proyecto digital
                            </motion.span>
                        </motion.h1>
                    </FadeInUp>

                    <FadeInUp delay={0.3}>
                        <motion.p
                            className="text-lg md:text-xl text-slate-400 mb-10 max-w-2xl mx-auto font-light leading-relaxed"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ delay: 0.5 }}
                        >
                            Completa el formulario y nos contactaremos contigo en menos de
                            <span className="text-amber-400 font-semibold"> 24 horas</span>,
                            o escríbenos directamente por WhatsApp para una respuesta inmediata.
                        </motion.p>
                    </FadeInUp>

                    <FadeInUp delay={0.4}>
                        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                            <MagneticButton
                                href="https://wa.me/5491141461312"
                                className="group bg-gradient-to-r from-amber-600 via-amber-500 to-amber-600 text-white px-7 py-4 rounded-xl font-semibold text-base shadow-xl shadow-amber-900/40 hover:shadow-amber-900/60"
                            >
                                <MessageCircle className="w-5 h-5" />
                                WhatsApp Ahora
                                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                            </MagneticButton>

                            <div className="flex items-center gap-2 text-slate-500 text-sm">
                                <Clock className="w-4 h-4 text-amber-500/70" />
                                <span>Respuesta en &lt; 24hs</span>
                            </div>
                        </div>
                    </FadeInUp>
                </div>
            </section>

            {/* FORMULARIO PRINCIPAL */}
            <section ref={formRef} className="py-12 md:py-20 px-4 sm:px-6 relative">
                <div className="absolute inset-0 bg-gradient-to-b from-slate-950 via-slate-900/50 to-slate-950" />

                <div className="relative max-w-3xl mx-auto">
                    <FadeInUp>
                        <motion.div
                            className="bg-gradient-to-br from-slate-900/90 via-slate-900/70 to-slate-950/90 p-6 sm:p-10 rounded-3xl border border-white/10 shadow-2xl shadow-black/50 relative overflow-hidden"
                            initial={{ opacity: 0, y: 40 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                        >
                            {/* Decoración superior */}
                            <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-amber-500 to-transparent" />

                            {/* Icono decorativo */}
                            <div className="absolute -top-10 -right-10 w-40 h-40 bg-amber-500/5 rounded-full blur-3xl" />
                            <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-amber-500/5 rounded-full blur-3xl" />

                            <div className="relative z-10">
                                {/* Header del formulario */}
                                <div className="text-center mb-10">
                                    <motion.span
                                        className="inline-block py-2 px-5 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-400 text-xs font-bold tracking-widest uppercase mb-4"
                                        initial={{ opacity: 0 }}
                                        whileInView={{ opacity: 1 }}
                                        viewport={{ once: true }}
                                    >
                                        Formulario de Contacto
                                    </motion.span>
                                    <motion.h2
                                        className="font-serif text-2xl md:text-3xl text-white mb-3"
                                        initial={{ opacity: 0, y: 20 }}
                                        whileInView={{ opacity: 1, y: 0 }}
                                        viewport={{ once: true }}
                                        transition={{ delay: 0.1 }}
                                    >
                                        Cuéntanos sobre tu <span className="text-amber-400">necesidad</span>
                                    </motion.h2>
                                    <motion.p
                                        className="text-slate-500 text-sm max-w-md mx-auto"
                                        initial={{ opacity: 0 }}
                                        whileInView={{ opacity: 1 }}
                                        viewport={{ once: true }}
                                        transition={{ delay: 0.2 }}
                                    >
                                        Todos los campos son opcionales excepto nombre y teléfono.
                                        Cuanta más información nos des, mejor podremos ayudarte.
                                    </motion.p>
                                </div>

                                {/* Formulario */}
                                <form onSubmit={handleSubmit} className="relative z-10 flex flex-col gap-5">
                                    {/* Fila 1: Nombre y Email */}
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                        <FadeInUp delay={0.3}>
                                            <div className="space-y-2">
                                                <label className="text-xs font-bold text-slate-500 uppercase tracking-wider flex items-center gap-1">
                                                    <span className="text-amber-500">*</span> Nombre / Estudio
                                                </label>
                                                <input
                                                    type="text"
                                                    name="nombre"
                                                    required
                                                    value={formData.nombre}
                                                    onChange={handleChange}
                                                    className="w-full bg-slate-950/50 border border-slate-700/50 px-4 py-3.5 rounded-xl focus:outline-none focus:border-amber-500/60 focus:ring-2 focus:ring-amber-500/20 transition-all text-white placeholder-slate-600 text-base"
                                                    placeholder="Ej. Estudio Jurídico Pérez"
                                                    style={{ fontSize: '16px' }}
                                                />
                                            </div>
                                        </FadeInUp>

                                        <FadeInUp delay={0.35}>
                                            <div className="space-y-2">
                                                <label className="text-xs font-bold text-slate-500 uppercase tracking-wider flex items-center gap-1">
                                                    Email (opcional)
                                                </label>
                                                <input
                                                    type="email"
                                                    name="email"
                                                    value={formData.email}
                                                    onChange={handleChange}
                                                    className="w-full bg-slate-950/50 border border-slate-700/50 px-4 py-3.5 rounded-xl focus:outline-none focus:border-amber-500/60 focus:ring-2 focus:ring-amber-500/20 transition-all text-white placeholder-slate-600 text-base"
                                                    placeholder="contacto@estudio.com"
                                                    style={{ fontSize: '16px' }}
                                                />
                                            </div>
                                        </FadeInUp>
                                    </div>

                                    {/* Fila 2: Ciudad y Teléfono */}
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                        <FadeInUp delay={0.4}>
                                            <div className="space-y-2">
                                                <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">Ciudad</label>
                                                <input
                                                    type="text"
                                                    name="ciudad"
                                                    value={formData.ciudad}
                                                    onChange={handleChange}
                                                    className="w-full bg-slate-950/50 border border-slate-700/50 px-4 py-3.5 rounded-xl focus:outline-none focus:border-amber-500/60 focus:ring-2 focus:ring-amber-500/20 transition-all text-white placeholder-slate-600 text-base"
                                                    placeholder="Ej. Buenos Aires, Córdoba..."
                                                    style={{ fontSize: '16px' }}
                                                />
                                            </div>
                                        </FadeInUp>

                                        <FadeInUp delay={0.45}>
                                            <div className="space-y-2">
                                                <label className="text-xs font-bold text-slate-500 uppercase tracking-wider flex items-center gap-1">
                                                    <span className="text-amber-500">*</span> Teléfono / WhatsApp
                                                </label>
                                                <input
                                                    type="tel"
                                                    name="telefono"
                                                    required
                                                    value={formData.telefono}
                                                    onChange={handleChange}
                                                    className="w-full bg-slate-950/50 border border-slate-700/50 px-4 py-3.5 rounded-xl focus:outline-none focus:border-amber-500/60 focus:ring-2 focus:ring-amber-500/20 transition-all text-white placeholder-slate-600 text-base"
                                                    placeholder="+54 9 11 ..."
                                                    style={{ fontSize: '16px' }}
                                                />
                                            </div>
                                        </FadeInUp>
                                    </div>

                                    {/* Especialidad */}
                                    <FadeInUp delay={0.5}>
                                        <div className="space-y-2">
                                            <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">Especialidad Principal</label>
                                            <input
                                                type="text"
                                                name="especialidad"
                                                value={formData.especialidad}
                                                onChange={handleChange}
                                                className="w-full bg-slate-950/50 border border-slate-700/50 px-4 py-3.5 rounded-xl focus:outline-none focus:border-amber-500/60 focus:ring-2 focus:ring-amber-500/20 transition-all text-white placeholder-slate-600 text-base"
                                                placeholder="Ej. Derecho Civil, Laboral, Penal, Familia..."
                                                style={{ fontSize: '16px' }}
                                            />
                                        </div>
                                    </FadeInUp>

                                    {/* Mensaje adicional */}
                                    <FadeInUp delay={0.55}>
                                        <div className="space-y-2">
                                            <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">Mensaje (opcional)</label>
                                            <textarea
                                                name="mensaje"
                                                value={formData.mensaje}
                                                onChange={handleChange}
                                                rows={4}
                                                className="w-full bg-slate-950/50 border border-slate-700/50 px-4 py-3.5 rounded-xl focus:outline-none focus:border-amber-500/60 focus:ring-2 focus:ring-amber-500/20 transition-all text-white placeholder-slate-600 text-base resize-none"
                                                placeholder="Cuéntanos brevemente qué necesitas para tu web..."
                                                style={{ fontSize: '16px' }}
                                            />
                                        </div>
                                    </FadeInUp>

                                    {/* Checkbox de privacidad */}
                                    <FadeInUp delay={0.6}>
                                        <motion.label
                                            className="flex items-start gap-3 text-xs text-slate-500 cursor-pointer group"
                                            whileHover={{ x: 2 }}
                                        >
                                            <input type="checkbox" required className="mt-0.5 w-4 h-4 rounded border-slate-600 text-amber-500 focus:ring-amber-500/20 bg-slate-900" />
                                            <span>
                                                Acepto que mis datos sean utilizados para contactarme sobre servicios de diseño web.
                                                <a href="/privacidad" className="text-amber-400 hover:text-amber-300 ml-1 underline">Política de privacidad</a>
                                            </span>
                                        </motion.label>
                                    </FadeInUp>

                                    {/* Botón de envío */}
                                    <FadeInUp delay={0.65}>
                                        <MagneticButton
                                            type="button"
                                            onClick={() => document.querySelector('form')?.requestSubmit()}
                                            disabled={loading}
                                            className="mt-4 w-full bg-gradient-to-r from-amber-600 to-amber-500 text-white font-serif text-lg py-4.5 rounded-xl hover:from-amber-500 hover:to-amber-400 transition-all duration-500 shadow-xl shadow-amber-900/30 disabled:opacity-50"
                                        >
                                            {loading ? (
                                                <span className="flex items-center justify-center gap-3">
                                                    <motion.span
                                                        className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full"
                                                        animate={{ rotate: 360 }}
                                                        transition={{ duration: 1, repeat: Infinity }}
                                                    />
                                                    Procesando solicitud...
                                                </span>
                                            ) : (
                                                <span className="flex items-center justify-center gap-2">
                                                    Enviar Solicitud
                                                    <ArrowRight className="w-5 h-5" />
                                                </span>
                                            )}
                                        </MagneticButton>
                                    </FadeInUp>

                                    {/* Nota de seguridad */}
                                    <motion.p
                                        className="text-xs text-center text-slate-600 mt-2 flex items-center justify-center gap-2"
                                        initial={{ opacity: 0 }}
                                        whileInView={{ opacity: 1 }}
                                        viewport={{ once: true }}
                                    >
                                        <ShieldCheck className="w-3.5 h-3.5 text-amber-500/70" />
                                        Tus datos están protegidos. Solo los usamos para contactarte.
                                    </motion.p>
                                </form>
                            </div>
                        </motion.div>
                    </FadeInUp>
                </div>
            </section>

            {/* SECCIÓN DE CANALES ALTERNATIVOS */}
            <section className="py-16 px-6 relative">
                <div className="max-w-4xl mx-auto">
                    <FadeInUp>
                        <div className="text-center mb-12">
                            <motion.h3
                                className="font-serif text-2xl md:text-3xl text-white mb-4"
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                            >
                                Otras formas de <span className="text-amber-400">contactarnos</span>
                            </motion.h3>
                            <motion.p
                                className="text-slate-500"
                                initial={{ opacity: 0 }}
                                whileInView={{ opacity: 1 }}
                                viewport={{ once: true }}
                            >
                                Elige el canal que prefieras, todos tienen respuesta garantizada.
                            </motion.p>
                        </div>
                    </FadeInUp>

                    <div className="grid sm:grid-cols-3 gap-4">
                        {[
                            {
                                icon: <Phone className="w-6 h-6" />,
                                title: "Llamada directa",
                                desc: "+54 11 4146-1312",
                                href: "tel:+541141461312",
                                color: "from-emerald-500/20 to-emerald-600/10",
                                border: "border-emerald-500/30",
                                text: "text-emerald-400"
                            },
                            {
                                icon: <MessageCircle className="w-6 h-6" />,
                                title: "WhatsApp",
                                desc: "Respuesta en minutos",
                                href: "https://wa.me/5491141461312",
                                color: "from-green-500/20 to-green-600/10",
                                border: "border-green-500/30",
                                text: "text-green-400"
                            },
                            {
                                icon: <Mail className="w-6 h-6" />,
                                title: "Email",
                                desc: "hola@tumarca.ar",
                                href: "mailto:hola@tumarca.ar",
                                color: "from-blue-500/20 to-blue-600/10",
                                border: "border-blue-500/30",
                                text: "text-blue-400"
                            }
                        ].map((channel, idx) => (
                            <FadeInUp key={idx} delay={0.2 + idx * 0.1}>
                                <MagneticButton
                                    href={channel.href}
                                    className={`group block p-6 rounded-2xl bg-gradient-to-br ${channel.color} border ${channel.border} hover:border-amber-500/40 transition-all duration-300 text-left`}
                                >
                                    <div className={`w-12 h-12 rounded-xl bg-slate-900/50 flex items-center justify-center mb-4 ${channel.text} group-hover:scale-110 transition-transform`}>
                                        {channel.icon}
                                    </div>
                                    <h4 className="font-semibold text-white mb-1 group-hover:text-amber-300 transition-colors">{channel.title}</h4>
                                    <p className="text-slate-400 text-sm">{channel.desc}</p>
                                </MagneticButton>
                            </FadeInUp>
                        ))}
                    </div>
                </div>
            </section>

            {/* BADGES DE CONFIANZA */}
            <section className="py-12 px-6 border-t border-slate-800/50">
                <div className="max-w-4xl mx-auto">
                    <FadeInUp>
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                            {[
                                { icon: <Award className="w-5 h-5" />, text: "+150 proyectos" },
                                { icon: <Clock className="w-5 h-5" />, text: "Entrega 48-72hs" },
                                { icon: <ShieldCheck className="w-5 h-5" />, text: "Garantía incluida" },
                                { icon: <Zap className="w-5 h-5" />, text: "Soporte prioritario" }
                            ].map((item, i) => (
                                <motion.div
                                    key={i}
                                    className="flex items-center justify-center gap-2.5 bg-slate-900/30 backdrop-blur-sm px-4 py-3 rounded-xl border border-white/5"
                                    whileHover={{ scale: 1.03, borderColor: "rgba(217,119,6,0.4)" }}
                                    transition={{ type: "spring" as const, stiffness: 400 }}
                                >
                                    <span className="text-amber-400">{item.icon}</span>
                                    <span className="text-sm font-medium text-slate-300">{item.text}</span>
                                </motion.div>
                            ))}
                        </div>
                    </FadeInUp>
                </div>
            </section>

            {/* FOOTER */}
            <footer className="relative bg-slate-950 border-t border-slate-800/50 py-12">
                <div className="max-w-6xl mx-auto px-6">
                    <div className="flex flex-col md:flex-row justify-between items-center gap-6">
                        <div className="text-center md:text-left">
                            <p className="font-serif text-white font-bold text-xl mb-1">WEB PARA ABOGADOS</p>
                            <p className="text-slate-500 text-sm">Diseño Web Premium para Estudios Jurídicos</p>
                        </div>

                        <div className="flex items-center gap-5">
                            <MagneticButton href="tel:+541141461312" className="text-slate-400 hover:text-amber-400 transition-colors">
                                <Phone className="w-5 h-5" />
                            </MagneticButton>
                            <MagneticButton href="mailto:hola@tumarca.ar" className="text-slate-400 hover:text-amber-400 transition-colors">
                                <Mail className="w-5 h-5" />
                            </MagneticButton>

                        </div>
                    </div>

                    <div className="mt-10 pt-8 border-t border-slate-800/50 text-center">
                        <p className="text-slate-600 text-xs">
                            © {new Date().getFullYear()}{' '}
                            <a href="https://www.tumarca.ar" className="hover:text-amber-400 transition-colors">Tu Marca AR</a>
                            {' '}• Buenos Aires, Argentina
                        </p>
                        <p className="text-slate-700 text-[10px] mt-2">
                            Desarrollado con excelencia para estudios que exigen lo mejor.
                        </p>
                    </div>
                </div>
            </footer>
        </main>
    );
}