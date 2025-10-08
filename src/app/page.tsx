// ============================================
// FILE 7: app/page.tsx
// ============================================
'use client'

import { useState, useEffect } from 'react'
import { Phone, Mail, MapPin, ChevronLeft, ChevronRight } from 'lucide-react'

// Config per subdomain
const getConfig = () => {
  if (typeof window === 'undefined') return {
    dealerName: 'Geely Andalan',
    phone: '081234567890',
    email: 'info@geelyandalan.co.id',
    address: 'Jakarta, Indonesia'
  }

  const host = window.location.hostname
  
  if (host.startsWith('tiara')) {
    return {
      dealerName: 'Geely Dealer Tiara',
      phone: '081234567891',
      email: 'tiara@geelyandalan.co.id',
      address: 'Jakarta Selatan'
    }
  } else if (host.startsWith('wildan')) {
    return {
      dealerName: 'Geely Dealer Wildan',
      phone: '081234567892',
      email: 'wildan@geelyandalan.co.id',
      address: 'Jakarta Utara'
    }
  } else if (host.startsWith('feby')) {
    return {
      dealerName: 'Geely Dealer Feby',
      phone: '081234567893',
      email: 'feby@geelyandalan.co.id',
      address: 'Jakarta Timur'
    }
  }
  
  return {
    dealerName: 'Geely Andalan',
    phone: '081234567890',
    email: 'info@geelyandalan.co.id',
    address: 'Jakarta, Indonesia'
  }
}

// Data mobil dummy
const cars = [
  {
    id: 1,
    name: 'GEELY EX5',
    type: 'SUV Elektrik',
    priceStart: 505000000,
    image: 'https://images.unsplash.com/photo-1617788138017-80ad40651399?w=800&h=600&fit=crop',
    features: ['Proses Mudah & Cepat', 'Sales Berpengalaman', 'Harga Fleksibel']
  },
  {
    id: 2,
    name: 'GEELY AZKARRA',
    type: 'SUV Premium',
    priceStart: 320000000,
    image: 'https://images.unsplash.com/photo-1619405399517-d7fce0f13302?w=800&h=600&fit=crop',
    features: ['DP Rendah', 'Tenor Panjang', 'Proses Cepat']
  },
  {
    id: 3,
    name: 'GEELY COOLRAY',
    type: 'SUV Compact',
    priceStart: 280000000,
    image: 'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?w=800&h=600&fit=crop',
    features: ['Teknologi Modern', 'Desain Sporty', 'Hemat BBM']
  }
]

// Hero Slider
const heroSlides = [
  {
    title: 'WORLD JOURNEY FULLY REFINED',
    subtitle: 'MEET GEELY',
    image: 'https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?w=1600&h=900&fit=crop',
    cta: 'Lihat Detail'
  },
  {
    title: 'GEELY ANDALAN OPENING SOON',
    subtitle: 'Prebook Price 499.800.000',
    image: 'https://images.unsplash.com/photo-1617886903355-9354bb57751f?w=1600&h=900&fit=crop',
    cta: 'Pre-order Sekarang'
  }
]

