'use client'

import { useState } from 'react'
// import { useUser } from '@clerk/nextjs'
import { motion } from 'framer-motion'
import { Download, ShoppingCart, User, Settings, FileText, Star, Calendar, CreditCard } from 'lucide-react'
import { formatPrice } from '@/utils/formatPrice'
import { mockTemplates } from '@/data/mockData'

export default function DashboardPage() {
  // const { user } = useUser()
  const user = { firstName: 'Usuario', lastName: 'Demo', emailAddresses: [{ emailAddress: 'demo@qxplantillas.com' }] } // Mock user
  const [activeTab, setActiveTab] = useState('purchases')

  // Mock user purchases
  const userPurchases = [
    {
      id: '1',
      template: mockTemplates[0],
      purchaseDate: '2024-01-15',
      price: 89.99,
      status: 'completed',
      downloadUrl: '#'
    },
    {
      id: '2',
      template: mockTemplates[1],
      purchaseDate: '2024-01-10',
      price: 149.99,
      status: 'completed',
      downloadUrl: '#'
    }
  ]

  const tabs = [
    { id: 'purchases', label: 'Mis Compras', icon: ShoppingCart },
    { id: 'downloads', label: 'Descargas', icon: Download },
    { id: 'profile', label: 'Perfil', icon: User },
    { id: 'settings', label: 'Configuración', icon: Settings }
  ]

  if (!user) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-4">Acceso Requerido</h1>
          <p className="text-gray-600 mb-6">Necesitas iniciar sesión para acceder a tu dashboard.</p>
          <a href="/sign-in" className="btn-primary">
            Iniciar Sesión
          </a>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>
              <p className="text-gray-600">Bienvenido, {user.firstName || user.emailAddresses[0].emailAddress}</p>
            </div>
            <div className="flex items-center space-x-4">
              <div className="text-right">
                <p className="text-sm text-gray-500">Miembro desde</p>
                <p className="font-medium">Enero 2024</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Sidebar */}
          <div className="lg:col-span-1">
            <nav className="space-y-2">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`w-full flex items-center px-4 py-3 rounded-lg text-left transition-colors ${
                    activeTab === tab.id
                      ? 'bg-primary-100 text-primary-700 border-r-2 border-primary-500'
                      : 'text-gray-600 hover:bg-gray-100'
                  }`}
                >
                  <tab.icon className="h-5 w-5 mr-3" />
                  {tab.label}
                </button>
              ))}
            </nav>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-3">
            {/* Purchases Tab */}
            {activeTab === 'purchases' && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
              >
                <div className="mb-6">
                  <h2 className="text-xl font-semibold text-gray-900 mb-2">Mis Compras</h2>
                  <p className="text-gray-600">Historial de todas tus compras y descargas</p>
                </div>

                <div className="space-y-4">
                  {userPurchases.map((purchase) => (
                    <div key={purchase.id} className="card p-6">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-4">
                          <div className="w-16 h-16 bg-gray-100 rounded-lg flex items-center justify-center">
                            <span className="text-2xl">
                              {purchase.template.category === 'excel' && '📊'}
                              {purchase.template.category === 'powerbi' && '📈'}
                              {purchase.template.category === 'sheets' && '📋'}
                            </span>
                          </div>
                          <div>
                            <h3 className="font-semibold text-gray-900">{purchase.template.title}</h3>
                            <p className="text-sm text-gray-600">
                              Comprado el {new Date(purchase.purchaseDate).toLocaleDateString('es-ES')}
                            </p>
                            <div className="flex items-center mt-1">
                              <span className="text-sm font-medium text-green-600">
                                {formatPrice(purchase.price)}
                              </span>
                              <span className="ml-2 px-2 py-1 bg-green-100 text-green-800 text-xs rounded-full">
                                {purchase.status}
                              </span>
                            </div>
                          </div>
                        </div>
                        <div className="flex items-center space-x-2">
                          <button className="btn-outline text-sm">
                            <Download className="h-4 w-4 mr-2" />
                            Descargar
                          </button>
                          <button className="btn-primary text-sm">
                            Ver Detalles
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
            )}

            {/* Downloads Tab */}
            {activeTab === 'downloads' && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
              >
                <div className="mb-6">
                  <h2 className="text-xl font-semibold text-gray-900 mb-2">Descargas</h2>
                  <p className="text-gray-600">Accede a todas tus plantillas descargables</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {userPurchases.map((purchase) => (
                    <div key={purchase.id} className="card p-6">
                      <div className="flex items-center space-x-4 mb-4">
                        <div className="w-12 h-12 bg-gray-100 rounded-lg flex items-center justify-center">
                          <span className="text-xl">
                            {purchase.template.category === 'excel' && '📊'}
                            {purchase.template.category === 'powerbi' && '📈'}
                            {purchase.template.category === 'sheets' && '📋'}
                          </span>
                        </div>
                        <div>
                          <h3 className="font-semibold text-gray-900">{purchase.template.title}</h3>
                          <p className="text-sm text-gray-600">
                            {purchase.template.category === 'excel' ? 'Excel' :
                             purchase.template.category === 'powerbi' ? 'Power BI' : 'Google Sheets'}
                          </p>
                        </div>
                      </div>
                      <div className="space-y-2">
                        <button className="w-full btn-primary text-sm">
                          <Download className="h-4 w-4 mr-2" />
                          Descargar Plantilla
                        </button>
                        <button className="w-full btn-outline text-sm">
                          <FileText className="h-4 w-4 mr-2" />
                          Ver Tutorial
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
            )}

            {/* Profile Tab */}
            {activeTab === 'profile' && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
              >
                <div className="mb-6">
                  <h2 className="text-xl font-semibold text-gray-900 mb-2">Mi Perfil</h2>
                  <p className="text-gray-600">Gestiona tu información personal</p>
                </div>

                <div className="card p-6">
                  <div className="flex items-center space-x-6 mb-6">
                    <div className="w-20 h-20 bg-primary-100 rounded-full flex items-center justify-center">
                      <User className="h-10 w-10 text-primary-600" />
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold text-gray-900">
                        {user.firstName} {user.lastName}
                      </h3>
                      <p className="text-gray-600">{user.emailAddresses[0].emailAddress}</p>
                      <p className="text-sm text-gray-500">Miembro desde Enero 2024</p>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Nombre
                      </label>
                      <input
                        type="text"
                        value={user.firstName || ''}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
                        readOnly
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Apellido
                      </label>
                      <input
                        type="text"
                        value={user.lastName || ''}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
                        readOnly
                      />
                    </div>
                    <div className="md:col-span-2">
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Email
                      </label>
                      <input
                        type="email"
                        value={user.emailAddresses[0].emailAddress}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
                        readOnly
                      />
                    </div>
                  </div>

                  <div className="mt-6 pt-6 border-t">
                    <h4 className="font-semibold text-gray-900 mb-4">Estadísticas</h4>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                      <div className="text-center">
                        <div className="text-2xl font-bold text-primary-600">2</div>
                        <div className="text-sm text-gray-600">Plantillas</div>
                      </div>
                      <div className="text-center">
                        <div className="text-2xl font-bold text-primary-600">5</div>
                        <div className="text-sm text-gray-600">Descargas</div>
                      </div>
                      <div className="text-center">
                        <div className="text-2xl font-bold text-primary-600">4.9</div>
                        <div className="text-sm text-gray-600">Calificación</div>
                      </div>
                      <div className="text-center">
                        <div className="text-2xl font-bold text-primary-600">30</div>
                        <div className="text-sm text-gray-600">Días activo</div>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}

            {/* Settings Tab */}
            {activeTab === 'settings' && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
              >
                <div className="mb-6">
                  <h2 className="text-xl font-semibold text-gray-900 mb-2">Configuración</h2>
                  <p className="text-gray-600">Personaliza tu experiencia</p>
                </div>

                <div className="space-y-6">
                  <div className="card p-6">
                    <h3 className="text-lg font-semibold text-gray-900 mb-4">Notificaciones</h3>
                    <div className="space-y-4">
                      <label className="flex items-center">
                        <input type="checkbox" className="rounded border-gray-300 text-primary-600 focus:ring-primary-500" defaultChecked />
                        <span className="ml-3 text-gray-700">Nuevas plantillas disponibles</span>
                      </label>
                      <label className="flex items-center">
                        <input type="checkbox" className="rounded border-gray-300 text-primary-600 focus:ring-primary-500" defaultChecked />
                        <span className="ml-3 text-gray-700">Actualizaciones de plantillas</span>
                      </label>
                      <label className="flex items-center">
                        <input type="checkbox" className="rounded border-gray-300 text-primary-600 focus:ring-primary-500" />
                        <span className="ml-3 text-gray-700">Newsletter semanal</span>
                      </label>
                    </div>
                  </div>

                  <div className="card p-6">
                    <h3 className="text-lg font-semibold text-gray-900 mb-4">Preferencias</h3>
                    <div className="space-y-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Idioma
                        </label>
                        <select className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500">
                          <option value="es">Español</option>
                          <option value="en">English</option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Moneda
                        </label>
                        <select className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500">
                          <option value="PEN">Soles (PEN)</option>
                          <option value="USD">Dólares (USD)</option>
                        </select>
                      </div>
                    </div>
                  </div>

                  <div className="card p-6">
                    <h3 className="text-lg font-semibold text-gray-900 mb-4">Zona de Peligro</h3>
                    <div className="space-y-4">
                      <button className="btn-outline text-red-600 border-red-300 hover:bg-red-50">
                        Cambiar Contraseña
                      </button>
                      <button className="btn-outline text-red-600 border-red-300 hover:bg-red-50">
                        Eliminar Cuenta
                      </button>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
