import { motion } from 'framer-motion';
import { MessageCircle, Workflow, Database, Server, Sparkles } from 'lucide-react';

const integrations = [
    {
        name: 'WhatsApp Business',
        description: 'Alertas automáticas de stock bajo, reportes diarios y notificaciones de vencimientos directo a tu celular.',
        icon: MessageCircle,
        color: 'text-green-400',
        bg: 'bg-green-400/10',
        border: 'border-green-500/20',
    },
    {
        name: 'N8N Automation',
        description: 'Flujos de automatización personalizados: reportes programados, sincronización de datos y workflows complejos.',
        icon: Workflow,
        color: 'text-orange-400',
        bg: 'bg-orange-400/10',
        border: 'border-orange-500/20',
    },
    {
        name: 'PostgreSQL',
        description: 'Base de datos enterprise con Row Level Security. Tus datos 100% aislados y protegidos por diseño.',
        icon: Database,
        color: 'text-blue-400',
        bg: 'bg-blue-400/10',
        border: 'border-blue-500/20',
    },
    {
        name: 'Redis Cache',
        description: 'Respuestas instantáneas con caching inteligente. Dashboards y reportes cargan en milisegundos.',
        icon: Server,
        color: 'text-red-400',
        bg: 'bg-red-400/10',
        border: 'border-red-500/20',
    },
    {
        name: 'Google Gemini AI',
        description: 'Predicciones de demanda, análisis de tendencias y recomendaciones inteligentes para optimizar tu stock.',
        icon: Sparkles,
        color: 'text-purple-400',
        bg: 'bg-purple-400/10',
        border: 'border-purple-500/20',
    },
];

export default function Integrations() {
    return (
        <section id="integrations" className="py-24 relative overflow-hidden">
            <div className="absolute top-1/3 right-0 w-96 h-96 bg-indigo-600/10 rounded-full blur-[120px] -z-10" />

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-16">
                    <h2 className="text-3xl md:text-5xl font-bold mb-4">
                        Integraciones <span className="text-gradient">Poderosas</span>
                    </h2>
                    <p className="text-slate-400 max-w-2xl mx-auto text-lg">
                        Conectamos tu negocio con las mejores herramientas para que todo funcione en automático.
                    </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                    {integrations.map((item, index) => (
                        <motion.div
                            key={item.name}
                            initial={{ opacity: 0, scale: 0.95 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1, duration: 0.4 }}
                            className={`glass-card rounded-2xl p-6 ${item.border} hover:border-indigo-500/30 transition-all group`}
                        >
                            <div className={`w-14 h-14 rounded-xl ${item.bg} flex items-center justify-center mb-5`}>
                                <item.icon className={`w-7 h-7 ${item.color}`} />
                            </div>
                            <h3 className="text-lg font-bold text-white mb-2 group-hover:text-indigo-300 transition-colors">
                                {item.name}
                            </h3>
                            <p className="text-slate-400 text-sm leading-relaxed">
                                {item.description}
                            </p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
