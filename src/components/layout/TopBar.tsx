import { Phone, Mail, Facebook, Twitter, Instagram, Linkedin } from "lucide-react"

export default function TopBar() {
  return (
    <div className="bg-secondary text-white py-2">
      <div className="container flex flex-col md:flex-row justify-between items-center px-4">
        <div className="flex flex-col md:flex-row items-center gap-4 md:gap-8">
          <a href="tel:+919876543210" className="flex items-center gap-2 text-sm hover:text-white/80 transition-colors">
            <Phone className="h-4 w-4" />
            <span>+91 98765 43210</span>
          </a>
          <a href="mailto:info@karalinfra.com" className="flex items-center gap-2 text-sm hover:text-white/80 transition-colors">
            <Mail className="h-4 w-4" />
            <span>info@karalinfra.com</span>
          </a>
        </div>
        <div className="flex items-center gap-4 mt-2 md:mt-0">
          <a href="#" className="hover:text-white/80 transition-colors">
            <Facebook className="h-4 w-4" />
          </a>
          <a href="#" className="hover:text-white/80 transition-colors">
            <Instagram className="h-4 w-4" />
          </a>
          <a href="#" className="hover:text-white/80 transition-colors">
            <Linkedin className="h-4 w-4" />
          </a>
          <a href="#" className="hover:text-white/80 transition-colors">
            <Twitter className="h-4 w-4" />
          </a>
        </div>
      </div>
    </div>
  )
}
