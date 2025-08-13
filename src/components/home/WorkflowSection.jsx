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
        <h3>Work Process - Workflow Highlights</h3>
      </div>
      <div className="workflow">
        <div className="workflow-step">
          <div className="workflow-icon"><Target size={20} /></div>
          <span>Goals & Objectives</span>
        </div>
        <div className="workflow-step">
          <div className="workflow-icon"><FileText size={20} /></div>
          <span>Research</span>
        </div>
        <div className="workflow-step">
          <div className="workflow-icon"><Ruler size={20} /></div>
          <span>Wireframe</span>
        </div>
        <div className="workflow-step">
          <div className="workflow-icon"><Settings size={20} /></div>
          <span>Prototyping</span>
        </div>
        <div className="workflow-step">
          <div className="workflow-icon"><Sparkles size={20} /></div>
          <span>Finalize Design</span>
        </div>
      </div>
    </Section>
  )
}


