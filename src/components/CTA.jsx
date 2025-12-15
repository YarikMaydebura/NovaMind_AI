import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'

export default function CTA() {
  return (
    <section
      className="py-20 md:py-32"
      style={{ background: 'linear-gradient(to right, #0071E3, #2563EB)' }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-3xl md:text-5xl font-semibold text-white mb-6"
        >
          Ready to transform your workflow?
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-lg md:text-xl text-white/80 max-w-2xl mx-auto mb-8"
        >
          Join 10,000+ teams already saving time with NovaMind. Start your free
          14-day trial today.
        </motion.p>

        <motion.a
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          href="#"
          className="inline-flex items-center gap-2 bg-white px-8 py-4 rounded-full text-lg font-medium hover:shadow-xl transition-all"
          style={{ color: '#0071E3' }}
        >
          Start Free Trial — No credit card required
          <ArrowRight className="w-5 h-5" />
        </motion.a>
      </div>
    </section>
  )
}
