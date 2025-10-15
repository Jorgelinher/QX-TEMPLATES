import HeroSection from '@/components/HeroSection'
import Testimonials from '@/components/Testimonials'
import CTASection from '@/components/CTASection'
import TemplateGrid from '@/components/TemplateGrid'
import StatsSection from '@/components/StatsSection'
import QXTemplatesShowcase from '@/components/QXTemplatesShowcase'

export default function Home() {
  return (
    <div className="min-h-screen">
      <HeroSection />
      <QXTemplatesShowcase />
      <StatsSection />
      <Testimonials />
      <CTASection />
    </div>
  )
}
