import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Calendar, User, ArrowRight, Tag, ChevronLeft, ChevronRight } from "lucide-react"
import { Link } from "react-router-dom"
import { Card, CardHeader, CardTitle, CardContent, CardFooter } from "@/components/ui/card"

const blogPosts = [
  {
    id: 1,
    title: "The Future of Steel Fabrication in Industrial Growth",
    excerpt: "How automated fabrication is changing the landscape of industrial structural developments.",
    date: "Dec 15, 2025",
    author: "Engr. Amit Sharma",
    category: "Fabrication",
    image: "/images/fabrication.png"
  },
  {
    id: 2,
    title: "Essential Safety Protocols for Heavy Vehicle Operations",
    excerpt: "A comprehensive guide to maintaining a zero-accident record in hydra crane and heavy material handling.",
    date: "Nov 28, 2025",
    author: "Safety Officer Rajesh",
    category: "Safety",
    image: "https://images.unsplash.com/photo-1586864387917-f579ae5259fb?q=80&w=2070&auto=format&fit=crop"
  },
  {
    id: 3,
    title: "Advanced Protective Coatings for Corrosive Environments",
    excerpt: "Choosing the right industrial paint for chemical plants and coastal infrastructure.",
    date: "Nov 10, 2025",
    author: "Dr. Sunita V.",
    category: "Industrial Painting",
    image: "/images/painting.png"
  },
  {
    id: 4,
    title: "Modern Foundations: Civil Works in Complex Terrains",
    excerpt: "Addressing the engineering challenges of laying foundations for high-load industrial structures.",
    date: "Oct 22, 2025",
    author: "Civil Lead Vikram",
    category: "Civil Works",
    image: "/images/civil.png"
  },
  {
    id: 5,
    title: "Leveraging Hydras for Efficient Material Logistics",
    excerpt: "Optimizing material movement on-site using specialized heavy hydraulic vehicles.",
    date: "Oct 05, 2025",
    author: "Logistics Expert Karan",
    category: "Vehicles",
    image: "/images/vehicles.png"
  },
  {
    id: 6,
    title: "Sustainability in Industrial Engineering: A Roadmap",
    excerpt: "Reducing carbon footprint and material waste through smart engineering practices.",
    date: "Sep 18, 2025",
    author: "Sustainability Team",
    category: "Innovation",
    image: "/images/about.png"
  },
  {
    id: 7,
    title: "The Role of CAD in Modern Structural Engineering",
    excerpt: "Detailed 3D modeling allows for zero-error fabrication and faster project assembly.",
    date: "Sep 05, 2025",
    author: "Designer Sneha",
    category: "Design",
    image: "https://images.unsplash.com/photo-1531403009284-440f080d1e12?q=80&w=2070&auto=format&fit=crop"
  },
  {
    id: 8,
    title: "Bridge Construction: Foundations for the Future",
    excerpt: "Exploring the civil engineering feats required for multi-lane industrial bridges.",
    date: "Aug 25, 2025",
    author: "Engr. David M.",
    category: "Civil Works",
    image: "https://images.unsplash.com/photo-1545139224-7e9b2079da51?q=80&w=2070&auto=format&fit=crop"
  },
  {
    id: 9,
    title: "Optimizing Fleet Performance with Predictive Maintenance",
    excerpt: "How data-driven maintenance schedules keep heavy vehicles running without failure.",
    date: "Aug 12, 2025",
    author: "Fleet Mgr. Arjun",
    category: "Vehicles",
    image: "https://images.unsplash.com/photo-1517404212328-3c6427e186ee?q=80&w=2070&auto=format&fit=crop"
  },
  {
    id: 10,
    title: "Sandblasting Excellence: Pre-Coating Preparation",
    excerpt: "Why surface preparation is the most critical step in industrial painting and protection.",
    date: "Jul 30, 2025",
    author: "Coating Lead Rahul",
    category: "Industrial Painting",
    image: "https://images.unsplash.com/photo-1589939705384-5185137a7f0f?q=80&w=2070&auto=format&fit=crop"
  }
]

const POSTS_PER_PAGE = 6

