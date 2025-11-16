'use client'

import { useState } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import Header from './components/Header'
import BookingForm from './components/BookingForm'
import ChatBot from './components/ChatBot'

export default function Home() {
  const [currentSlide, setCurrentSlide] = useState(0)
  
  const slides = [
    {
      title: 'جـــرّب القـــطار',
      subtitle: 'جرب متعة السفر',
      image: 'https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?w=1920&h=1080&fit=crop'
    },
    {
      title: 'جـــرّب القـــطار',
      subtitle: 'جرب رفاهية السفر',
      image: 'https://images.unsplash.com/photo-1474487548417-781cb71495f3?w=1920&h=1080&fit=crop'
    },
    {
      title: 'جـــرّب القـــطار',
      subtitle: 'جرب تصنع ذكريات جديدة',
      image: 'https://images.unsplash.com/photo-1483653364400-eedcfb9f1f88?w=1920&h=1080&fit=crop'
    },
  ]

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length)
  }

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length)
  }

  return (
    <>
      <Header />
      <ChatBot />
      
      <main className="min-h-screen pt-[140px]">
        {/* Background with overlay */}
        <div className="relative min-h-screen">
          {/* Background Image */}
          <div 
            className="absolute inset-0 bg-cover bg-center transition-all duration-1000"
            style={{
              backgroundImage: `linear-gradient(to right, rgba(13, 148, 136, 0.7), rgba(20, 184, 166, 0.5)), url('${slides[currentSlide].image}')`,
              backgroundPosition: 'center center',
            }}
          />
          
          {/* Navigation arrows */}
          <button
            onClick={prevSlide}
            className="absolute left-6 top-1/2 -translate-y-1/2 z-20 bg-white/5 hover:bg-white/10 p-4 transition-all backdrop-blur-sm border border-white/30"
            aria-label="Previous slide"
          >
            <ChevronLeft className="w-8 h-8 text-white" strokeWidth={1.5} />
          </button>
          
          <button
            onClick={nextSlide}
            className="absolute right-6 top-1/2 -translate-y-1/2 z-20 bg-white/5 hover:bg-white/10 p-4 transition-all backdrop-blur-sm border border-white/30"
            aria-label="Next slide"
          >
            <ChevronRight className="w-8 h-8 text-white" strokeWidth={1.5} />
          </button>

          {/* Hero Content */}
          <div className="relative z-10 h-full flex flex-col justify-center items-end min-h-[calc(100vh-140px)]">
            <div className="container mx-auto px-6 md:px-12">
              {/* Hero Text */}
              <div className="text-right mb-12 mr-0 md:mr-12">
                <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold text-white mb-3 drop-shadow-2xl leading-tight">
                  {slides[currentSlide].title}
                </h1>
                <p className="text-2xl md:text-3xl lg:text-4xl text-white mb-8 drop-shadow-lg font-light">
                  {slides[currentSlide].subtitle}
                </p>
                <button className="bg-white/15 hover:bg-white/25 backdrop-blur-md text-white px-10 py-3.5 rounded-lg transition-all border border-white/40 font-medium text-lg shadow-lg">
                  للمزيد
                </button>
              </div>

              {/* Booking Form */}
              <div className="mt-16">
                <BookingForm />
              </div>
            </div>
          </div>

          {/* Slide Indicators */}
          <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 flex gap-3">
            {slides.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentSlide(index)}
                className={`transition-all ${
                  currentSlide === index 
                    ? 'w-12 h-2 bg-white' 
                    : 'w-2 h-2 bg-white/40 hover:bg-white/60'
                } rounded-full`}
                aria-label={`Go to slide ${index + 1}`}
              />
            ))}
          </div>
        </div>
      </main>
    </>
  )
}

