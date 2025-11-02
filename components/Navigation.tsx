"use client"

import { useState } from "react"
import Link from "next/link"
import Image from "next/image"
import { motion, AnimatePresence } from "framer-motion"
import { ChevronDown, Menu, X } from "lucide-react"
import { Button } from "@/components/ui/button"

export default function Navigation() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  return (
   <nav className="sticky top-0 left-0 right-0 z-[100] flex items-center justify-center py-2 px-4 md:px-6 mt-6 mb-[-120px]">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="bg-white rounded-full px-4 md:px-8 py-1.5 md:py-2 flex items-center justify-between w-full max-w-6xl shadow-lg border border-gray-200"
      >
        <div className="flex items-center gap-3">
          <Image
            src="/assets/buildarklogo.png"
            alt="BuildArk Logo"
            width={120}
            height={120}
            className="object-contain scale-150 md:scale-175"
            style={{ transformOrigin: "left center" }}
          />
        </div>

        <div className="hidden lg:flex items-center gap-8">
          <Link href="#" className="text-gray-800 font-medium hover:text-gray-500 transition-colors">
            Home
          </Link>
          <button className="flex items-center gap-1 text-gray-800 font-medium hover:text-gray-500 transition-colors">
            Our Services
            <ChevronDown className="w-4 h-4" />
          </button>
          <button className="flex items-center gap-1 text-gray-800 font-medium hover:text-gray-500 transition-colors">
            Technologies
            <ChevronDown className="w-4 h-4" />
          </button>
          <Link href="#" className="text-gray-800 font-medium hover:text-gray-500 transition-colors">
            About Us
          </Link>
        </div>

        <div className="flex items-center gap-2 md:gap-3">
          <Button className="hidden sm:flex bg-primary text-primary-foreground hover:bg-primary/80 rounded-full px-4 md:px-8 py-1.5 font-medium text-sm transition-all duration-200">
            Sign Up
          </Button>
          <Button
            variant="nav"
            className="hidden lg:flex text-sm px-4 md:px-8 rounded-full border border-gray-300 hover:bg-gray-500 transition-all duration-200 py-1.5"
          >
            Login
          </Button>

          <Button
            variant="ghost"
            size="icon"
            className="lg:hidden text-gray-800 relative z-[110]"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-5 w-5" />}
          </Button>
        </div>
      </motion.div>

      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: -20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: -20 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
            className="absolute top-full mt-4 z-[90] flex justify-center w-full"
          >
            <div className="bg-white border border-gray-200 rounded-3xl shadow-2xl px-8 py-8 text-center w-[85%] max-w-md">
              <div className="flex flex-col gap-5">
                <Link
                  href="#"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="font-medium text-gray-800 text-lg hover:text-gray-500 transition-colors"
                >
                  Home
                </Link>

                <button className="flex items-center justify-center gap-1 font-medium text-lg text-gray-800 hover:text-gray-500 transition-colors">
                  Our Services
                  <ChevronDown className="w-4 h-4" />
                </button>

                <button className="flex items-center justify-center gap-1 font-medium text-lg text-gray-800 hover:text-gray-500 transition-colors">
                  Technologies
                  <ChevronDown className="w-4 h-4" />
                </button>

                <Link
                  href="#"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="font-medium text-gray-800 text-lg hover:text-gray-500 transition-colors"
                >
                  About Us
                </Link>

                <div className="flex flex-col gap-3 mt-4 pt-4 border-t border-gray-200">
                  <Button className="bg-primary text-primary-foreground hover:bg-primary/80 rounded-full w-full py-3 font-medium transition-all duration-200">
                    Sign Up
                  </Button>
                  <Button className="bg-white text-gray-800 border border-gray-300 hover:border-orange-500 hover:text-gray-600 rounded-full w-full py-3 font-medium transition-all">
                    Login
                  </Button>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  )
}
