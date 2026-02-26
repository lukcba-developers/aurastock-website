import { motion } from 'framer-motion';
import { Check } from 'lucide-react';

export default function Pricing() {
    return (
        <section id="pricing" className="py-24 relative">
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-3xl h-[400px] bg-indigo-500/10 rounded-full blur-[120px] -z-10" />

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-16">
                    <h2 className="text-3xl md:text-5xl font-bold mb-4">
                        Planes a tu Medida
                    </h2>
                    <p className="text-slate-400 max-w-2xl mx-auto text-lg">
                        Empieza hoy y optimiza la cadena de suministros de tus sucursales con herramientas del más alto nivel.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 items-center max-w-5xl mx-auto">
                    {/* Basic Plan */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        className="glass-card p-8 rounded-3xl border border-slate-700/50"
                    >
                        <h3 className="text-xl font-semibold text-slate-300 mb-2">Comercio</h3>
                        <div className="text-4xl font-bold mb-2">$49<span className="text-lg text-slate-500 font-normal">/mes</span></div>
                        <p className="text-slate-400 text-sm mb-6">Ideal para pequeños negocios y tiendas únicas.</p>

                        <ul className="space-y-4 mb-8">
                            {['1 Sucursal', 'Catálogo Ilimitado', 'Módulo de Ventas', 'Soporte vía Email'].map((item, i) => (
                                <li key={i} className="flex items-center text-slate-300 text-sm">
                                    <Check className="w-5 h-5 text-indigo-400 mr-3" /> {item}
                                </li>
                            ))}
                        </ul>

                        <button className="w-full py-3 rounded-full border border-slate-600 hover:bg-slate-800 transition-colors font-medium">
                            Elegir Plan
                        </button>
                    </motion.div>

                    {/* Pro Plan */}
                    <motion.div
                        initial={{ opacity: 0, y: -20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="bg-gradient-to-b from-indigo-900/80 to-slate-900 border border-indigo-500/50 p-8 rounded-3xl transform md:-translate-y-4 shadow-[0_0_40px_rgba(79,70,229,0.2)]"
                    >
                        <div className="inline-block py-1 px-3 rounded-full bg-indigo-500/20 text-indigo-300 text-xs font-semibold tracking-wider mb-4 border border-indigo-500/30">
                            MÁS POPULAR
                        </div>
                        <h3 className="text-xl font-semibold text-white mb-2">Supermercado</h3>
                        <div className="text-4xl font-bold text-white mb-2">$149<span className="text-lg text-indigo-300 font-normal">/mes</span></div>
                        <p className="text-indigo-200 text-sm mb-6">Para negocios en expansión con varias sucursales.</p>

                        <ul className="space-y-4 mb-8">
                            {['Hasta 5 Sucursales', 'Métricas Avanzadas (Redis)', 'Alertas en Tiempo Real', 'Control de Vencimientos', 'Soporte Prioritario'].map((item, i) => (
                                <li key={i} className="flex items-center text-white text-sm">
                                    <Check className="w-5 h-5 text-indigo-400 mr-3" /> {item}
                                </li>
                            ))}
                        </ul>

                        <button className="w-full py-3 rounded-full bg-indigo-600 hover:bg-indigo-500 text-white transition-colors font-medium shadow-lg hover:shadow-indigo-500/25">
                            Empieza Gratis
                        </button>
                    </motion.div>

                    {/* Enterprise Plan */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        className="glass-card p-8 rounded-3xl border border-slate-700/50"
                    >
                        <h3 className="text-xl font-semibold text-slate-300 mb-2">Enterprise</h3>
                        <div className="text-4xl font-bold mb-2">Personalizado</div>
                        <p className="text-slate-400 text-sm mb-6">Soluciones corporativas para franquicias masivas.</p>

                        <ul className="space-y-4 mb-8">
                            {['Sucursales Ilimitadas', 'Infraestructura Dedicada', 'Automatizaciones WhatsApp (N8N)', 'Desarrollo a Medida', 'Manager de Cuenta'].map((item, i) => (
                                <li key={i} className="flex items-center text-slate-300 text-sm">
                                    <Check className="w-5 h-5 text-indigo-400 mr-3" /> {item}
                                </li>
                            ))}
                        </ul>

                        <button className="w-full py-3 rounded-full border border-slate-600 hover:bg-slate-800 transition-colors font-medium">
                            Contactar Ventas
                        </button>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
