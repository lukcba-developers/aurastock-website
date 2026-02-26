import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { motion } from 'framer-motion';
import { Send, CheckCircle, MessageCircle } from 'lucide-react';
import { useState } from 'react';

const contactSchema = z.object({
    name: z.string().min(2, 'El nombre debe tener al menos 2 caracteres'),
    email: z.string().email('Ingresá un email válido'),
    business: z.string().min(1, 'Seleccioná un tipo de negocio'),
    phone: z.string().optional(),
    message: z.string().min(10, 'El mensaje debe tener al menos 10 caracteres'),
});

type ContactFormData = z.infer<typeof contactSchema>;

const businessOptions = [
    'Supermercado',
    'Restaurante',
    'Heladería',
    'Panadería',
    'Fast Food',
    'Otro',
];

export default function ContactForm() {
    const [isSubmitted, setIsSubmitted] = useState(false);

    const {
        register,
        handleSubmit,
        formState: { errors, isSubmitting },
    } = useForm<ContactFormData>({
        resolver: zodResolver(contactSchema),
    });

    const onSubmit = async (_data: ContactFormData) => {
        // Simulate API call
        await new Promise((resolve) => setTimeout(resolve, 1000));
        setIsSubmitted(true);
    };

    if (isSubmitted) {
        return (
            <section id="contact" className="py-24 relative">
                <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="glass-card rounded-3xl p-12"
                    >
                        <CheckCircle className="w-16 h-16 text-green-400 mx-auto mb-6" />
                        <h3 className="text-2xl font-bold text-white mb-3">
                            ¡Mensaje Enviado!
                        </h3>
                        <p className="text-slate-400">
                            Gracias por tu interés en AuraStock. Nuestro equipo se pondrá en contacto con vos en las próximas 24 horas.
                        </p>
                    </motion.div>
                </div>
            </section>
        );
    }

    return (
        <section id="contact" className="py-24 relative">
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-indigo-600/10 rounded-full blur-[150px] -z-10" />

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                    >
                        <h2 className="text-3xl md:text-5xl font-bold mb-4">
                            Solicitá tu <span className="text-gradient">Demo Gratis</span>
                        </h2>
                        <p className="text-slate-400 text-lg mb-8">
                            Completá el formulario y un especialista te contactará para mostrarte cómo AuraStock puede transformar tu negocio.
                        </p>

                        <div className="space-y-4">
                            <div className="flex items-center gap-3 text-slate-300">
                                <div className="w-10 h-10 rounded-xl bg-green-400/10 flex items-center justify-center">
                                    <MessageCircle className="w-5 h-5 text-green-400" />
                                </div>
                                <span className="text-sm">Respondemos en menos de 24 horas</span>
                            </div>
                            <div className="flex items-center gap-3 text-slate-300">
                                <div className="w-10 h-10 rounded-xl bg-blue-400/10 flex items-center justify-center">
                                    <CheckCircle className="w-5 h-5 text-blue-400" />
                                </div>
                                <span className="text-sm">Demo personalizada para tu tipo de negocio</span>
                            </div>
                            <div className="flex items-center gap-3 text-slate-300">
                                <div className="w-10 h-10 rounded-xl bg-purple-400/10 flex items-center justify-center">
                                    <Send className="w-5 h-5 text-purple-400" />
                                </div>
                                <span className="text-sm">Sin compromiso, sin tarjeta de crédito</span>
                            </div>
                        </div>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, x: 20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                    >
                        <form
                            onSubmit={handleSubmit(onSubmit)}
                            className="glass-card rounded-2xl p-8 space-y-5"
                        >
                            <div>
                                <label htmlFor="name" className="block text-sm font-medium text-slate-300 mb-1.5">
                                    Nombre completo *
                                </label>
                                <input
                                    id="name"
                                    {...register('name')}
                                    className="w-full px-4 py-3 bg-slate-800/50 border border-slate-700 rounded-xl text-white placeholder:text-slate-500 focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition-colors"
                                    placeholder="Ej: Juan Pérez"
                                />
                                {errors.name && (
                                    <p className="text-red-400 text-xs mt-1">{errors.name.message}</p>
                                )}
                            </div>

                            <div>
                                <label htmlFor="email" className="block text-sm font-medium text-slate-300 mb-1.5">
                                    Email *
                                </label>
                                <input
                                    id="email"
                                    type="email"
                                    {...register('email')}
                                    className="w-full px-4 py-3 bg-slate-800/50 border border-slate-700 rounded-xl text-white placeholder:text-slate-500 focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition-colors"
                                    placeholder="tu@email.com"
                                />
                                {errors.email && (
                                    <p className="text-red-400 text-xs mt-1">{errors.email.message}</p>
                                )}
                            </div>

                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                                <div>
                                    <label htmlFor="business" className="block text-sm font-medium text-slate-300 mb-1.5">
                                        Tipo de negocio *
                                    </label>
                                    <select
                                        id="business"
                                        {...register('business')}
                                        className="w-full px-4 py-3 bg-slate-800/50 border border-slate-700 rounded-xl text-white focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition-colors"
                                    >
                                        <option value="">Seleccionar...</option>
                                        {businessOptions.map((opt) => (
                                            <option key={opt} value={opt}>
                                                {opt}
                                            </option>
                                        ))}
                                    </select>
                                    {errors.business && (
                                        <p className="text-red-400 text-xs mt-1">{errors.business.message}</p>
                                    )}
                                </div>

                                <div>
                                    <label htmlFor="phone" className="block text-sm font-medium text-slate-300 mb-1.5">
                                        Teléfono
                                    </label>
                                    <input
                                        id="phone"
                                        type="tel"
                                        {...register('phone')}
                                        className="w-full px-4 py-3 bg-slate-800/50 border border-slate-700 rounded-xl text-white placeholder:text-slate-500 focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition-colors"
                                        placeholder="+54 9 11 1234-5678"
                                    />
                                </div>
                            </div>

                            <div>
                                <label htmlFor="message" className="block text-sm font-medium text-slate-300 mb-1.5">
                                    Mensaje *
                                </label>
                                <textarea
                                    id="message"
                                    rows={4}
                                    {...register('message')}
                                    className="w-full px-4 py-3 bg-slate-800/50 border border-slate-700 rounded-xl text-white placeholder:text-slate-500 focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition-colors resize-none"
                                    placeholder="Contanos sobre tu negocio y qué necesitás..."
                                />
                                {errors.message && (
                                    <p className="text-red-400 text-xs mt-1">{errors.message.message}</p>
                                )}
                            </div>

                            <button
                                type="submit"
                                disabled={isSubmitting}
                                className="w-full py-3.5 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl font-medium transition-all shadow-lg hover:shadow-indigo-500/25 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                            >
                                {isSubmitting ? (
                                    <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                                ) : (
                                    <>
                                        Solicitar Demo <Send className="w-4 h-4" />
                                    </>
                                )}
                            </button>
                        </form>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
