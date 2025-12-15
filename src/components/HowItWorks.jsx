import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { Link, Cpu, MessageSquare } from 'lucide-react'

const steps = [
  {
    number: '01',
    title: 'Connect your data',
    description:
      'Integrate with your existing tools — Google Drive, Notion, Slack, and 50+ more apps.',
    icon: Link,
  },
  {
    number: '02',
    title: 'Train your AI',
    description:
      'NovaMind automatically learns from your documents, conversations, and workflows.',
    icon: Cpu,
  },
  {
    number: '03',
    title: 'Start asking',
    description:
      'Ask anything in natural language. Get instant, accurate answers tailored to your business.',
    icon: MessageSquare,
  },
]

export default function HowItWorks() {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  })

  return (
    <section id="how-it-works" className="py-20 md:py-32 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="font-semibold text-sm tracking-wider uppercase mb-4"
            style={{ color: '#0071E3' }}
          >
            How it Works
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-3xl md:text-4xl font-semibold text-gray-900 mb-4"
          >
            Up and running in minutes
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-lg text-gray-600 max-w-2xl mx-auto"
          >
            No complex setup. No training required. Just connect and start
            saving time.
          </motion.p>
        </div>

        {/* Steps */}
        <div ref={ref} className="relative">
          {/* Connecting line - desktop only */}
          <div className="hidden md:block absolute top-20 left-1/4 right-1/4 h-0.5 bg-gray-200" />

          <div className="flex flex-col md:flex-row items-start md:items-start justify-between gap-12 md:gap-8">
            {steps.map((step, index) => (
              <motion.div
                key={step.number}
                initial={{ opacity: 0, y: 30 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                className="flex-1 text-center relative z-10"
              >
                {/* Number circle */}
                <div
                  className="w-16 h-16 rounded-full text-white text-xl font-bold flex items-center justify-center mx-auto mb-6"
                  style={{ backgroundColor: '#0071E3' }}
                >
                  {step.number}
                </div>

                {/* Icon */}
                <div
                  className="w-12 h-12 rounded-xl flex items-center justify-center mx-auto mb-4"
                  style={{ backgroundColor: '#E8F4FD' }}
                >
                  <step.icon className="w-6 h-6" style={{ color: '#0071E3' }} />
                </div>

                {/* Content */}
                <h3 className="text-xl font-semibold text-gray-900 mb-3">
                  {step.title}
                </h3>
                <p className="text-gray-600 max-w-xs mx-auto">
                  {step.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
