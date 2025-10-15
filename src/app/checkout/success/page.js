'use client'

import { useEffect, useState } from 'react'
import { useSearchParams, useRouter } from 'next/navigation'
import { motion } from 'framer-motion'
import { CheckCircle, Download, Mail, ArrowRight, Home } from 'lucide-react'
import { useCart } from '@/context/CartContext'

export default function CheckoutSuccessPage() {
  const searchParams = useSearchParams()
  const router = useRouter()
  const { clearCart } = useCart()
  const [sessionData, setSessionData] = useState(null)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const sessionId = searchParams.get('session_id')
    
    if (sessionId) {
      // In a real app, you would fetch the session data from your backend
      // For now, we'll simulate the success
      setSessionData({
        id: sessionId,
        amount_total: 23998, // Example amount in cents
        customer_email: 'customer@example.com'
      })
      setIsLoading(false)
      
      // Clear the cart after successful purchase
      clearCart()
    } else {
      // No session ID, redirect to templates
      router.push('/templates')
    }
  }, [searchParams, clearCart, router])

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-500 mx-auto mb-4"></div>
          <p className="text-gray-600">Verificando tu pago...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center"
        >
          {/* Success Icon */}
          <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <CheckCircle className="h-12 w-12 text-green-600" />
          </div>

          {/* Success Message */}
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            ¡Pago Exitoso!
          </h1>
          <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
            Gracias por tu compra. Tu pago ha sido procesado correctamente y ya puedes 
            descargar tus plantillas.
          </p>

          {/* Order Details */}
          <div className="card p-6 mb-8 max-w-md mx-auto">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Detalles del Pedido</h2>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-gray-600">ID de Transacción:</span>
                <span className="font-medium">{sessionData?.id}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Email:</span>
                <span className="font-medium">{sessionData?.customer_email}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Total:</span>
                <span className="font-medium text-primary-600">
                  S/ {((sessionData?.amount_total || 0) / 100).toFixed(2)}
                </span>
              </div>
            </div>
          </div>

          {/* Next Steps */}
          <div className="bg-blue-50 rounded-lg p-6 mb-8">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Próximos Pasos</h3>
            <div className="space-y-3 text-left">
              <div className="flex items-start">
                <Mail className="h-5 w-5 text-blue-600 mr-3 mt-0.5 flex-shrink-0" />
                <div>
                  <p className="font-medium text-gray-900">Email de confirmación</p>
                  <p className="text-sm text-gray-600">
                    Recibirás un email con los enlaces de descarga en los próximos minutos.
                  </p>
                </div>
              </div>
              <div className="flex items-start">
                <Download className="h-5 w-5 text-blue-600 mr-3 mt-0.5 flex-shrink-0" />
                <div>
                  <p className="font-medium text-gray-900">Descarga inmediata</p>
                  <p className="text-sm text-gray-600">
                    También puedes acceder a tus plantillas desde tu dashboard.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button
              onClick={() => router.push('/dashboard')}
              className="btn-primary flex items-center justify-center"
            >
              <Download className="h-4 w-4 mr-2" />
              Ir a Mi Dashboard
            </button>
            <button
              onClick={() => router.push('/templates')}
              className="btn-outline flex items-center justify-center"
            >
              <ArrowRight className="h-4 w-4 mr-2" />
              Ver Más Plantillas
            </button>
            <button
              onClick={() => router.push('/')}
              className="btn-outline flex items-center justify-center"
            >
              <Home className="h-4 w-4 mr-2" />
              Volver al Inicio
            </button>
          </div>

          {/* Support Info */}
          <div className="mt-12 pt-8 border-t border-gray-200">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">¿Necesitas Ayuda?</h3>
            <p className="text-gray-600 mb-4">
              Si tienes alguna pregunta sobre tu compra o necesitas soporte técnico, 
              no dudes en contactarnos.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="/contact"
                className="text-primary-600 hover:text-primary-700 font-medium"
              >
                Contactar Soporte
              </a>
              <a
                href="https://wa.me/51999999999"
                target="_blank"
                rel="noopener noreferrer"
                className="text-green-600 hover:text-green-700 font-medium"
              >
                WhatsApp
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  )
}
