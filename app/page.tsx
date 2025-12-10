import { Navbar } from "@/sections/navbar"
import { Hero } from "@/sections/hero"
import { Partners } from "@/sections/partners"
import { Features } from "@/sections/features"
import { ExperiencedWorkers } from "@/sections/experienced-workers"
import { Products } from "@/sections/products"
import { VideoSection } from "@/sections/video-section"
import { Achievements } from "@/sections/achievements"
import { Testimonials } from "@/sections/testimonials"
import { Blog } from "@/sections/blog"
import { Footer } from "@/sections/footer"

export default function Home() {
  return (
    <main className="min-h-screen">
      <Navbar />
      <Hero />
      <Partners />
      <Features />
      <ExperiencedWorkers />
      <Products />
      <VideoSection />
      <Achievements />
      <Testimonials />
      <Blog />
      <Footer />
    </main>
  )
}
