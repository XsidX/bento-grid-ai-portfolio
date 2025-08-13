import { Star, Twitter, Instagram, Linkedin } from "lucide-react"
import { Section } from "./Section.jsx"

export default function SocialLinksSection({ delay = 0 }) {
  return (
    <Section delay={delay}>
      <div className="card-header">
        <div className="card-semi-header">
          <Star size={16} className="card-icon" />
          <p>Connect With Me</p>
        </div>
        <h3>Follow Me - Online Presence</h3>
      </div>
      <div className="social-links">
        <div className="social-item">
          <span className="social-icon"><Twitter size={16} /></span>
          <span>@praha37v</span>
        </div>
        <div className="social-item">
          <span className="social-icon"><Instagram size={16} /></span>
          <span>@praha37v</span>
        </div>
        <div className="social-item">
          <span className="social-icon"><Linkedin size={16} /></span>
          <span>@praha37v</span>
        </div>
      </div>
    </Section>
  )
}


