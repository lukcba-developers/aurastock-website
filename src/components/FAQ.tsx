import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown } from 'lucide-react';

const faqs = [
    {
        question: '¿Qué es AuraStock y para quién es?',
        answer: 'AuraStock es una plataforma SaaS de gestión de inventario diseñada para supermercados, restaurantes, heladerías, panaderías y locales de fast food. Permite controlar stock en tiempo real, gestionar múltiples sucursales y automatizar alertas.',
    },
    {
        question: '¿Necesito instalar algo en mi computadora?',
        answer: 'No. AuraStock es 100% web (cloud-based). Solo necesitás un navegador y conexión a internet. Funciona en computadoras, tablets y celulares sin instalar nada.',
    },
    {
        question: '¿Cómo funcionan las alertas por WhatsApp?',
        answer: 'Usando N8N como motor de automatización, AuraStock envía alertas automáticas a tu WhatsApp cuando el stock baja de un nivel crítico, cuando un producto está por vencer, o con reportes diarios/semanales programados.',
    },
    {
        question: '¿Mis datos están seguros?',
        answer: 'Absolutamente. Usamos PostgreSQL con Row Level Security (RLS), lo que significa que cada negocio accede exclusivamente a sus propios datos a nivel de base de datos. Además, contamos con encriptación en tránsito y en reposo.',
    },
    {
        question: '¿Puedo gestionar múltiples sucursales?',
        answer: 'Sí. AuraStock es multi-tenant por diseño. Podés gestionar todas tus sucursales desde un único panel, con datos separados por sucursal y reportes consolidados.',
    },
    {
        question: '¿Qué tipos de ofertas puedo crear?',
        answer: 'AuraStock soporta más de 15 tipos de ofertas: descuento porcentual, 2x1, 3x2, combo, por volumen, happy hour, flash sale, cupón, por temporada, de lanzamiento, por fidelidad, y más.',
    },
    {
        question: '¿Hay período de prueba gratuita?',
        answer: 'Sí. Ofrecemos una prueba gratuita sin necesidad de tarjeta de crédito. Podés explorar todas las funcionalidades y decidir qué plan se adapta mejor a tu negocio.',
    },
    {
        question: '¿Cómo funciona la IA de AuraStock?',
        answer: 'Integramos Google Gemini AI para análisis predictivo de demanda, detección de patrones de consumo y recomendaciones inteligentes de reposición. La IA aprende de tu negocio para mejorar continuamente.',
    },
];

function FAQItem({ item, isOpen, onToggle }: { item: typeof faqs[0]; isOpen: boolean; onToggle: () => void }) {
    return (
        <div className="glass-card rounded-xl overflow-hidden">
            <button
                onClick={onToggle}
                className="w-full flex items-center justify-between p-6 text-left hover:bg-slate-800/30 transition-colors"
            >
                <span className="text-white font-medium pr-4">{item.question}</span>
                <ChevronDown
                    className={`w-5 h-5 text-indigo-400 shrink-0 transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`}
                />
            </button>
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3 }}
                    >
                        <div className="px-6 pb-6 text-slate-400 text-sm leading-relaxed">
                            {item.answer}
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}

export default function FAQ() {
    const [openIndex, setOpenIndex] = useState<number | null>(0);

    return (
        <section id="faq" className="py-24 relative">
            <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-16">
                    <h2 className="text-3xl md:text-5xl font-bold mb-4">
                        Preguntas <span className="text-gradient">Frecuentes</span>
                    </h2>
                    <p className="text-slate-400 max-w-2xl mx-auto text-lg">
                        Todo lo que necesitás saber sobre AuraStock.
                    </p>
                </div>

                <div className="space-y-3">
                    {faqs.map((faq, index) => (
                        <FAQItem
                            key={index}
                            item={faq}
                            isOpen={openIndex === index}
                            onToggle={() => setOpenIndex(openIndex === index ? null : index)}
                        />
                    ))}
                </div>
            </div>
        </section>
    );
}
