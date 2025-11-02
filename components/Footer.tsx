"use client"

import { motion } from "framer-motion"
import { Facebook, Linkedin, Instagram, Twitter } from "lucide-react"
import Image from "next/image"

export default function Footer() {
  const footerLinks = {
    products: ["Custom builds", "Referral Program", "Wallets and Reward", "Revamps"],
    coreServices: ["Revamping", "Website development", "App Development", "Web design", "SEO"],
    technology: ["Backend", "Frontend", "Word press"],
    company: ["About us", "Blogs", "Contact us"],
  }

  const fadeUp = {
    hidden: { opacity: 0, y: 50 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8 } },
  }

  return (
    <footer className="bg-[#3B3C41] w-full text-gray-200 text-sm pt-16 px-5 md:px-32 overflow-hidden">
      <motion.div
        className="bg-[#303030] rounded-lg flex flex-col lg:flex-row mb-16 relative overflow-hidden max-md:rounded-[20px]"
        variants={fadeUp}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
      >
        <div className="p-12 lg:w-3/5 max-md:p-6">
          <h2 className="text-3xl font-bold mb-4 max-md:text-2xl max-md:mb-3">Do you need help?</h2>
          <p className="text-base text-gray-300 leading-relaxed max-w-lg max-md:text-sm max-md:leading-normal">
            We will provide detailed information about our services, types of work, and top projects.
            We will calculate the cost and prepare a commercial proposal.
          </p>
        </div>

        <div className="absolute right-0 top-0 bottom-0 w-3/5 md:w-2/5 max-md:static max-md:w-full max-md:mt-4">
          <div className="w-full h-full bg-[#1F1F1F] rounded-l-[100px] flex items-center justify-center pl-10 max-md:rounded-lg max-md:p-4 max-md:justify-center">
            <button className="text-white text-xl font-bold flex items-center hover:text-gray-300 transition-colors max-md:text-base">
              Get consultation <span className="ml-3">&rarr;</span>
            </button>
          </div>
        </div>
      </motion.div>

      <motion.div
        className="flex flex-col lg:flex-row justify-between pb-16"
        variants={fadeUp}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
      >
        <div className="grid grid-cols-2 md:grid-cols-4 gap-x-8 gap-y-10 lg:w-3/4">
          {Object.entries(footerLinks).map(([category, items], index) => (
            <motion.div
              key={category}
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
            >
              <h6 className="uppercase text-gray-400 mb-6">{category.replace(/([A-Z])/g, " $1")}</h6>
              <ul className="space-y-4 mt-4 text-gray-300">
                {items.map((link, i) => (
                  <li key={i} className="hover:text-white cursor-pointer">{link}</li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

        <motion.div
          className="flex flex-col items-start lg:items-end w-full lg:w-1/4 mt-10 lg:mt-0 lg:pl-10"
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
        >
          <div className="flex items-center mb-8">
            <Image
              src="/assets/buildarklogo.png"
              alt="BuildArk Logo"
              width={145}
              height={145}
              className="object-contain"
            />
          </div>
          <div className="w-8 h-[1.5px] bg-gray-300 mb-6 self-end transform lg:translate-x-8"></div>
          <div className="space-y-2">
            <p className="text-gray-300">+234 9075844889</p>
            <p className="text-gray-300">hello@BuildArk.com</p>
          </div>
        </motion.div>
      </motion.div>

      <motion.div
        className="flex flex-col md:flex-row justify-between items-center py-8 border-t border-gray-400 max-w-6xl mx-auto px-4"
        variants={fadeUp}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
      >
        <div className="flex items-center mb-6 md:mb-0">
          <Image
            src="/assets/buildarklogo.png"
            alt="BuildArk Logo"
            width={145}
            height={145}
            className="object-contain"
          />
        </div>

        <div className="flex flex-wrap justify-center gap-6 font-semibold mb-6 md:mb-0">
          {["Terms", "Privacy", "Cookies"].map((item, i) => (
            <a key={i} href="#" className="hover:text-white transition-colors">{item}</a>
          ))}
        </div>

        <div className="flex items-center gap-4">
          {[Linkedin, Facebook, Twitter].map((Icon, i) => (
            <a
              key={i}
              href="#"
              className="w-10 h-10 rounded-full border border-gray-600 flex items-center justify-center hover:border-gray-500 hover:text-gray-200 transition-colors"
            >
              <Icon className="w-5 h-5 text-gray-400" />
            </a>
          ))}
        </div>
      </motion.div>
    </footer>
  )
}
