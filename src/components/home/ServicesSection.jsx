import { Wrench, User } from "lucide-react"
import { Section } from "./Section.jsx"

export default function ServicesSection({ delay = 0 }) {
  return (
    <Section delay={delay}>
      <div className="card-header">
        <div className="card-semi-header">
          <Wrench size={16} className="card-icon" />
          <p>What I Offer</p>
        </div>
        <h3>Services - Solutions Suite</h3>
      </div>
      <div className="services-grid">
        <div className="service-item">App Design</div>
        <div className="service-item">Web Development <User size={16} /></div>
        <div className="service-item">SEO <User size={16} /></div>
        <div className="service-item">Framer Devel</div>
      </div>
      <button className="btn btn-primary">View All Services</button>
    </Section>
  )
}


