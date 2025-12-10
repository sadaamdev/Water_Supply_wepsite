"use client"

import { Button } from "@/components/ui/button"
import { motion } from "framer-motion"

export function Hero() {
  return (
    <section className="relative min-h-[400px] lg:min-h-[500px] bg-gradient-to-br from-[#e8f7fc] via-[#f0faff] to-white dark:from-slate-900 dark:via-slate-800 dark:to-slate-900 overflow-hidden">
      {/* Enhanced decorative water droplet shapes with animation */}
      <motion.div
        className="absolute top-10 left-10 w-4 h-4 bg-primary/20 rounded-full"
        animate={{ y: [0, -10, 0] }}
        transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute top-20 left-20 w-2 h-2 bg-primary/30 rounded-full"
        animate={{ y: [0, -15, 0] }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
      />
      <motion.div
        className="absolute top-32 left-8 w-3 h-3 bg-primary/15 rounded-full"
        animate={{ y: [0, -12, 0] }}
        transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
      />
      <motion.div
        className="absolute top-40 left-32 w-2 h-2 bg-primary/25 rounded-full"
        animate={{ y: [0, -8, 0] }}
        transition={{ duration: 3.2, repeat: Infinity, ease: "easeInOut", delay: 1.5 }}
      />
      <motion.div
        className="absolute top-16 left-40 w-3 h-3 bg-primary/20 rounded-full"
        animate={{ y: [0, -14, 0] }}
        transition={{ duration: 3.8, repeat: Infinity, ease: "easeInOut", delay: 0.8 }}
      />

      <div className="container mx-auto px-4 py-6 lg:py-8">
        <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-center">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            className="space-y-6 text-center lg:text-left"
          >
            <motion.span
              className="text-primary font-semibold text-sm tracking-wider uppercase inline-block"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3, duration: 0.5 }}
            >
              Markets & Resources
            </motion.span>
            <motion.h1
              className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground leading-tight"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.6 }}
            >
              Each Drop Will
              <br />
              Make You Cool
              <br />N Fresh!
            </motion.h1>
            <motion.div
              className="flex flex-wrap gap-5 pt-4 justify-center lg:justify-start"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6, duration: 0.6 }}
            >
              <Button size="lg" className="bg-primary hover:bg-primary/90 text-white px-8 rounded-md shadow-lg hover:shadow-xl transition-shadow">
                Get A Quote
              </Button>
              <Button size="lg" variant="outline" className="px-8 border-foreground/30 bg-white dark:bg-slate-800 dark:border-slate-600 dark:text-white hover:bg-muted">
                Read More
              </Button>
            </motion.div>
          </motion.div>

          {/* Right Image - Enhanced with better sizing and animation */}
          <motion.div
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.3, ease: "easeOut" }}
            className="relative flex justify-center lg:justify-end"
          >
            <motion.img
              src="/hero_perfect.png"
              alt="Water Bottle with Splash"
              className="w-full max-w-md lg:max-w-2xl h-auto object-contain"
              whileHover={{ scale: 1.05 }}
              transition={{ duration: 0.3 }}
            />
          </motion.div>
        </div>
      </div>
    </section>
  )
}
