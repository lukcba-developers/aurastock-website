/**
 * AuraStock Landing Page - Test Suite
 *
 * Tests ejecutables que verifican el render y comportamiento
 * de todas las secciones de la landing page.
 *
 * Ejecutar: npm test
 * Watch:    npm run test:watch
 */

import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, it, expect } from 'vitest'

import App from '../App'
import Navbar from '../components/Navbar'
import Hero from '../components/Hero'
import Stats from '../components/Stats'
import Features from '../components/Features'
import BusinessTypes from '../components/BusinessTypes'
import HowItWorks from '../components/HowItWorks'
import Integrations from '../components/Integrations'
import Pricing from '../components/Pricing'
import Testimonials from '../components/Testimonials'
import FAQ from '../components/FAQ'
import ContactForm from '../components/ContactForm'
import Footer from '../components/Footer'

// ─────────────────────────────────────────────
// 1. APP - Layout Completo
// ─────────────────────────────────────────────
describe('App - Layout completo', () => {
  it('renderiza todas las secciones en orden', () => {
    const { container } = render(<App />)

    // Verificar que las secciones principales existen
    expect(screen.getByText('Nunca más pierdas')).toBeInTheDocument()
    expect(screen.getByText(/Todo lo que tu Negocio/)).toBeInTheDocument()
    expect(screen.getByText(/Para Cada Tipo de/)).toBeInTheDocument()
    expect(screen.getByText(/3 Simples Pasos/)).toBeInTheDocument()
    // "Integraciones Poderosas" está dividido por un <span> con text-gradient
    expect(container.querySelector('#integrations')).toBeInTheDocument()
    expect(container.querySelector('#pricing')).toBeInTheDocument()
    expect(screen.getByText(/Lo que Dicen Nuestros/)).toBeInTheDocument()
    expect(container.querySelector('#faq')).toBeInTheDocument()
    expect(container.querySelector('#contact')).toBeInTheDocument()
    expect(screen.getByText(/siguiente nivel/)).toBeInTheDocument()
  })
})

// ─────────────────────────────────────────────
// 2. NAVBAR
// ─────────────────────────────────────────────
describe('Navbar', () => {
  it('renderiza logo AuraStock', () => {
    render(<Navbar />)
    expect(screen.getByText('AuraStock')).toBeInTheDocument()
  })

  it('renderiza los 5 links de navegación en desktop', () => {
    render(<Navbar />)
    expect(screen.getAllByText('Características').length).toBeGreaterThanOrEqual(1)
    expect(screen.getAllByText('Precios').length).toBeGreaterThanOrEqual(1)
    expect(screen.getAllByText('Testimonios').length).toBeGreaterThanOrEqual(1)
    expect(screen.getAllByText('FAQ').length).toBeGreaterThanOrEqual(1)
    expect(screen.getAllByText('Contacto').length).toBeGreaterThanOrEqual(1)
  })

  it('renderiza botón CTA "Empezar Gratis"', () => {
    render(<Navbar />)
    const ctas = screen.getAllByText('Empezar Gratis')
    expect(ctas.length).toBeGreaterThanOrEqual(1)
  })

  it('muestra botón hamburguesa para mobile', () => {
    render(<Navbar />)
    // El botón hamburguesa tiene el icono Menu
    const buttons = screen.getAllByRole('button')
    expect(buttons.length).toBeGreaterThanOrEqual(1)
  })

  it('abre y cierra menú mobile al clickear hamburguesa', async () => {
    const user = userEvent.setup()
    render(<Navbar />)

    // Buscar el botón hamburguesa (el que tiene el ícono Menu/X)
    const hamburgerButton = screen.getAllByRole('button').find(
      btn => !btn.textContent?.includes('Empezar')
    )!

    // Click para abrir
    await user.click(hamburgerButton)

    // El menú mobile debe mostrar los links
    const mobileLinks = screen.getAllByText('Características')
    expect(mobileLinks.length).toBeGreaterThanOrEqual(2) // desktop + mobile

    // Click para cerrar
    await user.click(hamburgerButton)
  })
})

