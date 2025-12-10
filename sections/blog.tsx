"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { ArrowLeft, ArrowRight, User, MessageSquare } from "lucide-react"
import { motion } from "framer-motion"

const articles = [
  {
    date: "26 JANUARY 2023",
    category: "Air Transport",
    title: "Quisque suscipit ipsum est, eu venenatis leo.",
    image: "/woman-drinking-water-from-bottle-fitness-healthy.jpg",
  },
  {
    date: "26 JANUARY 2023",
    category: "Air Transport",
    title: "Mauris neque nislus non elementum",
    image: "/woman-holding-water-glass-clean-pure.jpg",
  },
  {
    date: "26 JANUARY 2023",
    category: "Air Transport",
    title: "Donec dapibus mauris id odio ornare tempus.",
    image: "/woman-drinking-water-healthy-lifestyle-morning.jpg",
  },
]

export function Blog() {
  return (
    <section className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row md:items-center justify-between mb-12">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <span className="text-[#0099D6] font-semibold text-sm tracking-wider uppercase">News & Article</span>
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mt-2">Latest Articles</h2>
          </motion.div>

          <div className="flex gap-2 mt-4 md:mt-0">
            <Button variant="outline" size="icon" className="rounded-full bg-transparent border-border">
              <ArrowLeft className="w-4 h-4" />
            </Button>
            <Button size="icon" className="rounded-full bg-[#0099D6] hover:bg-[#0099D6]/90 text-white">
              <ArrowRight className="w-4 h-4" />
            </Button>
          </div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {articles.map((article, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
            >
              <Card className="overflow-hidden h-full hover:shadow-lg transition-shadow border-0 shadow-md">
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={article.image || "/placeholder.svg"}
                    alt={article.title}
                    className="w-full h-full object-cover hover:scale-110 transition-transform duration-500"
                  />
                  <span className="absolute top-4 left-4 bg-[#0099D6] text-white text-xs px-3 py-1 rounded">
                    {article.date}
                  </span>
                </div>
                <CardContent className="p-6">
                  <div className="flex items-center gap-4 text-muted-foreground text-sm mb-3">
                    <span className="flex items-center gap-1">
                      <User className="w-4 h-4" /> By Admin
                    </span>
                    <span className="flex items-center gap-1">
                      <MessageSquare className="w-4 h-4" /> {article.category}
                    </span>
                  </div>
                  <h3 className="text-lg font-bold text-foreground mb-4">{article.title}</h3>
                  <Button variant="link" className="text-[#0099D6] p-0 h-auto font-semibold">
                    Read More <ArrowRight className="w-4 h-4 ml-1" />
                  </Button>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
