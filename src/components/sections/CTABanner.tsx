import { Button } from "@/components/ui/button"
import { Link } from "react-router-dom"
import { PhoneCall } from "lucide-react"

export default function CTABanner() {
  return (
    <section className="py-20 relative overflow-hidden">
      {/* Background with slant or pattern */}
      <div className="absolute inset-0 bg-secondary skew-y-1 transform origin-bottom-right" />
      
      <div className="container relative z-10 px-4 text-center">
        <div className="max-w-4xl mx-auto space-y-8">
          <h2 className="text-4xl md:text-6xl font-heading font-extrabold text-white leading-tight">
            Looking for Reliable <span className="text-industrial-charcoal">Infrastructure</span> Services?
          </h2>
          <p className="text-xl text-white/90 font-medium max-w-2xl mx-auto">
            Get in touch with us today for a free consultation and customized quote for your industrial or civil engineering needs.
          </p>
          <div className="flex flex-wrap justify-center gap-4 pt-4">
            <Button asChild size="lg" className="bg-industrial-charcoal hover:bg-industrial-slate text-white font-bold h-14 px-10 text-lg rounded-full">
              <Link to="/contact">Contact Us Now</Link>
            </Button>
            <a href="tel:+919876543210" className="flex items-center gap-3 bg-white text-secondary hover:bg-gray-100 h-14 px-10 rounded-full font-bold text-lg transition-colors">
              <PhoneCall className="h-6 w-6" />
              +91 98765 43210
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