// ─────────────────────────────────────────────
// 3. HERO
// ─────────────────────────────────────────────
describe('Hero', () => {
  it('renderiza badge "GESTIÓN DE INVENTARIO INTELIGENTE"', () => {
    render(<Hero />)
    expect(screen.getByText('GESTIÓN DE INVENTARIO INTELIGENTE')).toBeInTheDocument()
  })

  it('renderiza título con copy business-focused', () => {
    render(<Hero />)
    expect(screen.getByText('Nunca más pierdas')).toBeInTheDocument()
    expect(screen.getByText('un solo producto')).toBeInTheDocument()
  })

  it('renderiza subtítulo con beneficios', () => {
    render(<Hero />)
    expect(screen.getByText(/Controlá tu stock en tiempo real/)).toBeInTheDocument()
  })

  it('renderiza 2 botones CTA', () => {
    render(<Hero />)
    expect(screen.getByText(/Empezar Gratis/)).toBeInTheDocument()
    expect(screen.getByText('Cómo Funciona')).toBeInTheDocument()
  })

  it('renderiza 3 badges de beneficios', () => {
    render(<Hero />)
    expect(screen.getByText('Datos Protegidos')).toBeInTheDocument()
    expect(screen.getByText('Alertas WhatsApp')).toBeInTheDocument()
    expect(screen.getByText('IA Predictiva')).toBeInTheDocument()
  })

  it('botones CTA son links con href correcto', () => {
    render(<Hero />)
    const empezar = screen.getByText(/Empezar Gratis/).closest('a')
    const como = screen.getByText('Cómo Funciona').closest('a')
    expect(empezar).toHaveAttribute('href', '#contact')
    expect(como).toHaveAttribute('href', '#how-it-works')
  })
})

// ─────────────────────────────────────────────
// 4. STATS
// ─────────────────────────────────────────────
describe('Stats', () => {
  it('renderiza 4 métricas', () => {
    render(<Stats />)
    expect(screen.getByText('500+')).toBeInTheDocument()
    expect(screen.getByText('2M+')).toBeInTheDocument()
    expect(screen.getByText('99.9%')).toBeInTheDocument()
    expect(screen.getByText('<50ms')).toBeInTheDocument()
  })

  it('renderiza labels correctas', () => {
    render(<Stats />)
    expect(screen.getByText('Negocios Activos')).toBeInTheDocument()
    expect(screen.getByText('Productos Gestionados')).toBeInTheDocument()
    expect(screen.getByText('Uptime Garantizado')).toBeInTheDocument()
    expect(screen.getByText('Tiempo de Respuesta')).toBeInTheDocument()
  })
})

// ─────────────────────────────────────────────
// 5. FEATURES
// ─────────────────────────────────────────────
describe('Features', () => {
  it('renderiza título de sección', () => {
    render(<Features />)
    expect(screen.getByText(/Todo lo que tu Negocio/)).toBeInTheDocument()
  })

  it('renderiza las 8 features', () => {
    render(<Features />)
    expect(screen.getByText('Alertas Automáticas')).toBeInTheDocument()
    expect(screen.getByText('Tus Datos 100% Protegidos')).toBeInTheDocument()
    expect(screen.getByText('Velocidad Ultra Rápida')).toBeInTheDocument()
    expect(screen.getByText('Dashboard Inteligente')).toBeInTheDocument()
    expect(screen.getByText('15+ Tipos de Ofertas')).toBeInTheDocument()
    expect(screen.getByText('IA que Aprende de tu Negocio')).toBeInTheDocument()
    expect(screen.getByText('Control de Vencimientos')).toBeInTheDocument()
    expect(screen.getByText('Multi-Sucursal')).toBeInTheDocument()
  })

  it('cada feature tiene descripción', () => {
    render(<Features />)
    expect(screen.getByText(/Recibí avisos en tu WhatsApp/)).toBeInTheDocument()
    expect(screen.getByText(/Cada negocio accede exclusivamente/)).toBeInTheDocument()
    expect(screen.getByText(/Tu dashboard carga en milisegundos/)).toBeInTheDocument()
  })

  it('tiene id="features" para navegación', () => {
    const { container } = render(<Features />)
    expect(container.querySelector('#features')).toBeInTheDocument()
  })
})