export default function HomePage() {
  const [config, setConfig] = useState(getConfig())
  const [currentSlide, setCurrentSlide] = useState(0)
  const [currentCarIndex, setCurrentCarIndex] = useState(0)

  useEffect(() => {
    setConfig(getConfig())
  }, [])

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % heroSlides.length)
    }, 5000)
    return () => clearInterval(timer)
  }, [])

  const nextCar = () => {
    setCurrentCarIndex((prev) => (prev + 1) % cars.length)
  }

  const prevCar = () => {
    setCurrentCarIndex((prev) => (prev - 1 + cars.length) % cars.length)
  }

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <header className="bg-white shadow-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <img src="https://raw.githubusercontent.com/lipis/flag-icons/main/flags/4x3/cn.svg" alt="Geely" className="h-8 w-auto mr-2" />
              <span className="text-2xl font-bold text-gray-900">GEELY</span>
            </div>
            <nav className="hidden md:flex space-x-8">
              <a href="#" className="text-gray-700 hover:text-gray-900 font-medium">Our Cars</a>
              <a href="#" className="text-gray-700 hover:text-gray-900 font-medium">Geely Andalan</a>
              <a href="#" className="text-gray-700 hover:text-gray-900 font-medium">Simulasi Kredit</a>
              <a href="#" className="text-gray-700 hover:text-gray-900 font-medium">Booking Service</a>
              <a href="#" className="text-gray-700 hover:text-gray-900 font-medium">Dealer Terdekat</a>
              <a href="#" className="text-gray-700 hover:text-gray-900 font-medium">GEELY LIFE</a>
            </nav>
            <button className="bg-black text-white px-6 py-2 rounded-full text-sm font-medium hover:bg-gray-800 transition-colors">
              Hubungi Kami
            </button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative h-[600px] bg-gray-900 overflow-hidden">
        {heroSlides.map((slide, idx) => (
          <div
            key={idx}
            className={`absolute inset-0 transition-opacity duration-1000 ${
              idx === currentSlide ? 'opacity-100' : 'opacity-0'
            }`}
          >
            <div className="absolute inset-0 bg-black/30 z-10" />
            <img
              src={slide.image}
              alt={slide.title}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 z-20 flex items-center justify-center">
              <div className="text-center text-white px-4">
                <h1 className="text-5xl md:text-7xl font-bold mb-4 tracking-wider">
                  {slide.title}
                </h1>
                <p className="text-xl md:text-2xl mb-8 tracking-wide">{slide.subtitle}</p>
                <button className="bg-white text-black px-8 py-3 rounded-full font-semibold hover:bg-gray-100 transition-colors">
                  {slide.cta}
                </button>
              </div>
            </div>
          </div>
        ))}
        
        {/* Slide indicators */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-30 flex space-x-2">
          {heroSlides.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setCurrentSlide(idx)}
              className={`w-3 h-3 rounded-full transition-all ${
                idx === currentSlide ? 'bg-white w-8' : 'bg-white/50'
              }`}
            />
          ))}
        </div>
      </section>

      {/* Car Showcase */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">GEELY EX5</h2>
          </div>

          <div className="relative">
            <div className="flex items-center justify-center">
              <button
                onClick={prevCar}
                className="absolute left-0 z-10 bg-white p-3 rounded-full shadow-lg hover:bg-gray-100 transition-colors"
              >
                <ChevronLeft className="w-6 h-6" />
              </button>

              <div className="w-full max-w-4xl">
                <img
                  src={cars[currentCarIndex].image}
                  alt={cars[currentCarIndex].name}
                  className="w-full h-auto rounded-lg"
                />
                
                <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div>
                    <h3 className="text-2xl font-bold mb-2">{cars[currentCarIndex].type}</h3>
                    <p className="text-3xl font-bold text-blue-600 mb-4">
                      IDR {(cars[currentCarIndex].priceStart / 1000000).toFixed(3).replace('.', '.')}+
                    </p>
                    <p className="text-sm text-gray-600 mb-6">
                      *harga mulai dari, off the road Jakarta
                    </p>
                  </div>
                  
                  <div>
                    <h3 className="text-2xl font-bold mb-2">{cars[currentCarIndex].type === 'SUV Elektrik' ? 'PRO' : 'MAX'}</h3>
                    <p className="text-3xl font-bold text-blue-600 mb-4">
                      IDR {((cars[currentCarIndex].priceStart + 50000000) / 1000000).toFixed(3).replace('.', '.')}+
                    </p>
                    <p className="text-sm text-gray-600 mb-6">
                      *harga mulai dari, off the road Jakarta
                    </p>
                  </div>
                </div>
              </div>

              <button
                onClick={nextCar}
                className="absolute right-0 z-10 bg-white p-3 rounded-full shadow-lg hover:bg-gray-100 transition-colors"
              >
                <ChevronRight className="w-6 h-6" />
              </button>
            </div>

            {/* Car indicators */}
            <div className="flex justify-center mt-8 space-x-2">
              {cars.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setCurrentCarIndex(idx)}
                  className={`w-3 h-3 rounded-full transition-all ${
                    idx === currentCarIndex ? 'bg-blue-600 w-8' : 'bg-gray-300'
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {cars[currentCarIndex].features.map((feature, idx) => (
              <div key={idx} className="text-center">
                <div className="bg-gray-100 rounded-lg p-8 mb-4 h-48 flex items-center justify-center">
                  <img
                    src={`https://images.unsplash.com/photo-${1550000000000 + idx}?w=400&h=300&fit=crop`}
                    alt={feature}
                    className="w-full h-full object-cover rounded-lg"
                  />
                </div>
                <h3 className="text-xl font-bold mb-2">{feature}</h3>
                <p className="text-gray-600 text-sm">
                  {idx === 0 && 'Simulasi kredit online yang mudah dan transparan'}
                  {idx === 1 && 'Tim sales profesional siap membantu Anda'}
                  {idx === 2 && 'Dapatkan penawaran terbaik sesuai budget'}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gray-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold mb-4">GEELY ANDALAN OPENING SOON</h2>
          <p className="text-2xl mb-8">Prebook Price 499.800.000</p>
          <button className="bg-white text-black px-8 py-3 rounded-full font-semibold hover:bg-gray-100 transition-colors">
            Pre-Order Sekarang
          </button>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-black text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
            <div>
              <h3 className="text-xl font-bold mb-4">GEELY</h3>
              <p className="text-gray-400 text-sm">{config.dealerName}</p>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Quick Links</h4>
              <ul className="space-y-2 text-sm text-gray-400">
                <li><a href="#" className="hover:text-white">Our Cars</a></li>
                <li><a href="#" className="hover:text-white">Test Drive</a></li>
                <li><a href="#" className="hover:text-white">Booking Service</a></li>
                <li><a href="#" className="hover:text-white">Dealer Terdekat</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Contact</h4>
              <ul className="space-y-2 text-sm text-gray-400">
                <li className="flex items-center gap-2">
                  <Phone className="w-4 h-4" />
                  <span>{config.phone}</span>
                </li>
                <li className="flex items-center gap-2">
                  <Mail className="w-4 h-4" />
                  <span>{config.email}</span>
                </li>
                <li className="flex items-center gap-2">
                  <MapPin className="w-4 h-4" />
                  <span>{config.address}</span>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Follow Us</h4>
              <div className="flex space-x-4">
                <a href="#" className="text-gray-400 hover:text-white">
                  <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg>
                </a>
                <a href="#" className="text-gray-400 hover:text-white">
                  <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/></svg>
                </a>
              </div>
            </div>
          </div>
          <div className="border-t border-gray-800 pt-8 text-center text-sm text-gray-400">
            <p>&copy; 2024 {config.dealerName}. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}