"use client"

import { useState, useEffect, useRef } from "react"
import { motion, useScroll, useTransform } from "framer-motion"
import { Button } from "@/components/ui/button"
import { ArrowRight } from "lucide-react"
import Image from "next/image"
import Link from "next/link"
import { SplashScreen } from "@/components/splash-screen"

function ScrollingLogos({ companies }: { companies: any[] }) {
  const containerRef = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  })

  const x = useTransform(scrollYProgress, [0, 1], [-150, 150])

  return (
    <div ref={containerRef} className="relative">
      <motion.div style={{ x }} className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-6 items-center">
        {companies.map((company, index) => (
          <motion.div
            key={company.name}
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            viewport={{ once: true }}
            whileHover={{ scale: 1.1, rotateY: 10 }}
            className="bg-navy-800/50 backdrop-blur-sm p-4 rounded-lg shadow-md hover:shadow-xl transition-all duration-300 border border-teal-600/20 hover:border-teal-500/40 flex items-center justify-center min-h-[100px]"
          >
            <Image
              src={company.logo || "/placeholder.svg"}
              alt={`${company.name} logo`}
              width={company.width}
              height={company.height}
              className="mx-auto opacity-70 hover:opacity-100 transition-opacity object-contain max-w-full max-h-full"
            />
          </motion.div>
        ))}
      </motion.div>
    </div>
  )
}

export default function HomePage() {
  const [showSplash, setShowSplash] = useState(true)

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowSplash(false)
    }, 3000)
    return () => clearTimeout(timer)
  }, [])

  if (showSplash) {
    return <SplashScreen />
  }

  const companies = [
    {
      name: "Infosys",
      logo: "/infosys-logo.svg",
      width: 100,
      height: 50,
    },
    {
      name: "SEBI",
      logo: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/1200px-SEBI_logo.svg-1-TlvHG6VzGDOwz7I9x9EE6SQQLwEH4y.png",
      width: 70,
      height: 70,
    },
    {
      name: "Dinshaw's",
      logo: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/dinshaws-logo-png_seeklogo-192838-4LZgasHg1PvcXVMxyviEx3MwZCO0ZG.png",
      width: 100,
      height: 50,
    },
    {
      name: "HCL Technologies",
      logo: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/HCL_Technologies-Logo.wine-ATE80UMgEUnqxjTWOeGaEMb2r5a7Ia.png",
      width: 100,
      height: 50,
    },
    {
      name: "TCS",
      logo: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/tcs-TWUjVIOQJ2E6pLshnfyg6C8Diu0yaf.png",
      width: 100,
      height: 50,
    },
    {
      name: "Haldiram's",
      logo: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Haldirams_Logo_og-AtPsXc4YhuObk6K5mCZ9m2mjCc1Hgw.png",
      width: 100,
      height: 50,
    },
    {
      name: "RBI",
      logo: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/rb6628r9da-rbi-logo-rbi-guidelines-krs-home-developers-4wKtl8M7DV1hHT2GV5rUha75nNp9EV.png",
      width: 70,
      height: 70,
    },
    {
      name: "ISRO",
      logo: "/isro.png",
      width: 100,
      height: 50,
    },
    {
      name: "Decathlon",
      logo: "/Decathlon-Logo.png",
      width: 100,
      height: 50,
    },
    {
      name: "Mother Dairy",
      logo: "/mother_dairy-logo_brandlogos.net_48bqt.png",
      width: 100,
      height: 50,
    },
    {
      name: "Titan",
      logo: "/titan.png",
      width: 100,
      height: 50,
    },
    {
      name: "Schneider Electric",
      logo: "/SE.png",
      width: 100,
      height: 50,
    },
  ]

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative min-h-screen flex flex-col justify-center items-center overflow-hidden bg-gradient-to-br from-navy-950 via-teal-900 to-navy-800">
        {/* Logo and Company Name - Top Left */}
        <div className="absolute top-8 left-8 z-[3]">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="flex flex-col items-center" // Changed to flex-col for stacking
          >
            <div className="w-24 h-24 rounded-full border-2 border-gold-400/30 bg-gradient-to-br from-navy-800/50 to-teal-800/50 backdrop-blur-sm flex items-center justify-center shadow-xl">
              <Image
                src="/growgrad-logo.jpg"
                alt="GrowGrad Logo"
                width={80} // Increased logo size
                height={80} // Increased logo size
                className="rounded-full shadow-md"
              />
            </div>
            <span className="text-4xl font-bold bg-gradient-to-r from-gold-400 to-metallic-400 bg-clip-text text-transparent mt-2">
              {" "}
              {/* Increased text size and added margin-top */}
              GrowGrad
            </span>
          </motion.div>
        </div>

        {/* Tagline - Center */}
        <div className="relative z-[2] text-center max-w-4xl mx-auto px-4">
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="text-5xl lg:text-7xl font-bold text-white leading-tight text-balance"
          >
            Connecting Classrooms to Boardrooms
          </motion.h1>
        </div>

        {/* Blurred bottom transition */}
        <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-teal-800/50 to-transparent blur-sm z-[1]"></div>
      </section>

      {/* New Second Section for descriptive content and buttons */}
      <section className="relative py-16 bg-gradient-to-br from-navy-950 via-teal-900 to-navy-800">
        <div className="container mx-auto px-4 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center max-w-3xl mx-auto space-y-8"
          >
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                size="lg"
                className="bg-gradient-to-r from-gold-500 to-metallic-500 hover:from-gold-600 hover:to-metallic-600 text-navy-950 transform hover:scale-105 transition-all duration-300 shadow-lg hover:shadow-xl"
                asChild
              >
                <Link href="/services">
                  Explore Our Services <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="border-white text-white hover:bg-white hover:text-navy-950 bg-transparent transform hover:scale-105 transition-all duration-300"
                asChild
              >
                <Link href="/contact">Get Started Today</Link>
              </Button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Our Collaborations */}
      <section className="relative py-16 bg-gradient-to-br from-teal-800 via-navy-900 to-teal-900 overflow-hidden">
        <div className="absolute top-0 left-0 right-0 h-32 bg-gradient-to-b from-navy-950/50 to-transparent blur-sm"></div>

        <div className="container mx-auto px-4 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl lg:text-4xl font-bold text-white mb-4">Our Industry Collaborations</h2>
            <p className="text-xl text-gray-300">Partnering with leading companies to provide real-world exposure</p>
          </motion.div>

          <ScrollingLogos companies={companies} />
        </div>
        <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-emerald-800/50 to-transparent blur-sm"></div>
      </section>

      {/* CTA Section */}
      <section className="relative py-16 bg-gradient-to-br from-emerald-800 via-navy-950 to-teal-900 text-white">
        <div className="absolute top-0 left-0 right-0 h-32 bg-gradient-to-b from-teal-800/50 to-transparent blur-sm"></div>

        <div className="container mx-auto px-4 text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="space-y-8"
          >
            <h2 className="text-3xl lg:text-4xl font-bold">Ready to Transform Your Student's Learning Experience?</h2>
            <p className="text-xl opacity-90 max-w-2xl mx-auto">
              Join thousands of educational institutions that trust GrowGrad for industry exposure and practical
              learning.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                size="lg"
                variant="secondary"
                className="bg-gradient-to-r from-gold-500 to-metallic-500 hover:from-gold-600 hover:to-metallic-600 text-navy-950 transform hover:scale-105 transition-all duration-300 shadow-lg hover:shadow-xl"
                asChild
              >
                <Link href="/contact">Schedule a Visit</Link>
              </Button>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  )
}