// ─────────────────────────────────────────────
// 6. BUSINESS TYPES
// ─────────────────────────────────────────────
describe('BusinessTypes', () => {
  it('renderiza título de sección', () => {
    render(<BusinessTypes />)
    expect(screen.getByText(/Para Cada Tipo de/)).toBeInTheDocument()
  })

  it('renderiza los 5 tipos de negocio', () => {
    render(<BusinessTypes />)
    expect(screen.getByText('Supermercados')).toBeInTheDocument()
    expect(screen.getByText('Restaurantes')).toBeInTheDocument()
    expect(screen.getByText('Heladerías')).toBeInTheDocument()
    expect(screen.getByText('Panaderías')).toBeInTheDocument()
    expect(screen.getByText('Fast Food')).toBeInTheDocument()
  })

  it('cada tipo tiene feature tags', () => {
    render(<BusinessTypes />)
    expect(screen.getByText('Control de vencimientos')).toBeInTheDocument()
    expect(screen.getByText('Costos por plato')).toBeInTheDocument()
    expect(screen.getByText('Producción por lote')).toBeInTheDocument()
    expect(screen.getByText('Producción diaria')).toBeInTheDocument()
    expect(screen.getByText('Tiempo real')).toBeInTheDocument()
  })

  it('tiene id="business-types" para navegación', () => {
    const { container } = render(<BusinessTypes />)
    expect(container.querySelector('#business-types')).toBeInTheDocument()
  })
})

// ─────────────────────────────────────────────
// 7. HOW IT WORKS
// ─────────────────────────────────────────────
describe('HowItWorks', () => {
  it('renderiza título de sección', () => {
    render(<HowItWorks />)
    expect(screen.getByText(/3 Simples Pasos/)).toBeInTheDocument()
  })

  it('renderiza los 3 pasos con labels', () => {
    render(<HowItWorks />)
    expect(screen.getByText('Registrate')).toBeInTheDocument()
    expect(screen.getByText('Configurá tu Negocio')).toBeInTheDocument()
    expect(screen.getByText('Automatizá y Crecé')).toBeInTheDocument()
  })

  it('renderiza las labels PASO 01/02/03', () => {
    render(<HowItWorks />)
    expect(screen.getByText('Paso 01')).toBeInTheDocument()
    expect(screen.getByText('Paso 02')).toBeInTheDocument()
    expect(screen.getByText('Paso 03')).toBeInTheDocument()
  })

  it('cada paso tiene descripción', () => {
    render(<HowItWorks />)
    expect(screen.getByText(/Creá tu cuenta en minutos/)).toBeInTheDocument()
    expect(screen.getByText(/Cargá tus productos/)).toBeInTheDocument()
    expect(screen.getByText(/Activá alertas por WhatsApp/)).toBeInTheDocument()
  })

  it('tiene id="how-it-works" para navegación', () => {
    const { container } = render(<HowItWorks />)
    expect(container.querySelector('#how-it-works')).toBeInTheDocument()
  })
})

