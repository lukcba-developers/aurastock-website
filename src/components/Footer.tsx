import { Package, Github, Twitter, Linkedin } from 'lucide-react';

export default function Footer() {
    return (
        <footer className="w-full glass-card border-t border-slate-700/50 pt-16 pb-8">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
                    {/* Brand & Intro */}
                    <div className="md:col-span-1">
                        <div className="flex items-center gap-2 mb-4">
                            <div className="p-1.5 bg-gradient-to-tr from-blue-500 to-indigo-500 rounded-lg">
                                <Package className="w-5 h-5 text-white" />
                            </div>
                            <span className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white to-slate-400">
                                AuraStock
                            </span>
                        </div>
                        <p className="text-slate-400 text-sm mb-6 max-w-xs">
                            El sistema de gestión de inventario inteligente para supermercados y restaurantes. Listo para escalar junto a tu negocio.
                        </p>
                        <div className="flex space-x-4 text-slate-400">
                            <a href="#" className="hover:text-white transition-colors"><Twitter className="w-5 h-5" /></a>
                            <a href="#" className="hover:text-white transition-colors"><Github className="w-5 h-5" /></a>
                            <a href="#" className="hover:text-white transition-colors"><Linkedin className="w-5 h-5" /></a>
                        </div>
                    </div>

                    {/* Links */}
                    <div>
                        <h4 className="text-white font-semibold mb-4">Producto</h4>
                        <ul className="space-y-3 text-sm text-slate-400">
                            <li><a href="#features" className="hover:text-indigo-400 transition-colors">Características</a></li>
                            <li><a href="#pricing" className="hover:text-indigo-400 transition-colors">Precios</a></li>
                            <li><a href="#" className="hover:text-indigo-400 transition-colors">Integración N8N</a></li>
                            <li><a href="#" className="hover:text-indigo-400 transition-colors">Casos de Éxito</a></li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="text-white font-semibold mb-4">Recursos</h4>
                        <ul className="space-y-3 text-sm text-slate-400">
                            <li><a href="#" className="hover:text-indigo-400 transition-colors">Documentación API</a></li>
                            <li><a href="#" className="hover:text-indigo-400 transition-colors">Guía de Inicio</a></li>
                            <li><a href="#" className="hover:text-indigo-400 transition-colors">Soporte Técnico</a></li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="text-white font-semibold mb-4">Empresa</h4>
                        <ul className="space-y-3 text-sm text-slate-400">
                            <li><a href="#" className="hover:text-indigo-400 transition-colors">Sobre Nosotros</a></li>
                            <li><a href="#" className="hover:text-indigo-400 transition-colors">Contacto</a></li>
                            <li><a href="#" className="hover:text-indigo-400 transition-colors">Términos Legales</a></li>
                            <li><a href="#" className="hover:text-indigo-400 transition-colors">Política de Privacidad</a></li>
                        </ul>
                    </div>
                </div>

                <div className="border-t border-slate-700/50 pt-8 flex flex-col md:flex-row justify-between items-center text-sm text-slate-500">
                    <p>© {new Date().getFullYear()} AuraStock. Todos los derechos reservados.</p>
                    <div className="flex gap-4 mt-4 md:mt-0">
                        <span className="flex items-center gap-2"><span className="w-2 h-2 rounded-full bg-green-500"></span> Sistemas Operativos</span>
                    </div>
                </div>
            </div>
        </footer>
    );
}
