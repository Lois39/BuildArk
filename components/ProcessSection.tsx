"use client"

import { motion } from "framer-motion"
import Image from "next/image"
import { useRef } from "react"
import designProcess from "../public/assets/design-process.jpg"
import iconResearch from "../public/assets/researchicon.png"
import iconDesign from "../public/assets/visualdesignicon.png"
import iconDevelopment from "../public/assets/developmenticon.png"

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: "easeOut" },
  },
}

export default function ProcessSection() {
  const stages = [
    {
      id: 1,
      icon: iconResearch,
      title: "Discovery & Research",
      description:
        "We start by understanding your business goals, audience, and project requirements to create a clear direction. We also conduct user and competitor research to identify opportunities, ensuring your project is built on a solid foundation.",
    },
    {
      id: 2,
      icon: iconDesign,
      title: "Visual Design",
      description:
        "Our design team transforms insights into engaging visuals. We create intuitive layouts, thoughtful color palettes, and clear interactions that not only look great but also reflect your brand identity and keep users at the center of every decision.",
    },
    {
      id: 3,
      icon: iconDevelopment,
      title: "Development",
      description:
        "Our development phase transforms designs into fully functional, high-performance digital products. We write clean, scalable code using modern technologies to ensure your product is fast, secure, and optimized for all devices.",
    },
    {
      id: 4,
      icon: iconDevelopment,
      title: "Testing & QA",
      description:
        "Rigorous testing and QA to ensure stability, performance, and security across devices and environments.",
    },
    {
      id: 5,
      icon: iconDevelopment,
      title: "Launch & Support",
      description:
        "Deployment, monitoring, and ongoing support to make sure your product performs and grows after launch.",
    },
  ]

  const scrollRef = useRef(null)

  return (
    <section className="bg-white py-20 md:py-24">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          className="text-center mb-14"
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          <p className="text-sm text-gray-500 font-semibold tracking-wide mb-2">
            OUR PROCESS
          </p>
          <h2 className="text-3xl md:text-5xl font-extrabold text-gray-900">
            Step by Step Process
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <motion.div
            className="relative w-full h-[580px] rounded-xl overflow-hidden shadow-lg"
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            <Image
              src={designProcess}
              alt="Design Process"
              fill
              className="object-cover"
              priority
            />
          </motion.div>

          <div
            className="relative h-[580px] overflow-y-scroll scrollbar-hide"
            ref={scrollRef}
          >
            <div className="absolute left-6 top-0 bottom-0 w-0.5 bg-gray-200" />
            <div className="flex flex-col space-y-12 py-6">
              {stages.map(stage => (
                <motion.div
                  key={stage.id}
                  className="relative flex items-start pl-16"
                  variants={fadeUp}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, amount: 0.3 }}
                >
                  <div className="absolute left-0 top-0 flex items-center justify-center w-12 h-12 rounded-full bg-white border-2 border-orange-500">
                    <Image
                      src={stage.icon}
                      alt={`Stage ${stage.id} icon`}
                      width={28}
                      height={28}
                    />
                  </div>
                  <div className="bg-white border border-gray-200 rounded-xl p-6 shadow-sm w-full">
                    <p className="text-xs text-orange-600 font-bold uppercase mb-3 tracking-wider">
                      Stage {stage.id}
                    </p>
                    <h3 className="text-2xl md:text-[1.55rem] font-extrabold text-gray-900 mb-3">
                      {stage.title}
                    </h3>
                    <p className="text-base text-gray-600 leading-relaxed">
                      {stage.description}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
