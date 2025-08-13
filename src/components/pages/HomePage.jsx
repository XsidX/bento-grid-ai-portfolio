import HomeNav from "components/home/HomeNav.jsx"
import MarqueeSection from "components/shared/MarqueeSection.jsx"
import StatsSection from "components/home/StatsSection.jsx"
import TestimonialsSection from "components/home/TestimonialsSection.jsx"
import WorkflowSection from "components/home/WorkflowSection.jsx"
import ProjectsPreviewSection from "components/home/ProjectsPreviewSection.jsx"
import ProfileCardSection from "components/home/ProfileCardSection.jsx"
import ASKAISection from "components/home/ASKAI.jsx"
import SocialLinksSection from "components/home/SocialLinksSection.jsx"
import WorkTogetherSection from "components/home/WorkTogetherSection.jsx"
import "styles/layout.css"
import IconGridSection from "components/shared/IconGridSection.jsx"
import { Layers2, Code2 } from "lucide-react"
import { featuredTechItems } from "data/featuredTechItems.js"
import { techStack } from "data/allSkills.js"

export default function HomePage() {

  return (
    <div className="container home">
      <HomeNav />

      <div className="bento-grid">
        <MarqueeSection 
          items={techStack}
          title="Tech Arsenal"
          subtitle="Technologies"
          icon={<Code2 size={16} className="card-icon" />}
          delay={0.05} 
        />
        <StatsSection delay={0.1} />
        <TestimonialsSection delay={0.15} />
        <WorkflowSection delay={0.2} />
        <ProjectsPreviewSection delay={0.25} />
        <ProfileCardSection delay={0.3} />
        <IconGridSection
         items={featuredTechItems}
         title="Tech Stack"
         subtitle="Featured"
         icon={<Layers2 size={16} className="card-icon" />}
         delay={0.35} />
        <ASKAISection delay={0.4} />
        <SocialLinksSection delay={0.45} />
        <WorkTogetherSection delay={0.5} />
      </div>
    </div>
  )
}