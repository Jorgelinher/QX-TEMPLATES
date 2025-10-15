'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { Play, ArrowRight, CheckCircle, Star } from 'lucide-react'

export default function HeroSection() {
  const features = [
    'Plantillas profesionales',
    'Fácil de usar',
    'Soporte 24/7',
    'Actualizaciones gratuitas'
  ]

  const stats = [
    { number: '500+', label: 'Empresas confían en nosotros' },
    { number: '10K+', label: 'Plantillas descargadas' },
    { number: '4.9/5', label: 'Calificación promedio' },
    { number: '24/7', label: 'Soporte disponible' }
  ]

  return (
    <section className="relative bg-gradient-to-br from-primary-500 via-primary-600 to-primary-700 overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 bg-black opacity-10">
        <div className="absolute inset-0" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.1'%3E%3Ccircle cx='30' cy='30' r='2'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }} />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left Column - Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="text-white"
          >
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="inline-flex items-center bg-white bg-opacity-20 backdrop-blur-sm rounded-full px-4 py-2 mb-6"
            >
              <Star className="h-4 w-4 text-secondary-400 mr-2" />
              <span className="text-sm font-medium">#1 en plantillas empresariales</span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="text-4xl md:text-6xl font-bold mb-6 leading-tight"
            >
              Optimiza tu negocio con{' '}
              <span className="text-secondary-400">plantillas inteligentes</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="text-xl text-blue-100 mb-8 max-w-2xl"
            >
              Plantillas profesionales en Excel, Power BI y Google Sheets. 
              Aumenta tu productividad y toma decisiones basadas en datos.
            </motion.p>

            {/* Features List */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.5 }}
              className="grid grid-cols-2 gap-4 mb-8"
            >
              {features.map((feature, index) => (
                <div key={index} className="flex items-center">
                  <CheckCircle className="h-5 w-5 text-secondary-400 mr-3 flex-shrink-0" />
                  <span className="text-blue-100">{feature}</span>
                </div>
              ))}
            </motion.div>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.6 }}
              className="flex flex-col sm:flex-row gap-4"
            >
              <Link href="/templates" className="btn-secondary inline-flex items-center justify-center">
                Ver Plantillas
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
              <button className="btn-outline border-white text-white hover:bg-white hover:text-primary-600 inline-flex items-center justify-center">
                <Play className="mr-2 h-4 w-4" />
                Ver Demo
              </button>
            </motion.div>
          </motion.div>

          {/* Right Column - Visual */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative"
          >
            {/* Main Visual */}
            <div className="relative bg-white rounded-2xl shadow-2xl p-8 transform rotate-3 hover:rotate-0 transition-transform duration-500">
              <div className="space-y-4">
                {/* Mock Dashboard */}
                <div className="bg-gray-50 rounded-lg p-4">
                  <div className="flex items-center justify-between mb-3">
                    <h3 className="font-semibold text-gray-800">Dashboard Ventas</h3>
                    <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="bg-primary-500 text-white p-3 rounded">
                      <div className="text-2xl font-bold">$45,230</div>
                      <div className="text-sm opacity-90">Ventas del mes</div>
                    </div>
                    <div className="bg-secondary-500 text-white p-3 rounded">
                      <div className="text-2xl font-bold">+12.5%</div>
                      <div className="text-sm opacity-90">Crecimiento</div>
                    </div>
                  </div>
                </div>

                {/* Mock Chart */}
                <div className="bg-gray-50 rounded-lg p-4">
                  <div className="h-20 bg-gradient-to-r from-primary-400 to-secondary-400 rounded flex items-end">
                    <div className="flex space-x-1 w-full p-2">
                      {[40, 60, 45, 80, 70, 90, 85].map((height, index) => (
                        <div
                          key={index}
                          className="bg-white bg-opacity-30 rounded-sm flex-1"
                          style={{ height: `${height}%` }}
                        />
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Floating Elements */}
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="absolute -top-4 -right-4 bg-secondary-500 text-white p-3 rounded-full shadow-lg"
            >
              <Star className="h-6 w-6" />
            </motion.div>

            <motion.div
              animate={{ y: [0, 10, 0] }}
              transition={{ duration: 2, repeat: Infinity, delay: 1 }}
              className="absolute -bottom-4 -left-4 bg-primary-500 text-white p-3 rounded-full shadow-lg"
            >
              <CheckCircle className="h-6 w-6" />
            </motion.div>
          </motion.div>
        </div>

        {/* Stats Section */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-8"
        >
          {stats.map((stat, index) => (
            <div key={index} className="text-center">
              <div className="text-3xl md:text-4xl font-bold text-white mb-2">
                {stat.number}
              </div>
              <div className="text-blue-200 text-sm">
                {stat.label}
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
