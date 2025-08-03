"use client"

import type React from "react"

import { useState } from "react"
import { motion } from "framer-motion"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Phone, Mail, MapPin, Send, CheckCircle, MessageSquare, Users, Calendar } from "lucide-react"

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    institution: "",
    message: "",
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSubmitted, setIsSubmitted] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)

    // Simulate form submission
    await new Promise((resolve) => setTimeout(resolve, 2000))

    setIsSubmitting(false)
    setIsSubmitted(true)

    // Reset form after 3 seconds
    setTimeout(() => {
      setIsSubmitted(false)
      setFormData({ name: "", email: "", phone: "", institution: "", message: "" })
    }, 3000)
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }))
  }

  const contactInfo = [
    {
      icon: Phone,
      title: "Phone",
      content: "+91 9172789196 / +91 9021289196", // Combined phone numbers
    },
    {
      icon: Mail,
      title: "Email",
      content: "hello@growgrad.com",
    },
    {
      icon: MapPin,
      title: "Address",
      content: "2nd floor, plot no 691/A/68 Sai Galaxy Building, Geeta Nagar, Zindabai takli road, Nagpur 440030",
      description: "Maharashtra, India",
    },
  ]

  const quickActions = [
    {
      icon: MessageSquare,
      title: "General Inquiry",
      description: "Questions about our services",
    },
    {
      icon: Users,
      title: "Partnership",
      description: "Collaborate with us",
    },
    {
      icon: Calendar,
      title: "Schedule Visit",
      description: "Book a consultation",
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
              Let's Start a <span className="text-gold-400">Conversation</span>
            </h1>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Ready to transform your students' learning experience? Get in touch with us to discuss how we can
              customize our programs for your institution.
            </p>
          </motion.div>
          {/* Blurred bottom transition */}
          <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-teal-800/30 to-transparent blur-sm"></div>
        </section>

        {/* Contact Form and Info Section */}
        <section className="relative py-16 bg-gradient-to-br from-teal-800/30 via-navy-900/50 to-teal-900/30 rounded-3xl backdrop-blur-sm">
          {/* Blurred top transition */}
          <div className="absolute top-0 left-0 right-0 h-16 bg-gradient-to-b from-navy-950/30 to-transparent blur-sm rounded-t-3xl"></div>

          <div className="grid lg:grid-cols-3 gap-12 relative z-10 px-8">
            {/* Contact Form */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="lg:col-span-2"
            >
              <Card className="p-8 bg-gradient-to-br from-navy-900/80 to-teal-800/80 backdrop-blur-sm border border-teal-600/20 hover:border-teal-500/40 transition-all duration-300 shadow-xl">
                <CardHeader className="p-0 mb-8">
                  <CardTitle className="text-2xl text-white">Send us a Message</CardTitle>
                  <p className="text-gray-300">
                    Fill out the form below and we'll get back to you as soon as possible.
                  </p>
                </CardHeader>

                <CardContent className="p-0">
                  {isSubmitted ? (
                    <motion.div
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      className="text-center py-12"
                    >
                      <div className="bg-emerald-900/50 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                        <CheckCircle className="h-8 w-8 text-emerald-400" />
                      </div>
                      <h3 className="text-xl font-bold text-white mb-2">Message Sent!</h3>
                      <p className="text-gray-300">
                        Thank you for reaching out. We'll get back to you within 24 hours.
                      </p>
                    </motion.div>
                  ) : (
                    <form onSubmit={handleSubmit} className="space-y-6">
                      <div className="grid md:grid-cols-2 gap-6">
                        <div className="space-y-2">
                          <label className="text-sm font-medium text-white">Full Name *</label>
                          <Input
                            name="name"
                            value={formData.name}
                            onChange={handleChange}
                            placeholder="Enter your full name"
                            required
                            className="h-12 bg-navy-800/50 border-teal-600/30 text-white placeholder:text-gray-400 hover:border-teal-500/50 focus:border-teal-400 transition-all duration-300"
                          />
                        </div>
                        <div className="space-y-2">
                          <label className="text-sm font-medium text-white">Email Address *</label>
                          <Input
                            name="email"
                            type="email"
                            value={formData.email}
                            onChange={handleChange}
                            placeholder="Enter your email"
                            required
                            className="h-12 bg-navy-800/50 border-teal-600/30 text-white placeholder:text-gray-400 hover:border-teal-500/50 focus:border-teal-400 transition-all duration-300"
                          />
                        </div>
                      </div>

                      <div className="grid md:grid-cols-2 gap-6">
                        <div className="space-y-2">
                          <label className="text-sm font-medium text-white">Phone Number *</label>
                          <Input
                            name="phone"
                            value={formData.phone}
                            onChange={handleChange}
                            placeholder="+91 12345 67890"
                            required
                            className="h-12 bg-navy-800/50 border-teal-600/30 text-white placeholder:text-gray-400 hover:border-teal-500/50 focus:border-teal-400 transition-all duration-300"
                          />
                        </div>
                        <div className="space-y-2">
                          <label className="text-sm font-medium text-white">Institution/Organization</label>
                          <Input
                            name="institution"
                            value={formData.institution}
                            onChange={handleChange}
                            placeholder="Your school/college name"
                            className="h-12 bg-navy-800/50 border-teal-600/30 text-white placeholder:text-gray-400 hover:border-teal-500/50 focus:border-teal-400 transition-all duration-300"
                          />
                        </div>
                      </div>

                      <div className="space-y-2">
                        <label className="text-sm font-medium text-white">Message *</label>
                        <Textarea
                          name="message"
                          value={formData.message}
                          onChange={handleChange}
                          placeholder="Tell us about your requirements, number of students, preferred dates, etc."
                          required
                          rows={6}
                          className="resize-none bg-navy-800/50 border-teal-600/30 text-white placeholder:text-gray-400 hover:border-teal-500/50 focus:border-teal-400 transition-all duration-300"
                        />
                      </div>

                      <Button
                        type="submit"
                        size="lg"
                        disabled={isSubmitting}
                        className="w-full bg-gradient-to-r from-gold-500 to-metallic-500 hover:from-gold-600 hover:to-metallic-600 text-navy-950 h-12 transform hover:scale-105 transition-all duration-300 shadow-lg hover:shadow-xl"
                      >
                        {isSubmitting ? (
                          <div className="flex items-center space-x-2">
                            <div className="w-4 h-4 border-2 border-navy-950 border-t-transparent rounded-full animate-spin" />
                            <span>Sending...</span>
                          </div>
                        ) : (
                          <div className="flex items-center space-x-2">
                            <Send className="h-5 w-5" />
                            <span>Send Message</span>
                          </div>
                        )}
                      </Button>
                    </form>
                  )}
                </CardContent>
              </Card>
            </motion.div>

            {/* Contact Information */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="space-y-8"
            >
              {/* Quick Actions */}
              <Card className="p-6 bg-gradient-to-br from-navy-900/80 to-teal-800/80 backdrop-blur-sm border border-teal-600/20 hover:border-teal-500/40 transition-all duration-300 shadow-xl">
                <CardHeader className="p-0 mb-6">
                  <CardTitle className="text-xl text-white">Quick Actions</CardTitle>
                </CardHeader>
                <CardContent className="p-0 space-y-4">
                  {quickActions.map((action, index) => (
                    <div
                      key={action.title}
                      className="flex items-center space-x-3 p-3 rounded-lg hover:bg-navy-800/50 hover:scale-105 transition-all duration-300 cursor-pointer"
                    >
                      <div className="bg-gold-900/50 p-2 rounded-lg">
                        <action.icon className="h-5 w-5 text-gold-400" />
                      </div>
                      <div>
                        <h4 className="font-medium text-white">{action.title}</h4>
                        <p className="text-sm text-gray-300">{action.description}</p>
                      </div>
                    </div>
                  ))}
                </CardContent>
              </Card>

              {/* Contact Details */}
              <Card className="p-6 bg-gradient-to-br from-teal-900/80 to-navy-800/80 backdrop-blur-sm border border-teal-600/20 hover:border-teal-500/40 transition-all duration-300 shadow-xl">
                <CardHeader className="p-0 mb-6">
                  <CardTitle className="text-xl text-white">Get in Touch</CardTitle>
                </CardHeader>
                <CardContent className="p-0 space-y-6">
                  {contactInfo.map((info, index) => (
                    <div
                      key={info.title}
                      className="flex items-start space-x-4 hover:scale-105 transition-transform duration-300"
                    >
                      <div className="bg-teal-900/50 p-3 rounded-lg">
                        <info.icon className="h-5 w-5 text-teal-400" />
                      </div>
                      <div>
                        <h4 className="font-medium text-white">{info.title}</h4>
                        <p className="text-white font-medium">{info.content}</p>
                        {info.description && <p className="text-sm text-gray-300">{info.description}</p>}
                      </div>
                    </div>
                  ))}
                </CardContent>
              </Card>
            </motion.div>
          </div>
          {/* Blurred bottom transition */}
          <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-emerald-800/30 to-transparent blur-sm rounded-b-3xl"></div>
        </section>

        {/* Google Map */}
        <section className="relative py-16 bg-gradient-to-br from-emerald-800/30 via-navy-950/50 to-teal-900/30 rounded-3xl backdrop-blur-sm">
          {/* Blurred top transition */}
          <div className="absolute top-0 left-0 right-0 h-16 bg-gradient-to-b from-teal-800/30 to-transparent blur-sm rounded-t-3xl"></div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="relative z-10 px-8"
          >
            <Card className="p-6 bg-gradient-to-br from-navy-800/80 to-teal-700/80 backdrop-blur-sm border border-teal-600/20 hover:border-teal-500/40 transition-all duration-300 shadow-xl">
              <CardHeader className="p-0 mb-4">
                <CardTitle className="text-xl text-white">Our Location</CardTitle>
              </CardHeader>
              <CardContent className="p-0">
                <div className="bg-navy-800/50 rounded-lg h-64 overflow-hidden">
                  <iframe
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3721.2!2d79.0882!3d21.1458!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjHCsDA4JzQ0LjkiTiA3OcKwMDUnMTcuNSJF!5e0!3m2!1sen!2sin!4v1234567890"
                    width="100%"
                    height="100%"
                    style={{ border: 0 }}
                    allowFullScreen
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    className="rounded-lg"
                  ></iframe>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </section>
      </div>
    </div>
  )
}
