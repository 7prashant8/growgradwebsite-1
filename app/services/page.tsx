"use client"

import { motion } from "framer-motion"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Building, Users, Monitor, MapPin, Briefcase, CheckCircle, ArrowRight } from "lucide-react"
import Image from "next/image"
import Link from "next/link"

export default function ServicesPage() {
  const services = [
    {
      icon: Building,
      title: "1 Day Industry Visit",
      description: "Comprehensive single-day industry exposure programs for students",
      features: [
        "Guided facility tours",
        "Interaction with professionals",
        "Understanding of industry processes",
        "Career exploration opportunities",
      ],
      image: "/tvs-industry-visit.jpg",
      color: "gold",
    },
    {
      icon: Users,
      title: "Guest Lecture",
      description: "Expert speakers from industry sharing knowledge and insights",
      features: [
        "Industry expert speakers",
        "Interactive Q&A sessions",
        "Real-world case studies",
        "Career guidance and networking",
      ],
      image: "/guest-lecture.jpg",
      color: "teal",
    },
    {
      icon: Monitor,
      title: "Webinar",
      description: "Online interactive sessions with industry professionals",
      features: [
        "Virtual industry interactions",
        "Live Q&A sessions",
        "Industry trends and insights",
        "Flexible scheduling options",
      ],
      image: "/webinar.jpg", // Updated image path
      color: "emerald",
    },
    {
      icon: MapPin,
      title: "Out Station Trips",
      description: "Educational tours to industrial hubs and business centers",
      features: [
        "Multi-day educational tours",
        "Multiple industry visits",
        "Cultural and industrial exposure",
        "Group learning experiences",
      ],
      image: "/airport-group-5.jpg", // Updated image path
      color: "navy",
    },
    {
      icon: Briefcase,
      title: "Internship",
      description: "Real-world work experience with leading companies",
      features: [
        "3-6 month internship programs",
        "Mentorship from industry professionals",
        "Certificate of completion",
        "Potential job opportunities",
      ],
      image: "/placeholder.svg?height=300&width=400",
      color: "purple",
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
              Comprehensive Educational <span className="text-gold-400">Solutions</span>
            </h1>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              From industry visits to internship programs, we offer a complete range of educational services designed to
              enhance practical learning and career readiness.
            </p>
          </motion.div>
          {/* Blurred bottom transition */}
          <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-teal-800/30 to-transparent blur-sm"></div>
        </section>

        {/* Services Grid */}
        <section className="relative py-16">
          {/* Blurred top transition */}
          <div className="absolute top-0 left-0 right-0 h-16 bg-gradient-to-b from-navy-950/30 to-transparent blur-sm"></div>

          <div className="space-y-16 relative z-10">
            {services.map((service, index) => (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-gradient-to-br from-navy-900/30 to-teal-800/30 rounded-3xl p-8 backdrop-blur-sm"
              >
                <Card className="overflow-hidden bg-gradient-to-br from-navy-900/80 to-teal-800/80 backdrop-blur-sm border border-teal-600/20 hover:border-teal-500/40 hover:scale-105 transition-all duration-300 shadow-xl hover:shadow-2xl">
                  <div className={`grid lg:grid-cols-2 gap-0 ${index % 2 === 1 ? "lg:grid-flow-col-dense" : ""}`}>
                    <div className={`relative ${index % 2 === 1 ? "lg:col-start-2" : ""}`}>
                      <Image
                        src={service.image || "/placeholder.svg"}
                        alt={service.title}
                        width={400}
                        height={300}
                        className="w-full h-full object-cover rounded-lg border-2 border-gold-400/50 shadow-lg"
                      />
                      <div
                        className={`absolute top-4 left-4 bg-${service.color}-600 text-white p-3 rounded-full animate-pulse`}
                      >
                        <service.icon className="h-6 w-6" />
                      </div>
                    </div>

                    <div className={`p-8 lg:p-12 ${index % 2 === 1 ? "lg:col-start-1" : ""}`}>
                      <CardHeader className="p-0 mb-6">
                        <div className="flex items-center space-x-3 mb-4">
                          <div className={`bg-${service.color}-900/50 p-2 rounded-lg`}>
                            <service.icon className={`h-6 w-6 text-${service.color}-400`} />
                          </div>
                          <Badge variant="outline" className={`border-${service.color}-400 text-${service.color}-400`}>
                            Premium Service
                          </Badge>
                        </div>
                        <CardTitle className="text-2xl lg:text-3xl text-white">{service.title}</CardTitle>
                      </CardHeader>

                      <CardContent className="p-0 space-y-6">
                        <p className="text-lg text-gray-300">{service.description}</p>

                        <div className="space-y-3">
                          <h4 className="font-semibold text-white">Key Features:</h4>
                          <ul className="space-y-2">
                            {service.features.map((feature, featureIndex) => (
                              <li key={featureIndex} className="flex items-center space-x-3">
                                <CheckCircle className={`h-5 w-5 text-${service.color}-400 flex-shrink-0`} />
                                <span className="text-gray-300">{feature}</span>
                              </li>
                            ))}
                          </ul>
                        </div>

                        <div className="flex flex-col sm:flex-row gap-4 pt-4">
                          <Button
                            className={`bg-${service.color}-600 hover:bg-${service.color}-700 text-white transform hover:scale-105 transition-all duration-300 shadow-lg hover:shadow-xl`}
                            asChild
                          >
                            <Link href="/contact">
                              Get Started <ArrowRight className="ml-2 h-4 w-4" />
                            </Link>
                          </Button>
                        </div>
                      </CardContent>
                    </div>
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>
          {/* Blurred bottom transition */}
          <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-emerald-800/30 to-transparent blur-sm"></div>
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
            <h2 className="text-3xl lg:text-4xl font-bold mb-4">
              Ready to Transform Your Students' Learning Experience?
            </h2>
            <p className="text-xl opacity-90 mb-8 max-w-2xl mx-auto">
              Contact us today to discuss how we can customize our services to meet your institution's specific needs.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                size="lg"
                variant="secondary"
                className="bg-gold-500 hover:bg-gold-600 text-navy-950 transform hover:scale-105 transition-all duration-300 shadow-lg hover:shadow-xl"
                asChild
              >
                <Link href="/contact">Schedule Visit</Link>
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="border-white text-white hover:bg-white hover:text-navy-800 bg-transparent transform hover:scale-105 transition-all duration-300"
                asChild
              >
                <Link href="/about">Learn More About Us</Link>
              </Button>
            </div>
          </motion.div>
        </section>
      </div>
    </div>
  )
}
