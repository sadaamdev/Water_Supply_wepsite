"use client"

import { Play, Droplet, Filter, Heart } from "lucide-react"
import { motion } from "framer-motion"

const features = [
  {
    icon: Droplet,
    title: "Maximum Purity",
    description: "The quick, brown fox jumps over a lazy dog. DJs flock by when MTV ax quiz prog.",
  },
  {
    icon: Filter,
    title: "5 Steps Filtration",
    description: "The quick, brown fox jumps over a lazy dog. DJs flock by when MTV ax quiz prog.",
  },
  {
    icon: Heart,
    title: "Chlorine Free",
    description: "The quick, brown fox jumps over a lazy dog. DJs flock by when MTV ax quiz prog.",
  },
]

export function VideoSection() {
  return (
    <section className="py-20 bg-[#0099D6]">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <span className="text-white/80 font-semibold text-sm tracking-wider uppercase">Who We Are</span>
          <h2 className="text-3xl md:text-4xl font-bold text-white mt-2">
            A Trusted Name In
            <br />
            Bottled Water Industry
          </h2>
        </motion.div>

        {/* Video Area */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="relative max-w-4xl mx-auto mb-16 rounded-2xl overflow-hidden"
        >
          <img
            src="/happy-family-with-children-drinking-water-glasses-.jpg"
            alt="Family drinking water"
            className="w-full h-[300px] md:h-[400px] object-cover"
          />
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-20 h-20 bg-white rounded-full flex items-center justify-center shadow-2xl"
          >
            <Play className="w-8 h-8 text-[#0099D6] fill-[#0099D6] ml-1" />
          </motion.button>
        </motion.div>

        {/* Features */}
        <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="bg-white rounded-xl p-6 text-center shadow-lg"
            >
              <div className="w-16 h-16 bg-[#0099D6]/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <feature.icon className="w-8 h-8 text-[#0099D6]" />
              </div>
              <h3 className="text-lg font-bold text-foreground mb-2">{feature.title}</h3>
              <p className="text-muted-foreground text-sm">{feature.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
