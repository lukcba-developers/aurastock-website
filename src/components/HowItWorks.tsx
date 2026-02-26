import { motion } from 'framer-motion';
import { UserPlus, Settings, Rocket } from 'lucide-react';

const steps = [
    {
        number: '01',
        title: 'Registrate',
        description: 'Creá tu cuenta en minutos. Sin tarjeta de crédito, sin compromisos. Empezá con un plan gratuito.',
        icon: UserPlus,
        color: 'from-blue-500 to-cyan-500',
    },
    {
        number: '02',
        title: 'Configurá tu Negocio',
        description: 'Cargá tus productos, definí sucursales y personalizá alertas. Nuestro asistente te guía paso a paso.',
        icon: Settings,
        color: 'from-indigo-500 to-purple-500',
    },
    {
        number: '03',
        title: 'Automatizá y Crecé',
        description: 'Activá alertas por WhatsApp, ofertas inteligentes y reportes automáticos. Tu inventario se gestiona solo.',
        icon: Rocket,
        color: 'from-purple-500 to-pink-500',
    },
];

export default function HowItWorks() {
    return (
        <section id="how-it-works" className="py-24 relative">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-16">
                    <h2 className="text-3xl md:text-5xl font-bold mb-4">
                        Empezá en <span className="text-gradient">3 Simples Pasos</span>
                    </h2>
                    <p className="text-slate-400 max-w-2xl mx-auto text-lg">
                        De la idea al control total de tu inventario en menos de lo que pensás.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
                    {/* Connecting line (desktop only) */}
                    <div className="hidden md:block absolute top-24 left-[16.67%] right-[16.67%] h-px bg-gradient-to-r from-blue-500/50 via-indigo-500/50 to-purple-500/50" />

                    {steps.map((step, index) => (
                        <motion.div
                            key={step.number}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.2, duration: 0.5 }}
                            className="relative text-center"
                        >
                            <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${step.color} flex items-center justify-center mx-auto mb-6 shadow-lg`}>
                                <step.icon className="w-8 h-8 text-white" />
                            </div>
                            <span className="text-xs font-bold text-indigo-400 tracking-widest uppercase mb-2 block">
                                Paso {step.number}
                            </span>
                            <h3 className="text-xl font-bold text-white mb-3">{step.title}</h3>
                            <p className="text-slate-400 text-sm leading-relaxed max-w-xs mx-auto">
                                {step.description}
                            </p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
