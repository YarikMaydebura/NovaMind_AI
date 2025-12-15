import { motion, useScroll, useTransform } from 'framer-motion'
import { useRef } from 'react'
import { Upload, Cpu, Sparkles, Rocket } from 'lucide-react'

const steps = [
  {
    icon: Upload,
    title: 'Connect Your Data',
    description:
      'Link your existing tools and data sources. NovaMind integrates with 100+ platforms including Slack, Notion, and Google Workspace.',
    code: `// Connect your data sources
novamind.connect({
  sources: ['slack', 'notion', 'gdrive'],
  sync: 'realtime'
});`,
  },
  {
    icon: Cpu,
    title: 'AI Learns Your Context',
    description:
      'Our AI analyzes your workflows, terminology, and patterns to understand your unique business context.',
    code: `// AI learns your context
const context = await novamind.learn({
  domain: 'your-business',
  depth: 'comprehensive'
});
// Context score: 98.5%`,
  },
  {
    icon: Sparkles,
    title: 'Ask Anything',
    description:
      'Chat naturally with NovaMind. Ask questions, generate reports, automate tasks - all in plain English.',
    code: `// Natural language queries
const answer = novamind.ask(
  "What were our top performing
   products last quarter?"
);`,
  },
  {
    icon: Rocket,
    title: 'Scale Your Productivity',
    description:
      'Watch your efficiency soar as NovaMind handles repetitive tasks and surfaces insights you would have missed.',
    code: `// Automate workflows
novamind.automate({
  trigger: 'new_sale',
  actions: ['update_crm', 'notify_team']
});
// 10+ hours saved weekly`,
  },
]

export default function HowItWorks() {
  const containerRef = useRef(null)
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  })

  const lineHeight = useTransform(scrollYProgress, [0.1, 0.9], ['0%', '100%'])

  return (
    <section
      id="how-it-works"
      ref={containerRef}
      className="relative py-24 overflow-hidden"
    >
      {/* Background */}
      <div className="absolute inset-0 bg-grid opacity-50" />
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-secondary/10 rounded-full blur-3xl" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-accent/10 rounded-full blur-3xl" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="text-center mb-20">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-accent font-medium mb-4"
          >
            HOW IT WORKS
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-3xl md:text-4xl lg:text-5xl font-bold font-display mb-6"
          >
            From setup to{' '}
            <span className="gradient-text">superhuman</span> in minutes
          </motion.h2>
        </div>

        {/* Timeline */}
        <div className="relative">
          {/* Vertical line */}
          <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-px bg-black/10 -translate-x-1/2">
            <motion.div
              className="w-full bg-gradient-to-b from-primary via-secondary to-accent"
              style={{ height: lineHeight }}
            />
          </div>

          {/* Steps */}
          <div className="space-y-24">
            {steps.map((step, index) => {
              const Icon = step.icon
              const isEven = index % 2 === 0

              return (
                <motion.div
                  key={step.title}
                  initial={{ opacity: 0, y: 50 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-100px' }}
                  transition={{ duration: 0.6, delay: 0.2 }}
                  className={`relative flex flex-col md:flex-row items-center gap-8 ${
                    isEven ? 'md:flex-row' : 'md:flex-row-reverse'
                  }`}
                >
                  {/* Node */}
                  <div className="absolute left-8 md:left-1/2 -translate-x-1/2 z-10">
                    <div className="relative">
                      <div className="w-16 h-16 rounded-full bg-background border border-black/10 shadow-sm flex items-center justify-center">
                        <div className="w-12 h-12 rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center">
                          <Icon className="w-6 h-6 text-white" />
                        </div>
                      </div>
                      {/* Pulse effect */}
                      <div className="absolute inset-0 rounded-full bg-primary/20 animate-ping" />
                    </div>
                  </div>

                  {/* Content */}
                  <div
                    className={`w-full md:w-[calc(50%-4rem)] ${
                      isEven ? 'md:pr-16 md:text-right' : 'md:pl-16'
                    } pl-24 md:pl-0`}
                  >
                    <span className="text-sm font-mono text-muted-foreground mb-2 block">
                      Step {index + 1}
                    </span>
                    <h3 className="text-2xl font-bold font-display mb-3">
                      {step.title}
                    </h3>
                    <p className="text-muted-foreground">{step.description}</p>
                  </div>

                  {/* Code block */}
                  <div
                    className={`w-full md:w-[calc(50%-4rem)] ${
                      isEven ? 'md:pl-16' : 'md:pr-16'
                    } pl-24 md:pl-0`}
                  >
                    <div className="glass rounded-xl p-4 font-mono text-sm overflow-hidden shadow-lg">
                      {/* Window controls */}
                      <div className="flex items-center gap-2 mb-3 pb-3 border-b border-black/5">
                        <div className="w-3 h-3 rounded-full bg-red-500/80" />
                        <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
                        <div className="w-3 h-3 rounded-full bg-green-500/80" />
                      </div>
                      {/* Code */}
                      <pre className="text-muted-foreground whitespace-pre-wrap">
                        <code>
                          {step.code.split('\n').map((line, i) => (
                            <span key={i} className="block">
                              {line.startsWith('//') ? (
                                <span className="text-secondary">{line}</span>
                              ) : line.includes(':') ? (
                                <>
                                  <span className="text-accent">
                                    {line.split(':')[0]}:
                                  </span>
                                  <span className="text-foreground">
                                    {line.split(':').slice(1).join(':')}
                                  </span>
                                </>
                              ) : (
                                <span className="text-foreground">{line}</span>
                              )}
                            </span>
                          ))}
                        </code>
                      </pre>
                    </div>
                  </div>
                </motion.div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
