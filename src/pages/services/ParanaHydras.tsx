import ServiceTemplate from "@/components/layout/ServiceTemplate"

export default function ParanaHydras() {
  const data = {
    title: "Parana Hydras Vehicles",
    subtitle: "Heavy lifting and logistics solutions for industrial powerhouses.",
    description: "Maintenance and operation of heavy hydraulic vehicles.",
    heroImage: "/images/vehicles.png",
    overview: "We offer comprehensive solutions for Parana Hydras and other heavy hydraulic vehicles. From operational services to specialized maintenance, we ensure your heavy logistics remain uninterrupted.",
    offers: [
      "Heavy Material Lifting",
      "Vehicle Fleet Maintenance",
      "Professional Crane Operation",
      "Hydraulic System Repairs",
      "On-site Vehicle Support",
      "Emergency Fleet Recovery"
    ],
    processSteps: [
      { title: "Vehicle Audit", description: "Regular safety and performance checks for all heavy machinery." },
      { title: "Operational Plan", description: "Strategic planning for heavy lifting and transportation tasks." },
      { title: "Execution", description: "Safe and efficient operation by certified heavy vehicle drivers." },
      { title: "Maintenance", description: "Post-operation checks and routine hydraulic servicing." }
    ],
    tools: ["Hydraulic Test Benches", "Heavy-Duty Jacks", "Alignment Tools", "Precision Flow Meters", "Diagnostics Computers"],
    whyChoose: [
      "Certified and experienced machine operators",
      "Modern and well-maintained vehicle fleet",
      "Focus on safety and hazard avoidance",
      "Flexible leasing and service contracts"
    ],
    gallery: [
      "/images/vehicles.png"
    ]
  }

  return <ServiceTemplate {...data} />
}
