import { Link } from "react-router-dom"
import { FolderOpen, User } from "lucide-react"
import { Section } from "./Section.jsx"

export default function ProjectsPreviewSection({ delay = 0 }) {
  return (
    <Section delay={delay}>
      <div className="card-header">
        <div className="card-semi-header">
          <FolderOpen size={16} className="card-icon" />
          <p>Recent Work</p>
        </div>
        <h3>Projects - Works Gallery</h3>
      </div>
      <div className="project-thumbnails">
        <div className="project-thumbnail"><User size={24} /></div>
        <div className="project-thumbnail"><User size={24} /></div>
        <div className="project-thumbnail"><User size={24} /></div>
      </div>
      <Link className="btn btn-primary" to="/works">View Works</Link>
    </Section>
  )
}


