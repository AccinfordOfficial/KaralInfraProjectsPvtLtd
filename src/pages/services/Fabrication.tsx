import ServiceTemplate from "@/components/layout/ServiceTemplate"

export default function Fabrication() {
  const data = {
    title: "Fabrication",
    subtitle: "End-to-end industrial fabrication solutions for complex structures.",
    description: "High-quality industrial fabrication services.",
    heroImage: "/images/fabrication.png",
    overview: "At KaralInfra, we specialize in large-scale industrial fabrication. Our facilities are equipped with the latest technology to handle high-volume and complex fabrication requirements with precision.",
    offers: [
      "Structural Steel Fabrication",
      "Heavy Machinery Components",
      "Custom Enclosures & Tanks",
      "Precision Welding (MIG/TIG)",
      "Sheet Metal Processing",
      "Surface Polishing & Finishing"
    ],
    processSteps: [
      { title: "Design & Planning", description: "Detailed CAD designs and material planning for precise results." },
      { title: "Cutting & Shaping", description: "Laser and plasma cutting for high precision shaping of materials." },
      { title: "Assembly & Welding", description: "Expert assembly and heavy-duty welding by certified professionals." },
      { title: "Quality Check", description: "Rigorous testing and inspection before final delivery." }
    ],
    tools: ["Plasma Cutters", "CNC Machines", "TIG/MIG Welders", "Heavy Hydraulic Presses", "Bending Machines"],
    whyChoose: [
      "Cost-effective fabrication without quality loss",
      "Quick turnaround for industrial projects",
      "High-grade materials sourced from trusted suppliers",
      "Highly skilled and certified fabrication team"
    ],
    gallery: [
      "/images/fabrication.png"
    ]
  }

  return <ServiceTemplate {...data} />
}
