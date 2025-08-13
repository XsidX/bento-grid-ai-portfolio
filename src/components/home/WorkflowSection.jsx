import { Star, Target, FileText, Ruler, Settings, Sparkles } from "lucide-react"
import { Section } from "./Section.jsx"

export default function WorkflowSection({ delay = 0 }) {
  return (
    <Section delay={delay}>
      <div className="card-header">
        <div className="card-semi-header">
          <Star size={16} className="card-icon" />
          <p>My Process</p>
        </div>
        <h3>Workflow Highlights</h3>
      </div>
      <div className="tech-grid social-links-grid">
        <div className="tech-item social-item">
          <span className="social-icon"><Target size={16} /></span>
          <span>Goals & Objectives</span>
        </div>
        <div className="tech-item social-item">
          <span className="social-icon"><FileText size={16} /></span>
          <span>Research</span>
        </div>
        <div className="tech-item social-item">
          <span className="social-icon"><Ruler size={16} /></span>
          <span>Wireframe</span>
        </div>
        <div className="tech-item social-item">
          <span className="social-icon"><Settings size={16} /></span>
          <span>Prototyping</span>
        </div>
        <div className="tech-item social-item">
          <span className="social-icon"><Sparkles size={16} /></span>
          <span>Finalize Design</span>
        </div>
      </div>
    </Section>
  )
}


