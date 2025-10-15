import TemplateGrid from '@/components/TemplateGrid'
import { mockTemplates } from '@/data/mockData'

export const metadata = {
  title: 'Plantillas Empresariales - QX Plantillas Inteligentes',
  description: 'Descubre nuestra colección de plantillas profesionales en Excel, Power BI y Google Sheets. Optimiza tu negocio con herramientas inteligentes.',
  keywords: 'plantillas excel, power bi, google sheets, plantillas empresariales, dashboard, analytics',
}

export default function TemplatesPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header Section */}
      <section className="bg-gradient-to-br from-primary-500 via-primary-600 to-primary-700 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Nuestras Plantillas
          </h1>
          <p className="text-xl text-blue-100 max-w-3xl mx-auto">
            Herramientas profesionales diseñadas para optimizar tu trabajo y aumentar tu productividad empresarial.
          </p>
        </div>
      </section>

      {/* Templates Grid */}
      <TemplateGrid templates={mockTemplates} showFilters={true} />
    </div>
  )
}
