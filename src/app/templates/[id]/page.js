'use client'

import { useState } from 'react'
import { useParams } from 'next/navigation'
import Image from 'next/image'
import { motion } from 'framer-motion'
import { Star, Download, ShoppingCart, CheckCircle, ArrowLeft, Play } from 'lucide-react'
import Link from 'next/link'
import { useCart } from '@/context/CartContext'
import { mockTemplates } from '@/data/mockData'
import { formatPrice, calculateDiscount, formatDiscount } from '@/utils/formatPrice'
import ProblemBenefitCard from '@/components/ProblemBenefitCard'
import toast from 'react-hot-toast'

export default function TemplateDetailPage() {
  const params = useParams()
  const { addToCart } = useCart()
  const [selectedImage, setSelectedImage] = useState(0)
  const [showVideo, setShowVideo] = useState(false)

  const template = mockTemplates.find(t => t.id === params.id)

  if (!template) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-4">Plantilla no encontrada</h1>
          <Link href="/templates" className="btn-primary">
            Ver todas las plantillas
          </Link>
        </div>
      </div>
    )
  }

  const discount = calculateDiscount(template.originalPrice, template.price)

  const handleAddToCart = () => {
    addToCart(template)
  }

  const handleBuyNow = () => {
    addToCart(template)
    // Redirect to checkout
    window.location.href = '/checkout'
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Breadcrumb */}
      <div className="bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <nav className="flex items-center space-x-2 text-sm">
            <Link href="/" className="text-gray-500 hover:text-gray-700">Inicio</Link>
            <span className="text-gray-400">/</span>
            <Link href="/templates" className="text-gray-500 hover:text-gray-700">Plantillas</Link>
            <span className="text-gray-400">/</span>
            <span className="text-gray-900 font-medium">{template.title}</span>
          </nav>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Left Column - Images */}
          <div className="space-y-4">
            {/* Main Image */}
            <div className="aspect-video bg-gray-100 rounded-lg overflow-hidden relative group">
              {template.image ? (
                <Image
                  src={template.image}
                  alt={template.title}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-300"
                />
              ) : (
                <div className="flex items-center justify-center h-full">
                  <div className="text-6xl text-gray-400">
                    {template.category === 'excel' && '📊'}
                    {template.category === 'powerbi' && '📈'}
                    {template.category === 'sheets' && '📋'}
                  </div>
                </div>
              )}
              
              {/* Video Play Button */}
              <button
                onClick={() => setShowVideo(true)}
                className="absolute inset-0 flex items-center justify-center bg-black bg-opacity-20 group-hover:bg-opacity-30 transition-all duration-300"
              >
                <div className="bg-white bg-opacity-90 hover:bg-opacity-100 rounded-full p-4 transform hover:scale-110 transition-all duration-200">
                  <Play className="h-8 w-8 text-gray-800" />
                </div>
              </button>
            </div>

            {/* Thumbnail Images */}
            <div className="grid grid-cols-4 gap-2">
              {[1, 2, 3, 4].map((index) => (
                <div
                  key={index}
                  className={`aspect-video bg-gray-100 rounded cursor-pointer border-2 ${
                    selectedImage === index - 1 ? 'border-primary-500' : 'border-transparent'
                  }`}
                  onClick={() => setSelectedImage(index - 1)}
                >
                  <div className="w-full h-full flex items-center justify-center text-2xl text-gray-400">
                    {template.category === 'excel' && '📊'}
                    {template.category === 'powerbi' && '📈'}
                    {template.category === 'sheets' && '📋'}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column - Details */}
          <div className="space-y-6">
            {/* Header */}
            <div>
              <div className="flex items-center space-x-2 mb-2">
                <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                  template.category === 'excel' ? 'bg-green-100 text-green-800' :
                  template.category === 'powerbi' ? 'bg-purple-100 text-purple-800' :
                  'bg-blue-100 text-blue-800'
                }`}>
                  {template.category === 'excel' ? 'Excel' :
                 template.category === 'powerbi' ? 'Power BI' : 'Google Sheets'}
                </span>
                {discount > 0 && (
                  <span className="bg-red-100 text-red-800 px-2 py-1 rounded-full text-xs font-medium">
                    {formatDiscount(discount)}
                  </span>
                )}
              </div>
              
              <h1 className="text-3xl font-bold text-gray-900 mb-4">{template.title}</h1>
              
              <div className="flex items-center space-x-4 mb-4">
                <div className="flex items-center">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className={`h-4 w-4 ${
                        i < Math.floor(template.rating)
                          ? 'text-yellow-400 fill-current'
                          : 'text-gray-300'
                      }`}
                    />
                  ))}
                  <span className="ml-2 text-sm text-gray-600">
                    {template.rating} ({template.downloads} descargas)
                  </span>
                </div>
              </div>
            </div>

            {/* Description */}
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Descripción</h3>
              <p className="text-gray-600 leading-relaxed">{template.description}</p>
            </div>

            {/* Problem & Benefit */}
            <ProblemBenefitCard template={template} />

            {/* Features */}
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-3">Características</h3>
              <ul className="space-y-2">
                {template.features.map((feature, index) => (
                  <li key={index} className="flex items-center">
                    <CheckCircle className="h-4 w-4 text-green-500 mr-3 flex-shrink-0" />
                    <span className="text-gray-600">{feature}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Price */}
            <div className="bg-gray-50 rounded-lg p-6">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <div className="flex items-center space-x-2">
                    <span className="text-3xl font-bold text-primary-600">
                      {formatPrice(template.price)}
                    </span>
                    {template.originalPrice && (
                      <span className="text-lg text-gray-500 line-through">
                        {formatPrice(template.originalPrice)}
                      </span>
                    )}
                  </div>
                  {discount > 0 && (
                    <p className="text-sm text-green-600 font-medium">
                      Ahorras {formatPrice(template.originalPrice - template.price)}
                    </p>
                  )}
                </div>
              </div>

              <div className="space-y-3">
                {template.hasDemo && (
                  <button className="w-full btn-secondary flex items-center justify-center">
                    <Download className="h-4 w-4 mr-2" />
                    Descargar Demo Gratis
                  </button>
                )}
                
                <button
                  onClick={handleBuyNow}
                  className="w-full btn-primary flex items-center justify-center"
                >
                  <ShoppingCart className="h-4 w-4 mr-2" />
                  Comprar Ahora
                </button>
                
                <button
                  onClick={handleAddToCart}
                  className="w-full btn-outline flex items-center justify-center"
                >
                  <ShoppingCart className="h-4 w-4 mr-2" />
                  Agregar al Carrito
                </button>
              </div>

              <div className="mt-4 text-sm text-gray-600">
                <p>✅ Descarga inmediata</p>
                <p>✅ Soporte técnico incluido</p>
                <p>✅ Actualizaciones gratuitas</p>
              </div>
            </div>
          </div>
        </div>

        {/* Additional Information */}
        <div className="mt-16 grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Specifications */}
          <div className="card p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Especificaciones</h3>
            <div className="space-y-3">
              <div className="flex justify-between">
                <span className="text-gray-600">Categoría:</span>
                <span className="font-medium">
                  {template.category === 'excel' ? 'Excel' :
                   template.category === 'powerbi' ? 'Power BI' : 'Google Sheets'}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Versión:</span>
                <span className="font-medium">2024</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Idioma:</span>
                <span className="font-medium">Español</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Compatibilidad:</span>
                <span className="font-medium">Office 365+</span>
              </div>
            </div>
          </div>

          {/* Support */}
          <div className="card p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Soporte</h3>
            <div className="space-y-3">
              <div className="flex items-center">
                <CheckCircle className="h-4 w-4 text-green-500 mr-2" />
                <span className="text-sm text-gray-600">Soporte por email</span>
              </div>
              <div className="flex items-center">
                <CheckCircle className="h-4 w-4 text-green-500 mr-2" />
                <span className="text-sm text-gray-600">Tutoriales incluidos</span>
              </div>
              <div className="flex items-center">
                <CheckCircle className="h-4 w-4 text-green-500 mr-2" />
                <span className="text-sm text-gray-600">Actualizaciones gratuitas</span>
              </div>
              <div className="flex items-center">
                <CheckCircle className="h-4 w-4 text-green-500 mr-2" />
                <span className="text-sm text-gray-600">Garantía de 30 días</span>
              </div>
            </div>
          </div>

          {/* Related Templates */}
          <div className="card p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Plantillas Relacionadas</h3>
            <div className="space-y-3">
              {mockTemplates
                .filter(t => t.id !== template.id && t.category === template.category)
                .slice(0, 3)
                .map(relatedTemplate => (
                  <Link
                    key={relatedTemplate.id}
                    href={`/templates/${relatedTemplate.id}`}
                    className="flex items-center space-x-3 p-2 rounded hover:bg-gray-50 transition-colors"
                  >
                    <div className="w-12 h-12 bg-gray-100 rounded flex items-center justify-center">
                      <span className="text-lg">
                        {relatedTemplate.category === 'excel' && '📊'}
                        {relatedTemplate.category === 'powerbi' && '📈'}
                        {relatedTemplate.category === 'sheets' && '📋'}
                      </span>
                    </div>
                    <div className="flex-1">
                      <p className="text-sm font-medium text-gray-900 line-clamp-1">
                        {relatedTemplate.title}
                      </p>
                      <p className="text-sm text-primary-600">
                        {formatPrice(relatedTemplate.price)}
                      </p>
                    </div>
                  </Link>
                ))}
            </div>
          </div>
        </div>
      </div>

      {/* Video Modal */}
      {showVideo && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg max-w-4xl w-full max-h-[80vh] overflow-hidden">
            <div className="flex items-center justify-between p-4 border-b">
              <h3 className="text-lg font-semibold">Demo de {template.title}</h3>
              <button
                onClick={() => setShowVideo(false)}
                className="text-gray-500 hover:text-gray-700"
              >
                ✕
              </button>
            </div>
            <div className="aspect-video bg-gray-100 flex items-center justify-center">
              <div className="text-center">
                <div className="text-6xl mb-4">🎥</div>
                <p className="text-gray-600">Video demo próximamente</p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
