import { Flag, Smile, Star } from "lucide-react"
import { Section } from "./Section.jsx"

export default function StatsSection({ delay = 0 }) {
  return (
    <Section delay={delay}>
      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-number">56+</div>
          <div className="stat-icon"><Flag size={16} /></div>
          <div className="stat-label">Projects</div>
        </div>
        <div className="stat-card">
          <div className="stat-number">23+</div>
          <div className="stat-icon"><Smile size={16} /></div>
          <div className="stat-label">Happy Clients</div>
        </div>
        <div className="stat-card">
          <div className="stat-number">06+</div>
          <div className="stat-icon"><Star size={16} /></div>
          <div className="stat-label">Year Expertise</div>
        </div>
      </div>
    </Section>
  )
}


