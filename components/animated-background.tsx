"use client"

import { motion } from "framer-motion"

export function AnimatedBackground() {
  return (
    <div className="fixed inset-0 -z-10 overflow-hidden pointer-events-none">
      <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-background to-violet-500/10" />

      <motion.div
        className="absolute -top-24 -left-20 h-72 w-72 rounded-full bg-primary/20 blur-3xl"
        animate={{ x: [0, 30, -10, 0], y: [0, 20, -20, 0], scale: [1, 1.2, 0.9, 1] }}
        transition={{ duration: 16, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute top-1/3 -right-24 h-80 w-80 rounded-full bg-violet-500/20 blur-3xl"
        animate={{ x: [0, -35, 15, 0], y: [0, -25, 20, 0], scale: [1, 0.85, 1.15, 1] }}
        transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute top-2/3 left-1/4 h-72 w-72 rounded-full bg-cyan-500/15 blur-3xl"
        animate={{ x: [0, 25, -20, 0], y: [0, -20, 10, 0], scale: [1, 1.1, 0.95, 1] }}
        transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute bottom-0 right-1/3 h-64 w-64 rounded-full bg-primary/15 blur-3xl"
        animate={{ x: [0, -20, 25, 0], y: [0, 15, -15, 0], scale: [1, 1.15, 0.9, 1] }}
        transition={{ duration: 22, repeat: Infinity, ease: "easeInOut" }}
      />
    </div>
  )
}
