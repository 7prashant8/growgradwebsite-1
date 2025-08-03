"use client"

import { motion } from "framer-motion"
import Image from "next/image"

export function SplashScreen() {
  return (
    <div className="fixed inset-0 bg-gradient-to-br from-navy-950 via-teal-900 to-navy-800 flex items-center justify-center z-50">
      <motion.div
        initial={{ scale: 0.5, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="text-center text-white"
      >
        <motion.div
          animate={{
            scale: [1, 1.1, 1],
          }}
          transition={{
            duration: 2,
            repeat: Number.POSITIVE_INFINITY,
            ease: "easeInOut",
          }}
          className="bg-teal-800/20 p-8 rounded-full mb-6 mx-auto w-40 h-40 flex items-center justify-center backdrop-blur-sm"
        >
          <Image
            src="/growgrad-logo.jpg"
            alt="GrowGrad Logo"
            width={100}
            height={100}
            className="rounded-xl shadow-lg"
          />
        </motion.div>

        <motion.h1
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.5, duration: 0.6 }}
          className="text-5xl font-bold mb-4 bg-gradient-to-r from-gold-400 to-metallic-400 bg-clip-text text-transparent"
        >
          GrowGrad
        </motion.h1>

        <motion.p
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.8, duration: 0.6 }}
          className="text-xl opacity-90"
        >
          Connecting Classrooms to Boardrooms
        </motion.p>

        <motion.div
          initial={{ width: 0 }}
          animate={{ width: "100%" }}
          transition={{ delay: 1.5, duration: 1 }}
          className="h-1 bg-white/20 rounded-full mt-8 max-w-xs mx-auto overflow-hidden"
        >
          <motion.div
            initial={{ x: "-100%" }}
            animate={{ x: "100%" }}
            transition={{ delay: 1.5, duration: 1, ease: "easeInOut" }}
            className="h-full bg-gradient-to-r from-gold-400 to-metallic-400 rounded-full"
          />
        </motion.div>
      </motion.div>
    </div>
  )
}