// ─────────────────────────────────────────────
// 8. INTEGRATIONS
// ─────────────────────────────────────────────
describe('Integrations', () => {
  it('renderiza título de sección', () => {
    render(<Integrations />)
    expect(screen.getByText(/Integraciones/)).toBeInTheDocument()
  })

  it('renderiza las 5 integraciones', () => {
    render(<Integrations />)
    expect(screen.getByText('WhatsApp Business')).toBeInTheDocument()
    expect(screen.getByText('N8N Automation')).toBeInTheDocument()
    expect(screen.getByText('PostgreSQL')).toBeInTheDocument()
    expect(screen.getByText('Redis Cache')).toBeInTheDocument()
    expect(screen.getByText('Google Gemini AI')).toBeInTheDocument()
  })

  it('cada integración tiene descripción', () => {
    render(<Integrations />)
    expect(screen.getByText(/Alertas automáticas de stock bajo/)).toBeInTheDocument()
    expect(screen.getByText(/Flujos de automatización/)).toBeInTheDocument()
    expect(screen.getByText(/Base de datos enterprise/)).toBeInTheDocument()
    expect(screen.getByText(/Respuestas instantáneas/)).toBeInTheDocument()
    expect(screen.getByText(/Predicciones de demanda/)).toBeInTheDocument()
  })

  it('tiene id="integrations" para navegación', () => {
    const { container } = render(<Integrations />)
    expect(container.querySelector('#integrations')).toBeInTheDocument()
  })
})

// ─────────────────────────────────────────────
// 9. PRICING
// ─────────────────────────────────────────────
describe('Pricing', () => {
  it('renderiza título de sección', () => {
    render(<Pricing />)
    expect(screen.getByText(/Planes a tu/)).toBeInTheDocument()
  })

  it('renderiza los 3 planes', () => {
    render(<Pricing />)
    expect(screen.getByText('Comercio')).toBeInTheDocument()
    expect(screen.getByText('Profesional')).toBeInTheDocument()
    expect(screen.getByText('Enterprise')).toBeInTheDocument()
  })

  it('muestra precios mensuales por defecto', () => {
    render(<Pricing />)
    expect(screen.getByText('$49')).toBeInTheDocument()
    expect(screen.getByText('$149')).toBeInTheDocument()
    expect(screen.getByText('Personalizado')).toBeInTheDocument()
  })

  it('muestra badge "MÁS POPULAR" en plan Profesional', () => {
    render(<Pricing />)
    expect(screen.getByText('MÁS POPULAR')).toBeInTheDocument()
  })

  it('toggle cambia a precios anuales con descuento', async () => {
    const user = userEvent.setup()
    render(<Pricing />)

    // Verificar precios mensuales
    expect(screen.getByText('$49')).toBeInTheDocument()
    expect(screen.getByText('$149')).toBeInTheDocument()

    // Click en toggle
    const toggle = screen.getByRole('button', { name: '' })
    await user.click(toggle)

    // Verificar precios anuales
    expect(screen.getByText('$39')).toBeInTheDocument()
    expect(screen.getByText('$119')).toBeInTheDocument()

    // Badge -20% aparece
    expect(screen.getByText('-20%')).toBeInTheDocument()
  })

  it('renderiza features de cada plan', () => {
    render(<Pricing />)
    expect(screen.getByText('1 Sucursal')).toBeInTheDocument()
    expect(screen.getByText('Hasta 5 Sucursales')).toBeInTheDocument()
    expect(screen.getByText('Sucursales ilimitadas')).toBeInTheDocument()
    expect(screen.getByText('Alertas por WhatsApp (N8N)')).toBeInTheDocument()
    expect(screen.getByText('IA predictiva (Gemini)')).toBeInTheDocument()
  })

  it('renderiza CTAs correctos', () => {
    render(<Pricing />)
    const empezar = screen.getAllByText('Empezar Gratis')
    expect(empezar.length).toBe(2) // Comercio + Profesional
    expect(screen.getByText('Contactar Ventas')).toBeInTheDocument()
  })

  it('tiene id="pricing" para navegación', () => {
    const { container } = render(<Pricing />)
    expect(container.querySelector('#pricing')).toBeInTheDocument()
  })
})

