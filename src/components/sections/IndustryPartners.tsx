import { motion } from "framer-motion"
import { Building2, Factory, HardHat, LandPlot, Warehouse } from "lucide-react"

const partners = [
  { name: "Apex Construction", icon: Building2 },
  { name: "Industrial Solutions", icon: Factory },
  { name: "Safeguard Engineering", icon: HardHat },
  { name: "Urban Infra", icon: LandPlot },
  { name: "Logistics Hub", icon: Warehouse },
  { name: "Metal Works Corp", icon: Factory }
]

export default function IndustryPartners() {
  return (
    <section className="py-20 bg-gray-50 border-y">
      <div className="container px-4">
        <h3 className="text-center text-gray-400 font-bold uppercase tracking-widest text-sm mb-12">Trusted by Industry Leaders</h3>
        <div className="flex flex-wrap justify-center gap-12 md:gap-24 items-center opacity-60 grayscale hover:grayscale-0 transition-all">
          {partners.map((partner, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="flex items-center gap-3 group"
            >
              <partner.icon className="h-8 w-8 text-industrial-charcoal group-hover:text-secondary transition-colors" />
              <span className="font-heading font-bold text-xl text-industrial-charcoal whitespace-nowrap">{partner.name}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
