"use client"

import { useEffect, useState } from "react"

const stats = [
  { number: 15, suffix: "+", label: "Years of Excellence", description: "Serving clients with dedication" },
  { number: 10000, suffix: "+", label: "Happy Clients", description: "Satisfied customers worldwide" },
  { number: 50, suffix: "+", label: "Expert Professionals", description: "Certified beauty specialists" },
  { number: 25, suffix: "+", label: "Premium Services", description: "Comprehensive beauty solutions" },
]

function AnimatedNumber({ target, suffix }: { target: number; suffix: string }) {
  const [current, setCurrent] = useState(0)

  useEffect(() => {
    const increment = target / 100
    const timer = setInterval(() => {
      setCurrent((prev) => {
        if (prev < target) {
          return Math.min(prev + increment, target)
        }
        clearInterval(timer)
        return target
      })
    }, 20)

    return () => clearInterval(timer)
  }, [target])

  return (
    <span className="font-bold text-4xl md:text-5xl text-white">
      {Math.floor(current).toLocaleString()}
      {suffix}
    </span>
  )
}

export default function StatsSection() {
  return (
    <section className="py-20 bg-foreground relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-10 left-10 w-32 h-32 border border-white/20 rounded-full"></div>
        <div className="absolute bottom-10 right-10 w-48 h-48 border border-white/20 rounded-full"></div>
        <div className="absolute top-1/2 left-1/4 w-24 h-24 border border-white/20 rounded-full"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16">
          <h2 className="font-serif text-4xl md:text-5xl font-bold mb-6 text-white">Our Achievements</h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto text-pretty">
            Numbers that speak for our commitment to excellence and client satisfaction
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <div key={index} className="text-center group">
              <div className="mb-4">
                <AnimatedNumber target={stat.number} suffix={stat.suffix} />
              </div>
              <h3 className="text-xl font-semibold text-white mb-2">{stat.label}</h3>
              <p className="text-gray-300 text-pretty">{stat.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