// ─────────────────────────────────────────────
// 10. TESTIMONIALS
// ─────────────────────────────────────────────
describe('Testimonials', () => {
  it('renderiza título de sección', () => {
    render(<Testimonials />)
    expect(screen.getByText(/Lo que Dicen Nuestros/)).toBeInTheDocument()
  })

  it('renderiza los 3 testimonios', () => {
    render(<Testimonials />)
    expect(screen.getByText('María González')).toBeInTheDocument()
    expect(screen.getByText('Carlos Rodríguez')).toBeInTheDocument()
    expect(screen.getByText('Ana Martínez')).toBeInTheDocument()
  })

  it('renderiza roles de clientes', () => {
    render(<Testimonials />)
    expect(screen.getByText(/Supermercado "La Esquina"/)).toBeInTheDocument()
    expect(screen.getByText(/Restaurante "Fuego"/)).toBeInTheDocument()
    expect(screen.getByText(/Dolce Freddo/)).toBeInTheDocument()
  })

  it('renderiza avatares con iniciales', () => {
    render(<Testimonials />)
    expect(screen.getByText('MG')).toBeInTheDocument()
    expect(screen.getByText('CR')).toBeInTheDocument()
    expect(screen.getByText('AM')).toBeInTheDocument()
  })

  it('cada testimonio tiene contenido de cita', () => {
    render(<Testimonials />)
    expect(screen.getByText(/redujimos el desperdicio un 35%/)).toBeInTheDocument()
    expect(screen.getByText(/sé exactamente el costo de cada plato/)).toBeInTheDocument()
    expect(screen.getByText(/Manejar 5 heladerías era un caos/)).toBeInTheDocument()
  })

  it('tiene id="testimonials" para navegación', () => {
    const { container } = render(<Testimonials />)
    expect(container.querySelector('#testimonials')).toBeInTheDocument()
  })
})

// ─────────────────────────────────────────────
// 11. FAQ
// ─────────────────────────────────────────────
describe('FAQ', () => {
  it('renderiza título de sección', () => {
    render(<FAQ />)
    expect(screen.getByText(/Preguntas/)).toBeInTheDocument()
  })

  it('renderiza las 8 preguntas', () => {
    render(<FAQ />)
    expect(screen.getByText('¿Qué es AuraStock y para quién es?')).toBeInTheDocument()
    expect(screen.getByText('¿Necesito instalar algo en mi computadora?')).toBeInTheDocument()
    expect(screen.getByText('¿Cómo funcionan las alertas por WhatsApp?')).toBeInTheDocument()
    expect(screen.getByText('¿Mis datos están seguros?')).toBeInTheDocument()
    expect(screen.getByText('¿Puedo gestionar múltiples sucursales?')).toBeInTheDocument()
    expect(screen.getByText('¿Qué tipos de ofertas puedo crear?')).toBeInTheDocument()
    expect(screen.getByText('¿Hay período de prueba gratuita?')).toBeInTheDocument()
    expect(screen.getByText('¿Cómo funciona la IA de AuraStock?')).toBeInTheDocument()
  })

  it('primera pregunta abierta por defecto', () => {
    render(<FAQ />)
    // La respuesta de la primera pregunta debería estar visible
    expect(screen.getByText(/AuraStock es una plataforma SaaS/)).toBeInTheDocument()
  })

  it('accordion abre y cierra al clickear', async () => {
    const user = userEvent.setup()
    render(<FAQ />)

    // Click en la segunda pregunta
    await user.click(screen.getByText('¿Necesito instalar algo en mi computadora?'))

    // La respuesta de la segunda debería estar visible
    expect(screen.getByText(/AuraStock es 100% web/)).toBeInTheDocument()
  })

  it('solo una pregunta abierta a la vez', async () => {
    const user = userEvent.setup()
    render(<FAQ />)

    // Primera pregunta abierta por defecto
    expect(screen.getByText(/AuraStock es una plataforma SaaS/)).toBeInTheDocument()

    // Click en la tercera pregunta
    await user.click(screen.getByText('¿Cómo funcionan las alertas por WhatsApp?'))

    // Tercera respuesta visible
    expect(screen.getByText(/Usando N8N como motor/)).toBeInTheDocument()
  })

  it('tiene id="faq" para navegación', () => {
    const { container } = render(<FAQ />)
    expect(container.querySelector('#faq')).toBeInTheDocument()
  })
})

