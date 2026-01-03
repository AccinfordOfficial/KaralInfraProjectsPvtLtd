import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Phone, Mail, MapPin, Send, Facebook, Instagram, Linkedin, Twitter } from "lucide-react"
import { useToast } from "@/hooks/use-toast"

export default function Contact() {
  const { toast } = useToast()

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    toast({
      title: "Message Sent!",
      description: "We have received your inquiry and will get back to you shortly.",
    })
  }

  return (
    <div className="flex flex-col">
      {/* Hero */}
      <section className="bg-industrial-charcoal py-20">
        <div className="container px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="text-4xl md:text-6xl font-heading font-extrabold text-white mb-6">Contact Us</h1>
            <p className="text-xl text-gray-400 max-w-2xl mx-auto">
              Have a project in mind? Reach out to our engineering experts today.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="py-24 bg-white">
        <div className="container px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            {/* Contact Info */}
            <div className="space-y-12">
              <div className="space-y-6">
                <h2 className="text-3xl font-heading font-extrabold text-industrial-charcoal">Get in Touch</h2>
                <p className="text-gray-600 text-lg leading-relaxed">
                  Whether you're looking for fabrication, painting, or heavy vehicle solutions, we're here to help. Fill out the form or use our contact details.
                </p>
              </div>

              <div className="space-y-8">
                <div className="flex gap-6 items-start">
                  <div className="bg-secondary/10 p-4 rounded-2xl shrink-0">
                    <Phone className="h-6 w-6 text-secondary" />
                  </div>
                  <div>
                    <h3 className="font-bold text-lg text-industrial-charcoal">Phone</h3>
                    <p className="text-gray-600">+91 98765 43210</p>
                    <p className="text-gray-600">+91 12345 67890</p>
                  </div>
                </div>

                <div className="flex gap-6 items-start">
                  <div className="bg-secondary/10 p-4 rounded-2xl shrink-0">
                    <Mail className="h-6 w-6 text-secondary" />
                  </div>
                  <div>
                    <h3 className="font-bold text-lg text-industrial-charcoal">Email</h3>
                    <p className="text-gray-600">info@karalinfra.com</p>
                    <p className="text-gray-600">support@karalinfra.com</p>
                  </div>
                </div>

                <div className="flex gap-6 items-start">
                  <div className="bg-secondary/10 p-4 rounded-2xl shrink-0">
                    <MapPin className="h-6 w-6 text-secondary" />
                  </div>
                  <div>
                    <h3 className="font-bold text-lg text-industrial-charcoal">Address</h3>
                    <p className="text-gray-600">123 Industrial Estate, Sector 7, Corporate Hub, India</p>
                  </div>
                </div>
              </div>

              <div className="pt-8">
                <h3 className="font-bold text-lg text-industrial-charcoal mb-6">Follow Us</h3>
                <div className="flex gap-4">
                  {[Facebook, Instagram, Linkedin, Twitter].map((Icon, i) => (
                    <a key={i} href="#" className="bg-gray-100 p-4 rounded-full text-industrial-charcoal hover:bg-secondary hover:text-white transition-all">
                      <Icon className="h-6 w-6" />
                    </a>
                  ))}
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div className="bg-gray-50 p-8 md:p-12 rounded-3xl shadow-xl">
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm font-bold uppercase tracking-wider text-gray-500">First Name</label>
                    <Input placeholder="John" className="bg-white" required />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-bold uppercase tracking-wider text-gray-500">Last Name</label>
                    <Input placeholder="Doe" className="bg-white" required />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold uppercase tracking-wider text-gray-500">Email Address</label>
                  <Input type="email" placeholder="john@example.com" className="bg-white" required />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold uppercase tracking-wider text-gray-500">Subject</label>
                  <Input placeholder="Project Inquiry" className="bg-white" required />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold uppercase tracking-wider text-gray-500">Message</label>
                  <Textarea placeholder="Tell us about your project..." className="bg-white min-h-[150px]" required />
                </div>
                <Button type="submit" className="w-full bg-secondary hover:bg-secondary/90 text-white font-bold h-14 text-lg">
                  Send Message <Send className="ml-2 h-5 w-5" />
                </Button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Map Placeholder */}
      <section className="h-[400px] w-full bg-gray-200 grayscale">
        <div className="w-full h-full flex items-center justify-center text-gray-400 font-bold">
           Google Map Integration Placeholder
        </div>
      </section>
    </div>
  )
}
