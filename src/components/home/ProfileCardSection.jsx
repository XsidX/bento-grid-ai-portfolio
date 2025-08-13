import { User, Download, MapPin, Globe, GraduationCap, Clock, Building2, Heart, Send, MessageSquare } from "lucide-react"
import { Section } from "./Section.jsx"

export default function ProfileCardSection({ delay = 0 }) {
  return (
    <Section delay={delay}>
      <div className="profile-card">
        <div className="profile-header">
          <div className="profile-avatar"><User size={32} /></div>
          <div className="profile-status">
            <div className="status-dot"></div>
            <span>Available To Work</span>
            <button className="btn btn-primary">Resume <Download size={16} /></button>
          </div>
        </div>
        <h1>Pragadeswaran</h1>
        <p className="profile-tagline">I'm a Developer!</p>
        <div className="profile-tags">
          <span className="tag"><MapPin size={12} /> India</span>
          <span className="tag"><Globe size={12} /> English & Tamil</span>
          <span className="tag"><GraduationCap size={12} /> Software Engineer</span>
          <span className="tag"><Clock size={12} /> IST</span>
          <span className="tag"><Building2 size={12} /> MIT University</span>
          <span className="tag"><Heart size={12} /> Good Boy</span>
        </div>
        <div className="profile-actions">
          <button className="btn">Telegram Me <Send size={16} /></button>
          <button className="btn">WhatsApp Me <MessageSquare size={16} /></button>
        </div>
      </div>
    </Section>
  )
}


