import React from 'react';
import { 
  Calendar, 
  Users, 
  MessageSquare, 
  FileText, 
  Star, 
  CreditCard, 
  Bell, 
  Settings, 
  Shield, 
  BarChart3,
  Clock,
  Link,
  CheckCircle,
  ArrowRight,
  Menu,
  X,
  Play,
  Quote,
  TrendingUp,
  Zap,
  Heart,
  Award,
  Phone,
  Mail,
  MapPin
} from 'lucide-react';
import logoImage from './WhatsApp_Image_2025-08-15_at_13.59.22__1_-removebg-preview.png';

function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false);

  const features = [
    {
      icon: BarChart3,
      title: "Dashboard",
      description: "Panel principal con métricas clave, citas próximas y accesos rápidos a funciones importantes.",
      color: "#8CA48F"
    },
    {
      icon: Users,
      title: "Perfil Profesional",
      description: "Información del terapeuta, especialidades, experiencia, foto y datos de contacto.",
      color: "#D58E6E"
    },
    {
      icon: Shield,
      title: "Verificación",
      description: "Proceso para validar credenciales y certificaciones profesionales.",
      color: "#C9A2A6"
    },
    {
      icon: CreditCard,
      title: "Planes y Suscripción",
      description: "Gestión de planes de uso de la plataforma y opciones de pago.",
      color: "#A2B2C2"
    },
    {
      icon: Clock,
      title: "Disponibilidad",
      description: "Configuración de horarios, días libres y franjas para citas.",
      color: "#8CA48F"
    },
    {
      icon: Calendar,
      title: "Reservas",
      description: "Listado y control de citas programadas, confirmaciones y cancelaciones.",
      color: "#D58E6E"
    },
    {
      icon: Users,
      title: "Clientes",
      description: "Base de datos de pacientes con historial y datos de contacto.",
      color: "#C9A2A6"
    },
    {
      icon: MessageSquare,
      title: "Chat",
      description: "Comunicación directa y segura con clientes.",
      color: "#A2B2C2"
    },
    {
      icon: FileText,
      title: "Documentos y Materiales",
      description: "Almacenamiento y envío de archivos, guías y recursos para los clientes.",
      color: "#8CA48F"
    },
    {
      icon: Star,
      title: "Reseñas",
      description: "Opiniones y valoraciones de clientes sobre los servicios del terapeuta.",
      color: "#D58E6E"
    },
    {
      icon: CreditCard,
      title: "Cobros",
      description: "Registro y gestión de pagos, facturas y transacciones.",
      color: "#C9A2A6"
    },
    {
      icon: Bell,
      title: "Notificaciones",
      description: "Alertas y recordatorios sobre citas, pagos y mensajes.",
      color: "#A2B2C2"
    },
    {
      icon: Link,
      title: "Integraciones",
      description: "Conexión con otras herramientas y plataformas externas.",
      color: "#8CA48F"
    }
  ];

  const benefits = [
    {
      title: "Gestión Completa",
      description: "Todo lo que necesitas para manejar tu práctica terapéutica en un solo lugar.",
      icon: CheckCircle
    },
    {
      title: "Comunicación Segura",
      description: "Chat integrado y sistema de notificaciones para mantener contacto con tus clientes.",
      icon: MessageSquare
    },
    {
      title: "Cobros Automatizados",
      description: "Sistema de pagos integrado para facilitar la facturación y cobros.",
      icon: CreditCard
    },
    {
      title: "Profesional Verificado",
      description: "Sistema de verificación que aumenta la confianza de tus clientes.",
      icon: Shield
    }
  ];

  const stats = [
    { number: "500+", label: "Terapeutas Activos" },
    { number: "10,000+", label: "Citas Gestionadas" },
    { number: "98%", label: "Satisfacción Cliente" },
    { number: "24/7", label: "Soporte Disponible" }
  ];

  const testimonials = [
    {
      name: "Dra. María González",
      role: "Psicóloga Clínica",
      content: "dhara ha transformado completamente mi práctica. Ahora puedo dedicar más tiempo a mis pacientes y menos a la administración.",
      rating: 5
    },
    {
      name: "Lic. Carlos Mendoza",
      role: "Terapeuta Familiar",
      content: "La facilidad de uso y las funciones integradas han hecho que mi trabajo sea mucho más eficiente. Mis clientes también lo aman.",
      rating: 5
    },
    {
      name: "Dra. Ana Rodríguez",
      role: "Psiquiatra",
      content: "El sistema de verificación profesional me ha ayudado a generar más confianza con nuevos pacientes. Excelente plataforma.",
      rating: 5
    }
  ];

  const pricingPlans = [
    {
      name: "Básico",
      price: "$29",
      period: "/mes",
      description: "Perfecto para terapeutas que están comenzando",
      features: [
        "Hasta 50 clientes",
        "Calendario básico",
        "Chat con clientes",
        "Soporte por email"
      ],
      color: "#A2B2C2",
      popular: false
    },
    {
      name: "Profesional",
      price: "$59",
      period: "/mes",
      description: "Ideal para práctica establecida",
      features: [
        "Clientes ilimitados",
        "Todas las funciones",
        "Integraciones avanzadas",
        "Soporte prioritario",
        "Reportes detallados"
      ],
      color: "#8CA48F",
      popular: true
    },
    {
      name: "Clínica",
      price: "$99",
      period: "/mes",
      description: "Para equipos y clínicas",
      features: [
        "Múltiples terapeutas",
        "Gestión de equipo",
        "API personalizada",
        "Soporte dedicado",
        "Capacitación incluida"
      ],
      color: "#D58E6E",
      popular: false
    }
  ];

  const howItWorks = [
    {
      step: "1",
      title: "Regístrate",
      description: "Crea tu cuenta y completa tu perfil profesional en minutos"
    },
    {
      step: "2",
      title: "Configura",
      description: "Establece tu disponibilidad, precios y preferencias"
    },
    {
      step: "3",
      title: "Conecta",
      description: "Invita a tus clientes y comienza a gestionar tu práctica"
    },
    {
      step: "4",
      title: "Crece",
      description: "Utiliza nuestras herramientas para hacer crecer tu negocio"
    }
  ];

  return (
    <div className="min-h-screen" style={{ backgroundColor: '#F3EEE9', color: '#2D3A4A' }}>
      {/* Header */}
      <header className="relative bg-white shadow-sm">
        <nav className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="flex h-16 items-center justify-between">
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <img src={logoImage} alt="dhara" className="h-10 w-auto" />
              </div>
            </div>
            
            <div className="hidden md:block">
              <div className="ml-10 flex items-baseline space-x-8">
                <a href="#features" className="hover:opacity-70 transition-opacity">Características</a>
                <a href="#how-it-works" className="hover:opacity-70 transition-opacity">Cómo Funciona</a>
                <a href="#pricing" className="hover:opacity-70 transition-opacity">Precios</a>
                <a href="#testimonials" className="hover:opacity-70 transition-opacity">Testimonios</a>
                <button 
                  className="px-6 py-2 rounded-lg text-white font-medium hover:opacity-90 transition-opacity"
                  style={{ backgroundColor: '#8CA48F' }}
                >
                  Comenzar Ahora
                </button>
              </div>
            </div>
            
            <div className="md:hidden">
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="p-2"
              >
                {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
              </button>
            </div>
          </div>
        </nav>

        {/* Mobile menu */}
        {mobileMenuOpen && (
          <div className="md:hidden absolute top-16 left-0 right-0 bg-white shadow-lg z-50">
            <div className="px-6 py-4 space-y-4">
              <a href="#features" className="block hover:opacity-70 transition-opacity">Características</a>
              <a href="#how-it-works" className="block hover:opacity-70 transition-opacity">Cómo Funciona</a>
              <a href="#pricing" className="block hover:opacity-70 transition-opacity">Precios</a>
              <a href="#testimonials" className="block hover:opacity-70 transition-opacity">Testimonios</a>
              <button 
                className="w-full px-6 py-2 rounded-lg text-white font-medium hover:opacity-90 transition-opacity"
                style={{ backgroundColor: '#8CA48F' }}
              >
                Comenzar Ahora
              </button>
            </div>
          </div>
        )}
      </header>

      {/* Hero Section */}
      <section className="relative px-6 py-24 sm:py-32 lg:px-8">
        <div className="mx-auto max-w-4xl text-center">
          <div className="mb-8">
            <span 
              className="inline-flex items-center px-4 py-2 rounded-full text-sm font-medium"
              style={{ backgroundColor: '#8CA48F', color: 'white' }}
            >
              <Zap size={16} className="mr-2" />
              Prueba gratuita por 30 días
            </span>
          </div>
          
          <h2 className="text-4xl font-bold tracking-tight sm:text-6xl mb-6">
            La plataforma completa para{' '}
            <span style={{ color: '#8CA48F' }}>terapeutas profesionales</span>
          </h2>
          <p className="text-lg leading-8 mb-10 opacity-80 max-w-2xl mx-auto">
            Gestiona todo tu negocio desde una sola herramienta. Desde citas y clientes hasta pagos y documentos, 
            dhara simplifica tu práctica terapéutica para que te concentres en lo que más importa: tus pacientes.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button 
              className="px-8 py-4 rounded-lg text-white font-medium text-lg hover:opacity-90 transition-opacity flex items-center justify-center gap-2"
              style={{ backgroundColor: '#8CA48F' }}
            >
              Prueba Gratis por 30 Días
              <ArrowRight size={20} />
            </button>
            <button 
              className="px-8 py-4 rounded-lg font-medium text-lg border-2 hover:opacity-70 transition-opacity flex items-center justify-center gap-2"
              style={{ borderColor: '#A2B2C2', color: '#2D3A4A' }}
            >
              <Play size={20} />
              Ver Demo
            </button>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 px-6 lg:px-8 bg-white">
        <div className="mx-auto max-w-7xl">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-3xl font-bold mb-2" style={{ color: '#8CA48F' }}>
                  {stat.number}
                </div>
                <div className="text-sm opacity-70">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section id="how-it-works" className="py-24 px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="text-center mb-16">
            <h3 className="text-3xl font-bold mb-4">Cómo funciona dhara</h3>
            <p className="text-lg opacity-80 max-w-2xl mx-auto">
              Comenzar es simple. En solo 4 pasos tendrás tu práctica completamente digitalizada.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {howItWorks.map((step, index) => (
              <div key={index} className="text-center">
                <div 
                  className="w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6 text-2xl font-bold text-white"
                  style={{ backgroundColor: '#8CA48F' }}
                >
                  {step.step}
                </div>
                <h4 className="text-xl font-semibold mb-3">{step.title}</h4>
                <p className="opacity-70 leading-relaxed">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-24 px-6 lg:px-8 bg-white">
        <div className="mx-auto max-w-7xl">
          <div className="text-center mb-16">
            <h3 className="text-3xl font-bold mb-4">Todo lo que necesitas para tu práctica</h3>
            <p className="text-lg opacity-80 max-w-2xl mx-auto">
              Una suite completa de herramientas diseñadas específicamente para terapeutas profesionales
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <div 
                  key={index} 
                  className="p-6 rounded-xl shadow-sm hover:shadow-md transition-all duration-300 hover:-translate-y-1"
                  style={{ backgroundColor: '#F3EEE9' }}
                >
                  <div 
                    className="w-12 h-12 rounded-lg flex items-center justify-center mb-4"
                    style={{ backgroundColor: `${feature.color}15` }}
                  >
                    <Icon size={24} style={{ color: feature.color }} />
                  </div>
                  <h4 className="text-xl font-semibold mb-3">{feature.title}</h4>
                  <p className="opacity-70 leading-relaxed">{feature.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section id="benefits" className="py-24 px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="text-center mb-16">
            <h3 className="text-3xl font-bold mb-4">¿Por qué elegir dhara?</h3>
            <p className="text-lg opacity-80 max-w-2xl mx-auto">
              Diseñado por terapeutas, para terapeutas. Entendemos tus necesidades.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {benefits.map((benefit, index) => {
              const Icon = benefit.icon;
              return (
                <div key={index} className="text-center">
                  <div 
                    className="w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4"
                    style={{ backgroundColor: '#8CA48F' }}
                  >
                    <Icon size={28} color="white" />
                  </div>
                  <h4 className="text-xl font-semibold mb-3">{benefit.title}</h4>
                  <p className="opacity-70 leading-relaxed">{benefit.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section id="testimonials" className="py-24 px-6 lg:px-8 bg-white">
        <div className="mx-auto max-w-7xl">
          <div className="text-center mb-16">
            <h3 className="text-3xl font-bold mb-4">Lo que dicen nuestros usuarios</h3>
            <p className="text-lg opacity-80 max-w-2xl mx-auto">
              Terapeutas de toda Latinoamérica confían en dhara para gestionar su práctica
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <div 
                key={index} 
                className="p-6 rounded-xl shadow-sm"
                style={{ backgroundColor: '#F3EEE9' }}
              >
                <div className="flex items-center mb-4">
                  <Quote size={24} style={{ color: '#8CA48F' }} className="mr-2" />
                  <div className="flex">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} size={16} fill="#8CA48F" color="#8CA48F" />
                    ))}
                  </div>
                </div>
                <p className="mb-4 leading-relaxed opacity-80">"{testimonial.content}"</p>
                <div>
                  <div className="font-semibold">{testimonial.name}</div>
                  <div className="text-sm opacity-60">{testimonial.role}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="py-24 px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="text-center mb-16">
            <h3 className="text-3xl font-bold mb-4">Planes que se adaptan a ti</h3>
            <p className="text-lg opacity-80 max-w-2xl mx-auto">
              Elige el plan perfecto para tu práctica. Todos incluyen 30 días de prueba gratuita.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {pricingPlans.map((plan, index) => (
              <div 
                key={index} 
                className={`p-8 rounded-xl shadow-sm bg-white relative ${plan.popular ? 'ring-2' : ''}`}
                style={plan.popular ? { ringColor: '#8CA48F' } : {}}
              >
                {plan.popular && (
                  <div 
                    className="absolute -top-4 left-1/2 transform -translate-x-1/2 px-4 py-1 rounded-full text-sm font-medium text-white"
                    style={{ backgroundColor: '#8CA48F' }}
                  >
                    Más Popular
                  </div>
                )}
                
                <div className="text-center mb-6">
                  <h4 className="text-2xl font-bold mb-2">{plan.name}</h4>
                  <div className="flex items-baseline justify-center mb-2">
                    <span className="text-4xl font-bold" style={{ color: plan.color }}>
                      {plan.price}
                    </span>
                    <span className="text-lg opacity-60">{plan.period}</span>
                  </div>
                  <p className="opacity-70">{plan.description}</p>
                </div>
                
                <ul className="space-y-3 mb-8">
                  {plan.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-center">
                      <CheckCircle size={16} style={{ color: plan.color }} className="mr-3 flex-shrink-0" />
                      <span className="text-sm">{feature}</span>
                    </li>
                  ))}
                </ul>
                
                <button 
                  className={`w-full py-3 rounded-lg font-medium transition-opacity hover:opacity-90 ${
                    plan.popular ? 'text-white' : 'border-2'
                  }`}
                  style={plan.popular 
                    ? { backgroundColor: plan.color } 
                    : { borderColor: plan.color, color: plan.color }
                  }
                >
                  Comenzar Prueba Gratuita
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 px-6 lg:px-8 bg-white">
        <div className="mx-auto max-w-4xl text-center">
          <div className="flex items-center justify-center mb-6">
            <Heart size={32} style={{ color: '#8CA48F' }} className="mr-3" />
            <TrendingUp size={32} style={{ color: '#D58E6E' }} className="mr-3" />
            <Award size={32} style={{ color: '#C9A2A6' }} />
          </div>
          
          <h3 className="text-3xl font-bold mb-6">
            Comienza a transformar tu práctica hoy
          </h3>
          <p className="text-lg opacity-80 mb-10 max-w-2xl mx-auto">
            Únete a cientos de terapeutas que ya confían en dhara para gestionar su negocio de manera profesional y eficiente.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <button 
              className="px-8 py-4 rounded-lg text-white font-medium text-lg hover:opacity-90 transition-opacity flex items-center gap-2"
              style={{ backgroundColor: '#8CA48F' }}
            >
              Comenzar Prueba Gratuita
              <ArrowRight size={20} />
            </button>
            <div className="text-sm opacity-60">
              No se requiere tarjeta de crédito • Configuración en 5 minutos
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-16 px-6 lg:px-8 border-t border-gray-200">
        <div className="mx-auto max-w-7xl">
          <div className="grid grid-cols-1 md:grid-cols-5 gap-8 mb-12">
            <div className="md:col-span-2">
              <h4 className="text-2xl font-bold mb-4" style={{ color: '#8CA48F' }}>dhara</h4>
              <p className="opacity-70 text-sm leading-relaxed mb-6">
                La plataforma completa para terapeutas profesionales que buscan optimizar su práctica 
                y brindar la mejor experiencia a sus pacientes.
              </p>
              <div className="flex space-x-4">
                <div className="flex items-center text-sm opacity-70">
                  <Phone size={16} className="mr-2" />
                  +1 (555) 123-4567
                </div>
              </div>
              <div className="flex items-center text-sm opacity-70 mt-2">
                <Mail size={16} className="mr-2" />
                hola@dhara.com
              </div>
            </div>
            
            <div>
              <h5 className="font-semibold mb-4">Producto</h5>
              <ul className="space-y-2 text-sm opacity-70">
                <li><a href="#" className="hover:opacity-100 transition-opacity">Características</a></li>
                <li><a href="#" className="hover:opacity-100 transition-opacity">Precios</a></li>
                <li><a href="#" className="hover:opacity-100 transition-opacity">Integraciones</a></li>
                <li><a href="#" className="hover:opacity-100 transition-opacity">Seguridad</a></li>
                <li><a href="#" className="hover:opacity-100 transition-opacity">API</a></li>
              </ul>
            </div>
            
            <div>
              <h5 className="font-semibold mb-4">Soporte</h5>
              <ul className="space-y-2 text-sm opacity-70">
                <li><a href="#" className="hover:opacity-100 transition-opacity">Centro de Ayuda</a></li>
                <li><a href="#" className="hover:opacity-100 transition-opacity">Documentación</a></li>
                <li><a href="#" className="hover:opacity-100 transition-opacity">Contacto</a></li>
                <li><a href="#" className="hover:opacity-100 transition-opacity">Estado del Sistema</a></li>
                <li><a href="#" className="hover:opacity-100 transition-opacity">Capacitación</a></li>
              </ul>
            </div>
            
            <div>
              <h5 className="font-semibold mb-4">Empresa</h5>
              <ul className="space-y-2 text-sm opacity-70">
                <li><a href="#" className="hover:opacity-100 transition-opacity">Acerca de</a></li>
                <li><a href="#" className="hover:opacity-100 transition-opacity">Blog</a></li>
                <li><a href="#" className="hover:opacity-100 transition-opacity">Carreras</a></li>
                <li><a href="#" className="hover:opacity-100 transition-opacity">Privacidad</a></li>
                <li><a href="#" className="hover:opacity-100 transition-opacity">Términos</a></li>
              </ul>
            </div>
          </div>
          
          <div className="pt-8 border-t border-gray-200 flex flex-col md:flex-row justify-between items-center">
            <div className="text-sm opacity-60 mb-4 md:mb-0">
              © 2024 dhara. Todos los derechos reservados.
            </div>
            <div className="flex items-center space-x-6 text-sm opacity-60">
              <span>Hecho con</span>
              <Heart size={16} style={{ color: '#8CA48F' }} />
              <span>para terapeutas</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;