import { Star } from "lucide-react"
import { Section } from "./Section.jsx"

export default function ClientsSection({ delay = 0 }) {
  return (
    <Section delay={delay}>
      <div className="card-header">
        <div className="card-semi-header">
          <Star size={16} className="card-icon" />
          <p>Trusted By</p>
        </div>
        <h3>My Clients - Satisfied Partners</h3>
      </div>
      <div className="clients-grid">
        <div className="client-logo">TikTok</div>
        <div className="client-logo">Spotify</div>
        <div className="client-logo">Facebook</div>
        <div className="client-logo">YouTube</div>
        <div className="client-logo">Pinterest</div>
        <div className="client-logo">Discord</div>
        <div className="client-logo">Instagram</div>
      </div>
    </Section>
  )
}


