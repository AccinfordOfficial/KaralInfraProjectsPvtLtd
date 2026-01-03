import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { useToast } from "@/hooks/use-toast"
import { Send, PhoneCall, Clock } from "lucide-react"

export default function QuickLeadForm() {
  const { toast } = useToast()

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    toast({
      title: "Inquiry Received!",
      description: "Our engineering lead will contact you within 24 hours.",
    })
  }

  return (
    <section className="py-24 bg-white relative overflow-hidden">
      {/* Decorative background elements */}
      <div className="absolute -top-24 -left-24 w-96 h-96 bg-secondary/5 rounded-full blur-3xl" />
      <div className="absolute -bottom-24 -right-24 w-96 h-96 bg-industrial-charcoal/5 rounded-full blur-3xl" />

      <div className="container px-4">
        <div className="max-w-6xl mx-auto flex flex-col lg:flex-row gap-16 items-center">
          {/* Left Side: Copy */}
          <div className="lg:w-1/2 space-y-8">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="space-y-4"
            >
              <h2 className="text-secondary font-bold tracking-widest uppercase text-sm">Get a Free Consultation</h2>
              <h3 className="text-4xl md:text-5xl font-heading font-extrabold text-industrial-charcoal leading-tight">
                Ready to Start Your Industrial Journey?
              </h3>
              <p className="text-gray-500 text-lg leading-relaxed">
                Provide us with some basic details about your project, and our experts will provide a detailed technical feasibility report and a cost estimate.
              </p>
            </motion.div>

            <motion.div 
               initial={{ opacity: 0, y: 20 }}
               whileInView={{ opacity: 1, y: 0 }}
               viewport={{ once: true }}
               transition={{ delay: 0.2 }}
               className="grid grid-cols-1 md:grid-cols-2 gap-6"
            >
               <div className="flex gap-4 items-center p-6 bg-gray-50 rounded-2xl border border-gray-100">
                  <div className="bg-secondary text-white p-3 rounded-xl shadow-lg shadow-secondary/20">
                    <PhoneCall className="h-6 w-6" />
                  </div>
                  <div>
                    <p className="text-gray-400 text-xs font-bold uppercase">Call Us Directly</p>
                    <p className="text-industrial-charcoal font-bold">+91 98765 43210</p>
                  </div>
               </div>
               <div className="flex gap-4 items-center p-6 bg-gray-50 rounded-2xl border border-gray-100">
                  <div className="bg-industrial-charcoal text-white p-3 rounded-xl shadow-lg shadow-industrial-charcoal/20">
                    <Clock className="h-6 w-6" />
                  </div>
                  <div>
                    <p className="text-gray-400 text-xs font-bold uppercase">Response Time</p>
                    <p className="text-industrial-charcoal font-bold">Under 24 Hours</p>
                  </div>
               </div>
            </motion.div>
          </div>

          {/* Right Side: Form */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="lg:w-1/2 w-full bg-white p-8 md:p-12 rounded-[2.5rem] shadow-2xl border border-gray-50 relative z-10"
          >
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-xs font-bold text-gray-500 uppercase ml-1">Full Name</label>
                  <Input placeholder="E.g. John Doe" className="rounded-xl h-12 bg-gray-50/50" required />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold text-gray-500 uppercase ml-1">Company Name</label>
                  <Input placeholder="E.g. Apex Industries" className="rounded-xl h-12 bg-gray-50/50" />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-xs font-bold text-gray-500 uppercase ml-1">Work Email</label>
                  <Input type="email" placeholder="john@company.com" className="rounded-xl h-12 bg-gray-50/50" required />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold text-gray-500 uppercase ml-1">Phone Number</label>
                  <Input type="tel" placeholder="+91 00000 00000" className="rounded-xl h-12 bg-gray-50/50" required />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-xs font-bold text-gray-500 uppercase ml-1">Service Required</label>
                  <Select>
                    <SelectTrigger className="rounded-xl h-12 bg-gray-50/50">
                      <SelectValue placeholder="Select Service" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="fabrication">Fabrication</SelectItem>
                      <SelectItem value="painting">Industrial Painting</SelectItem>
                      <SelectItem value="vehicles">Heavy Vehicles</SelectItem>
                      <SelectItem value="civil">Civil Works</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold text-gray-500 uppercase ml-1">Budget Range</label>
                  <Select>
                    <SelectTrigger className="rounded-xl h-12 bg-gray-50/50">
                      <SelectValue placeholder="Select Range" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="small">&lt; 5 Lakhs</SelectItem>
                      <SelectItem value="medium">5 - 20 Lakhs</SelectItem>
                      <SelectItem value="large">20 - 50 Lakhs</SelectItem>
                      <SelectItem value="enterprise">50 Lakhs +</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-xs font-bold text-gray-500 uppercase ml-1">Brief Description</label>
                <Textarea placeholder="Tell us a bit about your project requirements..." className="rounded-2xl min-h-[120px] bg-gray-50/50" required />
              </div>

              <Button type="submit" className="w-full bg-secondary hover:bg-secondary/90 text-white font-bold h-14 rounded-xl text-lg shadow-lg shadow-secondary/20 transition-all hover:scale-[1.02]">
                Submit Inquiry <Send className="ml-2 h-5 w-5" />
              </Button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
