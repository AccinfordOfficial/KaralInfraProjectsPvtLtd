import ServiceTemplate from "@/components/layout/ServiceTemplate"

export default function IndustrialPainting() {
  const data = {
    title: "Industrial Painting",
    subtitle: "Protecting your industrial assets with advanced coating technology.",
    description: "Specialized industrial painting and coating services.",
    heroImage: "/images/painting.png",
    overview: "Our industrial painting services go beyond aesthetics. We provide advanced protective coatings designed to withstand harsh environments, prevent corrosion, and extend the lifespan of your structures.",
    offers: [
      "Anti-Corrosive Coatings",
      "Epoxy & Polyurethane Flooring",
      "Structural Steel Painting",
      "High-Temperature Coatings",
      "Surface Sandblasting",
      "Heat Reflective Paints"
    ],
    processSteps: [
      { title: "Surface Prep", description: "Deep cleaning and sandblasting to ensure perfect coating adhesion." },
      { title: "Primer Application", description: "Applying specialized primers for target environments." },
      { title: "Main Coating", description: "Uniform application of industrial-grade paints and finishes." },
      { title: "Protection Check", description: "Thickness and quality checks to ensure long-term durability." }
    ],
    tools: ["Airless Spray Guns", "Sandblasting Machines", "Thickness Gauges", "Industrial Grinders", "High-Pressure Washers"],
    whyChoose: [
      "Specialized coatings for extreme environments",
      "Minimal downtime during painting operations",
      "Eco-friendly and sustainable coating options",
      "Experienced application specialists"
    ],
    gallery: [
      "/images/painting.png"
    ]
  }

  return <ServiceTemplate {...data} />
}
