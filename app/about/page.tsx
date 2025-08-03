"use client"

import { motion } from "framer-motion"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Target, Eye, Users, Globe, Heart, Lightbulb, Shield, Star, ArrowRight, Building2 } from "lucide-react"
import Link from "next/link"
import { AnimatedCounter } from "@/components/animated-counter"

export default function AboutPage() {
  const stats = [
    { number: 30000, suffix: "+", label: "Students Impacted", icon: Users },
    { number: 120, suffix: "+", label: "Industry Partners", icon: Globe },
    { number: 250, suffix: "+", label: "College Tie-ups", icon: Building2 },
  ]

  const values = [
    {
      icon: Heart,
      title: "Student-Centric Approach",
      description: "Every decision we make is centered around enhancing student learning and career readiness.",
      color: "emerald",
    },
    {
      icon: Shield,
      title: "Quality & Safety",
      description: "We maintain the highest standards of safety and quality in all our educational programs.",
      color: "gold",
    },
    {
      icon: Lightbulb,
      title: "Innovation",
      description: "We continuously innovate our teaching methods to stay ahead of industry trends.",
      color: "teal",
    },
    {
      icon: Star,
      title: "Excellence",
      description: "We strive for excellence in every aspect of our educational services and partnerships.",
      color: "navy",
    },
  ]

  const testimonials = [
    {
      name: "Ananya Sharma",
      feedback:
        "GrowGrad's industry visit was an eye-opener! It truly connected our classroom learning to real-world applications. The insights gained were invaluable for my career path.",
      rating: 5,
    },
    {
      name: "Rahul Verma",
      feedback:
        "The internship program arranged by GrowGrad was exceptional. I gained hands-on experience and mentorship that I couldn't have found anywhere else. Highly recommend!",
      rating: 5,
    },
    {
      name: "Priya Singh",
      feedback:
        "The corporate talks were incredibly inspiring. Hearing directly from industry leaders motivated me to pursue my goals with more clarity. GrowGrad is doing amazing work!",
      rating: 5,
    },
    {
      name: "Arjun Reddy",
      feedback:
        "Our outstation trip with GrowGrad was perfectly organized and highly educational. Visiting multiple industries gave us a broad perspective and helped us understand different sectors.",
      rating: 4,
    },
    {
      name: "Sneha Gupta",
      feedback:
        "The global immersion program was a life-changing experience. It broadened my horizons and gave me a global perspective on my field of study. Thank you, GrowGrad!",
      rating: 5,
    },
  ]

  return (
    <div className="min-h-screen py-20 bg-gradient-to-br from-navy-950 via-teal-900 to-navy-800">
      <div className="container mx-auto px-4">
        {/* Hero Section */}
        <section className="relative">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16 relative z-10"
          >
            {/* Removed Much Larger Logo */}

            <h1 className="text-4xl lg:text-5xl font-bold text-white mb-6">
              Empowering Students Through <span className="text-gold-400">Real-World</span> Experiences
            </h1>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              We believe that true learning happens when students step out of classrooms and into the real world. Our
              mission is to provide transformative educational experiences that prepare students for successful careers.
            </p>
          </motion.div>
          {/* Blurred bottom transition */}
          <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-teal-800/30 to-transparent blur-sm"></div>
        </section>

        {/* Stats Section */}
        <section className="relative py-16 bg-gradient-to-br from-teal-800/30 via-navy-900/50 to-teal-900/30 rounded-3xl backdrop-blur-sm mb-16">
          {/* Blurred top transition */}
          <div className="absolute top-0 left-0 right-0 h-16 bg-gradient-to-b from-navy-950/30 to-transparent blur-sm rounded-t-3xl"></div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative z-10 px-8">
            {stats.map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="text-center"
              >
                <div className="bg-gold-900/50 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <stat.icon className="h-8 w-8 text-gold-400" />
                </div>
                <div className="text-4xl font-bold text-white mb-2">
                  <AnimatedCounter end={stat.number} suffix={stat.suffix} />
                </div>
                <p className="text-gray-300">{stat.label}</p>
              </motion.div>
            ))}
          </div>
          {/* Blurred bottom transition */}
          <div className="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-emerald-800/30 to-transparent blur-sm rounded-b-3xl"></div>
        </section>

        {/* Mission & Vision */}
        <section className="relative py-16 bg-gradient-to-br from-emerald-800/30 via-navy-950/50 to-teal-900/30 rounded-3xl backdrop-blur-sm mb-16">
          {/* Blurred top transition */}
          <div className="absolute top-0 left-0 right-0 h-16 bg-gradient-to-b from-teal-800/30 to-transparent blur-sm rounded-t-3xl"></div>

          <div className="grid lg:grid-cols-2 gap-12 relative z-10 px-8">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <Card className="p-8 h-full border-2 border-gold-600/30 bg-gradient-to-br from-navy-900/80 to-teal-800/80 backdrop-blur-sm hover:border-gold-500/50 hover:scale-105 transition-all duration-300 shadow-xl hover:shadow-2xl">
                <CardContent className="space-y-6">
                  <div className="flex items-center space-x-4">
                    <div className="bg-gold-900/50 p-3 rounded-full">
                      <Target className="h-8 w-8 text-gold-400" />
                    </div>
                    <h2 className="text-2xl font-bold text-white">Our Mission</h2>
                  </div>
                  <p className="text-gray-300 text-lg leading-relaxed">
                    To empower students with real-world industry exposure and practical learning opportunities that
                    bridge the gap between academic knowledge and professional success. We are committed to nurturing
                    career-ready graduates by making industrial learning accessible, engaging, and impactful across all
                    the cities in India.
                  </p>
                </CardContent>
              </Card>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <Card className="p-8 h-full border-2 border-teal-600/30 bg-gradient-to-br from-teal-900/80 to-navy-800/80 backdrop-blur-sm hover:border-teal-500/50 hover:scale-105 transition-all duration-300 shadow-xl hover:shadow-2xl">
                <CardContent className="space-y-6">
                  <div className="flex items-center space-x-4">
                    <div className="bg-teal-900/50 p-3 rounded-full">
                      <Eye className="h-8 w-8 text-teal-400" />
                    </div>
                    <h2 className="text-2xl font-bold text-white">Our Vision</h2>
                  </div>
                  <p className="text-gray-300 text-lg leading-relaxed">
                    To become India's most trusted platform for experiential learning and industry integration,
                    transforming the way students learn, explore careers, and prepare for the future. Our vision is to
                    build a generation of skilled, confident, and industry-aware graduates who are ready to lead the
                    nation's growth.
                  </p>
                </CardContent>
              </Card>
            </motion.div>
          </div>
          {/* Blurred bottom transition */}
          <div className="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-navy-950/30 to-transparent blur-sm rounded-b-3xl"></div>
        </section>

        {/* Our Values */}
        <section className="relative py-16 bg-gradient-to-br from-navy-950/30 via-teal-800/50 to-navy-900/30 rounded-3xl backdrop-blur-sm mb-16">
          {/* Blurred top transition */}
          <div className="absolute top-0 left-0 right-0 h-16 bg-gradient-to-b from-emerald-800/30 to-transparent blur-sm rounded-t-3xl"></div>

          <div className="relative z-10 px-8">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="text-center mb-12"
            >
              <h2 className="text-3xl lg:text-4xl font-bold text-white mb-4">Our Core Values</h2>
              <p className="text-xl text-gray-300">The principles that guide everything we do</p>
            </motion.div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
              {values.map((value, index) => (
                <motion.div
                  key={value.title}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="text-center"
                >
                  <Card className="p-6 h-full min-h-[280px] bg-gradient-to-br from-navy-900/80 to-teal-800/80 backdrop-blur-sm border border-teal-600/20 hover:border-teal-500/40 hover:scale-105 transition-all duration-300 shadow-xl hover:shadow-2xl flex flex-col justify-between">
                    <CardContent className="space-y-4">
                      <div
                        className={`bg-${value.color}-900/50 w-16 h-16 rounded-full flex items-center justify-center mx-auto`}
                      >
                        <value.icon className={`h-8 w-8 text-${value.color}-400`} />
                      </div>
                      <h3 className="text-xl font-bold text-white">{value.title}</h3>
                      <p className="text-gray-300 text-sm leading-relaxed">{value.description}</p>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </div>
          {/* Blurred bottom transition */}
          <div className="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-teal-800/30 to-transparent blur-sm rounded-b-3xl"></div>
        </section>

        {/* Testimonials Section */}
        <section className="relative py-16 bg-gradient-to-br from-emerald-800/30 via-navy-950/50 to-teal-900/30 rounded-3xl backdrop-blur-sm mb-16">
          {/* Blurred top transition */}
          <div className="absolute top-0 left-0 right-0 h-16 bg-gradient-to-b from-navy-950/30 to-transparent blur-sm rounded-t-3xl"></div>

          <div className="relative z-10 px-8">
            {/* Removed the heading content */}
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {testimonials.slice(0, 3).map((testimonial, index) => (
                <motion.div
                  key={testimonial.name}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  viewport={{ once: true }}
                >
                  <Card className="p-6 h-full bg-gradient-to-br from-navy-900/80 to-teal-800/80 backdrop-blur-sm border border-teal-600/20 hover:border-teal-500/40 hover:scale-105 transition-all duration-300 shadow-xl hover:shadow-2xl">
                    <CardContent className="space-y-4">
                      <div className="flex items-center justify-center mb-2">
                        {Array.from({ length: testimonial.rating }).map((_, i) => (
                          <Star key={i} className="h-5 w-5 text-gold-400 fill-gold-400" />
                        ))}
                        {Array.from({ length: 5 - testimonial.rating }).map((_, i) => (
                          <Star key={i + testimonial.rating} className="h-5 w-5 text-gray-500" />
                        ))}
                      </div>
                      <p className="text-gray-300 text-base italic leading-relaxed">"{testimonial.feedback}"</p>
                      <div className="pt-4 border-t border-teal-700">
                        <h3 className="text-lg font-bold text-white">{testimonial.name}</h3>
                        {/* Removed institution name */}
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
            <div className="grid md:grid-cols-2 gap-8 mt-8 max-w-2xl mx-auto">
              {" "}
              {/* Added max-w-2xl and mx-auto for centering */}
              {testimonials.slice(3, 5).map((testimonial, index) => (
                <motion.div
                  key={testimonial.name}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  viewport={{ once: true }}
                >
                  <Card className="p-6 h-full bg-gradient-to-br from-navy-900/80 to-teal-800/80 backdrop-blur-sm border border-teal-600/20 hover:border-teal-500/40 hover:scale-105 transition-all duration-300 shadow-xl hover:shadow-2xl">
                    <CardContent className="space-y-4">
                      <div className="flex items-center justify-center mb-2">
                        {Array.from({ length: testimonial.rating }).map((_, i) => (
                          <Star key={i} className="h-5 w-5 text-gold-400 fill-gold-400" />
                        ))}
                        {Array.from({ length: 5 - testimonial.rating }).map((_, i) => (
                          <Star key={i + testimonial.rating} className="h-5 w-5 text-gray-500" />
                        ))}
                      </div>
                      <p className="text-gray-300 text-base italic leading-relaxed">"{testimonial.feedback}"</p>
                      <div className="pt-4 border-t border-teal-700">
                        <h3 className="text-lg font-bold text-white">{testimonial.name}</h3>
                        {/* Removed institution name */}
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </div>
          {/* Blurred bottom transition */}
          <div className="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-teal-800/30 to-transparent blur-sm rounded-b-3xl"></div>
        </section>

        {/* CTA Section */}
        <section className="relative py-16 bg-gradient-to-br from-emerald-800/30 via-navy-950/50 to-teal-900/30 rounded-3xl backdrop-blur-sm">
          {/* Blurred top transition */}
          <div className="absolute top-0 left-0 right-0 h-16 bg-gradient-to-b from-navy-950/30 to-transparent blur-sm rounded-t-3xl"></div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center text-white relative z-10 px-8"
          >
            <h2 className="text-3xl lg:text-4xl font-bold mb-4">Ready to Join Our Mission?</h2>
            <p className="text-xl opacity-90 mb-8 max-w-2xl mx-auto">
              Partner with us to provide your students with transformative industry experiences that shape their future
              careers.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                size="lg"
                variant="secondary"
                className="bg-gold-500 hover:bg-gold-600 text-navy-950 transform hover:scale-105 transition-all duration-300 shadow-lg hover:shadow-xl"
                asChild
              >
                <Link href="/contact">
                  Partner With Us <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="border-white text-white hover:bg-white hover:text-navy-800 bg-transparent transform hover:scale-105 transition-all duration-300"
                asChild
              >
                <Link href="/services">Explore Our Services</Link>
              </Button>
            </div>
          </motion.div>
        </section>
      </div>
    </div>
  )
}
