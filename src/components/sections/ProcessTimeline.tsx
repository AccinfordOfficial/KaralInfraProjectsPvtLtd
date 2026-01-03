import { motion } from "framer-motion"
import { ClipboardCheck, PencilRuler, Wrench, ShieldCheck, Rocket } from "lucide-react"

const steps = [
  {
    title: "Initial Consultation",
    description: "We discuss your project requirements, goals, and budget constraints to create a solid roadmap.",
    icon: ClipboardCheck,
    color: "bg-blue-500"
  },
  {
    title: "Detailed Engineering",
    description: "Our experts create precision CAD designs and structural plans tailored to your specific needs.",
    icon: PencilRuler,
    color: "bg-purple-500"
  },
  {
    title: "Expert Execution",
    description: "Using high-grade materials and advanced machinery, we bring the design to life on-site or in-shop.",
    icon: Wrench,
    color: "bg-secondary"
  },
  {
    title: "Quality Assurance",
    description: "Rigorous testing and safety inspections ensure that the final output meets our high standards.",
    icon: ShieldCheck,
    color: "bg-green-500"
  },
  {
    title: "Final Delivery",
    description: "We hand over the completed project, ensuring everything is operational and to your satisfaction.",
    icon: Rocket,
    color: "bg-orange-500"
  }
]

export default function ProcessTimeline() {
  return (
    <section className="py-24 bg-industrial-charcoal text-white overflow-hidden">
      <div className="container px-4">
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-secondary font-bold tracking-widest uppercase text-sm mb-4"
          >
            How We Work
          </motion.h2>
          <motion.h3 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl font-heading font-extrabold"
          >
            Our Project Execution Process
          </motion.h3>
        </div>

        <div className="relative">
          {/* Vertical Line for Desktop */}
          <div className="absolute left-1/2 top-0 bottom-0 w-1 bg-white/10 -translate-x-1/2 hidden lg:block" />

          <div className="space-y-12 lg:space-y-0">
            {steps.map((step, index) => (
              <motion.div 
                key={index}
                initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className={`relative flex flex-col lg:flex-row items-center group ${
                   index % 2 === 0 ? "lg:flex-row-reverse" : ""
                } lg:mb-24 last:mb-0`}
              >
                {/* Content */}
                <div className="lg:w-1/2 p-8 bg-white/5 rounded-3xl border border-white/10 backdrop-blur-sm group-hover:border-secondary/50 transition-colors">
                  <span className={`inline-flex items-center justify-center p-3 rounded-2xl ${step.color} text-white mb-6`}>
                    <step.icon className="h-6 w-6" />
                  </span>
                  <h4 className="text-2xl font-bold mb-4">{step.title}</h4>
                  <p className="text-gray-400 leading-relaxed text-lg">{step.description}</p>
                </div>

                {/* Dot on line */}
                <div className="absolute left-1/2 -translate-x-1/2 w-6 h-6 bg-secondary rounded-full border-4 border-industrial-charcoal z-10 hidden lg:block" />

                <div className="lg:w-1/2" />
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
