'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'
import Link from 'next/link'
import { ShoppingCart, Eye, Star, Download } from 'lucide-react'
import { useCart } from '@/context/CartContext'
import { formatPrice } from '@/utils/formatPrice'

export default function TemplateCard({ template, showPreview = true }) {
  const { addToCart } = useCart()

  const handleAddToCart = (e) => {
    e.preventDefault()
    e.stopPropagation()
    addToCart(template)
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -5 }}
      className="card group cursor-pointer"
    >
      <Link href={`/templates/${template.id}`}>
        <div className="relative overflow-hidden rounded-xl">
          {/* Template Image */}
          <div className="aspect-video bg-gradient-to-br from-gray-100 to-gray-200 relative rounded-xl overflow-hidden">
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
          
            {/* Overlay */}
            <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-20 transition-all duration-300 flex items-center justify-center">
              <motion.button
                initial={{ opacity: 0, scale: 0.8 }}
                whileHover={{ opacity: 1, scale: 1 }}
                className="bg-white bg-opacity-90 hover:bg-opacity-100 text-gray-800 p-3 rounded-full shadow-lg transform hover:scale-110 transition-all duration-200"
              >
                <Eye className="h-5 w-5" />
              </motion.button>
            </div>

            {/* Category Badge */}
            <div className="absolute top-3 left-3">
              <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                template.category === 'excel' ? 'bg-green-100 text-green-800' :
                template.category === 'powerbi' ? 'bg-purple-100 text-purple-800' :
                'bg-blue-100 text-blue-800'
              }`}>
                {template.category === 'excel' ? 'Excel' :
                 template.category === 'powerbi' ? 'Power BI' : 'Google Sheets'}
              </span>
            </div>

            {/* Rating */}
            {template.rating && (
              <div className="absolute top-3 right-3 flex items-center bg-white bg-opacity-90 rounded-full px-2 py-1">
                <Star className="h-3 w-3 text-yellow-400 fill-current" />
                <span className="text-xs font-medium ml-1">{template.rating}</span>
              </div>
            )}
          </div>

          {/* Content */}
          <div className="p-6">
            <h3 className="font-semibold text-lg text-gray-900 mb-2 line-clamp-2 group-hover:text-primary-600 transition-colors">
              {template.title}
            </h3>
            
            <p className="text-gray-600 text-sm mb-4 line-clamp-2">
              {template.description}
            </p>

            {/* Features */}
            <div className="flex flex-wrap gap-2 mb-4">
              {template.features?.slice(0, 3).map((feature, index) => (
                <span
                  key={index}
                  className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded"
                >
                  {feature}
                </span>
              ))}
              {template.features?.length > 3 && (
                <span className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded">
                  +{template.features.length - 3} más
                </span>
              )}
            </div>

            {/* Price and Actions */}
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <span className="text-2xl font-bold text-primary-600">
                  {formatPrice(template.price)}
                </span>
                {template.originalPrice && template.originalPrice > template.price && (
                  <span className="text-sm text-gray-500 line-through">
                    {formatPrice(template.originalPrice)}
                  </span>
                )}
              </div>

              <div className="flex items-center space-x-2">
                {template.downloads && (
                  <div className="flex items-center text-xs text-gray-500">
                    <Download className="h-3 w-3 mr-1" />
                    {template.downloads}
                  </div>
                )}
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex gap-2 mt-4">
              {template.hasDemo && (
                <button className="btn-secondary text-sm py-2 flex-1 flex items-center justify-center">
                  <Download className="h-4 w-4 mr-2" />
                  Demo Gratis
                </button>
              )}
              
              <button
                onClick={handleAddToCart}
                className="flex-1 btn-primary text-sm py-2 flex items-center justify-center"
              >
                <ShoppingCart className="h-4 w-4 mr-2" />
                Comprar
              </button>
              
              <Link
                href={`/templates/${template.id}`}
                className="btn-outline text-sm py-2 px-4 flex items-center justify-center"
              >
                Ver Detalles
              </Link>
            </div>
          </div>
        </div>
      </Link>
    </motion.div>
  )
}