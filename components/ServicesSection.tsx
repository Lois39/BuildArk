"use client"

import Image from "next/image"
import { Card, CardContent } from "@/components/ui/card"
import { motion } from "framer-motion"
import websiteRevampIcon from "../public/assets/website-revamp.png"
import buildingIcon from "../public/assets/building-icon.png"
import seoIcon from "../public/assets/seo-icon.png"

export default function ServicesSection() {
  const services = [
    {
      icon: websiteRevampIcon,
      title: "Website Revamps",
      description:
        "We transform your existing website to modern standards and user-friendly design. From outdated interfaces to today's digital standards. Our revamps focus on creating platforms that not only look amazing but also convert better and align with your audience.",
    },
    {
      icon: buildingIcon,
      title: "Building From Scratch",
      description:
        "Whether you are a startup launching your first product or an established company expanding your digital presence, we can handle it. We design and develop scalable solutions relevant to your unique goals. Every project is built for lasting digital presence.",
    },
    {
      icon: seoIcon,
      title: "Search Engine Optimization",
      description:
        "Our SEO services are designed to put your business at the top of the search results and drive organic traffic to your site. We implement SEO strategies while developing, optimizing your website’s visibility and ranking for your target audience.",
    },
  ]

  const cardVariants = {
    offscreen: { opacity: 0, y: 50 },
    onscreen: {
      opacity: 1,
      y: 0,
      transition: { type: "spring", bounce: 0.2, duration: 0.8 },
    },
  }

  return (
    <section className="relative py-20 md:py-32 px-4 md:px-6 bg-light">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16 md:mb-20">
          <p className="text-xs md:text-sm text-light-foreground/60 uppercase tracking-widest font-medium mb-5">
            SERVICES WE PROVIDE
          </p>
          <h2 className="text-3xl sm:text-4xl md:text-[2.75rem] font-bold text-light-foreground leading-tight">
            Smart Digital Services for Modern Businesses
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-10">
          {services.map((service, index) => (
            <motion.div
              key={index}
              className="rounded-none"
              initial="offscreen"
              whileInView="onscreen"
              viewport={{ once: true, amount: 0.3 }}
              variants={cardVariants}
            >
              <Card className="bg-gray-200/30 border-none hover:shadow-lg hover:-translate-y-1 transition-all duration-300 rounded-none">
                <CardContent className="p-8 md:p-10 space-y-6">
                  <div className="w-36 h-36 md:w-44 md:h-44 flex items-center justify-center">
                    <Image
                      src={service.icon}
                      alt={`${service.title} icon`}
                      className="object-contain"
                      width={176}
                      height={176}
                    />
                  </div>
                  <h3 className="text-xl md:text-2xl font-bold text-light-foreground">
                    {service.title}
                  </h3>
                  <p className="text-sm md:text-base text-light-foreground/70 leading-relaxed">
                    {service.description}
                  </p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
