import { motion } from "framer-motion"
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card"
import { Hammer, Paintbrush, Truck, Construction, ArrowUpRight, Check } from "lucide-react"
import { Link } from "react-router-dom"

const services = [
  {
    title: "Fabrication",
    path: "/services/fabrication",
    description: "Multi-scale industrial fabrication. We handle everything from heavy structural beams to precision machine parts.",
    icon: Hammer,
    features: ["Structural Steel", "Precision Welding", "Large-scale Assembly"]
  },
  {
    title: "Industrial Painting",
    path: "/services/industrial-painting",
    description: "High-performance surface treatments. Anti-corrosive, fire-retardant, and heat-reflective coating solutions.",
    icon: Paintbrush,
    features: ["Sandblasting", "Epoxy Coating", "Anti-Corrosion"]
  },
  {
    title: "Parana Hydras",
    path: "/services/parana-hydras",
    description: "Specialized operation and maintenance of heavy hydraulic vehicles and crane systems for complex lifting.",
    icon: Truck,
    features: ["Hydra Operation", "Fleet Maintenance", "Heavy Lifting"]
  },
  {
    title: "Civil Works",
    path: "/services/civil-works",
    description: "Civil engineering for heavy industry. Foundations, sheds, and infrastructure that withstands the test of time.",
    icon: Construction,
    features: ["Foundation Work", "Industrial Sheds", "Trenching"]
  },
]

export default function ServicesSection() {
  return (
    <section className="py-24 bg-gray-50 relative overflow-hidden">
      <div className="absolute top-0 right-0 w-1/3 h-1/3 bg-secondary/5 rounded-full blur-[120px] -z-10" />
      
      <div className="container px-4">
        <div className="flex flex-col lg:flex-row justify-between items-end mb-20 gap-8">
          <div className="max-w-2xl space-y-6">
            <motion.div 
               initial={{ opacity: 0, x: -20 }}
               whileInView={{ opacity: 1, x: 0 }}
               viewport={{ once: true }}
               className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-secondary/10 border border-secondary/20"
            >
              <span className="w-2 h-2 rounded-full bg-secondary animate-pulse" />
              <span className="text-secondary font-bold text-[10px] uppercase tracking-[0.2em]">Our Specialization</span>
            </motion.div>
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-4xl md:text-6xl font-heading font-extrabold text-industrial-charcoal leading-[1.1]"
            >
              Industrial Solutions Built for <span className="text-secondary">Scale</span>
            </motion.h2>
          </div>
          <motion.div
             initial={{ opacity: 0 }}
             whileInView={{ opacity: 1 }}
             viewport={{ once: true }}
             className="hidden lg:block"
          >
             <p className="text-gray-400 font-medium max-w-[300px] text-sm text-right leading-relaxed">
                Empowering major industries with reliable engineering workflows and structural integrity since 2010.
             </p>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.6 }}
              className="group"
            >
              <Link to={service.path} className="block h-full">
                <Card className="h-full border border-gray-100 shadow-xl group-hover:shadow-secondary/10 group-hover:shadow-2xl transition-all duration-500 rounded-[2.5rem] bg-white overflow-hidden flex flex-col">
                  <CardHeader className="p-10 pb-6">
                    <div className="w-20 h-20 rounded-3xl bg-gray-50 flex items-center justify-center mb-8 border border-gray-100 group-hover:bg-secondary group-hover:border-secondary transition-all duration-500 shadow-inner">
                      <service.icon className="h-10 w-10 text-industrial-charcoal group-hover:text-white transition-colors" />
                    </div>
                    <CardTitle className="text-2xl font-black text-industrial-charcoal mb-4 group-hover:text-secondary transition-colors">{service.title}</CardTitle>
                    <CardDescription className="text-gray-500 text-sm leading-relaxed mb-6">
                      {service.description}
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="p-10 pt-0 mt-auto">
                     <div className="space-y-3 mb-8">
                        {service.features.map((feature, fIdx) => (
                           <div key={fIdx} className="flex items-center gap-2 text-[13px] font-bold text-gray-400 group-hover:text-industrial-charcoal transition-colors">
                              <Check className="h-4 w-4 text-secondary" />
                              {feature}
                           </div>
                        ))}
                     </div>
                     <div className="flex items-center text-xs font-black uppercase tracking-widest text-secondary group-hover:gap-4 transition-all">
                        Technical Specs <ArrowUpRight className="h-4 w-4" />
                     </div>
                  </CardContent>
                </Card>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
