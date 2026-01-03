import { motion } from "framer-motion"
import { Star, Quote, User, Building2 } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"

const allTestimonials = [
  {
    name: "Rajesh Kumar",
    company: "Global Steels Ltd",
    role: "Operational Manager",
    text: "KaralInfra's fabrication work is top-notch. They delivered ahead of schedule and the precision was exactly what our plant needed. Their team is extremely professional.",
    rating: 5,
    date: "Dec 2025"
  },
  {
    name: "Anita Sharma",
    company: "Metro Infrastructure",
    role: "Project Director",
    text: "Professional, reliable, and safe. Their civil works team handled our complex foundation project with remarkable expertise and adhered to all safety standards.",
    rating: 5,
    date: "Nov 2025"
  },
  {
    name: "Vikram Singh",
    company: "AutoParts Corp",
    role: "Plant Head",
    text: "The industrial painting job on our warehouse was flawless. Their team paid attention to every detail and used premium coatings as promised.",
    rating: 4,
    date: "Oct 2025"
  },
  {
    name: "Sanjay D.",
    company: "BuildRight Logistics",
    role: "Fleet Manager",
    text: "We rely on KaralInfra for our Hydra crane maintenance. Their response time is exceptional and their technical knowledge is unmatched in the region.",
    rating: 5,
    date: "Sep 2025"
  },
  {
    name: "Meera Iyer",
    company: "Industrial Parks India",
    role: "Safety Consultant",
    text: "A pleasure to work with a firm that takes safety as seriously as KaralInfra. Their specialized coatings for fire safety exceeded our expectations.",
    rating: 5,
    date: "Aug 2025"
  },
  {
    name: "Arjun Mehta",
    company: "Precision Tools Co.",
    role: "CEO",
    text: "From design to final fabrication, KaralInfra was a partner every step of the way. Their innovative approach saved us 15% on material costs.",
    rating: 5,
    date: "Jul 2025"
  }
]

export default function Testimonials() {
  return (
    <div className="flex flex-col">
      {/* Header */}
      <section className="bg-industrial-charcoal py-20 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-secondary/5 rounded-full translate-x-20 -translate-y-20 blur-3xl" />
        <div className="container px-4 text-center">
          <h1 className="text-4xl md:text-6xl font-heading font-extrabold text-white mb-6">Client Success Stories</h1>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            Discover why industry leaders trust KaralInfra for their most critical engineering projects.
          </p>
        </div>
      </section>

      {/* Featured Testimonial */}
      <section className="py-24 bg-white">
        <div className="container px-4">
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="max-w-5xl mx-auto rounded-[3rem] bg-secondary p-12 md:p-20 text-white relative overflow-hidden shadow-2xl"
          >
            <Quote className="h-32 w-32 absolute -top-4 -left-4 text-white/10" />
            <div className="relative z-10 flex flex-col items-center text-center space-y-8">
              <div className="flex gap-2">
                {[...Array(5)].map((_, i) => <Star key={i} className="h-6 w-6 fill-white text-white" />)}
              </div>
              <p className="text-2xl md:text-4xl font-heading font-bold italic leading-tight">
                "KaralInfra didn't just meet our deadlines; they redefined our expectations of what an industrial partner should be. Their commitment to engineering trust is visible in every weld."
              </p>
              <div className="space-y-2">
                <h4 className="text-xl font-bold uppercase tracking-widest">Siddharth Varma</h4>
                <p className="text-white/70 font-medium">Group Chairman, Varma Engineering & Logistics</p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* masonry style grid */}
      <section className="py-24 bg-gray-50">
        <div className="container px-4">
          <div className="columns-1 md:columns-2 lg:columns-3 gap-8 space-y-8">
            {allTestimonials.map((t, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="break-inside-avoid"
              >
                <Card className="border-none shadow-lg hover:shadow-2xl transition-all bg-white rounded-3xl overflow-hidden p-8">
                  <div className="flex justify-between items-start mb-6">
                    <div className="bg-secondary/10 p-4 rounded-2xl">
                      <Quote className="h-6 w-6 text-secondary" />
                    </div>
                    <div className="flex gap-1">
                      {[...Array(t.rating)].map((_, r) => <Star key={r} className="h-3 w-3 fill-yellow-500 text-yellow-500" />)}
                    </div>
                  </div>
                  <p className="text-gray-600 italic mb-8 leading-relaxed">"{t.text}"</p>
                  <div className="flex items-center gap-4 pt-6 border-t">
                    <div className="w-12 h-12 rounded-full bg-gray-100 flex items-center justify-center text-gray-400">
                      <User className="h-6 w-6" />
                    </div>
                    <div>
                      <h4 className="font-bold text-industrial-charcoal leading-tight">{t.name}</h4>
                      <div className="flex items-center gap-2 text-xs font-bold text-secondary uppercase tracking-wider mt-1">
                         <Building2 className="h-3 w-3" /> {t.company}
                      </div>
                    </div>
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Leave Feedback CTA */}
      <section className="py-24 bg-white">
        <div className="container px-4 text-center">
          <div className="max-w-2xl mx-auto space-y-8">
            <h2 className="text-3xl md:text-4xl font-heading font-extrabold text-industrial-charcoal">Are you a satisfied client?</h2>
            <p className="text-lg text-gray-500">
              We value your feedback. Share your experience working with KaralInfra and help us continue to build strength and engine trust.
            </p>
            <button className="bg-industrial-charcoal text-white font-bold px-10 py-4 rounded-full hover:bg-industrial-slate transition-all shadow-xl">
              Leave a Testimonial
            </button>
          </div>
        </div>
      </section>
    </div>
  )
}
