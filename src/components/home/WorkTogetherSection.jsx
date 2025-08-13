import { Crown, Mail, Calendar, User } from "lucide-react"
import { Section } from "./Section.jsx"

export default function WorkTogetherSection({ delay = 0 }) {
  return (
    <Section delay={delay}>
      <div className="work-together-card">
        <div className="card-icon-large"><Crown size={32} /></div>
        <h3>Let's Work Together</h3>
        <p>Let's Make Magic Happen Together!</p>
        <div className="work-actions">
          <button className="btn">Email Me <Mail size={16} /></button>
          <button className="btn btn-primary">Schedule a Call <Calendar size={16} /></button>
        </div>
        <div className="template-credit">
          <div className="credit-avatar"><User size={20} /></div>
          <span>Template by Praha</span>
        </div>
      </div>
    </Section>
  )
}


