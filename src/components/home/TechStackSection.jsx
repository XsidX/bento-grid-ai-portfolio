import { Layers2 } from "lucide-react"
import { Section } from "./Section.jsx"
import cssIcon from "../../assets/css.svg"
import htmlIcon from "../../assets/html-5.svg"
import jsIcon from "../../assets/js.svg"
import reactIcon from "../../assets/react.svg"

export default function TechStackSection({ delay = 0 }) {
  return (
    <Section delay={delay}>
      <div className="card-header">
        <div className="card-semi-header">
          <Layers2 size={16} className="card-icon" />
          <p>My Stacks</p>
        </div>
        <h3>Tech Arsenal</h3>
      </div>
      <div className="tech-grid">
        <div className="tech-item">
          <img src={htmlIcon} alt="HTML" className="tech-icon" />
          <span>HTML</span>
        </div>
        <div className="tech-item">
          <img src={cssIcon} alt="CSS" className="tech-icon" />
          <span>CSS</span>
        </div>
        <div className="tech-item">
          <img src={jsIcon} alt="JavaScript" className="tech-icon" />
          <span>JavaScript</span>
        </div>
        <div className="tech-item">
          <img src={reactIcon} alt="React" className="tech-icon" />
          <span>React</span>
        </div>
      </div>
    </Section>
  )
}


