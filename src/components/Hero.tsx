import { motion } from 'framer-motion';
import { ArrowRight, BarChart3, MessageCircle, Boxes } from 'lucide-react';

export default function Hero() {
    return (
        <div className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden">
            {/* Background glowing blobs */}
            <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-indigo-600/20 rounded-full blur-[120px] -z-10" />
            <div className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] bg-blue-600/20 rounded-full blur-[150px] -z-10" />

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <div className="text-center max-w-4xl mx-auto">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, ease: "easeOut" }}
                    >
                        <span className="inline-block py-1 px-3 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-300 text-sm font-semibold tracking-wider mb-6 cursor-default hover:bg-indigo-500/20 transition-colors">
                            SISTEMA INTEGRAL DE GESTIÓN
                        </span>
                        <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight mb-8">
                            Revoluciona el Control de tu <br className="hidden md:block" />
                            <span className="text-gradient">Inventario en Tiempo Real</span>
                        </h1>
                        <p className="mt-4 text-xl md:text-2xl text-slate-400 mb-10 max-w-2xl mx-auto leading-relaxed">
                            La plataforma SaaS definitiva para supermercados y restaurantes. Gestiona sucursales, automatiza reportes por WhatsApp y escala sin límites.
                        </p>

                        <div className="flex flex-col sm:flex-row justify-center gap-4">
                            <button className="group relative px-8 py-4 bg-white text-slate-900 rounded-full font-bold text-lg overflow-hidden transition-all hover:scale-105 active:scale-95 shadow-[0_0_20px_rgba(255,255,255,0.3)] hover:shadow-[0_0_30px_rgba(255,255,255,0.5)]">
                                <span className="relative z-10 flex items-center justify-center gap-2">
                                    Prueba Gratuita <ArrowRight className="group-hover:translate-x-1 transition-transform" />
                                </span>
                            </button>
                            <button className="px-8 py-4 bg-slate-800/50 hover:bg-slate-800 text-white border border-slate-700 rounded-full font-bold text-lg transition-all hover:scale-105 active:scale-95">
                                Ver Demostración
                            </button>
                        </div>
                    </motion.div>

                    {/* Metrics / floating badges */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 1, delay: 0.2, ease: "easeOut" }}
                        className="mt-20 grid grid-cols-1 md:grid-cols-3 gap-6"
                    >
                        <div className="glass-card p-6 rounded-2xl flex items-center gap-4 transform transition-transform hover:-translate-y-2">
                            <div className="p-3 bg-blue-500/20 rounded-xl">
                                <Boxes className="w-8 h-8 text-blue-400" />
                            </div>
                            <div className="text-left">
                                <h3 className="font-bold text-xl text-white">Multi-tenant</h3>
                                <p className="text-sm text-slate-400">Para múltiples sucursales</p>
                            </div>
                        </div>

                        <div className="glass-card p-6 rounded-2xl flex items-center gap-4 transform transition-transform hover:-translate-y-2 delay-75">
                            <div className="p-3 bg-green-500/20 rounded-xl">
                                <MessageCircle className="w-8 h-8 text-green-400" />
                            </div>
                            <div className="text-left">
                                <h3 className="font-bold text-xl text-white">N8N & WhatsApp</h3>
                                <p className="text-sm text-slate-400">Automatización inteligente</p>
                            </div>
                        </div>

                        <div className="glass-card p-6 rounded-2xl flex items-center gap-4 transform transition-transform hover:-translate-y-2 delay-150">
                            <div className="p-3 bg-purple-500/20 rounded-xl">
                                <BarChart3 className="w-8 h-8 text-purple-400" />
                            </div>
                            <div className="text-left">
                                <h3 className="font-bold text-xl text-white">PostgreSQL + Redis</h3>
                                <p className="text-sm text-slate-400">Máxima performance</p>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </div>
        </div>
    );
}
