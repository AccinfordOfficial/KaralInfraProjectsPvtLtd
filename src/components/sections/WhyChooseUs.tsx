import { motion } from "framer-motion"
import { ShieldCheck, Clock, Users, Zap } from "lucide-react"

const reasons = [
  {
    icon: Users,
    title: "Experienced Professionals",
    description: "Our team consists of highly skilled engineers and industry experts with years of hands-on experience."
  },
  {
    icon: ShieldCheck,
    title: "Quality Materials",
    description: "We never compromise on quality, using only top-grade materials that meet international standards."
  },
  {
    icon: Clock,
    title: "On-Time Delivery",
    description: "We understand industrial timelines and pride ourselves on completing projects within the agreed schedule."
  },
  {
    icon: Zap,
    title: "Precision Execution",
    description: "Using high-end machinery and CAD-led planning, we ensure zero errors in structural implementation."
  }
]

export default function WhyChooseUs() {
  return (
    <section className="py-24 bg-industrial-charcoal text-white relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-1/4 h-full bg-secondary/5 -skew-x-12 translate-x-20" />
      
      <div className="container px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          <div className="space-y-12">
            <motion.div 
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="space-y-4"
            >
              <h2 className="text-secondary font-bold tracking-widest uppercase text-sm">Why Partner With Us</h2>
              <h3 className="text-4xl md:text-5xl font-heading font-extrabold leading-tight">
                Setting New Standards in <span className="text-secondary">Engineering</span> Excellence
              </h3>
              <p className="text-gray-400 text-lg leading-relaxed">
                We don't just build structures; we build trust through precision and reliability. Our holistic approach ensures that every project is a masterpiece of technical execution.
              </p>
            </motion.div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
              {reasons.map((reason, index) => (
                <motion.div 
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="p-6 bg-white/5 rounded-3xl border border-white/10 hover:border-secondary/30 transition-all group"
                >
                  <div className="bg-secondary/20 p-4 rounded-2xl w-fit mb-6 group-hover:bg-secondary transition-colors">
                    <reason.icon className="h-6 w-6 text-secondary group-hover:text-white" />
                  </div>
                  <h4 className="font-bold text-xl mb-3">{reason.title}</h4>
                  <p className="text-gray-400 text-sm leading-relaxed">{reason.description}</p>
                </motion.div>
              ))}
            </div>
          </div>

          <div className="relative">
            <motion.div 
              initial={{ scale: 0.9, opacity: 0 }}
              whileInView={{ scale: 1, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="relative z-10"
            >
              <div className="rounded-[3rem] overflow-hidden shadow-2xl border-[12px] border-white/5">
                <img 
                  src="/images/civil.png" 
                  alt="Industrial Execution"
                  className="w-full h-auto object-cover"
                />
              </div>

              {/* Stats Overlay Cards */}
              <motion.div 
                initial={{ x: 50, opacity: 0 }}
                whileInView={{ x: 0, opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.5 }}
                className="absolute -right-6 top-1/4 bg-secondary p-6 rounded-3xl shadow-xl hidden md:block"
              >
                <div className="text-3xl font-black">15+</div>
                <div className="text-xs font-bold uppercase tracking-wider opacity-80">Years Exp</div>
              </motion.div>

              <motion.div 
                initial={{ x: -50, opacity: 0 }}
                whileInView={{ x: 0, opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.7 }}
                className="absolute -left-6 bottom-1/4 bg-white p-6 rounded-3xl shadow-xl hidden md:block"
              >
                <div className="text-3xl font-black text-industrial-charcoal">500+</div>
                <div className="text-xs font-bold uppercase tracking-wider text-gray-400">Projects</div>
              </motion.div>

              <div className="absolute -bottom-8 left-1/2 -translate-x-1/2 bg-industrial-slate text-white p-8 rounded-[2rem] shadow-xl flex items-center gap-6 w-[80%] border border-white/10 backdrop-blur-md">
                <div className="text-5xl font-black text-secondary">99%</div>
                <div className="font-bold leading-tight text-lg">Client Retention <br/> & Success Rate</div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  )
}
