import { motion } from 'framer-motion'
import { useEffect, useState, useRef } from 'react'
import { Quote, Star } from 'lucide-react'

const testimonials = [
  {
    quote:
      "NovaMind transformed how our team works. We've cut meeting prep time by 80% and our reports practically write themselves now.",
    author: 'Sarah Chen',
    role: 'VP of Operations',
    company: 'TechScale Inc.',
    avatar: 'SC',
    rating: 5,
  },
  {
    quote:
      "The contextual understanding is incredible. It knows our product better than some of our employees. Game changer for customer support.",
    author: 'Marcus Rodriguez',
    role: 'Head of CX',
    company: 'Flowstate',
    avatar: 'MR',
    rating: 5,
  },
  {
    quote:
      "We were skeptical about another AI tool, but NovaMind actually delivers. ROI was positive within the first month.",
    author: 'Emily Watson',
    role: 'CEO',
    company: 'Bright Ventures',
    avatar: 'EW',
    rating: 5,
  },
  {
    quote:
      "The integrations alone are worth it. Finally, one AI that works with all our tools instead of creating another silo.",
    author: 'David Kim',
    role: 'CTO',
    company: 'DataFlow Systems',
    avatar: 'DK',
    rating: 5,
  },
  {
    quote:
      "I save at least 2 hours every day. NovaMind handles my email summaries, research, and even drafts responses.",
    author: 'Lisa Park',
    role: 'Product Manager',
    company: 'Innovate Labs',
    avatar: 'LP',
    rating: 5,
  },
  {
    quote:
      "Security was our main concern. NovaMind's enterprise features and SOC 2 compliance made the decision easy.",
    author: 'James Mitchell',
    role: 'CISO',
    company: 'SecureBank',
    avatar: 'JM',
    rating: 5,
  },
]

export default function Testimonials() {
  const [isPaused, setIsPaused] = useState(false)
  const scrollRef = useRef(null)

  // Duplicate testimonials for infinite scroll effect
  const duplicatedTestimonials = [...testimonials, ...testimonials]

  return (
    <section id="testimonials" className="relative py-24 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0">
        <div className="absolute top-1/2 left-0 w-full h-px bg-gradient-to-r from-transparent via-black/5 to-transparent" />
      </div>

      <div className="relative z-10">
        {/* Section header */}
        <div className="text-center mb-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-primary font-medium mb-4"
          >
            TESTIMONIALS
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-3xl md:text-4xl lg:text-5xl font-bold font-display mb-6"
          >
            Loved by <span className="gradient-text">10,000+</span> teams
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-lg text-muted-foreground max-w-2xl mx-auto"
          >
            See what industry leaders are saying about NovaMind
          </motion.p>
        </div>

        {/* Scrolling testimonials */}
        <div
          ref={scrollRef}
          className="relative"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
        >
          {/* Gradient masks */}
          <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-background to-transparent z-10 pointer-events-none" />
          <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-background to-transparent z-10 pointer-events-none" />

          {/* Scrolling container */}
          <motion.div
            className="flex gap-6 py-4"
            animate={{
              x: isPaused ? 0 : [0, -50 * testimonials.length * 6],
            }}
            transition={{
              x: {
                duration: 30,
                repeat: Infinity,
                ease: 'linear',
              },
            }}
            style={{ width: 'fit-content' }}
          >
            {duplicatedTestimonials.map((testimonial, index) => (
              <TestimonialCard key={index} testimonial={testimonial} />
            ))}
          </motion.div>
        </div>

        {/* Company logos */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="mt-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"
        >
          <p className="text-center text-sm text-muted-foreground mb-8">
            Trusted by innovative companies worldwide
          </p>
          <div className="flex flex-wrap items-center justify-center gap-8 md:gap-12 opacity-50">
            {['TechScale', 'Flowstate', 'Bright Ventures', 'DataFlow', 'Innovate Labs', 'SecureBank'].map(
              (company) => (
                <span
                  key={company}
                  className="text-lg font-semibold text-muted-foreground font-display"
                >
                  {company}
                </span>
              )
            )}
          </div>
        </motion.div>
      </div>
    </section>
  )
}

function TestimonialCard({ testimonial }) {
  return (
    <div className="flex-shrink-0 w-[400px]">
      <div className="glass rounded-2xl p-6 h-full border border-black/5 hover:border-primary/30 transition-colors shadow-sm">
        {/* Quote icon */}
        <div className="mb-4">
          <Quote className="w-8 h-8 text-primary/30" />
        </div>

        {/* Rating */}
        <div className="flex gap-1 mb-4">
          {[...Array(testimonial.rating)].map((_, i) => (
            <Star key={i} className="w-4 h-4 fill-secondary text-secondary" />
          ))}
        </div>

        {/* Quote */}
        <p className="text-foreground mb-6 leading-relaxed">
          "{testimonial.quote}"
        </p>

        {/* Author */}
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center text-sm font-medium text-white">
            {testimonial.avatar}
          </div>
          <div>
            <p className="font-medium text-foreground">{testimonial.author}</p>
            <p className="text-sm text-muted-foreground">
              {testimonial.role} at {testimonial.company}
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
