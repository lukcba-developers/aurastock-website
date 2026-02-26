import { motion } from 'framer-motion';
import { ShoppingCart, UtensilsCrossed, IceCreamCone, CakeSlice, Sandwich } from 'lucide-react';

const businesses = [
    {
        name: 'Supermercados',
        description: 'Control de miles de SKUs, vencimientos, reposición automática y gestión multi-sucursal.',
        icon: ShoppingCart,
        color: 'from-blue-500 to-cyan-500',
        features: ['Control de vencimientos', 'Reposición automática', 'Multi-sucursal'],
    },
    {
        name: 'Restaurantes',
        description: 'Inventario por receta, costos por plato, alertas de stock bajo y merma controlada.',
        icon: UtensilsCrossed,
        color: 'from-orange-500 to-red-500',
        features: ['Costos por plato', 'Control de merma', 'Alertas de stock'],
    },
    {
        name: 'Heladerías',
        description: 'Gestión de ingredientes por sabor, producción por lote y estacionalidad integrada.',
        icon: IceCreamCone,
        color: 'from-pink-500 to-rose-500',
        features: ['Producción por lote', 'Estacionalidad', 'Ingredientes por sabor'],
    },
    {
        name: 'Panaderías',
        description: 'Control de materias primas, producción diaria, desperdicios y rendimiento por receta.',
        icon: CakeSlice,
        color: 'from-amber-500 to-yellow-500',
        features: ['Producción diaria', 'Control de desperdicios', 'Rendimiento por receta'],
    },
    {
        name: 'Fast Food',
        description: 'Inventario en tiempo real, alto volumen de ventas, combos y promociones automatizadas.',
        icon: Sandwich,
        color: 'from-green-500 to-emerald-500',
        features: ['Tiempo real', 'Alto volumen', 'Promociones automáticas'],
    },
];

export default function BusinessTypes() {
    return (
        <section id="business-types" className="py-24 relative">
            <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-indigo-500/20 to-transparent" />

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-16">
                    <h2 className="text-3xl md:text-5xl font-bold mb-4">
                        Para Cada Tipo de <span className="text-gradient">Negocio</span>
                    </h2>
                    <p className="text-slate-400 max-w-2xl mx-auto text-lg">
                        AuraStock se adapta a las necesidades específicas de tu industria con módulos especializados.
                    </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                    {businesses.map((biz, index) => (
                        <motion.div
                            key={biz.name}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1, duration: 0.5 }}
                            className="glass-card rounded-2xl p-6 hover:border-indigo-500/30 transition-all group"
                        >
                            <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${biz.color} flex items-center justify-center mb-5 shadow-lg group-hover:scale-110 transition-transform`}>
                                <biz.icon className="w-7 h-7 text-white" />
                            </div>
                            <h3 className="text-lg font-bold text-white mb-2">{biz.name}</h3>
                            <p className="text-slate-400 text-sm mb-4 leading-relaxed">
                                {biz.description}
                            </p>
                            <div className="flex flex-wrap gap-2">
                                {biz.features.map((f) => (
                                    <span
                                        key={f}
                                        className="text-xs px-2.5 py-1 rounded-full bg-slate-800 text-slate-300 border border-slate-700/50"
                                    >
                                        {f}
                                    </span>
                                ))}
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
