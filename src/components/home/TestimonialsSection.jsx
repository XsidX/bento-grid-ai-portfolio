import { MessageCircle, User } from "lucide-react"
import { Section } from "./Section.jsx"

export default function TestimonialsSection({ delay = 0 }) {
  return (
    <Section delay={delay}>
      <div className="card-header">
        <div className="card-semi-header">
          <MessageCircle size={16} className="card-icon" />
          <p>Client Feedback</p>
        </div>
        <h3>Testimonials - Rave Reviews Showcase</h3>
      </div>
      <div className="testimonials">
        <div className="testimonial">
          <div className="testimonial-avatar"><User size={24} /></div>
          <div className="testimonial-content">
            <div className="testimonial-name">Sarah Johnson</div>
            <div className="testimonial-location">New York City, USA. 11, Feb 2024</div>
            <div className="testimonial-quote">"Pragadesh's design skills are unparalleled. He transformed my vague ideas into a stunning website that perfectly represents my brand."</div>
          </div>
        </div>
        <div className="testimonial">
          <div className="testimonial-avatar"><User size={24} /></div>
          <div className="testimonial-content">
            <div className="testimonial-name">David Smith</div>
            <div className="testimonial-location">London, UK. 21, Jan 2024</div>
            <div className="testimonial-quote">"Working with Pragadesh was a breeze."</div>
          </div>
        </div>
      </div>
    </Section>
  )
}


