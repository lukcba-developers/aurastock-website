import { motion } from 'framer-motion';
import { Star, Quote } from 'lucide-react';

const testimonials = [
    {
        name: 'María González',
        role: 'Dueña de Supermercado "La Esquina"',
        content: 'Desde que implementamos AuraStock, redujimos el desperdicio un 35%. Las alertas por WhatsApp nos avisan antes de que un producto se venza. Es como tener un gerente de stock 24/7.',
        rating: 5,
        avatar: 'MG',
        color: 'from-blue-500 to-cyan-500',
    },
    {
        name: 'Carlos Rodríguez',
        role: 'Chef Ejecutivo, Restaurante "Fuego"',
        content: 'Antes perdíamos horas contando stock a mano. Ahora con AuraStock sé exactamente el costo de cada plato y cuándo tengo que reponer ingredientes. Nos cambió el negocio.',
        rating: 5,
        avatar: 'CR',
        color: 'from-orange-500 to-red-500',
    },
    {
        name: 'Ana Martínez',
        role: 'Gerente, Cadena "Dolce Freddo" (5 sucursales)',
        content: 'Manejar 5 heladerías era un caos hasta que encontramos AuraStock. Ahora cada sucursal tiene su dashboard, y yo veo todo desde un solo lugar. La automatización con N8N es increíble.',
        rating: 5,
        avatar: 'AM',
        color: 'from-pink-500 to-purple-500',
    },
];

export default function Testimonials() {
    return (
        <section id="testimonials" className="py-24 relative">
            <div className="absolute bottom-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-indigo-500/20 to-transparent" />

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-16">
                    <h2 className="text-3xl md:text-5xl font-bold mb-4">
                        Lo que Dicen Nuestros <span className="text-gradient">Clientes</span>
                    </h2>
                    <p className="text-slate-400 max-w-2xl mx-auto text-lg">
                        Negocios reales que transformaron su gestión de inventario con AuraStock.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {testimonials.map((t, index) => (
                        <motion.div
                            key={t.name}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.15, duration: 0.5 }}
                            className="glass-card rounded-2xl p-8 flex flex-col relative"
                        >
                            <Quote className="w-8 h-8 text-indigo-500/30 absolute top-6 right-6" />

                            <div className="flex gap-1 mb-4">
                                {Array.from({ length: t.rating }).map((_, i) => (
                                    <Star key={i} className="w-4 h-4 text-yellow-400 fill-yellow-400" />
                                ))}
                            </div>

                            <p className="text-slate-300 text-sm leading-relaxed mb-6 flex-1">
                                "{t.content}"
                            </p>

                            <div className="flex items-center gap-3">
                                <div className={`w-10 h-10 rounded-full bg-gradient-to-br ${t.color} flex items-center justify-center text-white text-sm font-bold`}>
                                    {t.avatar}
                                </div>
                                <div>
                                    <div className="text-white font-semibold text-sm">{t.name}</div>
                                    <div className="text-slate-500 text-xs">{t.role}</div>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
