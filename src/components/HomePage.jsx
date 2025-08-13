import HomeNav from "./home/HomeNav.jsx"
import TechStackSection from "./home/TechStackSection.jsx"
import StatsSection from "./home/StatsSection.jsx"
import TestimonialsSection from "./home/TestimonialsSection.jsx"
import WorkflowSection from "./home/WorkflowSection.jsx"
import ProjectsPreviewSection from "./home/ProjectsPreviewSection.jsx"
import ProfileCardSection from "./home/ProfileCardSection.jsx"
import FeaturedTechSection from "./home/FeaturedTechSection.jsx"
import ClientsSection from "./home/ClientsSection.jsx"
import SocialLinksSection from "./home/SocialLinksSection.jsx"
import WorkTogetherSection from "./home/WorkTogetherSection.jsx"

export default function HomePage() {
  return (
    <div className="container">
      <HomeNav />

      <div className="bento-grid">
        <TechStackSection delay={0.05} />
        <StatsSection delay={0.1} />
        <TestimonialsSection delay={0.15} />
        <WorkflowSection delay={0.2} />
        <ProjectsPreviewSection delay={0.25} />
        <ProfileCardSection delay={0.3} />
        <FeaturedTechSection delay={0.35} />
        <ClientsSection delay={0.4} />
        <SocialLinksSection delay={0.45} />
        <WorkTogetherSection delay={0.5} />
      </div>
    </div>
  )
}