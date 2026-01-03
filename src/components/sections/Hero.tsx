import { useState, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Button } from "@/components/ui/button"
import { ArrowRight } from "lucide-react"
import { Link } from "react-router-dom"

const backgroundImages = [
  "/images/hero.png",
  "/images/fabrication.png",
  "/images/civil.png",
  "/images/painting.png",
  "/images/vehicles.png",
  "/images/about.png"
]

export default function Hero() {
  const [currentImageIndex, setCurrentImageIndex] = useState(0)

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentImageIndex((prev) => (prev + 1) % backgroundImages.length)
    }, 6000) // 6 seconds for each image
    return () => clearInterval(timer)
  }, [])

  return (
    <section className="relative h-[90vh] min-h-[700px] w-full overflow-hidden flex items-center">
      {/* Dynamic Fading Background */}
      <div className="absolute inset-0 z-0">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentImageIndex}
            initial={{ opacity: 0, scale: 1.1 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 2, ease: "easeInOut" }}
            className="absolute inset-0 bg-cover bg-center bg-no-repeat"
            style={{ 
              backgroundImage: `url('${backgroundImages[currentImageIndex]}')`,
            }}
          />
        </AnimatePresence>
        {/* Cinematic Overlays */}
        <div className="absolute inset-0 bg-gradient-to-r from-industrial-charcoal via-industrial-charcoal/40 to-transparent z-10" />
        <div className="absolute inset-0 bg-black/30 z-10" />
      </div>

      <div className="container relative z-20 px-4">
        <div className="max-w-3xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <span className="inline-block px-4 py-1.5 mb-6 text-sm font-black tracking-[0.3em] text-secondary uppercase bg-secondary/10 border border-secondary/20 rounded-full backdrop-blur-sm">
              Building Strength. Engineering Trust.
            </span>
            <h1 className="text-5xl md:text-7xl font-heading font-extrabold text-white leading-[1.05] mb-8">
              Reliable Industrial & <br />
              <span className="text-secondary drop-shadow-[0_0_15px_rgba(249,115,22,0.5)]">Civil Engineering</span>
            </h1>
            <p className="text-xl text-gray-200 mb-12 max-w-2xl leading-relaxed font-medium">
              We specialize in heavy-duty fabrication, precision civil works, and professional industrial painting for large-scale infrastructure projects.
            </p>
            <div className="flex flex-wrap gap-5">
              <Button asChild size="lg" className="bg-secondary hover:bg-secondary/90 text-white font-black uppercase tracking-widest h-16 px-10 text-xs rounded-xl shadow-2xl shadow-secondary/30 active:scale-95 transition-all">
                <Link to="/contact" className="flex items-center">
                  Start Your Project <ArrowRight className="ml-3 h-5 w-5" />
                </Link>
              </Button>
              <Button asChild size="lg" className="bg-white text-black hover:bg-secondary hover:text-white font-black uppercase tracking-widest h-16 px-10 text-xs rounded-xl shadow-2xl transition-all active:scale-95">
                <Link to="/services/fabrication">
                  Explore Services
                </Link>
              </Button>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Stats - Floating Premium Cards */}
      <motion.div 
        initial={{ opacity: 0, x: 50 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 1, duration: 1 }}
        className="absolute bottom-20 right-12 hidden xl:flex gap-1 p-1 bg-white/5 backdrop-blur-2xl rounded-3xl border border-white/10 shadow-2xl z-30"
      >
        <div className="flex flex-col items-center justify-center bg-industrial-charcoal/60 px-10 py-8 rounded-2xl min-w-[180px]">
          <span className="text-5xl font-black text-secondary mb-1">15+</span>
          <span className="text-[10px] uppercase tracking-[0.2em] font-bold text-gray-400">Years Excellence</span>
        </div>
        <div className="flex flex-col items-center justify-center bg-white/5 px-10 py-8 rounded-2xl min-w-[180px]">
          <span className="text-5xl font-black text-white mb-1">500+</span>
          <span className="text-[10px] uppercase tracking-[0.2em] font-bold text-gray-400">Success Stories</span>
        </div>
      </motion.div>

      {/* Scroll Indicator */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 1 }}
        className="absolute bottom-10 left-12 flex items-center gap-4 z-30"
      >
        <div className="flex flex-col items-center gap-2">
          <div className="w-px h-16 bg-gradient-to-b from-secondary to-transparent" />
          <span className="text-white/40 text-[10px] uppercase tracking-[0.3em] font-black rotate-90 origin-left mt-16 whitespace-nowrap">Scroll For More</span>
        </div>
      </motion.div>
    </section>
  )
}
