"use client"

import { Card, CardContent, CardFooter } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { ArrowRight, Users, Award, Briefcase } from "lucide-react"
import { motion } from "framer-motion"

const features = [
  {
    icon: Users,
    title: "Cosmetic Dentistry",
    description: "The quick, brown fox jumps over a lazy dog. DJs flock by when MTV ax quiz prog.",
    image: "/woman-drinking-water-from-glass-healthy-lifestyle.jpg",
  },
  {
    icon: Award,
    title: "Cosmetic Dentistry",
    description: "The quick, brown fox jumps over a lazy dog. DJs flock by when MTV ax quiz prog.",
    image: "/people-toasting-with-water-glasses-celebration.jpg",
  },
  {
    icon: Briefcase,
    title: "Cosmetic Dentistry",
    description: "The quick, brown fox jumps over a lazy dog. DJs flock by when MTV ax quiz prog.",
    image: "/woman-hydrating-with-water-bottle-fitness.jpg",
  },
]

export function Features() {
  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <span className="text-[#0099D6] font-semibold text-sm tracking-wider uppercase">Why Choose Us</span>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mt-2">
            A Trusted Name In
            <br />
            Bottled Water Industry
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
            >
              <Card className="overflow-hidden hover:shadow-xl transition-shadow duration-300 h-full border-0 shadow-md">
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={feature.image || "/placeholder.svg"}
                    alt={feature.title}
                    className="w-full h-full object-cover hover:scale-110 transition-transform duration-500"
                  />
                </div>
                <CardContent className="p-6">
                  <h3 className="text-xl font-bold text-foreground mb-3">{feature.title}</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">{feature.description}</p>
                </CardContent>
                <CardFooter className="px-6 pb-6 pt-0 flex items-center justify-between">
                  <div className="flex gap-2">
                    <div className="w-8 h-8 rounded-full bg-[#0099D6]/10 flex items-center justify-center">
                      <feature.icon className="w-4 h-4 text-[#0099D6]" />
                    </div>
                    <div className="w-8 h-8 rounded-full bg-[#0099D6]/10 flex items-center justify-center">
                      <Users className="w-4 h-4 text-[#0099D6]" />
                    </div>
                  </div>
                  <Button variant="link" className="text-[#0099D6] p-0 h-auto font-semibold">
                    Read More <ArrowRight className="w-4 h-4 ml-1" />
                  </Button>
                </CardFooter>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
