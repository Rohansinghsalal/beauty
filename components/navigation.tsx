"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Menu, X, Phone, Twitter, Instagram, Facebook, ChevronDown } from "lucide-react"

export default function Navigation() {
  const [isOpen, setIsOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)
  const [servicesOpen, setServicesOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
    }
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const navItems = [
    { href: "/", label: "HOME" },
    { href: "/about", label: "ABOUT US" },
    {
      href: "/services",
      label: "SERVICES",
      hasDropdown: true,
      subItems: [
        { href: "/services/bridal-makeup", label: "Bridal Makeup" },
        { href: "/services/pre-wedding", label: "Pre Wedding" },
        { href: "/services/party-makeup", label: "Party Makeup Artist" },
        { href: "/services/fashion-makeup", label: "Fashion Makeup Artist" },
        { href: "/services/shoot-makeup", label: "Shoot Makeup" },
      ],
    },
    { href: "/gallery", label: "WORK GALLERY" },
    { href: "/blog", label: "BLOG" },
    { href: "/contact", label: "CONTACT US" },
  ]

  return (
    <>
      <div className="bg-[#D4A574] text-white py-2 px-4 text-sm fixed top-0 left-0 right-0 z-50">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div className="flex items-center space-x-4">
            <Twitter className="w-4 h-4" />
            <Instagram className="w-4 h-4" />
            <Facebook className="w-4 h-4" />
          </div>
          <div className="text-center flex-1 hidden sm:block">
            <span className="font-medium">Amazing Deals Are Here – Click & to Find Out More!</span>
          </div>
          <div className="flex items-center space-x-2">
            <Phone className="w-4 h-4" />
            <span className="hidden sm:inline">+1800 4122 9875</span>
            <span className="sm:hidden">Call Us</span>
          </div>
        </div>
      </div>

      <nav className="fixed top-10 left-0 right-0 z-40">
        <div
          className={`transition-all duration-300 ${
            isScrolled ? "px-0" : "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"
          } py-2`}
        >
          <div
            className={`transition-all duration-300 ${
              isScrolled
                ? "bg-black/95 backdrop-blur-md rounded-none shadow-2xl"
                : "bg-transparent backdrop-blur-0 rounded-2xl border border-white/20"
            }`}
          >
            <div className="px-4 sm:px-6 lg:px-8">
              <div className="flex justify-between items-center h-20">
                <Link href="/" className="flex items-center space-x-3">
                  <div className="flex items-center space-x-3">
                    <div className="w-12 h-12 bg-gradient-to-br from-[#8B4B6B] to-[#D4A574] rounded-full flex items-center justify-center shadow-lg">
                      <span className="text-white font-bold text-xl drop-shadow-md">K</span>
                    </div>
                    <div className="text-left">
                      <div className="font-serif text-xl font-bold text-white leading-tight drop-shadow-md">
                        KLAAVEE
                      </div>
                      <div className="text-xs text-gray-200 font-medium hidden sm:block drop-shadow">
                        LUXE SALON & LASER STUDIO
                      </div>
                    </div>
                  </div>
                </Link>

                <div className="hidden lg:flex items-center space-x-8">
                  {navItems.map((item) => (
                    <div key={item.label} className="relative group">
                      {item.hasDropdown ? (
                        <>
                          <button
                            className="flex items-center text-white drop-shadow-md hover:text-[#D4A574] transition-colors duration-200 font-medium text-sm tracking-wide"
                            onMouseEnter={() => setServicesOpen(true)}
                            onMouseLeave={() => setServicesOpen(false)}
                          >
                            {item.label}
                            <ChevronDown className="w-4 h-4 ml-1" />
                          </button>
                          <div
                            className={`absolute top-full left-0 mt-2 w-56 bg-white rounded-lg shadow-lg border transition-all duration-200 ${
                              servicesOpen ? "opacity-100 visible" : "opacity-0 invisible"
                            }`}
                            onMouseEnter={() => setServicesOpen(true)}
                            onMouseLeave={() => setServicesOpen(false)}
                          >
                            <div className="py-2">
                              {item.subItems?.map((subItem) => (
                                <Link
                                  key={subItem.label}
                                  href={subItem.href}
                                  className="block px-4 py-2 text-gray-800 hover:bg-[#D4A574] hover:text-white transition-colors duration-200 text-sm"
                                >
                                  {subItem.label}
                                </Link>
                              ))}
                            </div>
                          </div>
                        </>
                      ) : (
                        <Link
                          href={item.href}
                          className="text-white drop-shadow-md hover:text-[#D4A574] transition-colors duration-200 font-medium text-sm tracking-wide"
                        >
                          {item.label}
                        </Link>
                      )}
                    </div>
                  ))}
                </div>

                <div className="hidden md:flex items-center">
                  <Button className="bg-gradient-to-r from-[#8B4B6B] to-[#D4A574] hover:from-[#6B3A52] hover:to-[#B8956A] text-white px-6 py-3 rounded-full font-medium shadow-lg">
                    BOOK NOW
                  </Button>
                </div>

                <button
                  className="lg:hidden p-2 rounded-lg bg-white/10 backdrop-blur-sm"
                  onClick={() => setIsOpen(!isOpen)}
                >
                  {isOpen ? <X className="w-6 h-6 text-white" /> : <Menu className="w-6 h-6 text-white" />}
                </button>
              </div>

              {isOpen && (
                <div className="lg:hidden border-t border-white/20 bg-black/95 backdrop-blur-md rounded-b-2xl">
                  <div className="px-2 pt-2 pb-3 space-y-1">
                    {navItems.map((item) => (
                      <div key={item.label}>
                        <Link
                          href={item.href}
                          className="block px-3 py-3 text-white hover:text-[#D4A574] hover:bg-white/10 rounded-lg transition-all duration-200 text-sm font-medium"
                          onClick={() => setIsOpen(false)}
                        >
                          {item.label}
                        </Link>
                        {item.hasDropdown && item.subItems && (
                          <div className="ml-4 space-y-1 border-l-2 border-[#D4A574]/30 pl-4">
                            {item.subItems.map((subItem) => (
                              <Link
                                key={subItem.label}
                                href={subItem.href}
                                className="block px-3 py-2 text-gray-300 hover:text-[#D4A574] hover:bg-white/5 rounded-lg transition-all duration-200 text-xs"
                                onClick={() => setIsOpen(false)}
                              >
                                {subItem.label}
                              </Link>
                            ))}
                          </div>
                        )}
                      </div>
                    ))}
                    <div className="px-3 py-2 mt-4">
                      <Button className="w-full bg-gradient-to-r from-[#8B4B6B] to-[#D4A574] hover:from-[#6B3A52] hover:to-[#B8956A] text-white rounded-full font-medium shadow-lg">
                        BOOK NOW
                      </Button>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </nav>

      <div className="h-28"></div>
    </>
  )
}
