import { useState } from "react"
import { motion } from "framer-motion"
import { Dialog, DialogContent, DialogTrigger } from "@/components/ui/dialog"
import { Maximize2 } from "lucide-react"

const categories = ["All", "Fabrication", "Painting", "Civil Works", "Vehicles"]

const galleryImages = [
  { id: 1, category: "Fabrication", src: "/images/fabrication.png", title: "Heavy Steel Fabrication" },
  { id: 2, category: "Painting", src: "/images/painting.png", title: "Industrial Coating" },
  { id: 3, category: "Civil Works", src: "/images/civil.png", title: "Foundation Work" },
  { id: 4, category: "Vehicles", src: "/images/vehicles.png", title: "Hydra Crane Operations" },
  { id: 5, category: "Fabrication", src: "/images/hero.png", title: "Precision Welding" },
  { id: 6, category: "Painting", src: "/images/about.png", title: "Structure Protection" },
]

export default function Gallery() {
  const [filter, setFilter] = useState("All")

  const filteredImages = filter === "All" 
    ? galleryImages 
    : galleryImages.filter(img => img.category === filter)

  return (
    <div className="flex flex-col">
      {/* Header */}
      <section className="bg-industrial-charcoal py-20">
        <div className="container px-4 text-center">
          <h1 className="text-4xl md:text-6xl font-heading font-extrabold text-white mb-6">Our Work Gallery</h1>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            A visual showcase of our engineering precision and completed industrial projects.
          </p>
        </div>
      </section>

      {/* Gallery Grid */}
      <section className="py-24 bg-white">
        <div className="container px-4">
          {/* Filters */}
          <div className="flex flex-wrap justify-center gap-4 mb-16">
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                className={`px-8 py-3 rounded-full font-bold transition-all ${
                  filter === cat 
                  ? "bg-secondary text-white shadow-lg" 
                  : "bg-gray-100 text-gray-500 hover:bg-gray-200"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <motion.div 
            layout
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            {filteredImages.map((img) => (
              <motion.div
                layout
                key={img.id}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3 }}
                className="group relative h-80 rounded-2xl overflow-hidden shadow-lg"
              >
                <img 
                  src={img.src} 
                  alt={img.title} 
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-industrial-charcoal/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-8">
                  <span className="text-secondary font-bold text-xs uppercase tracking-widest mb-2">{img.category}</span>
                  <h3 className="text-white text-xl font-bold mb-4">{img.title}</h3>
                  <Dialog>
                    <DialogTrigger asChild>
                      <button 
                        className="bg-white/20 backdrop-blur-md text-white p-3 rounded-full hover:bg-secondary transition-colors w-fit"
                      >
                        <Maximize2 className="h-5 w-5" />
                      </button>
                    </DialogTrigger>
                    <DialogContent className="max-w-5xl bg-transparent border-none p-0 shadow-none">
                       <img src={img.src} alt={img.title} className="w-full h-auto rounded-xl shadow-2xl" />
                    </DialogContent>
                  </Dialog>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-gray-50 border-t">
        <div className="container px-4 text-center">
          <h2 className="text-3xl font-heading font-extrabold text-industrial-charcoal mb-8">Ready to see your project in our gallery?</h2>
          <button className="bg-secondary text-white px-10 py-4 rounded-full font-bold text-lg hover:bg-secondary/90 transition-all shadow-xl">
            Start Your Project
          </button>
        </div>
      </section>
    </div>
  )
}
