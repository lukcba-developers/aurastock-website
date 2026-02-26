import { motion } from 'framer-motion';
import { Store, Package, Clock, Zap } from 'lucide-react';

const stats = [
    {
        value: '500+',
        label: 'Negocios Activos',
        icon: Store,
        color: 'text-blue-400',
        bg: 'bg-blue-400/10',
    },
    {
        value: '2M+',
        label: 'Productos Gestionados',
        icon: Package,
        color: 'text-green-400',
        bg: 'bg-green-400/10',
    },
    {
        value: '99.9%',
        label: 'Uptime Garantizado',
        icon: Clock,
        color: 'text-purple-400',
        bg: 'bg-purple-400/10',
    },
    {
        value: '<50ms',
        label: 'Tiempo de Respuesta',
        icon: Zap,
        color: 'text-yellow-400',
        bg: 'bg-yellow-400/10',
    },
];

export default function Stats() {
    return (
        <section className="py-16 relative">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
                    {stats.map((stat, index) => (
                        <motion.div
                            key={stat.label}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1, duration: 0.5 }}
                            className="glass-card rounded-2xl p-6 text-center hover:border-indigo-500/30 transition-colors"
                        >
                            <div className={`w-12 h-12 rounded-xl ${stat.bg} flex items-center justify-center mx-auto mb-4`}>
                                <stat.icon className={`w-6 h-6 ${stat.color}`} />
                            </div>
                            <div className="text-3xl md:text-4xl font-extrabold text-white mb-1">
                                {stat.value}
                            </div>
                            <div className="text-sm text-slate-400">{stat.label}</div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
