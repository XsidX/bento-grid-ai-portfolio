import { Star, Twitter, Instagram, Linkedin } from "lucide-react"
import { Section } from "../shared/Section.jsx"
import "../../styles/social-links.css"
import "../../styles/cards.css"

export default function SocialLinksSection({ delay = 0 }) {
  return (
    <Section delay={delay}>
      <div className="card-header">
        <div className="card-semi-header">
          <Star size={16} className="card-icon" />
          <p>Connect With Me</p>
        </div>
        <h3>Online Presence</h3>
      </div>
      <div className="tech-grid social-links-grid">
        <div className="tech-item social-item">
          <span className="social-icon"><Twitter size={16} /></span>
          <span>@yourusername</span>
        </div>
        <div className="tech-item social-item">
          <span className="social-icon"><Instagram size={16} /></span>
          <span>@yourusername</span>
        </div>
        <div className="tech-item social-item">
          <span className="social-icon"><Linkedin size={16} /></span>
          <span>@yourusername</span>
        </div>
      </div>
    </Section>
  )
}


