"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Building, Plane, Users, MessageSquare, Filter, Plus } from "lucide-react" // Added Plus icon
import Image from "next/image"

export default function GalleryPage() {
  const [activeFilter, setActiveFilter] = useState("all")
  const [showAllImages, setShowAllImages] = useState(false) // New state for showing all images

  const categories = [
    { id: "all", label: "All", icon: Filter },
    { id: "industrial", label: "Industrial Visits", icon: Building },
    { id: "immersion", label: "Immersion Programs", icon: Plane },
    { id: "talks", label: "Corporate Talks", icon: Users },
    { id: "testimonials", label: "Student Testimonials", icon: MessageSquare },
  ]

  const galleryItems = [
    {
      id: 1,
      category: "industrial",
      title: "TVS Industry Visit",
      description: "Students gaining insights at the TVS manufacturing plant.",
      image: "/tvs-industry-visit.jpg",
    },
    {
      id: 2,
      category: "talks",
      title: "Engaging Guest Lecture",
      description: "An expert delivering a captivating guest lecture to students.",
      image: "/guest-lecture.jpg",
    },
    {
      id: 3,
      category: "talks",
      title: "Interactive Webinar Session",
      description: "Students participating in an online webinar with industry professionals.",
      image: "/webinar.jpg",
    },
    {
      id: 4,
      category: "immersion",
      title: "Out Station Educational Trip",
      description: "Students on an enriching educational trip to an industrial hub.",
      image: "/out-station-trip.jpg",
    },
    {
      id: 5,
      category: "industrial",
      title: "Warehouse Operations Tour",
      description: "Exploring the logistics and operations of a modern warehouse.",
      image: "/warehouse-visit-1.jpg",
    },
    {
      id: 6,
      category: "industrial",
      title: "Factory Floor Experience",
      description: "A close look at the production line in a bustling factory.",
      image: "/factory-visit-1.jpg",
    },
    {
      id: 7,
      category: "immersion",
      title: "Airport Group Visit",
      description: "Students at the airport, learning about aviation operations.",
      image: "/airport-group-1.jpg",
    },
    {
      id: 8,
      category: "industrial",
      title: "Cleanroom Technology Tour",
      description: "Observing advanced manufacturing in a sterile cleanroom environment.",
      image: "/cleanroom-visit.jpg",
    },
    {
      id: 9,
      category: "testimonials",
      title: "Female Group in Blazers",
      description: "A group of female students ready for their professional journey.",
      image: "/female-group-blazers.jpg",
    },
    {
      id: 10,
      category: "industrial",
      title: "VRL Logistics Visit",
      description: "Understanding the scale of logistics at VRL.",
      image: "/vrl-visit.jpg",
    },
    {
      id: 11,
      category: "immersion",
      title: "Airport Group Departure",
      description: "Another group of students embarking on an educational trip from the airport.",
      image: "/airport-group-2.jpg",
    },
    {
      id: 12,
      category: "industrial",
      title: "Garment Factory Production",
      description: "Witnessing the intricate process of garment manufacturing.",
      image: "/garment-factory.jpg",
    },
    {
      id: 13,
      category: "industrial",
      title: "Warehouse Distribution Center",
      description: "Learning about supply chain and distribution in a large warehouse.",
      image: "/warehouse-visit-2.jpg",
    },
    {
      id: 14,
      category: "industrial",
      title: "Tech Company Visit",
      description: "Students exploring cutting-edge technology at a leading IT company",
      image: "/placeholder.svg?height=300&width=400",
    },
    {
      id: 15,
      category: "immersion",
      title: "University Exchange Program",
      description: "International immersion program at a prestigious university.",
      image: "/placeholder.svg?height=300&width=400",
    },
    {
      id: 16,
      category: "talks",
      title: "Leadership Talk",
      description: "Inspiring session with industry leader on entrepreneurship",
      image: "/placeholder.svg?height=300&width=400",
    },
    {
      id: 17,
      category: "industrial",
      title: "Manufacturing Plant Tour",
      description: "Behind-the-scenes look at automotive manufacturing processes",
      image: "/placeholder.svg?height=300&width=400",
    },
    {
      id: 18,
      category: "immersion",
      title: "Business District Exploration",
      description: "Exploring global business practices in a financial hub",
      image: "/placeholder.svg?height=300&width=400",
    },
    {
      id: 19,
      category: "talks",
      title: "AI & Future of Work",
      description: "Panel discussion on artificial intelligence and career opportunities",
      image: "/placeholder.svg?height=300&width=400",
    },
    {
      id: 20,
      category: "testimonials",
      title: "Student Success Stories",
      description: "Alumni sharing their career journey and achievements",
      image: "/placeholder.svg?height=300&width=400",
    },
    {
      id: 21,
      category: "industrial",
      title: "Pharmaceutical Research Lab",
      description: "Students learning about drug development and research processes",
      image: "/placeholder.svg?height=300&width=400",
    },
    {
      id: 22,
      category: "immersion",
      title: "Business School Program",
      description: "Academic exchange program with a prestigious business institution",
      image: "/placeholder.svg?height=300&width=400",
    },
  ]

  const filteredItems =
    activeFilter === "all" ? galleryItems : galleryItems.filter((item) => item.category === activeFilter)

  const displayedItems = showAllImages ? filteredItems : filteredItems.slice(0, 9)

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
            {/* Removed Badge variant="secondary" className="mb-4 bg-gold-100 text-gold-800">Gallery</Badge> */}
            <h1 className="text-4xl lg:text-5xl font-bold text-white mb-6">
              Moments That <span className="text-gold-400">Matter</span>
            </h1>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Explore the incredible experiences and transformative moments from our educational programs, industry
              visits, and student achievements.
            </p>
          </motion.div>
          {/* Blurred bottom transition */}
          <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-teal-800/30 to-transparent blur-sm"></div>
        </section>

        {/* Filter Buttons */}
        <section className="relative py-16 bg-gradient-to-br from-teal-800/30 via-navy-900/50 to-teal-900/30 rounded-3xl backdrop-blur-sm">
          {/* Blurred top transition */}
          <div className="absolute top-0 left-0 right-0 h-16 bg-gradient-to-b from-navy-950/30 to-transparent blur-sm rounded-t-3xl"></div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="flex flex-wrap justify-center gap-4 mb-12 relative z-10 px-8"
          >
            {categories.map((category) => (
              <Button
                key={category.id}
                variant={activeFilter === category.id ? "default" : "outline"}
                onClick={() => setActiveFilter(category.id)}
                className={`flex items-center space-x-2 ${
                  activeFilter === category.id
                    ? "bg-gradient-to-r from-gold-500 to-metallic-500 hover:from-gold-600 hover:to-metallic-600 text-navy-950"
                    : "border-teal-400 text-teal-400 hover:bg-teal-400/10"
                }`}
              >
                <category.icon className="h-4 w-4" />
                <span>{category.label}</span>
              </Button>
            ))}
          </motion.div>
          {/* Blurred bottom transition */}
          <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-emerald-800/30 to-transparent blur-sm rounded-b-3xl"></div>
        </section>

        {/* Gallery Grid */}
        <section className="relative py-16 bg-gradient-to-br from-emerald-800/30 via-navy-950/50 to-teal-900/30 rounded-3xl backdrop-blur-sm">
          {/* Blurred top transition */}
          <div className="absolute top-0 left-0 right-0 h-16 bg-gradient-to-b from-teal-800/30 to-transparent blur-sm rounded-t-3xl"></div>

          <motion.div layout className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 relative z-10 px-8">
            {displayedItems.map((item, index) => (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ y: -5 }}
                className="group"
              >
                <Card className="overflow-hidden hover:shadow-xl transition-all duration-300 bg-gradient-to-br from-navy-900 to-teal-800 backdrop-blur-sm border border-teal-600/20">
                  <div className="relative overflow-hidden">
                    <Image
                      src={item.image || "/placeholder.svg"}
                      alt={item.title}
                      width={400}
                      height={300}
                      className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-300"
                    />
                    <div className="absolute top-4 right-4">{/* Removed date badge */}</div>
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  </div>

                  <CardContent className="p-6">
                    <div className="space-y-3">
                      <div className="flex items-center space-x-2">
                        {categories.find((cat) => cat.id === item.category) && (
                          <>
                            {(() => {
                              const CategoryIcon = categories.find((cat) => cat.id === item.category)?.icon || Filter
                              return <CategoryIcon className="h-4 w-4 text-gold-400" />
                            })()}
                            <Badge variant="outline" className="text-xs border-gold-400 text-gold-400">
                              {categories.find((cat) => cat.id === item.category)?.label}
                            </Badge>
                          </>
                        )}
                      </div>

                      <h3 className="text-xl font-bold text-white group-hover:text-gold-400 transition-colors">
                        {item.title}
                      </h3>

                      <p className="text-gray-300 text-sm leading-relaxed">{item.description}</p>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
            {/* Plus icon to show all images */}
            {!showAllImages && filteredItems.length > 9 && (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: 0.1 }}
                className="flex items-center justify-center col-span-full"
              >
                <Button
                  size="lg"
                  variant="outline"
                  className="border-teal-400 text-teal-400 hover:bg-teal-400/10 bg-transparent flex items-center space-x-2"
                  onClick={() => setShowAllImages(true)}
                >
                  <Plus className="h-5 w-5" />
                  <span>Show All Images</span>
                </Button>
              </motion.div>
            )}
          </motion.div>
          {/* Blurred bottom transition */}
          <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-navy-950/30 to-transparent blur-sm rounded-b-3xl"></div>
        </section>

        {/* Removed Load More Button section */}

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
            <h2 className="text-3xl lg:text-4xl font-bold mb-4">Want to Be Part of Our Next Adventure?</h2>
            <p className="text-xl opacity-90 mb-8 max-w-2xl mx-auto">
              Join thousands of students who have transformed their learning experience with GrowGrad's programs.
            </p>
            <Button size="lg" variant="secondary" className="bg-gold-500 hover:bg-gold-600 text-navy-950">
              Start Your Journey Today
            </Button>
          </motion.div>
        </section>
      </div>
    </div>
  )
}
