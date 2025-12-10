"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Droplets, MapPin, Mail, Phone } from "lucide-react"
import { FaFacebookF, FaTwitter, FaLinkedinIn, FaInstagram } from "react-icons/fa"
import { motion } from "framer-motion"

const services = ["Guidelines", "Listing", "Hotel Terms", "What We Offer", "Latest News", "Contact us"]
const usefulLinks = [
  "Guidelines",
  "Terms of Use",
  "Our Services",
  "Join as a Realtor",
  "New Events List",
  "Top Team List",
]

export function Footer() {
  return (
    <footer className="bg-[#0A2540] text-white">
      <div className="container mx-auto px-4 py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 max-w-md md:max-w-none mx-auto">
          {/* About */}
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center md:text-left">
            <Link href="/" className="flex items-center gap-2 mb-6 justify-center md:justify-start">
              <div className="w-10 h-10 bg-[#0099D6] rounded-lg flex items-center justify-center">
                <Droplets className="w-6 h-6 text-white" />
              </div>
              <div className="flex flex-col">
                <span className="text-xl font-bold">Paanee</span>
                <span className="text-xs text-white/60 -mt-1">Company</span>
              </div>
            </Link>
            <div className="space-y-3 text-white/80 text-sm">
              <div className="flex items-start gap-2 justify-center md:justify-start">
                <Mail className="w-4 h-4 mt-1 text-[#0099D6]" />
                <div>
                  <p>Main Email: contact@website.com</p>
                  <p>Inquiries: Info@mail.com</p>
                </div>
              </div>
              <div className="flex items-start gap-2 justify-center md:justify-start">
                <Phone className="w-4 h-4 mt-1 text-[#0099D6]" />
                <div>
                  <p>Office Telephone: (002)01061245741</p>
                  <p>Mobile: +800 2324 39493</p>
                </div>
              </div>
            </div>
            <h4 className="font-bold text-lg mt-6 mb-2">About Us</h4>
            <p className="text-white/70 text-sm">Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed.</p>
            <div className="flex items-center gap-2 mt-4 text-white/70 text-sm justify-center md:justify-start">
              <MapPin className="w-4 h-4 text-[#0099D6]" />
              <span>
                3476 Wadsworth Drive,
                <br />
                Tampa, FL 33624
              </span>
            </div>
          </motion.div>

          {/* Services */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-center md:text-left"
          >
            <h4 className="font-bold text-lg mb-6">Services</h4>
            <ul className="space-y-3">
              {services.map((service, index) => (
                <li key={index}>
                  <Link href="#" className="text-white/70 hover:text-white transition-colors text-sm">
                    {service}
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Useful Links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-center md:text-left"
          >
            <h4 className="font-bold text-lg mb-6">Useful Links</h4>
            <ul className="space-y-3">
              {usefulLinks.map((link, index) => (
                <li key={index}>
                  <Link href="#" className="text-white/70 hover:text-white transition-colors text-sm">
                    {link}
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Subscribe */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="text-center md:text-left"
          >
            <h4 className="font-bold text-lg mb-6">Subscribe</h4>
            <div className="space-y-4">
              <Input
                type="email"
                placeholder="Email"
                className="bg-white/10 border-white/20 text-white placeholder:text-white/50"
              />
              <Button className="w-full bg-[#0099D6] hover:bg-[#0099D6]/90 text-white">Subscribe</Button>
              <p className="text-white/60 text-sm">Get the latest updates via email. Any time you may unsubscribe.</p>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/10">
        <div className="container mx-auto px-4 py-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-white/60 text-sm">© Paanee 2020 All Rights Reserved.</p>
            <div className="flex items-center gap-3">
              {[FaFacebookF, FaTwitter, FaLinkedinIn, FaInstagram].map((Icon, index) => (
                <Link
                  key={index}
                  href="#"
                  className="w-8 h-8 bg-white/10 hover:bg-[#0099D6] rounded-full flex items-center justify-center transition-colors"
                >
                  <Icon className="w-4 h-4" />
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
