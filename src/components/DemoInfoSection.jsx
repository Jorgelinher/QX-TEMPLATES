'use client'

import { motion } from 'framer-motion'
import { Download, CheckCircle, Clock, Star } from 'lucide-react'

export default function DemoInfoSection() {
  const demoFeatures = [
    {
      icon: Download,
      title: 'Descarga Inmediata',
      description: 'Acceso instantáneo a la versión demo'
    },
    {
      icon: Clock,
      title: 'Sin Límite de Tiempo',
      description: 'Usa la demo todo el tiempo que necesites'
    },
    {
      icon: CheckCircle,
      title: 'Funcionalidad Completa',
      description: 'Todas las características principales incluidas'
    },
    {
      icon: Star,
      title: 'Soporte Incluido',
      description: 'Ayuda para implementar la plantilla'
    }
  ]

  return (
    <section className="py-16 bg-gradient-to-br from-secondary-50 to-secondary-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl font-bold text-gray-900 mb-4">
            Prueba Antes de Comprar
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Descarga la versión demo gratuita de nuestras plantillas y comprueba 
            por ti mismo la calidad y funcionalidad antes de tomar la decisión.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {demoFeatures.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="text-center"
            >
              <div className="w-16 h-16 bg-secondary-500 rounded-full flex items-center justify-center mx-auto mb-4">
                <feature.icon className="h-8 w-8 text-white" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                {feature.title}
              </h3>
              <p className="text-gray-600 text-sm">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-12 text-center"
        >
          <div className="bg-white rounded-2xl p-8 shadow-lg max-w-2xl mx-auto">
            <h3 className="text-2xl font-bold text-gray-900 mb-4">
              ¿Listo para Probar?
            </h3>
            <p className="text-gray-600 mb-6">
              Descarga la demo de "QX Ventas Inteligentes" y descubre cómo 
              puede transformar tu control de ventas en solo 5 minutos.
            </p>
            <button className="btn-secondary">
              <Download className="h-4 w-4 mr-2" />
              Descargar Demo Gratis
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
