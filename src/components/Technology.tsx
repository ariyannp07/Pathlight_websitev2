'use client'

import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'
import { Cpu, Radio, Volume2, Brain, ArrowRight } from 'lucide-react'

export function Technology() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true })

  const techSteps = [
    {
      icon: Cpu,
      title: 'Ambient intelligence',
      description: 'AI that anticipates without interrupting.',
      color: 'from-blue-500 to-blue-600'
    },
    {
      icon: Radio,
      title: 'Hands-free guidance',
      description: 'Move naturally; keep your hands available.',
      color: 'from-blue-600 to-blue-700'
    },
    {
      icon: Brain,
      title: 'Social Memory',
      description: 'Remember faces and context to start conversations easily.',
      color: 'from-blue-700 to-blue-800'
    },
    {
      icon: Volume2,
      title: 'On-device processing',
      description: 'Fast, private, reliable.',
      color: 'from-blue-800 to-blue-900'
    }
  ]

  return (
    <section ref={ref} className="py-32 px-4 bg-gradient-to-b from-gray-900 to-black">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
            A new language through light.
          </h2>
          <p className="text-lg text-gray-300 max-w-2xl mx-auto">
            Pathlight uses embedded cameras and on-device AI to read your environment in real time. Micro-LEDs then project subtle, directional cues onto the eyes to guide motion — no hands, no cane, no phone.
          </p>
          <p className="text-lg text-gray-300 max-w-2xl mx-auto mt-4">
            When needed, optional audio and haptics add another layer of awareness. With Social Memory, Pathlight recognizes faces and recalls previous context, making it easy to initiate conversations and re-engage with confidence.
          </p>
        </motion.div>

        {/* Technology flow */}
        <div className="grid md:grid-cols-4 gap-8 mb-16">
          {techSteps.map((step, index) => (
            <motion.div
              key={step.title}
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
              transition={{ duration: 0.8, delay: index * 0.2 }}
              className="relative"
            >
              {/* Connection arrow */}
              {index < techSteps.length - 1 && (
                <div className="hidden md:block absolute top-1/2 -right-4 transform -translate-y-1/2 z-10">
                  <ArrowRight className="w-8 h-8 text-gray-600" />
                </div>
              )}
              
              {/* Tech card */}
              <div className="bg-gray-900/50 backdrop-blur-sm rounded-2xl p-8 border border-gray-800 hover:border-gray-700 transition-all duration-300 h-full">
                <div className={`w-16 h-16 bg-gradient-to-r ${step.color} rounded-xl flex items-center justify-center mb-6 mx-auto`}>
                  <step.icon className="w-8 h-8 text-white" />
                </div>
                
                <h3 className="text-xl font-semibold text-white mb-4 text-center">
                  {step.title}
                </h3>
                
                <p className="text-gray-300 text-center leading-relaxed">
                  {step.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Tagline under grid */}
        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="mt-16 text-center text-gray-400"
        >
          Technology shouldn’t demand your attention. It should expand it.
        </motion.p>
      </div>
    </section>
  )
}
