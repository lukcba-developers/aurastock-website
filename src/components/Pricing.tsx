import { useState } from 'react';
import { motion } from 'framer-motion';
import { Check } from 'lucide-react';

const plans = [
    {
        name: 'Comercio',
        description: 'Ideal para pequeños negocios con una sola ubicación.',
        monthlyPrice: 49,
        annualPrice: 39,
        features: [
            '1 Sucursal',
            'Hasta 1.000 productos',
            'Dashboard básico',
            'Control de vencimientos',
            'Alertas por email',
            'Soporte por email',
        ],
        cta: 'Empezar Gratis',
        highlighted: false,
    },
    {
        name: 'Profesional',
        description: 'Para negocios en crecimiento con varias sucursales.',
        monthlyPrice: 149,
        annualPrice: 119,
        features: [
            'Hasta 5 Sucursales',
            'Productos ilimitados',
            'Dashboard avanzado con métricas',
            'Alertas por WhatsApp (N8N)',
            '15+ tipos de ofertas',
            'Control de vencimientos',
            'Reportes automáticos',
            'IA predictiva (Gemini)',
            'Soporte prioritario',
        ],
        cta: 'Empezar Gratis',
        highlighted: true,
        badge: 'MÁS POPULAR',
    },
    {
        name: 'Enterprise',
        description: 'Soluciones corporativas para cadenas y franquicias.',
        monthlyPrice: null,
        annualPrice: null,
        features: [
            'Sucursales ilimitadas',
            'Todo lo del plan Profesional',
            'Automatizaciones custom (N8N)',
            'API dedicada',
            'Infraestructura aislada',
            'Desarrollo a medida',
            'Manager de cuenta dedicado',
            'SLA garantizado',
        ],
        cta: 'Contactar Ventas',
        highlighted: false,
    },
];

export default function Pricing() {
    const [isAnnual, setIsAnnual] = useState(false);

    return (
        <section id="pricing" className="py-24 relative">
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-3xl h-[400px] bg-indigo-500/10 rounded-full blur-[120px] -z-10" />

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-12">
                    <h2 className="text-3xl md:text-5xl font-bold mb-4">
                        Planes a tu <span className="text-gradient">Medida</span>
                    </h2>
                    <p className="text-slate-400 max-w-2xl mx-auto text-lg mb-8">
                        Empezá gratis y escalá cuando lo necesites. Sin sorpresas, sin costos ocultos.
                    </p>

                    {/* Toggle */}
                    <div className="flex items-center justify-center gap-3">
                        <span className={`text-sm font-medium ${!isAnnual ? 'text-white' : 'text-slate-500'}`}>
                            Mensual
                        </span>
                        <button
                            onClick={() => setIsAnnual(!isAnnual)}
                            className={`relative w-14 h-7 rounded-full transition-colors ${isAnnual ? 'bg-indigo-600' : 'bg-slate-700'}`}
                        >
                            <div
                                className={`absolute top-0.5 left-0.5 w-6 h-6 bg-white rounded-full transition-transform ${isAnnual ? 'translate-x-7' : ''}`}
                            />
                        </button>
                        <span className={`text-sm font-medium ${isAnnual ? 'text-white' : 'text-slate-500'}`}>
                            Anual
                        </span>
                        {isAnnual && (
                            <span className="text-xs font-semibold text-green-400 bg-green-400/10 px-2 py-0.5 rounded-full border border-green-400/20">
                                -20%
                            </span>
                        )}
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 items-stretch max-w-5xl mx-auto">
                    {plans.map((plan, index) => (
                        <motion.div
                            key={plan.name}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1, duration: 0.5 }}
                            className={`rounded-3xl p-8 flex flex-col ${
                                plan.highlighted
                                    ? 'bg-gradient-to-b from-indigo-900/80 to-slate-900 border border-indigo-500/50 shadow-[0_0_40px_rgba(79,70,229,0.2)] md:-translate-y-4'
                                    : 'glass-card border border-slate-700/50'
                            }`}
                        >
                            {plan.badge && (
                                <div className="inline-block self-start py-1 px-3 rounded-full bg-indigo-500/20 text-indigo-300 text-xs font-semibold tracking-wider mb-4 border border-indigo-500/30">
                                    {plan.badge}
                                </div>
                            )}
                            <h3 className={`text-xl font-semibold mb-2 ${plan.highlighted ? 'text-white' : 'text-slate-300'}`}>
                                {plan.name}
                            </h3>
                            <div className={`text-4xl font-bold mb-2 ${plan.highlighted ? 'text-white' : ''}`}>
                                {plan.monthlyPrice !== null ? (
                                    <>
                                        ${isAnnual ? plan.annualPrice : plan.monthlyPrice}
                                        <span className={`text-lg font-normal ${plan.highlighted ? 'text-indigo-300' : 'text-slate-500'}`}>
                                            /mes
                                        </span>
                                    </>
                                ) : (
                                    'Personalizado'
                                )}
                            </div>
                            <p className={`text-sm mb-6 ${plan.highlighted ? 'text-indigo-200' : 'text-slate-400'}`}>
                                {plan.description}
                            </p>

                            <ul className="space-y-3 mb-8 flex-1">
                                {plan.features.map((item) => (
                                    <li key={item} className={`flex items-start text-sm ${plan.highlighted ? 'text-white' : 'text-slate-300'}`}>
                                        <Check className="w-5 h-5 text-indigo-400 mr-3 shrink-0 mt-0.5" />
                                        {item}
                                    </li>
                                ))}
                            </ul>

                            <a
                                href="#contact"
                                className={`w-full py-3 rounded-full font-medium transition-all text-center block ${
                                    plan.highlighted
                                        ? 'bg-indigo-600 hover:bg-indigo-500 text-white shadow-lg hover:shadow-indigo-500/25'
                                        : 'border border-slate-600 hover:bg-slate-800'
                                }`}
                            >
                                {plan.cta}
                            </a>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
