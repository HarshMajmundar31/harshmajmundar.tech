import { motion, useReducedMotion } from 'framer-motion'
import type { ReactNode } from 'react'

export function Reveal({ children, className, delay = 0, eager = false }: {
  children: ReactNode
  className?: string
  delay?: number
  eager?: boolean
}) {
  const reducedMotion = useReducedMotion()
  const target = { opacity: 1, y: 0 }

  return (
    <motion.div
      className={className}
      initial={reducedMotion ? false : { opacity: 0, y: 18 }}
      animate={eager ? target : undefined}
      whileInView={eager ? undefined : target}
      viewport={{ once: true, amount: 'some' }}
      transition={{ duration: reducedMotion ? 0 : 0.48, delay: reducedMotion ? 0 : delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  )
}