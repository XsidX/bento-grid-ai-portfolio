import { Layers2 } from "lucide-react"
import { Section } from "components/home/Section.jsx"
import "styles/tech-stack.css"
import "styles/cards.css"

export default function IconGridSection({ 
  items = [], 
  title = "Tech Stack", 
  subtitle = "Featured",
  icon = <Layers2 size={16} className="card-icon" />,
  delay = 0,
  singleColumn = false
}) {
  return (
    <Section delay={delay}>
      <div className="card-header">
        <div className="card-semi-header">
          {icon}
          <p>{subtitle}</p>
        </div>
        <h3>{title}</h3>
      </div>
      <div className={`tech-grid ${singleColumn ? 'single-column' : ''}`}>
        {items.map((item, index) => (
          <div key={index} className="tech-item">
            <img src={item.icon} alt={item.name} className="tech-icon" />
            <span>{item.name}</span>
          </div>
        ))}
      </div>
    </Section>
  )
}
