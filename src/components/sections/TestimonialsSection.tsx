import { motion } from "framer-motion"
import { Card, CardContent } from "@/components/ui/card"
import { Quote, Star, User } from "lucide-react"

const testimonials = [
  {
    name: "Rajesh Kumar",
    company: "Global Steels Ltd",
    text: "KaralInfra's fabrication work is top-notch. They delivered ahead of schedule and the precision was exactly what our plant needed. Their technical expertise saved us weeks of downtime.",
    rating: 5,
    role: "Plant Manager"
  },
  {
    name: "Anita Sharma",
    company: "Metro Infrastructure",
    text: "Professional, reliable, and safe. Their civil works team handled our complex foundation project with remarkable expertise and adhered to all safety standards.",
    rating: 5,
    role: "Project Director"
  },
  {
    name: "Vikram Singh",
    company: "AutoParts Corp",
    text: "The industrial painting job on our warehouse was flawless. Their team paid attention to every detail and used premium coatings that have lasted for years.",
    rating: 5,
    role: "Operations Head"
  },
  {
    name: "Sanjay D.",
    company: "BuildRight Logistics",
    text: "We rely on KaralInfra for our Hydra crane maintenance. Their response time is exceptional and their technical knowledge is unmatched in the region.",
    rating: 4,
    role: "Fleet Manager"
  },
  {
    name: "Meera Iyer",
    company: "Industrial Parks India",
    text: "A pleasure to work with a firm that takes safety as seriously as KaralInfra. Their specialized coatings for fire safety exceeded our expectations.",
    rating: 5,
    role: "Safety Consultant"
  }
]

export default function TestimonialsSection() {
  return (
    <section className="py-24 bg-white overflow-hidden relative">
      {/* Decorative text bg */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-[15rem] font-black text-gray-50 -z-0 select-none">
        FEEDBACK
      </div>

      <div className="container px-4 relative z-10">
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-secondary font-bold tracking-widest uppercase text-sm mb-4"
          >
            Client Success
          </motion.h2>
          <motion.h3 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl font-heading font-extrabold text-industrial-charcoal"
          >
            Built on <span className="text-secondary">Trust</span> and Results
          </motion.h3>
        </div>

        {/* Masonry or staggered grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.6 }}
            >
              <Card className="h-full border border-gray-100 shadow-lg hover:shadow-2xl transition-all duration-500 bg-white/80 backdrop-blur-sm rounded-[2rem] group">
                <CardContent className="p-10 flex flex-col h-full">
                  <div className="flex justify-between items-start mb-8">
                    <div className="bg-secondary/10 p-5 rounded-3xl group-hover:bg-secondary transition-colors duration-500">
                      <Quote className="h-6 w-6 text-secondary group-hover:text-white" />
                    </div>
                    <div className="flex gap-1">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className={`h-4 w-4 ${i < testimonial.rating ? "text-yellow-400 fill-yellow-400" : "text-gray-200"}`} />
                      ))}
                    </div>
                  </div>
                  
                  <p className="text-gray-600 italic mb-10 leading-relaxed text-lg">
                    "{testimonial.text}"
                  </p>
                  
                  <div className="mt-auto flex items-center gap-4">
                    <div className="w-14 h-14 rounded-2xl bg-gray-100 flex items-center justify-center text-gray-400">
                      <User className="h-8 w-8" />
                    </div>
                    <div>
                      <h4 className="font-bold text-lg text-industrial-charcoal leading-tight">{testimonial.name}</h4>
                      <p className="text-secondary text-xs font-bold uppercase tracking-wider mt-1">
                         {testimonial.role} @ {testimonial.company}
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