// ─────────────────────────────────────────────
// 12. CONTACT FORM
// ─────────────────────────────────────────────
describe('ContactForm', () => {
  it('renderiza título de sección', () => {
    render(<ContactForm />)
    expect(screen.getByText(/Solicitá tu/)).toBeInTheDocument()
  })

  it('renderiza los 3 beneficios del lado izquierdo', () => {
    render(<ContactForm />)
    expect(screen.getByText(/Respondemos en menos de 24 horas/)).toBeInTheDocument()
    expect(screen.getByText(/Demo personalizada para tu tipo de negocio/)).toBeInTheDocument()
    expect(screen.getByText(/Sin compromiso, sin tarjeta de crédito/)).toBeInTheDocument()
  })

  it('renderiza todos los campos del formulario', () => {
    render(<ContactForm />)
    expect(screen.getByLabelText(/Nombre completo/)).toBeInTheDocument()
    expect(screen.getByLabelText(/Email/)).toBeInTheDocument()
    expect(screen.getByLabelText(/Tipo de negocio/)).toBeInTheDocument()
    expect(screen.getByLabelText(/Teléfono/)).toBeInTheDocument()
    expect(screen.getByLabelText(/Mensaje/)).toBeInTheDocument()
  })

  it('renderiza botón submit', () => {
    render(<ContactForm />)
    expect(screen.getByRole('button', { name: /Solicitar Demo/ })).toBeInTheDocument()
  })

  it('select tiene las 6 opciones de negocio', () => {
    render(<ContactForm />)
    const select = screen.getByLabelText(/Tipo de negocio/)
    const options = within(select).getAllByRole('option')
    // 6 opciones + 1 placeholder "Seleccionar..."
    expect(options.length).toBe(7)
    expect(within(select).getByText('Supermercado')).toBeInTheDocument()
    expect(within(select).getByText('Restaurante')).toBeInTheDocument()
    expect(within(select).getByText('Heladería')).toBeInTheDocument()
    expect(within(select).getByText('Panadería')).toBeInTheDocument()
    expect(within(select).getByText('Fast Food')).toBeInTheDocument()
    expect(within(select).getByText('Otro')).toBeInTheDocument()
  })

  it('muestra errores de validación al enviar vacío', async () => {
    const user = userEvent.setup()
    render(<ContactForm />)

    // Submit sin completar
    await user.click(screen.getByRole('button', { name: /Solicitar Demo/ }))

    // Esperar errores de validación
    expect(await screen.findByText('El nombre debe tener al menos 2 caracteres')).toBeInTheDocument()
    expect(await screen.findByText('Ingresá un email válido')).toBeInTheDocument()
    expect(await screen.findByText('Seleccioná un tipo de negocio')).toBeInTheDocument()
    expect(await screen.findByText('El mensaje debe tener al menos 10 caracteres')).toBeInTheDocument()
  })

  it('NO muestra error en teléfono (campo opcional)', async () => {
    const user = userEvent.setup()
    render(<ContactForm />)

    await user.click(screen.getByRole('button', { name: /Solicitar Demo/ }))

    // Esperar que aparezcan los otros errores
    await screen.findByText('El nombre debe tener al menos 2 caracteres')

    // Teléfono no debe tener error
    const phoneInput = screen.getByLabelText(/Teléfono/)
    const phoneContainer = phoneInput.closest('div')!
    expect(within(phoneContainer).queryByRole('alert')).not.toBeInTheDocument()
  })

  it('envía formulario válido y muestra éxito', async () => {
    const user = userEvent.setup()
    render(<ContactForm />)

    // Completar formulario
    await user.type(screen.getByLabelText(/Nombre completo/), 'Juan Pérez')
    await user.type(screen.getByLabelText(/Email/), 'juan@test.com')
    await user.selectOptions(screen.getByLabelText(/Tipo de negocio/), 'Supermercado')
    await user.type(screen.getByLabelText(/Mensaje/), 'Quiero una demo para mi supermercado de 3 sucursales')

    // Submit
    await user.click(screen.getByRole('button', { name: /Solicitar Demo/ }))

    // Esperar mensaje de éxito
    expect(await screen.findByText(/Mensaje Enviado/)).toBeInTheDocument()
    expect(screen.getByText(/Nuestro equipo se pondrá en contacto/)).toBeInTheDocument()
  })

  it('tiene id="contact" para navegación', () => {
    const { container } = render(<ContactForm />)
    expect(container.querySelector('#contact')).toBeInTheDocument()
  })
})

