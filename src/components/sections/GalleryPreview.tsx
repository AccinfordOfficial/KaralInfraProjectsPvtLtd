import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Link } from "react-router-dom"
import { ArrowRight } from "lucide-react"

const projects = [
  { title: "Heavy Fabrication", category: "Industrial", image: "/images/fabrication.png" },
  { title: "Precision Painting", category: "Coating", image: "/images/painting.png" },
  { title: "Civil Infrastructure", category: "Construction", image: "/images/civil.png" },
  { title: "Heavy Logistics", category: "Vehicles", image: "/images/vehicles.png" },
]

export default function GalleryPreview() {
  return (
    <section className="py-24 bg-white">
      <div className="container px-4">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
          <div className="space-y-4">
            <h2 className="text-secondary font-bold tracking-widest uppercase text-sm">Our Portfolio</h2>
            <h3 className="text-4xl md:text-5xl font-heading font-extrabold text-industrial-charcoal">
              Captured Excellence
            </h3>
          </div>
          <Button asChild variant="outline" className="border-industrial-charcoal text-industrial-charcoal hover:bg-industrial-charcoal hover:text-white font-bold h-12 px-6">
            <Link to="/gallery">View Full Gallery <ArrowRight className="ml-2 h-4 w-4" /></Link>
          </Button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              className="group relative h-72 rounded-xl overflow-hidden cursor-pointer"
            >
              <img 
                src={project.image} 
                alt={project.title} 
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-industrial-charcoal/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6">
                <span className="text-secondary text-xs font-bold uppercase tracking-widest mb-1">{project.category}</span>
                <p className="text-white font-bold text-lg">{project.title}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
