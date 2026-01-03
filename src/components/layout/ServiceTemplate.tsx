import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Link } from "react-router-dom"
import { ArrowRight, CheckCircle2 } from "lucide-react"

interface ServicePageProps {
  title: string
  subtitle: string
  description: string
  heroImage: string
  overview: string
  offers: string[]
  processSteps: { title: string; description: string }[]
  tools: string[]
  whyChoose: string[]
  gallery: string[]
}

export default function ServiceTemplate({
  title,
  subtitle,
  description,
  heroImage,
  overview,
  offers,
  processSteps,
  tools,
  whyChoose,
  gallery
}: ServicePageProps) {
  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative h-[60vh] min-h-[400px] flex items-center overflow-hidden">
        <div 
          className="absolute inset-0 bg-cover bg-center z-0"
          style={{ backgroundImage: `url('${heroImage}')` }}
        >
          <div className="absolute inset-0 bg-industrial-charcoal/70" />
        </div>
        <div className="container relative z-10 px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-4xl md:text-6xl font-heading font-extrabold text-white mb-6 uppercase tracking-tight">
              {title}
            </h1>
            <p className="text-xl text-gray-300 max-w-2xl mx-auto">
              {subtitle}
            </p>
          </motion.div>
        </div>
      </section>

      {/* Overview & Offers */}
      <section className="py-24 bg-white">
        <div className="container px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
            <div className="space-y-8">
              <div className="space-y-4">
                <h2 className="text-secondary font-bold tracking-widest uppercase text-sm">Overview</h2>
                <h3 className="text-3xl md:text-4xl font-heading font-extrabold text-industrial-charcoal">
                  Professional Industrial Engineering Solutions
                </h3>
              </div>
              <p className="text-lg text-gray-600 leading-relaxed">
                {overview}
              </p>
              <div className="pt-4">
                <h4 className="font-bold text-xl mb-6 text-industrial-charcoal">What We Offer</h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {offers.map((offer, index) => (
                    <div key={index} className="flex items-center gap-3 p-4 bg-gray-50 rounded-xl">
                      <CheckCircle2 className="h-5 w-5 text-secondary shrink-0" />
                      <span className="font-medium text-gray-700">{offer}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
            <div className="relative rounded-2xl overflow-hidden shadow-2xl">
              <img src={gallery[0]} alt={title} className="w-full h-auto" />
            </div>
          </div>
        </div>
      </section>

      {/* Process Steps */}
      <section className="py-24 bg-gray-50">
        <div className="container px-4">
          <div className="text-center mb-16 space-y-4">
            <h2 className="text-secondary font-bold tracking-widest uppercase text-sm">Our Execution</h2>
            <h3 className="text-3xl md:text-4xl font-heading font-extrabold text-industrial-charcoal">
              Project Execution Process
            </h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {processSteps.map((step, index) => (
              <div key={index} className="relative p-8 bg-white rounded-2xl shadow-lg border-b-4 border-secondary">
                <div className="absolute -top-4 -left-4 w-12 h-12 bg-industrial-charcoal text-white rounded-full flex items-center justify-center font-bold text-xl">
                  {index + 1}
                </div>
                <h4 className="font-bold text-xl mb-4 mt-2">{step.title}</h4>
                <p className="text-gray-500 text-sm leading-relaxed">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Tools & Why Choose */}
      <section className="py-24 bg-white">
        <div className="container px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
            <div>
              <h3 className="text-2xl font-heading font-extrabold text-industrial-charcoal mb-8 border-l-4 border-secondary pl-4">
                Tools & Equipment
              </h3>
              <div className="flex flex-wrap gap-3">
                {tools.map((tool, index) => (
                  <span key={index} className="px-5 py-2.5 bg-gray-100 rounded-full font-bold text-gray-700 text-sm">
                    {tool}
                  </span>
                ))}
              </div>
            </div>
            <div>
              <h3 className="text-2xl font-heading font-extrabold text-industrial-charcoal mb-8 border-l-4 border-secondary pl-4">
                Why Choose Our Service?
              </h3>
              <ul className="space-y-4">
                {whyChoose.map((point, index) => (
                  <li key={index} className="flex gap-4 items-start">
                    <div className="w-6 h-6 rounded-full bg-secondary/20 flex items-center justify-center shrink-0 mt-1">
                      <div className="w-2 h-2 rounded-full bg-secondary" />
                    </div>
                    <span className="text-gray-600 font-medium leading-tight">{point}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-20 bg-industrial-charcoal text-white">
        <div className="container px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-heading font-extrabold mb-8">
            Ready to Start with Our {title} Services?
          </h2>
          <Button asChild size="lg" className="bg-secondary hover:bg-secondary/90 text-white font-bold h-14 px-10 text-lg rounded-full">
            <Link to="/contact">Get a Personalized Quote</Link>
          </Button>
        </div>
      </section>
    </div>
  )
}
