'use client'

import { motion } from 'framer-motion'
import { Users, Download, Star, Clock } from 'lucide-react'

export default function StatsSection() {
  const stats = [
    {
      icon: Users,
      number: '500+',
      label: 'Empresas que confían en QX',
      color: 'text-primary-600'
    },
    {
      icon: Download,
      number: '10K+',
      label: 'Plantillas descargadas',
      color: 'text-secondary-600'
    },
    {
      icon: Star,
      number: '4.9/5',
      label: 'Calificación promedio',
      color: 'text-yellow-600'
    },
    {
      icon: Clock,
      number: '24/7',
      label: 'Soporte disponible',
      color: 'text-green-600'
    }
  ]

  return (
    <section className="py-16 bg-gradient-to-r from-primary-500 to-primary-600">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl font-bold text-white mb-4">
            Números que Hablan
          </h2>
          <p className="text-xl text-blue-100 max-w-3xl mx-auto">
            Más de 500 empresas ya optimizaron sus procesos con nuestras plantillas QX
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
              <div className="w-16 h-16 bg-white bg-opacity-20 rounded-full flex items-center justify-center mx-auto mb-4">
                <stat.icon className="h-8 w-8 text-white" />
              </div>
              <div className={`text-4xl font-bold mb-2 ${stat.color}`}>
                {stat.number}
              </div>
              <div className="text-blue-100 text-sm">
                {stat.label}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
