'use client'

import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'

export function Backers() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true })
  

  return (
    <section ref={ref} className="py-20 px-4 bg-gradient-to-b from-gray-900 to-black">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
            Engineers of empathy.
          </h2>
          <p className="text-lg text-gray-300 max-w-3xl mx-auto mb-8">
            We’re designers, researchers, and builders guided by a single principle: the best technology disappears into your instincts. From precise perception to stigma-free design, every detail of Pathlight reflects collaboration with the community we serve.
          </p>
        </motion.div>
        
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="mt-8 text-center"
        >
          <p className="text-gray-400">
            Built for intuition. Designed with dignity.
          </p>
        </motion.div>
      </div>
    </section>
  )
}
