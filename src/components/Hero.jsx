import { motion } from 'framer-motion'
import { Play, Sparkles } from 'lucide-react'

const fadeInUp = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
}

export default function Hero() {
  return (
    <section className="pt-32 pb-20 md:pt-40 md:pb-32 bg-gradient-to-b from-gray-50 to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        {/* Badge */}
        <motion.div
          {...fadeInUp}
          transition={{ duration: 0.6, delay: 0 }}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium mb-6"
          style={{ backgroundColor: '#E8F4FD', color: '#0071E3' }}
        >
          <Sparkles className="w-4 h-4" />
          Powered by GPT-4
        </motion.div>

        {/* Headline */}
        <motion.h1
          {...fadeInUp}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-4xl md:text-6xl font-semibold text-gray-900 tracking-tight leading-tight mb-6"
        >
          The AI assistant that
          <br />
          understands your business
        </motion.h1>

        {/* Subheadline */}
        <motion.p
          {...fadeInUp}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-lg md:text-xl text-gray-600 max-w-2xl mx-auto mb-8"
        >
          NovaMind learns your workflows, answers questions, and automates
          repetitive tasks. Save 10+ hours per week with intelligent automation.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          {...fadeInUp}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <a
            href="#"
            className="text-white px-8 py-4 rounded-full text-lg font-medium transition-all hover:shadow-lg hover:opacity-90 w-full sm:w-auto"
            style={{ backgroundColor: '#0071E3' }}
          >
            Start Free Trial
          </a>
          <a
            href="#"
            className="flex items-center justify-center gap-2 text-gray-700 px-8 py-4 rounded-full text-lg font-medium hover:bg-gray-100 transition-all w-full sm:w-auto"
          >
            <Play className="w-5 h-5" />
            Watch Demo
          </a>
        </motion.div>

        {/* Visual Element */}
        <motion.div
          {...fadeInUp}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-16 relative"
        >
          <div className="relative mx-auto max-w-4xl">
            {/* Gradient blob background */}
            <div
              className="absolute inset-0 rounded-3xl blur-3xl"
              style={{ background: 'linear-gradient(to right, rgba(0, 113, 227, 0.2), rgba(59, 130, 246, 0.2))' }}
            />

            {/* Mockup card */}
            <div className="relative bg-white rounded-2xl shadow-2xl border border-gray-200 p-8 md:p-12">
              <div className="flex items-start gap-4">
                <div
                  className="w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0"
                  style={{ backgroundColor: '#0071E3' }}
                >
                  <Sparkles className="w-5 h-5 text-white" />
                </div>
                <div className="text-left">
                  <div className="bg-gray-100 rounded-2xl rounded-tl-none p-4 mb-4">
                    <p className="text-gray-700">
                      What were our top-performing products last quarter, and how do they compare to the same period last year?
                    </p>
                  </div>
                  <div
                    className="rounded-2xl rounded-tl-none p-4"
                    style={{ backgroundColor: '#E8F4FD' }}
                  >
                    <p className="text-gray-700">
                      Based on your sales data, your top 3 products last quarter were:
                      <br /><br />
                      1. <strong>Enterprise Suite</strong> — $2.4M (+23% YoY)
                      <br />
                      2. <strong>Pro Plan</strong> — $1.8M (+18% YoY)
                      <br />
                      3. <strong>Starter Kit</strong> — $890K (+45% YoY)
                      <br /><br />
                      Overall revenue is up 28% compared to Q3 last year.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
