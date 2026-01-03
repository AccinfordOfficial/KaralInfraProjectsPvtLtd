import ServiceTemplate from "@/components/layout/ServiceTemplate"

export default function CivilWorks() {
  const data = {
    title: "Civil Works",
    subtitle: "Laying the foundation for industrial and sustainable growth.",
    description: "Expert civil engineering and construction services.",
    heroImage: "/images/civil.png",
    overview: "Our civil engineering team specializes in industrial foundations, structural builds, and infrastructure development. We combine traditional engineering wisdom with modern construction technology.",
    offers: [
      "Industrial Shed Foundations",
      "Reinforced Concrete Structures",
      "Drainage & Sewage Systems",
      "Professional Site Surveying",
      "Earthwork & Escavation",
      "Trenching & Pipeline Support"
    ],
    processSteps: [
      { title: "Soil Testing", description: "Comprehensive analysis to determine foundation requirements." },
      { title: "Site Preparation", description: "Grading, leveling, and excavation for structural stability." },
      { title: "Structural Build", description: "Pouring foundations and erecting primary civil structures." },
      { title: "Finishing", description: "Surface treatments and site clearing for project handover." }
    ],
    tools: ["Total Stations", "Excavators", "Concrete Mixers", "Soil Compactors", "Leveling Lasers"],
    whyChoose: [
      "Deep understanding of industrial load requirements",
      "Compliance with local and national building codes",
      "Use of durability-tested cement and materials",
      "Expert site management and engineering oversight"
    ],
    gallery: [
      "/images/civil.png"
    ]
  }

  return <ServiceTemplate {...data} />
}
