import { motion } from 'framer-motion';
import { Bell, ShieldCheck, Zap, BarChart3, Tags, Sparkles, Clock, Users } from 'lucide-react';

const features = [
    {
        title: 'Alertas Automáticas',
        description: 'Recibí avisos en tu WhatsApp cuando el stock baja, un producto está por vencer o necesitás reponer. Sin revisar nada manualmente.',
        icon: Bell,
        color: 'text-green-400',
        bg: 'bg-green-400/10',
    },
    {
        title: 'Tus Datos 100% Protegidos',
        description: 'Cada negocio accede exclusivamente a su información. Datos aislados por diseño, imposibles de cruzar entre clientes.',
        icon: ShieldCheck,
        color: 'text-purple-400',
        bg: 'bg-purple-400/10',
    },
    {
        title: 'Velocidad Ultra Rápida',
        description: 'Tu dashboard carga en milisegundos, incluso con miles de productos. Sin esperas, ni en las horas pico de tu negocio.',
        icon: Zap,
        color: 'text-yellow-400',
        bg: 'bg-yellow-400/10',
    },
    {
        title: 'Dashboard Inteligente',
        description: 'Visualizá ventas, stock crítico, vencimientos próximos y tendencias en un solo panel. Decisiones rápidas con datos claros.',
        icon: BarChart3,
        color: 'text-blue-400',
        bg: 'bg-blue-400/10',
    },
    {
        title: '15+ Tipos de Ofertas',
        description: 'Creá descuentos, 2x1, combos, happy hour, ofertas por volumen, cupones y más. Promociones que se activan solas.',
        icon: Tags,
        color: 'text-red-400',
        bg: 'bg-red-400/10',
    },
    {
        title: 'IA que Aprende de tu Negocio',
        description: 'Predicción de demanda, análisis de patrones y recomendaciones de compra. Google Gemini AI integrado para que vendas más y desperdicies menos.',
        icon: Sparkles,
        color: 'text-indigo-400',
        bg: 'bg-indigo-400/10',
    },
    {
        title: 'Control de Vencimientos',
        description: 'Sabé exactamente qué productos están por vencer y cuándo. Alertas automáticas para que nunca tengas que tirar mercadería.',
        icon: Clock,
        color: 'text-orange-400',
        bg: 'bg-orange-400/10',
    },
    {
        title: 'Multi-Sucursal',
        description: 'Gestioná todas tus sucursales desde un solo lugar. Cada una con su stock independiente, pero con reportes consolidados.',
        icon: Users,
        color: 'text-cyan-400',
        bg: 'bg-cyan-400/10',
    },
];

export default function Features() {
    return (
        <section id="features" className="py-24 relative">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-16">
                    <h2 className="text-3xl md:text-5xl font-bold mb-4">
                        Todo lo que tu Negocio <span className="text-gradient">Necesita</span>
                    </h2>
                    <p className="text-slate-400 max-w-2xl mx-auto text-lg">
                        Herramientas diseñadas para resolver los problemas reales de gestionar inventario, no para impresionar a ingenieros.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {features.map((feature, index) => (
                        <motion.div
                            key={feature.title}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.07, duration: 0.5 }}
                            className="glass-card p-6 rounded-2xl hover:bg-slate-800/50 transition-colors border border-slate-700/50 hover:border-indigo-500/30 group"
                        >
                            <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-5 ${feature.bg}`}>
                                <feature.icon className={`w-6 h-6 ${feature.color}`} />
                            </div>
                            <h3 className="text-lg font-semibold mb-2 text-slate-100 group-hover:text-indigo-300 transition-colors">
                                {feature.title}
                            </h3>
                            <p className="text-slate-400 leading-relaxed text-sm">
                                {feature.description}
                            </p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
