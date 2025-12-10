"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Quote } from "lucide-react"
import { motion } from "framer-motion"

const testimonials = [
  {
    name: "Kelly Coleman",
    role: "Merchant",
    avatar: "/professional-woman-portrait-photo.jpg",
    quote: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Duis at trist tincidunt gravida a in ipsum.",
  },
  {
    name: "Philip Haecks",
    role: "Researcher",
    avatar: "/professional-man-portrait-photo-smiling.jpg",
    quote: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Duis at trist tincidunt gravida a in ipsum.",
  },
  {
    name: "Eugene Pearson",
    role: "Designer",
    avatar: "/professional-woman-portrait.png",
    quote: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Duis at trist tincidunt gravida a in ipsum.",
  },
]

export function Testimonials() {
  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <span className="text-[#0099D6] font-semibold text-sm tracking-wider uppercase">Client Testimonials</span>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mt-2">What our clients say</h2>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
            >
              <Card className="text-center p-6 h-full border-0 shadow-md">
                <CardContent className="p-0 space-y-4">
                  <img
                    src={testimonial.avatar || "/placeholder.svg"}
                    alt={testimonial.name}
                    className="w-16 h-16 rounded-full mx-auto object-cover border-2 border-[#0099D6]/20"
                  />
                  <p className="text-muted-foreground text-sm leading-relaxed">{testimonial.quote}</p>
                  <div>
                    <h4 className="font-bold text-foreground">{testimonial.name}</h4>
                    <p className="text-[#0099D6] text-sm">{testimonial.role}</p>
                  </div>
                  <Quote className="w-8 h-8 text-[#0099D6]/20 mx-auto" />
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
