"use client"

import { useState, useEffect } from "react"
import Navigation from "@/components/navigation"
import PageLoader from "@/components/page-loader"
import { Calendar, User, ArrowRight } from "lucide-react"
import Image from "next/image"

export default function BlogPage() {
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 2000)
    return () => clearTimeout(timer)
  }, [])

  if (loading) {
    return <PageLoader />
  }

  const blogPosts = [
    {
      id: 1,
      title: "Bridal Makeup Trends for 2024: What Every Bride Should Know",
      excerpt:
        "Discover the latest bridal makeup trends that will make you look stunning on your special day. From natural glows to bold statements.",
      image: "/indian-bridal-makeup-traditional.jpg",
      author: "Klaavee Team",
      date: "March 15, 2024",
      category: "Bridal Makeup",
    },
    {
      id: 2,
      title: "Pre-Wedding Photoshoot Makeup: Tips for Picture-Perfect Looks",
      excerpt:
        "Learn how to achieve camera-ready makeup that photographs beautifully for your pre-wedding shoots and engagement sessions.",
      image: "/indian-bridal-photoshoot-makeup.jpg",
      author: "Makeup Artist",
      date: "March 10, 2024",
      category: "Pre-Wedding",
    },
    {
      id: 3,
      title: "Party Makeup: From Day to Night Transformation",
      excerpt:
        "Master the art of transitioning your makeup from a subtle day look to a glamorous evening party look with these expert tips.",
      image: "/indian-bride-modern-makeup.jpg",
      author: "Beauty Expert",
      date: "March 5, 2024",
      category: "Party Makeup",
    },
    {
      id: 4,
      title: "Fashion Week Makeup Trends: Runway to Real Life",
      excerpt:
        "Explore the latest fashion makeup trends from international runways and learn how to adapt them for everyday wear.",
      image: "/indian-bridal-trial-makeup.jpg",
      author: "Fashion Team",
      date: "February 28, 2024",
      category: "Fashion Makeup",
    },
  ]

  return (
    <div className="min-h-screen bg-white">
      <Navigation />

      {/* Hero Section */}
      <section className="bg-gradient-to-r from-[#8B4B6B] to-[#D4A574] py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-6xl font-bold text-white mb-6">Beauty Blog</h1>
          <p className="text-xl text-white/90 max-w-3xl mx-auto">
            Stay updated with the latest beauty trends, makeup tips, and expert advice from our professional team
          </p>
        </div>
      </section>

      {/* Blog Posts Grid */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {blogPosts.map((post) => (
              <article
                key={post.id}
                className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300"
              >
                <div className="relative h-64">
                  <Image src={post.image || "/placeholder.svg"} alt={post.title} fill className="object-cover" />
                  <div className="absolute top-4 left-4">
                    <span className="bg-[#8B4B6B] text-white px-3 py-1 rounded-full text-sm font-medium">
                      {post.category}
                    </span>
                  </div>
                </div>

                <div className="p-6">
                  <h2 className="text-xl font-bold text-gray-900 mb-3 line-clamp-2">{post.title}</h2>

                  <p className="text-gray-600 mb-4 line-clamp-3">{post.excerpt}</p>

                  <div className="flex items-center justify-between text-sm text-gray-500 mb-4">
                    <div className="flex items-center space-x-2">
                      <User className="w-4 h-4" />
                      <span>{post.author}</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Calendar className="w-4 h-4" />
                      <span>{post.date}</span>
                    </div>
                  </div>

                  <button className="flex items-center text-[#8B4B6B] hover:text-[#6B3A52] font-medium transition-colors duration-200">
                    Read More
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="bg-[#F5F5F5] py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">Stay Updated with Beauty Tips</h2>
          <p className="text-gray-600 mb-8">
            Subscribe to our newsletter and never miss the latest beauty trends and expert advice
          </p>

          <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
            <input
              type="email"
              placeholder="Enter your email"
              className="flex-1 px-4 py-3 rounded-full border border-gray-300 focus:outline-none focus:ring-2 focus:ring-[#8B4B6B]"
            />
            <button className="bg-[#8B4B6B] hover:bg-[#6B3A52] text-white px-8 py-3 rounded-full font-medium transition-colors duration-200">
              Subscribe
            </button>
          </div>
        </div>
      </section>
    </div>
  )
}
