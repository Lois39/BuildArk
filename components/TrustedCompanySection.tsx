"use client"

import Image from "next/image"
import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import laptopCode from "../public/assets/laptop-code.png"
import growthChart from "../public/assets/growth-chart.png"

export default function TrustedCompanySection() {
  const fadeUp = {
    hidden: { opacity: 0, y: 60 },
    visible: (i = 0) => ({
      opacity: 1,
      y: 0,
      transition: {
        delay: i * 0.2,
        duration: 0.8,
        ease: [0.25, 0.1, 0.25, 1],
      },
    }),
  }

  return (
    <section className="relative py-20 md:py-28 px-4 md:px-6 bg-white">
      <div className="max-w-7xl mx-auto">
        <motion.p
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          variants={fadeUp}
          className="text-base md:text-lg text-gray-500 uppercase tracking-widest font-semibold mb-10 text-left"
        >
          WHO WE ARE?
        </motion.p>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 md:gap-20">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            variants={fadeUp}
            className="space-y-6 order-1 lg:order-1"
          >
            <h2 className="text-3xl sm:text-4xl md:text-[2.75rem] font-bold text-gray-900 leading-tight">
              Trusted Software <br /> Development Company
            </h2>

            <div className="space-y-4 text-black text-sm md:text-base leading-relaxed">
              <p>
                We are a digital solutions company dedicated to helping businesses grow through technology.
              </p>
              <p>
                Our passion lies in building digital solutions that are not only functional but also meaningful.
              </p>
              <p>
                From websites that tell your brand story to custom software that solves everyday challenges, we create tools that help businesses reach new heights, connect better with customers, and leave a lasting impact in the digital world.
              </p>
            </div>

            <Button className="bg-[#f97316] hover:bg-[#ea580c] text-white rounded-full px-8 py-7 text-lg font-semibold mt-10 shadow-md transition-all duration-300 w-[200px]">
              More About Us
            </Button>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            variants={{
              hidden: { opacity: 0, y: 50 },
              visible: {
                opacity: 1,
                y: 0,
                transition: {
                  duration: 1,
                  ease: [0.25, 0.1, 0.25, 1],
                  staggerChildren: 0.2,
                },
              },
            }}
            className="grid grid-cols-2 gap-4 md:gap-6 items-start self-start order-2 lg:order-2"
          >
            <motion.div
              variants={fadeUp}
              className="relative rounded-xl overflow-hidden col-span-1 h-56 md:h-64"
            >
              <Image
                src={laptopCode}
                alt="Laptop with code editor"
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 50vw"
                priority
              />
            </motion.div>

            <motion.div
              variants={fadeUp}
              className="rounded-xl bg-[#f9f9f9] border border-gray-100 h-56 md:h-64 flex flex-col justify-center px-8 shadow-sm"
            >
              <p className="text-[#525252] text-sm mb-2 text-left">Our clients notice up to</p>
              <p className="text-5xl font-bold text-black mt-8 mb-2 text-left">60%</p>
              <p className="text-[#8B5C3D] text-sm text-left">Increase in conversions</p>
            </motion.div>

            <motion.div
              variants={fadeUp}
              className="relative rounded-xl overflow-hidden col-span-2 h-56 md:h-64"
            >
              <Image
                src={growthChart}
                alt="Growth and analytics chart"
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 50vw"
              />
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
