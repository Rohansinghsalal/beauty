"use client"

import { useEffect, useState } from "react"

export default function PageLoader() {
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false)
    }, 2000)

    return () => clearTimeout(timer)
  }, [])

  if (!isLoading) return null

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-white">
      <div className="text-center">
        {/* Animated Logo */}
        <div className="mb-8">
          <div className="w-20 h-20 mx-auto mb-4 relative">
            <div className="absolute inset-0 border-4 border-primary/20 rounded-full"></div>
            <div className="absolute inset-0 border-4 border-primary border-t-transparent rounded-full animate-spin"></div>
            <div className="absolute inset-2 bg-primary/10 rounded-full flex items-center justify-center animate-pulse-glow">
              <span className="text-primary font-serif font-bold text-xl">K</span>
            </div>
          </div>
        </div>

        {/* Loading Text */}
        <div className="space-y-2">
          <h3 className="font-serif text-2xl font-bold text-foreground">KLAAVEE</h3>
          <p className="text-muted-foreground">Luxury Beauty Experience</p>
        </div>

        {/* Animated Dots */}
        <div className="flex justify-center space-x-2 mt-6">
          <div className="w-2 h-2 bg-primary rounded-full animate-bounce"></div>
          <div className="w-2 h-2 bg-primary rounded-full animate-bounce" style={{ animationDelay: "0.1s" }}></div>
          <div className="w-2 h-2 bg-primary rounded-full animate-bounce" style={{ animationDelay: "0.2s" }}></div>
        </div>

        {/* Floating Petals */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="floating-petal" style={{ left: "10%", animationDelay: "0s" }}>
            🌸
          </div>
          <div className="floating-petal" style={{ left: "20%", animationDelay: "2s" }}>
            🌺
          </div>
          <div className="floating-petal" style={{ left: "80%", animationDelay: "1s" }}>
            🌸
          </div>
          <div className="floating-petal" style={{ left: "90%", animationDelay: "3s" }}>
            🌺
          </div>
          <div className="floating-petal" style={{ left: "50%", animationDelay: "4s" }}>
            🌸
          </div>
          <div className="floating-petal" style={{ left: "70%", animationDelay: "5s" }}>
            🌺
          </div>
        </div>
      </div>
    </div>
  )
}