export default function Blogs() {
  const [currentPage, setCurrentPage] = useState(1)
  
  const totalPages = Math.ceil(blogPosts.length / POSTS_PER_PAGE)
  const currentPosts = blogPosts.slice((currentPage - 1) * POSTS_PER_PAGE, currentPage * POSTS_PER_PAGE)

  const paginate = (pageNumber: number) => {
    setCurrentPage(pageNumber)
    window.scrollTo({ top: 0, behavior: "smooth" })
  }

  return (
    <div className="flex flex-col">
      {/* Header */}
      <section className="bg-industrial-charcoal py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-10" />
        <div className="container px-4 text-center relative z-10">
          <motion.h1 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-7xl font-heading font-extrabold text-white mb-6"
          >
            Engineering <span className="text-secondary">Insights</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="text-xl text-gray-400 max-w-2xl mx-auto"
          >
            Stay updated with the latest trends, safety protocols, and technical breakthroughs in industrial and civil engineering.
          </motion.p>
        </div>
      </section>

      {/* Blog Grid */}
      <section className="py-24 bg-white min-h-[800px]">
        <div className="container px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
            <AnimatePresence mode="wait">
              {currentPosts.map((post, index) => (
                <motion.div
                  key={post.id}
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.3, delay: index * 0.05 }}
                >
                  <Card className="h-full border-none shadow-lg hover:shadow-2xl transition-all duration-500 flex flex-col group bg-white overflow-hidden rounded-[2rem]">
                    <div className="relative h-64 overflow-hidden">
                      <img 
                        src={post.image} 
                        alt={post.title} 
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                      />
                      <div className="absolute top-6 left-6">
                        <span className="bg-secondary text-white px-5 py-2 rounded-2xl text-[10px] font-black uppercase tracking-[0.2em] flex items-center gap-2 shadow-xl">
                          <Tag className="h-3 w-3" /> {post.category}
                        </span>
                      </div>
                    </div>
                    <CardHeader className="p-8 pb-0">
                      <div className="flex items-center gap-4 text-[10px] font-black text-gray-400 uppercase tracking-widest mb-4">
                        <span className="flex items-center gap-1.5"><Calendar className="h-3.5 w-3.5 text-secondary" /> {post.date}</span>
                        <div className="w-1.5 h-1.5 rounded-full bg-gray-200" />
                        <span className="flex items-center gap-1.5"><User className="h-3.5 w-3.5 text-secondary" /> {post.author}</span>
                      </div>
                      <Link to={`/blogs/${post.id}`}>
                        <CardTitle className="text-2xl font-black text-industrial-charcoal group-hover:text-secondary transition-colors leading-tight mb-4">
                          {post.title}
                        </CardTitle>
                      </Link>
                    </CardHeader>
                    <CardContent className="p-8 pt-0">
                      <p className="text-gray-500 leading-relaxed text-sm line-clamp-3">
                        {post.excerpt}
                      </p>
                    </CardContent>
                    <CardFooter className="mt-auto p-8 pt-0">
                      <Link to={`/blogs/${post.id}`} className="inline-flex items-center gap-2 text-secondary font-black text-xs uppercase tracking-widest group-hover:gap-4 transition-all">
                        Read Story <ArrowRight className="h-4 w-4" />
                      </Link>
                    </CardFooter>
                  </Card>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>

          {/* Pagination */}
          {totalPages > 1 && (
            <div className="mt-24 flex justify-center items-center gap-4">
              <button 
                onClick={() => paginate(Math.max(1, currentPage - 1))}
                disabled={currentPage === 1}
                className="w-12 h-12 rounded-2xl bg-gray-50 text-gray-400 flex items-center justify-center hover:bg-secondary hover:text-white transition-all disabled:opacity-30 disabled:hover:bg-gray-50 disabled:hover:text-gray-400"
              >
                <ChevronLeft className="h-6 w-6" />
              </button>
              
              <div className="flex gap-2">
                {Array.from({ length: totalPages }, (_, i) => i + 1).map(n => (
                  <button 
                    key={n}
                    onClick={() => paginate(n)}
                    className={`w-12 h-12 rounded-2xl font-black text-xs transition-all ${
                      currentPage === n 
                      ? "bg-secondary text-white shadow-xl shadow-secondary/20 scale-110" 
                      : "bg-gray-50 text-gray-400 hover:bg-gray-100"
                    }`}
                  >
                    {n < 10 ? `0${n}` : n}
                  </button>
                ))}
              </div>

              <button 
                onClick={() => paginate(Math.min(totalPages, currentPage + 1))}
                disabled={currentPage === totalPages}
                className="w-12 h-12 rounded-2xl bg-gray-50 text-gray-400 flex items-center justify-center hover:bg-secondary hover:text-white transition-all disabled:opacity-30 disabled:hover:bg-gray-50 disabled:hover:text-gray-400"
              >
                <ChevronRight className="h-6 w-6" />
              </button>
            </div>
          )}
        </div>
      </section>

      {/* Newsletter */}
      <section className="py-24 bg-gray-50">
        <div className="container px-4">
          <div className="max-w-5xl mx-auto rounded-[3rem] bg-industrial-charcoal p-12 md:p-24 text-center space-y-10 relative overflow-hidden shadow-2xl">
            <div className="absolute top-0 right-0 w-80 h-80 bg-secondary/5 rounded-full translate-x-1/3 -translate-y-1/3 blur-3xl" />
            <div className="absolute bottom-0 left-0 w-80 h-80 bg-white/5 rounded-full -translate-x-1/3 translate-y-1/3 blur-3xl" />
            
            <div className="space-y-4">
               <h2 className="text-secondary font-black tracking-[0.3em] uppercase text-xs">Newsletter</h2>
               <h3 className="text-4xl md:text-5xl font-heading font-extrabold text-white">Subscribe to Tech Alerts</h3>
            </div>
            <p className="text-gray-400 max-w-xl mx-auto text-lg">
              Get the latest engineering insights, safety updates, and company news delivered directly to your inbox.
            </p>
            <form className="flex flex-col sm:flex-row gap-4 max-w-xl mx-auto pt-6" onSubmit={(e) => e.preventDefault()}>
              <input 
                type="email" 
                placeholder="Enter your professional email" 
                className="flex-1 bg-white/5 border border-white/10 rounded-2xl px-8 py-5 text-white focus:outline-none focus:border-secondary transition-colors text-lg"
              />
              <button className="bg-secondary text-white font-black uppercase tracking-widest text-xs px-10 py-5 rounded-2xl hover:bg-secondary/90 transition-all shadow-xl shadow-secondary/20 active:scale-95">
                Join Now
              </button>
            </form>
          </div>
        </div>
      </section>
    </div>
  )
}
