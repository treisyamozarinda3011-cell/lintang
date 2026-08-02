"use client";

import { useState } from "react";
import Slide1 from "./components/Slide1";
import Slide2 from "./components/Slide2";
import Slide3 from "./components/Slide3";
import Slide4 from "./components/Slide4";

export default function Home() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const totalSlides = 4;

  const nextSlide = () => {
    if (currentSlide < totalSlides - 1) {
      setCurrentSlide(currentSlide + 1);
    }
  };

  const prevSlide = () => {
    if (currentSlide > 0) {
      setCurrentSlide(currentSlide - 1);
    }
  };

  return (
    <main className="relative w-full h-[100dvh] bg-racing-black overflow-hidden flex flex-col items-center justify-center">
      {/* Maximum width for mobile styling on desktop */}
      <div className="w-full max-w-md h-full bg-[#111] relative overflow-hidden shadow-2xl">
        
        {/* Slides Container */}
        <div 
          className="carousel-container"
          style={{ transform: `translateX(-${currentSlide * 100}%)` }}
        >
          <div className="carousel-slide"><Slide1 /></div>
          <div className="carousel-slide"><Slide2 /></div>
          <div className="carousel-slide"><Slide3 /></div>
          <div className="carousel-slide"><Slide4 /></div>
        </div>

        {/* Bottom Navigation */}
        <div className="absolute bottom-0 left-0 w-full p-6 flex justify-between items-center bg-gradient-to-t from-black to-transparent">
          <button 
            onClick={prevSlide}
            disabled={currentSlide === 0}
            className={`w-12 h-12 rounded-full border-2 border-white/20 flex items-center justify-center transition-all ${currentSlide === 0 ? 'opacity-30' : 'bg-racing-red border-racing-red text-white'}`}
          >
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor" className="w-6 h-6">
              <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5L8.25 12l7.5-7.5" />
            </svg>
          </button>
          
          {/* Progress indicators */}
          <div className="flex gap-2">
            {[...Array(totalSlides)].map((_, i) => (
              <div 
                key={i} 
                className={`h-1.5 rounded-full transition-all duration-300 ${i === currentSlide ? 'w-6 bg-racing-red' : 'w-2 bg-white/20'}`}
              />
            ))}
          </div>

          <button 
            onClick={nextSlide}
            disabled={currentSlide === totalSlides - 1}
            className={`w-12 h-12 rounded-full border-2 border-white/20 flex items-center justify-center transition-all ${currentSlide === totalSlides - 1 ? 'opacity-30' : 'bg-racing-red border-racing-red text-white'}`}
          >
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor" className="w-6 h-6">
              <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" />
            </svg>
          </button>
        </div>
      </div>
    </main>
  );
}
