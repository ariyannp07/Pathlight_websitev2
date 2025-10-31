'use client'

import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'
import { Target, Clock, Users, Award } from 'lucide-react'

export function Metrics() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true })

  const metrics = [
    {
      icon: Users,
      value: '7',
      label: 'Beta participants',
      description: 'Blind students in structured trials'
    },
    {
      icon: Target,
      value: '100%',
      label: 'Task success',
      description: 'Repeated navigation exercises with light cues alone'
    },
    {
      icon: Award,
      value: '$15.5K',
      label: 'Non-dilutive funding',
      description: 'Supporting MVP development'
    },
    {
      icon: Clock,
      value: 'Jan 30, 2025',
      label: 'Provisional patent',
      description: 'Filed to protect core approach'
    }
  ]

  return (
    <section ref={ref} className="py-32 px-4 bg-black">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
            Real results. Real people.
          </h2>
          <p className="text-lg text-gray-300 max-w-2xl mx-auto">
            In structured beta trials with seven blind students, Pathlight achieved 100% task success across repeated navigation exercises — guiding users along obstacle-free paths using light cues alone.
          </p>
          <p className="text-lg text-gray-300 max-w-2xl mx-auto mt-4">
            We filed a provisional patent (Jan 30, 2025) and secured $15.5K in non-dilutive funding to advance our MVP: sleek, glasses-style hardware that brings effortless awareness to everyday life.
          </p>
        </motion.div>

        {/* Metrics grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
          {metrics.map((metric, index) => (
            <motion.div
              key={metric.label}
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
              transition={{ duration: 0.8, delay: index * 0.2 }}
              className="text-center"
            >
              <div className="bg-gray-900/50 backdrop-blur-sm rounded-2xl p-8 border border-gray-800 hover:border-gray-700 transition-all duration-300">
                <div className="w-16 h-16 bg-gradient-to-r from-blue-500 to-blue-600 rounded-xl flex items-center justify-center mx-auto mb-6">
                  <metric.icon className="w-8 h-8 text-white" />
                </div>
                
                <div className="text-3xl font-bold text-white mb-2">
                  {metric.value}
                </div>
                
                <div className="text-lg font-semibold text-gray-200 mb-2">
                  {metric.label}
                </div>
                
                <div className="text-gray-400 text-sm">
                  {metric.description}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.p
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="mt-12 text-center text-gray-400"
        >
          Progress isn’t just measured in prototypes. It’s measured in confidence.
        </motion.p>
      </div>
    </section>
  )
}
