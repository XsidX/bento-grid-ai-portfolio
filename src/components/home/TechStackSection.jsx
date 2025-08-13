import { Code2 } from "lucide-react"
import { Section } from "./Section.jsx"

export default function TechStackSection({ delay = 0 }) {
  const techStack = [
    "React", "Next.js", "TypeScript", "Node.js", "Python", "MongoDB", 
    "PostgreSQL", "AWS", "Docker", "Git", "Tailwind", "Framer Motion"
  ]

  return (
    <Section delay={delay}>
      <div className="card-header">
        <div className="card-semi-header">
          <Code2 size={16} className="card-icon" />
          <p>Technologies</p>
        </div>
        <h3>Tech Arsenal</h3>
      </div>
      
      <div className="marquee-container">
        {/* Top row - moving right */}
        <div className="marquee marquee-top">
          <div className="marquee-content">
            {techStack.map((tech, index) => (
              <span key={`top-${index}`} className="tech-tag">
                {tech}
              </span>
            ))}
            {techStack.map((tech, index) => (
              <span key={`top-duplicate-${index}`} className="tech-tag">
                {tech}
              </span>
            ))}
          </div>
        </div>
        
        {/* Bottom row - moving left */}
        <div className="marquee marquee-bottom">
          <div className="marquee-content reverse">
            {techStack.map((tech, index) => (
              <span key={`bottom-${index}`} className="tech-tag">
                {tech}
              </span>
            ))}
            {techStack.map((tech, index) => (
              <span key={`bottom-duplicate-${index}`} className="tech-tag">
                {tech}
              </span>
            ))}
          </div>
        </div>
      </div>
    </Section>
  )
}


