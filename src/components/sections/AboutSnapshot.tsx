import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Link } from "react-router-dom"
import { CheckCircle2, Award, Shield } from "lucide-react"

export default function AboutSnapshot() {
  const points = [
    "ISO 9001:2015 certified engineering firm",
    "Over 500+ successful projects across India",
    "Zero-accident safety record maintained for 15 years",
    "Expert team of 100+ certified fabrication specialists",
  ]

  return (
    <section className="py-24 bg-white overflow-hidden relative">
      {/* Subtle background decoration */}
      <div className="absolute left-0 top-0 w-full h-1/2 bg-gradient-to-b from-gray-50/50 to-transparent pointer-events-none" />

      <div className="container px-4">
        <div className="flex flex-col lg:flex-row items-center gap-20">
          {/* Left Side: Images & Floating Stats */}
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="flex-1 relative"
          >
            <div className="relative z-10 rounded-[3rem] overflow-hidden shadow-2xl border-[16px] border-white ring-1 ring-gray-100">
              <img 
                src="/images/about.png" 
                alt="KaralInfra Site Operation"
                className="w-full h-auto object-cover transform hover:scale-105 transition-transform duration-700"
              />
            </div>

            {/* Floating Experience Card */}
            <motion.div 
              initial={{ y: 20, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.5, duration: 0.6 }}
              className="absolute -bottom-10 -right-6 lg:-right-10 bg-industrial-charcoal p-8 rounded-3xl shadow-2xl z-20 max-w-[200px]"
            >
              <div className="space-y-2">
                 <p className="text-secondary font-black text-5xl">15+</p>
                 <p className="text-white text-xs font-bold uppercase tracking-widest leading-tight">Years of Unmatched Engineering Trust</p>
              </div>
            </motion.div>

            {/* Floating Trust Card */}
            <motion.div 
              initial={{ x: -20, opacity: 0 }}
              whileInView={{ x: 0, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.7, duration: 0.6 }}
              className="absolute -left-6 top-1/2 -translate-y-1/2 bg-white p-6 rounded-3xl shadow-2xl z-20 border border-gray-100 hidden md:block"
            >
              <div className="flex items-center gap-4">
                 <div className="bg-secondary/10 p-3 rounded-xl">
                   <Shield className="h-6 w-6 text-secondary" />
                 </div>
                 <div>
                    <p className="text-industrial-charcoal font-black text-xl">100%</p>
                    <p className="text-gray-400 text-[10px] font-bold uppercase">Safety Ratio</p>
                 </div>
              </div>
            </motion.div>

            {/* Design elements */}
            <div className="absolute -bottom-12 -left-12 w-64 h-64 bg-secondary/5 rounded-full -z-0 blur-3xl" />
          </motion.div>

          {/* Right Side: Copy */}
          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="flex-1 space-y-10"
          >
            <div className="space-y-6">
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-secondary/10 border border-secondary/20">
                <Award className="h-4 w-4 text-secondary" />
                <span className="text-secondary font-bold text-[10px] uppercase tracking-widest">Since 2010</span>
              </div>
              <h3 className="text-4xl md:text-5xl lg:text-6xl font-heading font-extrabold text-industrial-charcoal leading-[1.1]">
                Pioneering <span className="text-secondary underline decoration-secondary/30">Infrastructure</span> Excellence
              </h3>
              <p className="text-xl text-gray-500 leading-relaxed font-normal">
                KaralInfra Projects Private Limited is a specialized engineering cluster. From heavy structural fabrication to complex civil foundations, we bridge the gap between architectural vision and industrial reality.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-6">
              {points.map((point, index) => (
                <motion.div 
                  key={index} 
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="flex items-start gap-4 p-4 rounded-2xl hover:bg-gray-50 transition-colors"
                >
                  <div className="mt-1">
                    <CheckCircle2 className="h-6 w-6 text-secondary shrink-0" />
                  </div>
                  <span className="text-industrial-charcoal font-bold text-lg">{point}</span>
                </motion.div>
              ))}
            </div>

            <div className="pt-6">
              <Button asChild size="lg" className="bg-industrial-charcoal hover:bg-secondary text-white px-12 h-16 rounded-2xl text-lg font-bold shadow-xl transition-all active:scale-95">
                <Link to="/about">Our Corporate Identity</Link>
              </Button>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
