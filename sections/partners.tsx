"use client"

import { motion } from "framer-motion"

const partners = [
  { name: "AQUA", style: "font-bold text-2xl" },
  { name: "QUA", style: "font-light text-2xl tracking-wider" },
  { name: "WATER", style: "font-bold text-2xl italic" },
  { name: "WATER", style: "font-extrabold text-2xl" },
  { name: "WATER", style: "font-medium text-2xl tracking-widest" },
]

export function Partners() {
  return (
    <section className="py-12 bg-background border-y border-border">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="flex flex-wrap justify-center items-center gap-8 md:gap-16"
        >
          {partners.map((partner, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className={`${partner.style} text-muted-foreground/50 grayscale hover:grayscale-0 hover:text-primary transition-all cursor-pointer`}
            >
              {partner.name}
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
