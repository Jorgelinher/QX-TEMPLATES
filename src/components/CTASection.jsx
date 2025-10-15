'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { ArrowRight, CheckCircle, Star, Zap } from 'lucide-react'

export default function CTASection() {
  const benefits = [
    'Ahorra 10+ horas semanales',
    'Reportes profesionales automáticos',
    'Soporte técnico incluido',
    'Actualizaciones gratuitas de por vida'
  ]

  return (
    <section className="py-16 bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.1'%3E%3Ccircle cx='30' cy='30' r='2'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }} />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center bg-secondary-500 bg-opacity-20 backdrop-blur-sm rounded-full px-4 py-2 mb-6"
          >
            <Zap className="h-4 w-4 text-secondary-400 mr-2" />
            <span className="text-sm font-medium text-secondary-400">Oferta limitada</span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-3xl md:text-5xl font-bold text-white mb-6"
          >
            ¿Listo para transformar tu negocio?
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="text-xl text-gray-300 mb-8 max-w-3xl mx-auto"
          >
            Únete a más de 500 empresas que ya optimizaron sus procesos con nuestras plantillas inteligentes.
          </motion.p>

          {/* Benefits */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-12 max-w-2xl mx-auto"
          >
            {benefits.map((benefit, index) => (
              <div key={index} className="flex items-center text-left">
                <CheckCircle className="h-5 w-5 text-secondary-400 mr-3 flex-shrink-0" />
                <span className="text-gray-300">{benefit}</span>
              </div>
            ))}
          </motion.div>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12"
          >
            <Link href="/templates" className="btn-secondary inline-flex items-center">
              Ver Todas las Plantillas
              <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
            <Link href="/contact" className="btn-outline border-white text-white hover:bg-white hover:text-gray-900">
              Hablar con un Experto
            </Link>
          </motion.div>

          {/* Trust Indicators */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="flex flex-col md:flex-row items-center justify-center space-y-4 md:space-y-0 md:space-x-8 text-gray-400"
          >
            <div className="flex items-center">
              <Star className="h-4 w-4 text-yellow-400 fill-current mr-2" />
              <span className="text-sm">4.9/5 calificación promedio</span>
            </div>
            <div className="hidden md:block w-px h-4 bg-gray-600"></div>
            <div className="text-sm">
              <span className="font-semibold text-white">500+</span> empresas confían en nosotros
            </div>
            <div className="hidden md:block w-px h-4 bg-gray-600"></div>
            <div className="text-sm">
              Soporte <span className="font-semibold text-white">24/7</span> incluido
            </div>
          </motion.div>
        </div>
      </div>

      {/* Floating Elements */}
      <motion.div
        animate={{ y: [0, -20, 0] }}
        transition={{ duration: 3, repeat: Infinity }}
        className="absolute top-10 left-10 text-secondary-400 opacity-20"
      >
        <Star className="h-8 w-8" />
      </motion.div>

      <motion.div
        animate={{ y: [0, 20, 0] }}
        transition={{ duration: 3, repeat: Infinity, delay: 1.5 }}
        className="absolute bottom-10 right-10 text-primary-400 opacity-20"
      >
        <CheckCircle className="h-8 w-8" />
      </motion.div>
    </section>
  )
}
