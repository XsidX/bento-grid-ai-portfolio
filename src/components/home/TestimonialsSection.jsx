import { Linkedin } from "lucide-react"
import { Section } from "./Section.jsx"
import { useEffect, useState, useRef } from "react"
import { motion } from "motion/react"
import bradAvatar from "../../assets/avatars/brad.jpg"
import pamAvatar from "../../assets/avatars/pam.jpg"

export default function TestimonialsSection({ delay = 0 }) {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [testimonialHeight, setTestimonialHeight] = useState(200)
  const testimonialRef = useRef(null)
  
  const testimonials = [
    {
      name: "Brad Wilson",
      location: "New York City, USA. 11, Feb 2024",
      quote: "Pragadesh's design skills are unparalleled. He transformed my vague ideas into a stunning website that perfectly represents my brand.",
      avatar: bradAvatar
    },
    {
      name: "Pam Rodriguez",
      location: "London, UK. 21, Jan 2024",
      quote: "Working with Pragadesh was a breeze. His attention to detail and creative solutions exceeded all expectations.",
      avatar: pamAvatar
    },
    {
      name: "Brad Wilson",
      location: "San Francisco, USA. 15, Mar 2024",
      quote: "Exceptional attention to detail and innovative solutions. Pragadesh delivered beyond expectations.",
      avatar: bradAvatar
    },
    {
      name: "Pam Rodriguez",
      location: "Toronto, Canada. 8, Apr 2024",
      quote: "Professional, creative, and reliable. The best developer I've worked with.",
      avatar: pamAvatar
    }
  ]

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % testimonials.length)
    }, 5000) // Slowed down to 5 seconds

    return () => clearInterval(interval)
  }, [testimonials.length])

  useEffect(() => {
    if (testimonialRef.current) {
      const testimonialElement = testimonialRef.current
      const height = testimonialElement.offsetHeight
      const marginBottom = parseInt(window.getComputedStyle(testimonialElement).marginBottom)
      const totalHeight = height + marginBottom
      setTestimonialHeight(totalHeight)
    }
  }, [])

  const MotionDiv = motion.div

  return (
    <Section delay={delay}>
      <div className="card-header">
        <div className="card-semi-header">
          <Linkedin size={16} className="card-icon" />
          <p>LinkedIn</p>
        </div>
        <h3>Peer Recommendations</h3>
      </div>
      <div className="testimonials-carousel">
        <MotionDiv
          className="testimonials-track"
          animate={{ y: -currentIndex * testimonialHeight }}
          transition={{ 
            duration: 1.2, 
            ease: [0.4, 0.0, 0.2, 1] 
          }}
        >
          {testimonials.map((testimonial, index) => (
            <div 
              key={index} 
              className="testimonial"
              ref={index === 0 ? testimonialRef : null}
            >
              <div className="testimonial-avatar">
                <img src={testimonial.avatar} alt={testimonial.name} />
              </div>
              <div className="testimonial-content">
                <div className="testimonial-name">{testimonial.name}</div>
                <div className="testimonial-location">{testimonial.location}</div>
                <div className="testimonial-quote">"{testimonial.quote}"</div>
              </div>
            </div>
          ))}
        </MotionDiv>
      </div>
    </Section>
  )
}


