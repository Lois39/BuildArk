"use client"

import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Gift } from "lucide-react"

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: "easeOut" },
  },
}

export default function ReferralSection() {
  return (
    <section className="relative py-16 md:py-24 px-4 md:px-6 bg-secondary overflow-hidden">
      <div className="absolute inset-0 opacity-5 pointer-events-none">
        <Gift className="absolute top-10 left-10 w-24 h-24" />
        <Gift className="absolute top-20 right-20 w-32 h-32" />
        <Gift className="absolute bottom-10 left-1/4 w-28 h-28" />
        <Gift className="absolute bottom-20 right-10 w-20 h-20" />
      </div>

      <motion.div
        className="max-w-4xl mx-auto text-center relative z-10"
        variants={fadeUp}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
      >
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-secondary-foreground mb-6">
          Refer and Earn Rewards
        </h2>
        <p className="text-base md:text-lg text-secondary-foreground/80 mb-8 max-w-2xl mx-auto">
          Every successful referral you make sends back to your hands. Share our platform, grow the community, and enjoy tokens deposited straight into your wallet.
        </p>
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          transition={{ delay: 0.1 }}
        >
          <Button className="bg-primary text-primary-foreground hover:bg-primary/90 rounded-full px-8 md:px-12 py-4 md:py-6 text-base md:text-lg font-semibold">
            Refer a Friend
          </Button>
        </motion.div>
      </motion.div>
    </section>
  )
}
