"use client"

import { Card, CardContent, CardFooter } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { motion } from "framer-motion"

const products = [
  {
    name: "Paanee Mineral Water 250 mL",
    bottles: "6 x 12 Bottles",
    description: "The quick, brown fox jumps over a lazy dog. DJs flock to write a very creative",
    price: 45.0,
    originalPrice: 49.0,
    image: "/bottol1.png",
  },
  {
    name: "Paanee Mineral Water 250 mL",
    bottles: "6 x 12 Bottles",
    description: "The quick, brown fox jumps over a lazy dog. DJs flock to write a very creative",
    price: 45.0,
    originalPrice: 49.0,
    image: "/bottol2.png",
  },
  {
    name: "Paanee Mineral Water 250 mL",
    bottles: "6 x 12 Bottles",
    description: "The quick, brown fox jumps over a lazy dog. DJs flock to write a very creative",
    price: 45.0,
    originalPrice: 49.0,
    image: "/mineral-water-bottle-250ml-slim-design.jpg",
  },
]

export function Products() {
  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <span className="text-[#0099D6] font-semibold text-sm tracking-wider uppercase">Our Products</span>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mt-2">Bottles We Deliver</h2>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {products.map((product, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -10 }}
            >
              <Card className="overflow-hidden h-full border-0 shadow-md">
                <div className="h-48 bg-muted flex items-center justify-center p-4">
                  <img src={product.image || "/placeholder.svg"} alt={product.name} className="h-full object-contain" />
                </div>
                <CardContent className="p-6 text-center">
                  <h3 className="text-lg font-bold text-foreground mb-1">{product.name}</h3>
                  <p className="text-muted-foreground text-sm mb-3">{product.bottles}</p>
                  <p className="text-muted-foreground text-sm mb-4">{product.description}</p>
                  <div className="flex items-center justify-center gap-2">
                    <span className="text-2xl font-bold text-[#0099D6]">${product.price.toFixed(2)}</span>
                    <span className="text-muted-foreground line-through">${product.originalPrice.toFixed(2)}</span>
                  </div>
                </CardContent>
                <CardFooter className="px-6 pb-6 pt-0 justify-center">
                  <Button className="bg-[#0099D6] hover:bg-[#0099D6]/90 text-white w-full">Add To Cart</Button>
                </CardFooter>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
