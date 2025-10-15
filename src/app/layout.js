import { Inter } from 'next/font/google'
import { Toaster } from 'react-hot-toast'
import './globals.css'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import { CartProvider } from '@/context/CartContext'

const inter = Inter({ subsets: ['latin'] })

export const metadata = {
  title: 'QX Plantillas Inteligentes - Optimiza tu negocio con datos',
  description: 'Plantillas empresariales inteligentes en Excel, Power BI y Google Sheets. Optimiza ventas, finanzas, RRHH y marketing con nuestras herramientas profesionales.',
  keywords: 'plantillas excel, power bi, google sheets, plantillas empresariales, dashboard, analytics',
  authors: [{ name: 'QX Plantillas Inteligentes' }],
  openGraph: {
    title: 'QX Plantillas Inteligentes',
    description: 'Optimiza tu negocio con plantillas inteligentes',
    type: 'website',
    locale: 'es_ES',
  },
}

export default function RootLayout({ children }) {
  return (
    <html lang="es">
      <body className={inter.className}>
        <CartProvider>
          <div className="min-h-screen flex flex-col">
            <Navbar />
            <main className="flex-grow">
              {children}
            </main>
            <Footer />
          </div>
          <Toaster 
            position="top-right"
            toastOptions={{
              duration: 4000,
              style: {
                background: '#363636',
                color: '#fff',
              },
            }}
          />
        </CartProvider>
      </body>
    </html>
  )
}
