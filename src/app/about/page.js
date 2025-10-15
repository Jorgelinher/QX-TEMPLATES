import { motion } from 'framer-motion'
import { CheckCircle, Users, Award, Target, Lightbulb, Shield } from 'lucide-react'
import Image from 'next/image'

export const metadata = {
  title: 'Nosotros - QX Plantillas Inteligentes',
  description: 'Conoce la historia de QX Plantillas Inteligentes. Nuestra misión es optimizar los procesos empresariales con herramientas profesionales.',
}

export default function AboutPage() {
  const values = [
    {
      icon: Target,
      title: 'Enfoque en Resultados',
      description: 'Cada plantilla está diseñada para generar resultados medibles y tangibles en tu negocio.'
    },
    {
      icon: Lightbulb,
      title: 'Innovación Constante',
      description: 'Nos mantenemos a la vanguardia de las mejores prácticas empresariales y tecnológicas.'
    },
    {
      icon: Shield,
      title: 'Calidad Garantizada',
      description: 'Todas nuestras plantillas pasan por rigurosos controles de calidad y testing.'
    },
    {
      icon: Users,
      title: 'Soporte Personalizado',
      description: 'Nuestro equipo de expertos está disponible para ayudarte a implementar las soluciones.'
    }
  ]

  const team = [
    {
      name: 'María González',
      role: 'CEO & Fundadora',
      image: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=300&h=300&fit=crop&crop=face',
      description: 'Más de 10 años de experiencia en consultoría empresarial y desarrollo de soluciones tecnológicas.'
    },
    {
      name: 'Carlos Mendoza',
      role: 'CTO',
      image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=300&h=300&fit=crop&crop=face',
      description: 'Especialista en Business Intelligence y desarrollo de dashboards empresariales.'
    },
    {
      name: 'Ana Rodríguez',
      role: 'Directora de Producto',
      image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=300&h=300&fit=crop&crop=face',
      description: 'Experta en UX/UI y diseño de soluciones que realmente funcionan para los usuarios.'
    }
  ]

  const stats = [
    { number: '500+', label: 'Empresas atendidas' },
    { number: '10K+', label: 'Plantillas descargadas' },
    { number: '4.9/5', label: 'Satisfacción del cliente' },
    { number: '3 años', label: 'De experiencia' }
  ]

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary-500 via-primary-600 to-primary-700 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-4xl md:text-5xl font-bold text-white mb-6"
          >
            Acerca de QX Plantillas
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-xl text-blue-100 max-w-3xl mx-auto"
          >
            Simplificamos la gestión empresarial con plantillas inteligentes que transforman 
            datos en decisiones estratégicas.
          </motion.p>
        </div>
      </section>

      {/* Our Story */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-3xl font-bold text-gray-900 mb-6">Nuestra Historia</h2>
              <div className="space-y-4 text-gray-600">
                <p>
                  QX Plantillas nació en 2021 de la necesidad de democratizar el acceso a 
                  herramientas empresariales profesionales. Como consultores, veíamos que 
                  muchas empresas no podían acceder a soluciones costosas pero necesitaban 
                  herramientas que realmente funcionaran.
                </p>
                <p>
                  Decidimos crear plantillas que combinaran la simplicidad de uso con la 
                  potencia de análisis empresarial. Cada plantilla está diseñada por expertos 
                  y probada en empresas reales antes de llegar a ti.
                </p>
                <p>
                  Hoy, más de 500 empresas confían en nuestras soluciones para optimizar 
                  sus procesos y tomar mejores decisiones basadas en datos.
                </p>
              </div>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="relative"
            >
              <div className="aspect-video bg-gradient-to-br from-primary-100 to-primary-200 rounded-2xl flex items-center justify-center">
                <div className="text-center">
                  <div className="text-6xl mb-4">📊</div>
                  <p className="text-primary-700 font-semibold">Transformando datos en decisiones</p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="card p-8"
            >
              <div className="text-center mb-6">
                <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Target className="h-8 w-8 text-primary-600" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-4">Nuestra Misión</h3>
              </div>
              <p className="text-gray-600 text-center">
                Democratizar el acceso a herramientas empresariales profesionales, 
                permitiendo que cualquier empresa, sin importar su tamaño, pueda 
                optimizar sus procesos y tomar decisiones basadas en datos.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="card p-8"
            >
              <div className="text-center mb-6">
                <div className="w-16 h-16 bg-secondary-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Lightbulb className="h-8 w-8 text-secondary-600" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-4">Nuestra Visión</h3>
              </div>
              <p className="text-gray-600 text-center">
                Ser la plataforma líder en Latinoamérica para plantillas empresariales, 
                reconocida por la calidad de nuestras soluciones y el impacto positivo 
                que generamos en nuestros clientes.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Nuestros Valores</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Los principios que guían todo lo que hacemos en QX Plantillas
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="text-center"
              >
                <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <value.icon className="h-8 w-8 text-primary-600" />
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">{value.title}</h3>
                <p className="text-gray-600 text-sm">{value.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Nuestro Equipo</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Expertos apasionados por crear soluciones que realmente funcionan
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {team.map((member, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="card p-6 text-center"
              >
                <div className="w-24 h-24 rounded-full overflow-hidden mx-auto mb-4">
                  <Image
                    src={member.image}
                    alt={member.name}
                    width={96}
                    height={96}
                    className="w-full h-full object-cover"
                  />
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-1">{member.name}</h3>
                <p className="text-primary-600 font-medium mb-3">{member.role}</p>
                <p className="text-gray-600 text-sm">{member.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-16 bg-gradient-to-r from-primary-500 to-primary-600">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl font-bold text-white mb-4">Nuestro Impacto</h2>
            <p className="text-xl text-blue-100 max-w-3xl mx-auto">
              Números que respaldan nuestro compromiso con la excelencia
            </p>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="text-center"
              >
                <div className="text-4xl md:text-5xl font-bold text-white mb-2">
                  {stat.number}
                </div>
                <div className="text-blue-100">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              ¿Listo para optimizar tu negocio?
            </h2>
            <p className="text-xl text-gray-600 mb-8">
              Descubre cómo nuestras plantillas pueden transformar tu forma de trabajar
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a href="/templates" className="btn-primary">
                Ver Plantillas
              </a>
              <a href="/contact" className="btn-outline">
                Contactar Equipo
              </a>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  )
}
