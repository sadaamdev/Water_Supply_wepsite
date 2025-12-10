"use client"

import { Button } from "@/components/ui/button"
import { Check, ArrowRight } from "lucide-react"
import { motion } from "framer-motion"

const checkpoints = [
  "Sensebus ardutinget elt",
  "Bisenent temper inviden",
  "Kvaefoldam adlora docn",
  "Volere legus allque",
]

export function ExperiencedWorkers() {
  return (
    <section className="py-0">
      <div className="grid lg:grid-cols-2">
        {/* Left Image */}
        <div className="relative h-[400px] lg:h-auto">
          <img
            src="/smiling-delivery-man-in-blue-uniform-carrying-larg.jpg"
            alt="Delivery Worker"
            className="w-full h-full object-cover"
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="absolute bottom-8 left-8 bg-[#0099D6] text-white p-4 rounded-lg"
          >
            <div className="text-3xl font-bold">5,000+</div>
            <div className="text-sm">Satisfied Clients</div>
          </motion.div>
        </div>

        {/* Right Content - Updated to brand cyan */}
        <div className="bg-[#0099D6] p-8 lg:p-16 flex flex-col justify-center">
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-white">Experienced Workers</h2>
            <p className="text-white/90 leading-relaxed">
              Aiquam hendrerit, odio ac consectetur aliquet. Augue felis placerat est, a porta velit lectus tepteus etc.
              Morunent Id, sed
            </p>

            <div className="grid grid-cols-2 gap-4">
              {checkpoints.map((point, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="flex items-center gap-2 text-white"
                >
                  <Check className="w-5 h-5 text-white" />
                  <span className="text-sm">{point}</span>
                </motion.div>
              ))}
            </div>

            <Button variant="secondary" className="bg-white text-[#0099D6] hover:bg-white/90 font-semibold">
              Read More <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
