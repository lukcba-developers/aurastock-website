import { motion } from 'framer-motion';
import { Smartphone, Zap, ShieldCheck, Database, LayoutDashboard, BellRing } from 'lucide-react';

const features = [
    {
        title: 'Automatización con N8N',
        description: 'Envía alertas automáticas por WhatsApp a gerentes o dueños de sucursales sobre niveles bajos de stock o tickets cerrados.',
        icon: Smartphone,
        color: 'text-green-400',
        bg: 'bg-green-400/10'
    },
    {
        title: 'SaaS Multi-tenant',
        description: 'Gestiona múltiples clientes y sucursales desde un único panel administrativo, asegurando el aislamiento de la información.',
        icon: LayoutDashboard,
        color: 'text-blue-400',
        bg: 'bg-blue-400/10'
    },
    {
        title: 'Gestión en Tiempo Real',
        description: 'El inventario se actualiza al instante utilizando cachés ultra rápidas, evitando cuellos de botella en horas pico.',
        icon: Zap,
        color: 'text-yellow-400',
        bg: 'bg-yellow-400/10'
    },
    {
        title: 'Row Level Security (RLS)',
        description: 'Máxima seguridad en base de datos. Cada negocio accede exclusivamente a sus propios datos, garantizado desde PostgreSQL.',
        icon: ShieldCheck,
        color: 'text-purple-400',
        bg: 'bg-purple-400/10'
    },
    {
        title: 'Redis Caching',
        description: 'Rendimiento optimizado para millones de lecturas. Consultas pesadas son cacheadas para tiempos de respuesta <50ms.',
        icon: Database,
        color: 'text-red-400',
        bg: 'bg-red-400/10'
    },
    {
        title: 'Dashboard Analítico',
        description: 'Métricas críticas, control de vencimientos y proyección de compras directamente integrados en tu panel.',
        icon: BellRing,
        color: 'text-indigo-400',
        bg: 'bg-indigo-400/10'
    }
];

export default function Features() {
    return (
        <section id="features" className="py-24 relative">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-16">
                    <h2 className="text-3xl md:text-5xl font-bold mb-4">
                        Construido para <span className="text-gradient">Escalar</span>
                    </h2>
                    <p className="text-slate-400 max-w-2xl mx-auto text-lg">
                        AuraStock no es un sistema más. Es una plataforma empresarial con las mejores tecnologías del mercado, diseñada para negocios serios.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {features.map((feature, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1, duration: 0.5 }}
                            className="glass-card p-8 rounded-2xl hover:bg-slate-800/50 transition-colors border border-slate-700/50 hover:border-indigo-500/30 group"
                        >
                            <div className={`w-14 h-14 rounded-xl flex items-center justify-center mb-6 mix-blend-lighten ${feature.bg} text-white`}>
                                <feature.icon className={`w-7 h-7 ${feature.color}`} />
                            </div>
                            <h3 className="text-xl font-semibold mb-3 text-slate-100 group-hover:text-indigo-300 transition-colors">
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