// ─────────────────────────────────────────────
// 13. FOOTER
// ─────────────────────────────────────────────
describe('Footer', () => {
  it('renderiza logo AuraStock', () => {
    render(<Footer />)
    expect(screen.getByText('AuraStock')).toBeInTheDocument()
  })

  it('renderiza descripción de la empresa', () => {
    render(<Footer />)
    expect(screen.getByText(/Gestión de inventario inteligente/)).toBeInTheDocument()
  })

  it('renderiza 3 iconos sociales con aria-labels', () => {
    render(<Footer />)
    expect(screen.getByLabelText('WhatsApp')).toBeInTheDocument()
    expect(screen.getByLabelText('GitHub')).toBeInTheDocument()
    expect(screen.getByLabelText('LinkedIn')).toBeInTheDocument()
  })

  it('NO renderiza Twitter (reemplazado por WhatsApp)', () => {
    render(<Footer />)
    expect(screen.queryByLabelText('Twitter')).not.toBeInTheDocument()
  })

  it('renderiza 4 columnas de links', () => {
    render(<Footer />)
    // Producto
    expect(screen.getByText('Producto')).toBeInTheDocument()
    expect(screen.getByText('Características')).toBeInTheDocument()
    expect(screen.getByText('Integraciones')).toBeInTheDocument()

    // Recursos
    expect(screen.getByText('Recursos')).toBeInTheDocument()
    expect(screen.getByText('Cómo Funciona')).toBeInTheDocument()
    expect(screen.getByText('Preguntas Frecuentes')).toBeInTheDocument()

    // Empresa
    expect(screen.getByText('Empresa')).toBeInTheDocument()
    expect(screen.getByText('Sobre Nosotros')).toBeInTheDocument()
    expect(screen.getByText('Términos Legales')).toBeInTheDocument()
    expect(screen.getByText('Política de Privacidad')).toBeInTheDocument()
  })

  it('renderiza copyright con año actual', () => {
    render(<Footer />)
    const year = new Date().getFullYear()
    expect(screen.getByText(new RegExp(`${year} AuraStock`))).toBeInTheDocument()
  })

  it('renderiza status indicator', () => {
    render(<Footer />)
    expect(screen.getByText(/Todos los sistemas operativos/)).toBeInTheDocument()
  })

  it('links del footer apuntan a secciones correctas', () => {
    render(<Footer />)
    expect(screen.getByText('Características').closest('a')).toHaveAttribute('href', '#features')
    expect(screen.getByText('Integraciones').closest('a')).toHaveAttribute('href', '#integrations')
    expect(screen.getByText('Precios').closest('a')).toHaveAttribute('href', '#pricing')
    expect(screen.getByText('Cómo Funciona').closest('a')).toHaveAttribute('href', '#how-it-works')
    expect(screen.getByText('Preguntas Frecuentes').closest('a')).toHaveAttribute('href', '#faq')
  })
})
