import { motion } from "framer-motion"
import { Shield, Target, Users, Award, CheckCircle2 } from "lucide-react"

export default function About() {
  const values = [
    {
      icon: Shield,
      title: "Uncompromising Quality",
      description: "We adhere to the highest standards of engineering and fabrication to ensure every project is built to last."
    },
    {
      icon: Target,
      title: "Precision Engineering",
      description: "Our focus on detail and accuracy allows us to tackle the most complex industrial challenges with confidence."
    },
    {
      icon: Users,
      title: "Customer-Centric Approach",
      description: "We build lasting relationships by understanding our clients' needs and delivering beyond expectations."
    },
    {
      icon: Award,
      title: "Safety Excellence",
      description: "A hazard-free environment is our priority. We implement rigorous safety protocols across all our sites."
    }
  ]

  const milestones = [
    { year: "2010", event: "KaralInfra founded with a focus on industrial fabrication." },
    { year: "2014", event: "Expanded services to include heavy vehicle solutions and hydra cranes." },
    { year: "2018", event: "Established dedicated civil works division for industrial infrastructure." },
    { year: "2023", event: "Recognized as a leading engineering partner for major regional industries." },
  ]

  return (
    <div className="flex flex-col">
      {/* Hero */}
      <section className="bg-industrial-charcoal py-24 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-1/3 h-full bg-secondary/10 skew-x-12 translate-x-20" />
        <div className="container px-4 text-center lg:text-left">
          <div className="max-w-3xl">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
              <h1 className="text-4xl md:text-7xl font-heading font-extrabold text-white mb-6 uppercase tracking-tight">
                Engineering <span className="text-secondary">Trust</span>. <br/> Building the Future.
              </h1>
              <p className="text-xl text-gray-400 leading-relaxed">
                Since 2010, KaralInfra has been at the forefront of providing end-to-end industrial and civil engineering solutions. We combine expertise with innovation to deliver excellence.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-24 bg-white">
        <div className="container px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="p-12 rounded-3xl bg-gray-50 border-l-8 border-secondary"
            >
              <h2 className="text-3xl font-heading font-extrabold text-industrial-charcoal mb-6">Our Mission</h2>
              <p className="text-lg text-gray-600 leading-relaxed">
                To provide high-quality, cost-effective infrastructure and engineering services that empower industries to grow safely and efficiently. We strive to be the most reliable partner in every project we undertake.
              </p>
            </motion.div>
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="p-12 rounded-3xl bg-industrial-charcoal text-white"
            >
              <h2 className="text-3xl font-heading font-extrabold mb-6">Our Vision</h2>
              <p className="text-lg text-gray-400 leading-relaxed">
                To become a global leader in industrial engineering and civil works, recognized for our commitment to quality, innovation, and sustainable infrastructure development.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Stats with background image */}
      <section className="py-24 relative">
        <div className="absolute inset-0 bg-fixed bg-cover bg-center z-0" style={{ backgroundImage: "url('/images/painting.png')" }}>
          <div className="absolute inset-0 bg-industrial-charcoal/85" />
        </div>
        <div className="container relative z-10 px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-12 text-center">
            {[
              { val: "15+", label: "Years in Business" },
              { val: "500+", label: "Projects Delivered" },
              { val: "120+", label: "Expert Workers" },
              { val: "100%", label: "Client Satisfaction" },
            ].map((stat, i) => (
              <div key={i} className="space-y-2">
                <div className="text-5xl font-extrabold text-secondary font-heading">{stat.val}</div>
                <div className="text-gray-400 uppercase tracking-widest text-sm font-bold">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-24 bg-white">
        <div className="container px-4">
          <div className="text-center mb-20">
            <h2 className="text-secondary font-bold tracking-widest uppercase text-sm mb-4">Our DNA</h2>
            <h3 className="text-4xl md:text-5xl font-heading font-extrabold text-industrial-charcoal">The Values We Live By</h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((v, i) => (
              <motion.div 
                key={i}
                whileHover={{ y: -10 }}
                className="p-8 rounded-2xl bg-gray-50 hover:bg-white hover:shadow-2xl transition-all duration-300"
              >
                <div className="w-14 h-14 bg-secondary text-white rounded-xl flex items-center justify-center mb-6">
                  <v.icon className="h-7 w-7" />
                </div>
                <h4 className="text-xl font-bold text-industrial-charcoal mb-4">{v.title}</h4>
                <p className="text-gray-500 text-sm leading-relaxed">{v.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline/History */}
      <section className="py-24 bg-gray-50">
        <div className="container px-4">
          <div className="flex flex-col lg:flex-row gap-20">
            <div className="lg:w-1/3">
              <h2 className="text-3xl font-heading font-extrabold text-industrial-charcoal mb-6 border-l-4 border-secondary pl-6">Our Journey</h2>
              <p className="text-gray-600 text-lg leading-relaxed">
                From a small fabrication shop to a multi-disciplinary engineering firm, our growth has been fueled by a relentless pursuit of excellence.
              </p>
            </div>
            <div className="lg:w-2/3 space-y-12">
              {milestones.map((m, i) => (
                <div key={i} className="flex gap-8 group">
                  <div className="text-3xl font-heading font-black text-secondary/30 group-hover:text-secondary transition-colors shrink-0">
                    {m.year}
                  </div>
                  <div className="pt-2">
                    <p className="text-xl font-medium text-gray-700 leading-tight">{m.event}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Team CTA */}
      <section className="py-24 bg-white">
        <div className="container px-4 text-center">
          <div className="inline-flex items-center gap-3 px-6 py-2 rounded-full bg-secondary/10 mb-8">
            <CheckCircle2 className="h-5 w-5 text-secondary" />
            <span className="text-secondary font-bold text-sm tracking-wide">ISO 9001:2015 CERTIFIED</span>
          </div>
          <h2 className="text-4xl font-heading font-extrabold text-industrial-charcoal mb-8">Work with Industry Experts</h2>
          <p className="text-gray-500 max-w-2xl mx-auto mb-12">
            Our team of engineers and technicians is ready to bring your next infrastructure project to life with precision and care.
          </p>
          <button className="bg-industrial-charcoal text-white px-10 py-4 rounded-full font-bold text-lg hover:bg-industrial-slate transition-all shadow-xl">
            Contact Our Experts
          </button>
        </div>
      </section>
    </div>
  )
}
