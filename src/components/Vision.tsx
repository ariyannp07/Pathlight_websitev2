'use client'

import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'

export function Vision() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true })

  return (
    <section ref={ref} className="py-32 px-4 bg-black">
      <div className="max-w-6xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ duration: 0.8 }}
          className="space-y-8"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-white leading-tight">
            Built from empathy. Designed for ease.
          </h2>
          
          <p className="text-lg md:text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
            Pathlight began with a simple question: what if guidance felt natural? Not robotic or intrusive — but personal, instinctive, human.
          </p>
          <p className="text-lg md:text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
            We reimagined mobility and conversation together. The result is a headset that doesn’t just detect obstacles; it understands your surroundings and communicates through light, sound, and touch in ways that feel effortless. We’re not here to reinvent vision. We’re here to remove friction — so you can move, meet, and belong without hesitation.
          </p>
          <p className="text-gray-400 italic max-w-3xl mx-auto">
            Technology that feels human.
          </p>
        </motion.div>
      </div>
    </section>
  )
}
