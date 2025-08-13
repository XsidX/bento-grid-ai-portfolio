import { NavLink } from "react-router-dom"
import { motion } from "motion/react"

const projects = [
  { title: "Nathan", category: "Portfolio" },
  { title: "NexGen Agency", category: "Agency" },
  { title: "StyleLoom", category: "Ecommerce" },
  { title: "DevCraft", category: "Portfolio" },
  { title: "Currentvandi", category: "Business" },
  { title: "Damien", category: "Portfolio" },
]

const MotionDiv = motion.div

const FadeIn = ({ children, delay = 0 }) => (
  <MotionDiv initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.45, delay }}>
    {children}
  </MotionDiv>
)

export default function WorksPage() {
  return (
    <div className="container">
      <nav className="nav">
        <div><strong>Pragadeswaran</strong></div>
        <div style={{ display: "flex", gap: 16 }}>
          <NavLink to="/" end>Home</NavLink>
          <NavLink to="/works">Works</NavLink>
        </div>
      </nav>

      <FadeIn>
        <h1>My top 6 Projects</h1>
        <p className="muted" style={{ marginTop: 8 }}>Demo grid inspired by Zento’s Works page.</p>
      </FadeIn>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: 24, marginTop: 24, overflow: "hidden" }}>
        {projects.map((p, i) => (
          <FadeIn key={p.title} delay={0.05 * i}>
            <article className="card-muted" style={{ minHeight: 160 }}>
              <div style={{ fontSize: 18, fontWeight: 800 }}>{p.title}</div>
              <div className="muted">{p.category}</div>
            </article>
          </FadeIn>
        ))}
      </div>

      <section style={{ marginTop: 32 }}>
        <FadeIn>
          <h2>My Hardcore Skills</h2>
        </FadeIn>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(160px, 1fr))", gap: 12, marginTop: 12 }}>
          {[
            ["Figma", "Design Tool"],
            ["Notion", "Productivity Tool"],
            ["Shopify", "Ecommerce Tool"],
            ["Mailchimp", "Marketing Tool"],
            ["WordPress", "CMS Tool"],
            ["Jira", "Management Tool"],
          ].map(([name, tag], i) => (
            <FadeIn key={name} delay={0.05 * i}>
              <div className="kpi">
                <div style={{ fontWeight: 700 }}>{name}</div>
                <div className="muted" style={{ fontSize: 14 }}>{tag}</div>
              </div>
            </FadeIn>
          ))}
        </div>
      </section>

      <section style={{ marginTop: 32 }}>
        <FadeIn>
          <h2>Why to Choose Me?</h2>
        </FadeIn>
        <div className="kpis" style={{ marginTop: 12 }}>
          {["Good Communicator", "Team Player", "Problem Solver", "Attention to Detail", "Creative Mind", "Critical Thinker", "Continuous Learner", "Positive Attitude"].map((v, i) => (
            <FadeIn key={v} delay={0.04 * i}><div className="kpi">{v}</div></FadeIn>
          ))}
        </div>
      </section>
    </div>
  )
}


