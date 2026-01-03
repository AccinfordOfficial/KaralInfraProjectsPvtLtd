import * as React from "react"
import { Link } from "react-router-dom"
import { cn } from "@/lib/utils"
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
  navigationMenuTriggerStyle,
} from "@/components/ui/navigation-menu"
import { Menu, X, Hammer, Paintbrush, Truck, Construction } from "lucide-react"
import { Button } from "@/components/ui/button"

const services = [
  {
    title: "Fabrication",
    href: "/services/fabrication",
    description: "High-quality industrial fabrication services for various structural needs.",
    icon: Hammer,
  },
  {
    title: "Industrial Painting",
    href: "/services/industrial-painting",
    description: "Specialized painting and coating for industrial equipment and structures.",
    icon: Paintbrush,
  },
  {
    title: "Parana Hydras Vehicles",
    href: "/services/parana-hydras",
    description: "Heavy vehicle solutions for industrial lifting and transportation.",
    icon: Truck,
  },
  {
    title: "Civil Works",
    href: "/services/civil-works",
    description: "Expert civil engineering and construction services for industrial projects.",
    icon: Construction,
  },
]

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false)

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-20 items-center justify-between">
        <div className="flex items-center gap-2">
          <Link to="/" className="flex items-center">
            <img 
              src="/logo.png" 
              alt="KaralInfra Projects Private Limited" 
              className="h-12 md:h-16 w-auto object-contain"
            />
          </Link>
        </div>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center space-x-6">
          <NavigationMenu>
            <NavigationMenuList>
              <NavigationMenuItem>
                <Link to="/">
                  <NavigationMenuLink className={navigationMenuTriggerStyle()}>
                    Home
                  </NavigationMenuLink>
                </Link>
              </NavigationMenuItem>
              <NavigationMenuItem>
                <Link to="/about">
                  <NavigationMenuLink className={navigationMenuTriggerStyle()}>
                    About Us
                  </NavigationMenuLink>
                </Link>
              </NavigationMenuItem>
              <NavigationMenuItem>
                <NavigationMenuTrigger>Services</NavigationMenuTrigger>
                <NavigationMenuContent>
                  <ul className="grid w-[500px] gap-3 p-4 md:grid-cols-2">
                    {services.map((service) => (
                      <ListItem
                        key={service.title}
                        title={service.title}
                        href={service.href}
                        icon={<service.icon className="h-5 w-5 text-secondary" />}
                      >
                        {service.description}
                      </ListItem>
                    ))}
                  </ul>
                </NavigationMenuContent>
              </NavigationMenuItem>
              <NavigationMenuItem>
                <Link to="/gallery">
                  <NavigationMenuLink className={navigationMenuTriggerStyle()}>
                    Gallery
                  </NavigationMenuLink>
                </Link>
              </NavigationMenuItem>
              <NavigationMenuItem>
                <Link to="/blogs">
                  <NavigationMenuLink className={navigationMenuTriggerStyle()}>
                    Blogs
                  </NavigationMenuLink>
                </Link>
              </NavigationMenuItem>
              <NavigationMenuItem>
                <Link to="/contact">
                  <NavigationMenuLink className={navigationMenuTriggerStyle()}>
                    Contact
                  </NavigationMenuLink>
                </Link>
              </NavigationMenuItem>
            </NavigationMenuList>
          </NavigationMenu>
          <Button asChild className="bg-secondary hover:bg-secondary/90 text-white font-bold">
            <Link to="/contact">Get accurate Quote</Link>
          </Button>
        </nav>

        {/* Mobile Menu Button */}
        <div className="md:hidden">
          <Button variant="ghost" size="icon" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
            {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </Button>
        </div>
      </div>

      {/* Mobile Navigation */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-background border-t p-4 space-y-4">
          <Link to="/" className="block py-2 text-lg font-medium" onClick={() => setMobileMenuOpen(false)}>Home</Link>
          <Link to="/about" className="block py-2 text-lg font-medium" onClick={() => setMobileMenuOpen(false)}>About Us</Link>
          <div className="py-2">
            <p className="text-lg font-medium mb-2">Services</p>
            <div className="grid grid-cols-1 gap-2 pl-4">
              {services.map((service) => (
                <Link
                  key={service.title}
                  to={service.href}
                  className="block py-1 text-muted-foreground"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {service.title}
                </Link>
              ))}
            </div>
          </div>
          <Link to="/gallery" className="block py-2 text-lg font-medium" onClick={() => setMobileMenuOpen(false)}>Gallery</Link>
          <Link to="/blogs" className="block py-2 text-lg font-medium" onClick={() => setMobileMenuOpen(false)}>Blogs</Link>
          <Link to="/contact" className="block py-2 text-lg font-medium" onClick={() => setMobileMenuOpen(false)}>Contact</Link>
          <Button className="w-full bg-secondary text-white font-bold">Get a Quote</Button>
        </div>
      )}
    </header>
  )
}

const ListItem = React.forwardRef<
  React.ElementRef<"a">,
  React.ComponentPropsWithoutRef<"a"> & { icon?: React.ReactNode }
>(({ className, title, children, icon, ...props }, ref) => {
  return (
    <li>
      <NavigationMenuLink asChild>
        <Link
          ref={ref}
          to={props.href || "#"}
          className={cn(
            "block select-none space-y-1 rounded-md p-3 leading-none no-underline outline-none transition-colors hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground",
            className
          )}
        >
          <div className="flex items-center gap-2 mb-1">
            {icon}
            <div className="text-sm font-bold leading-none">{title}</div>
          </div>
          <p className="line-clamp-2 text-sm leading-snug text-muted-foreground">
            {children}
          </p>
        </Link>
      </NavigationMenuLink>
    </li>
  )
})
ListItem.displayName = "ListItem"
