import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Features from './components/Features';
import Pricing from './components/Pricing';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen selection:bg-indigo-500/30">
      <Navbar />
      <Hero />
      <Features />
      <Pricing />
      {/* Call To Action Block */}
      <section className="py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-tr from-indigo-900/30 to-blue-900/30" />
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <h2 className="text-4xl md:text-6xl font-extrabold mb-6 tracking-tight">
            ¿Listo para llevar tu inventario al <span className="text-gradient">siguiente nivel</span>?
          </h2>
          <p className="text-xl text-indigo-200 mb-10 max-w-2xl mx-auto">
            Únete a los negocios que ya han automatizado sus alertas con N8N y disfrutan de un control total.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <button className="px-8 py-4 bg-white text-slate-900 rounded-full font-bold text-lg hover:scale-105 transition-transform shadow-[0_0_20px_rgba(255,255,255,0.3)]">
              Contactar a Ventas
            </button>
            <button className="px-8 py-4 bg-transparent border border-white text-white rounded-full font-bold text-lg hover:bg-white/10 transition-colors">
              Agendar Demo
            </button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}

export default App;
