import { Flag, Code, Star, Zap } from "lucide-react"
import { Section } from "./Section.jsx"

export default function StatsSection({ delay = 0 }) {
  return (
    <Section delay={delay}>
      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-number">4</div>
          <div className="stat-content">
            <div className="stat-icon"><Flag size={16} /></div>
            <div className="stat-label">Projects Built</div>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-number">15</div>
          <div className="stat-content">
            <div className="stat-icon"><Code size={16} /></div>
            <div className="stat-label">Tech Stack</div>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-number">06</div>
          <div className="stat-content">
            <div className="stat-icon"><Star size={16} /></div>
            <div className="stat-label">Yrs Exp</div>
          </div>
        </div>
      </div>
    </Section>
  )
}


