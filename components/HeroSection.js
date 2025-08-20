import React, { useEffect, useRef } from 'react';
import Link from 'next/link';

const HeroSection = () => {
  const backgroundRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY;

      requestAnimationFrame(() => {
        if (backgroundRef.current) {
          backgroundRef.current.style.transform = `translateY(${scrollY * 0.3}px)`;
        }
        if (textRef.current) {
          textRef.current.style.transform = `translateY(${scrollY * 0.1}px)`;
        }
      });
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <section className="relative h-screen flex items-center justify-center overflow-hidden bg-black pb-12">
      {/* Background with Parallax Effect */}
      <div
        ref={backgroundRef}
        className="absolute inset-0 bg-cover bg-center transition-transform duration-300 ease-out will-change-transform"
        style={{ backgroundImage: 'url(/images/export_bg.png)' }}
      >
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/40 to-transparent backdrop-blur-sm" />
      </div>

      {/* Foreground Content */}
      <div
        ref={textRef}
        className="relative z-20 flex flex-col items-center justify-center h-full text-white text-center px-6 sm:px-12"
      >
        <h1 className="text-4xl sm:text-5xl md:text-7xl font-extrabold mb-6 drop-shadow-lg animate-fade-in-up">
          Discover Premium Seafood
        </h1>
        <p className="text-lg sm:text-xl md:text-2xl mb-10 text-white/90 animate-fade-in-up delay-100">
          Sustainably Sourced, Globally Delivered
        </p>
        <Link
          href="/products"
          className="inline-block bg-blue-600 hover:bg-blue-700 text-white font-semibold text-lg sm:text-xl py-3 px-8 rounded-full shadow-lg border border-transparent hover:border-white transition-all duration-300 animate-fade-in-up delay-200"
        >
          Explore Products
        </Link>
      </div>

      {/* Triangular Border */}
      <div className="absolute bottom-0 left-0 right-0 z-30">
        <svg width="100%" height="50" viewBox="0 0 100 50" preserveAspectRatio="none">
          <polygon points="0,50 5,0 10,50 15,0 20,50 25,0 30,50 35,0 40,50 45,0 50,50 55,0 60,50 65,0 70,50 75,0 80,50 85,0 90,50 95,0 100,50" fill="red"/>
        </svg>
      </div>
    </section>
  );
};

export default HeroSection;
