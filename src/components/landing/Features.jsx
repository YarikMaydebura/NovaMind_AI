import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import {
  Brain,
  Zap,
  Shield,
  BarChart3,
  MessageSquare,
  Workflow,
} from 'lucide-react'
import GlowCard from '@/components/effects/GlowCard'

const features = [
  {
    icon: Brain,
    title: 'Contextual Understanding',
    description:
      'NovaMind learns your business context, terminology, and workflows to provide highly relevant responses.',
    color: 'primary',
    size: 'large',
  },
  {
    icon: Zap,
    title: 'Instant Automation',
    description: 'Automate repetitive tasks with natural language commands.',
    color: 'secondary',
    size: 'small',
  },
  {
    icon: Shield,
    title: 'Enterprise Security',
    description: 'SOC 2 compliant with end-to-end encryption.',
    color: 'accent',
    size: 'small',
  },
  {
    icon: BarChart3,
    title: 'Advanced Analytics',
    description:
      'Get deep insights into your data with AI-powered analysis and visualization tools.',
    color: 'secondary',
    size: 'medium',
  },
  {
    icon: MessageSquare,
    title: 'Natural Conversations',
    description:
      'Chat naturally with your AI assistant. No complex commands needed.',
    color: 'accent',
    size: 'medium',
  },
  {
    icon: Workflow,
    title: 'Seamless Integrations',
    description:
      'Connect with Slack, Notion, Google Workspace, and 100+ other tools.',
    color: 'primary',
    size: 'large',
  },
]

const colorMap = {
  primary: {
    bg: 'rgba(99, 102, 241, 0.08)',
    border: 'rgba(99, 102, 241, 0.2)',
    icon: '#6366f1',
  },
  secondary: {
    bg: 'rgba(6, 182, 212, 0.08)',
    border: 'rgba(6, 182, 212, 0.2)',
    icon: '#06b6d4',
  },
  accent: {
    bg: 'rgba(236, 72, 153, 0.08)',
    border: 'rgba(236, 72, 153, 0.2)',
    icon: '#ec4899',
  },
}

export default function Features() {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  })

  return (
    <section id="features" className="relative py-24 overflow-hidden">
      {/* Background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1000px] h-[1000px] bg-primary/5 rounded-full blur-3xl" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="text-center mb-16">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-secondary font-medium mb-4"
          >
            CAPABILITIES
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-3xl md:text-4xl lg:text-5xl font-bold font-display mb-6"
          >
            Everything you need to{' '}
            <span className="gradient-text">supercharge</span> your workflow
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-lg text-muted-foreground max-w-2xl mx-auto"
          >
            Powerful AI features designed to transform how you work
          </motion.p>
        </div>

        {/* Bento grid */}
        <div ref={ref} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 auto-rows-[200px]">
          {features.map((feature, index) => {
            const colors = colorMap[feature.color]
            const Icon = feature.icon

            // Determine grid span based on size
            let gridClass = ''
            if (feature.size === 'large') {
              gridClass = 'md:col-span-2 md:row-span-2'
            } else if (feature.size === 'medium') {
              gridClass = 'md:col-span-2 lg:col-span-2'
            }

            return (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 30 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className={gridClass}
              >
                <GlowCard
                  glowColor={colors.icon}
                  className="h-full p-6 flex flex-col"
                >
                  {/* Icon */}
                  <div
                    className="w-12 h-12 rounded-xl flex items-center justify-center mb-4"
                    style={{
                      background: colors.bg,
                      border: `1px solid ${colors.border}`,
                    }}
                  >
                    <Icon className="w-6 h-6" style={{ color: colors.icon }} />
                  </div>

                  {/* Content */}
                  <h3 className="text-xl font-semibold font-display mb-2">
                    {feature.title}
                  </h3>
                  <p className="text-muted-foreground flex-1">
                    {feature.description}
                  </p>

                  {/* Large cards get extra visual */}
                  {feature.size === 'large' && (
                    <div className="mt-4 pt-4 border-t border-black/5">
                      <div className="flex items-center gap-2 text-sm">
                        <div
                          className="w-2 h-2 rounded-full"
                          style={{ background: colors.icon }}
                        />
                        <span className="text-muted-foreground">
                          Powered by GPT-4 Turbo
                        </span>
                      </div>
                    </div>
                  )}
                </GlowCard>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
