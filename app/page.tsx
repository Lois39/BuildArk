"use client"

import Image from "next/image"
import { motion } from "framer-motion"
import Navigation from "@/components/Navigation"
import { Button } from "@/components/ui/button"
import TrustedCompanySection from "@/components/TrustedCompanySection"
import ServicesSection from "@/components/ServicesSection"
import ProcessSection from "@/components/ProcessSection"
import ReferralSection from "@/components/ReferralSection"
import Footer from "@/components/Footer"

export default function HomePage() {
  return (
    <div className="min-h-screen bg-background relative overflow-hidden">

      <div className="absolute inset-0 z-0 opacity-10">
        <div className="absolute inset-0 bg-[url('/grid-pattern.svg')] bg-repeat bg-center [mask-image:linear-gradient(to_bottom,transparent,white_50%,transparent)]"></div>
        <div className="absolute inset-0 bg-[url('/dot-pattern.svg')] bg-repeat bg-center [mask-image:radial-gradient(ellipse_at_center,white,transparent_70%)]"></div>
      </div>

      <Navigation />

      <main className="relative z-10 flex items-center justify-center min-h-[calc(100vh-5rem)] md:min-h-screen px-4 md:px-6 pt-20 md:pt-0">
        <motion.div
          initial="hidden"
          animate="visible"
          variants={{
            hidden: { opacity: 0, y: 40 },
            visible: {
              opacity: 1,
              y: 0,
              transition: {
                duration: 1,
                ease: [0.25, 0.1, 0.25, 1],
                when: "beforeChildren",
                staggerChildren: 0.15,
              },
            },
          }}
          className="text-center max-w-5xl"
        >
          <motion.h1
            variants={{
              hidden: { opacity: 0, y: 30 },
              visible: { opacity: 1, y: 0, transition: { duration: 0.9 } },
            }}
            className="text-foreground font-bold leading-tight mb-6 text-center mt-16"
          >
            <motion.div
              variants={{
                hidden: { opacity: 0, y: 20 },
                visible: { opacity: 1, y: 0, transition: { duration: 0.7 } },
              }}
              className="flex items-center justify-center gap-x-2 sm:gap-x-3 md:gap-x-4 mb-2 md:mb-4 whitespace-nowrap text-3xl xs:text-3xl sm:text-4xl md:text-5xl lg:text-7xl"
            >
              <span>Digital</span>
                <div className="inline-block relative rotate-[-7deg] border-[3px] border-primary rounded-[40px]">
                  <span className="text-primary px-1 sm:px-4 md:px-5 py-[2px] sm:py-1 md:py-2 inline-block">
                    Solutions
                  </span>
                  {/* <span
                    className="absolute border-[3px] border-primary rounded-[2rem]"
                    style={{
                      transform: "rotate(-3deg)",
                      top: "-10px",
                      left: "-14px",
                      right: "-14px",
                      bottom: "-10px",
                    }}
                  /> */}
                </div>
              <span>Built For</span>
              <span className="hidden md:inline">Growth,</span>
            </motion.div>

            <motion.div
              variants={{
                hidden: { opacity: 0, y: 20 },
                visible: { opacity: 1, y: 0, transition: { duration: 0.8 } },
              }}
              className="text-4xl sm:text-4xl md:text-5xl lg:text-7xl leading-tight"
            >
              <span className="md:hidden">Growth, </span> 
              Performance, and Impact
            </motion.div>
          </motion.h1>

          <motion.p
            variants={{
              hidden: { opacity: 0, y: 25 },
              visible: { opacity: 1, y: 0, transition: { duration: 0.9, delay: 0.2 } },
            }}
            className="text-foreground/80 text-base md:text-lg mb-8 md:mb-12 max-w-3xl mx-auto px-4"
          >
            From redesigns to brand new builds. We create digital products that solve your business challenges and drive real impact
          </motion.p>

          <motion.div
            variants={{
              hidden: { opacity: 0, scale: 0.95 },
              visible: {
                opacity: 1,
                scale: 1,
                transition: { type: "spring", stiffness: 120, damping: 10, delay: 0.3 },
              },
            }}
          >
            <Button className="bg-primary text-primary-foreground hover:bg-primary/90 rounded-full px-10 md:px-16 py-5 md:py-7 text-lg md:text-xl font-semibold shadow-md">
              Get Started
            </Button>
          </motion.div>
        </motion.div>
      </main>

      <TrustedCompanySection />
      <ServicesSection />
      <ProcessSection />
      <ReferralSection />
      <Footer />
    </div>
  )
}
