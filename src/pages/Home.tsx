import { motion, useScroll, useSpring } from "framer-motion"
import Hero from "@/components/sections/Hero"
import AboutSnapshot from "@/components/sections/AboutSnapshot"
import ServicesSection from "@/components/sections/ServicesSection"
import WhyChooseUs from "@/components/sections/WhyChooseUs"
import GalleryPreview from "@/components/sections/GalleryPreview"
import TestimonialsSection from "@/components/sections/TestimonialsSection"
import CTABanner from "@/components/sections/CTABanner"
import ProcessTimeline from "@/components/sections/ProcessTimeline"
import IndustryPartners from "@/components/sections/IndustryPartners"
import QuickLeadForm from "@/components/sections/QuickLeadForm"

export default function Home() {
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  })

  return (
    <div className="relative">
      {/* Scroll Progress Bar */}
      <motion.div
        className="fixed top-[80px] left-0 right-0 h-1 bg-secondary z-[100] origin-left"
        style={{ scaleX }}
      />

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5 }}
      >
        <Hero />
        <IndustryPartners />
        
        <section id="about" className="relative">
          <AboutSnapshot />
        </section>

        <section id="services" className="bg-gray-50 py-10">
          <ServicesSection />
        </section>

        <ProcessTimeline />
        
        <WhyChooseUs />
        
        <div className="bg-white">
           <GalleryPreview />
        </div>

        <div className="bg-gray-50">
          <TestimonialsSection />
        </div>

        <QuickLeadForm />

        <CTABanner />
      </motion.div>
    </div>
  )
}
