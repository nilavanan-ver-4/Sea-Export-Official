import React from 'react';
import Image from "next/image";
import { Geist, Geist_Mono } from "next/font/google";
import Link from 'next/link';
import { motion } from 'framer-motion';
import Card from '../components/Card';
import Footer from '../components/Footer'; // Import the Footer component
import Gallery from '../components/Gallery'; // Import the Gallery component

// Import icons from react-icons
import { FaMedal, FaLeaf, FaUsers, FaGlobe, FaLightbulb, FaHandshake } from 'react-icons/fa';

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export default function Home() {
  const cardsData = [
    {
      icon: FaMedal, // Icon for Promote Excellence
      title: 'Promote Excellence',
      description: 'by fostering best practices in seafood production, processing and export to ensure high quality standards worthy of a global leader',
    },
    {
      icon: FaLeaf, // Icon for Endorse Sustainability
      title: 'Endorse Sustainability',
      description: 'by advocating environment friendly and sustainable practices in fishing and aquaculture to protect marine eco systems and ensure their long term viability',
    },
    {
      icon: FaUsers, // Icon for Support Members
      title: 'Support Members',
      description: 'by providing robust assistance and resources to members, including capacity building initiatives and tackling market access issues',
    },
    {
      icon: FaGlobe, // Icon for Enhance Trade
      title: 'Enhance Trade',
      description: 'by facilitating access to international markets, adhering to global regulatory norms and promoting India seafood on a global platform',
    },
    {
      icon: FaLightbulb, // Icon for Foster Innovation
      title: 'Foster Innovation',
      description: 'by encouraging technological advancements and innovation in seafood processing and logistics to improve efficiency and enhance value addition',
    },
    {
      icon: FaHandshake, // Icon for Bolster Stakeholder Collaboration
      description: 'through building of partnerships with government agencies, global bodies and other industry organisations to promote shared growth and address common challenges',
    },
  ];

  return (
    <div
      className={`${geistSans.className} ${geistMono.className} font-sans grid grid-rows-[auto_1fr_auto] items-center justify-items-center min-h-screen`}
    >
      {/* Hero Section */}
      <section className="relative h-screen w-full flex items-center justify-center overflow-hidden bg-black">
      {/* Background with Parallax Effect */}
      <div
        // ref={backgroundRef} // Commented out due to missing ref
        className="absolute inset-0 bg-cover bg-center transition-transform duration-300 ease-out will-change-transform"
        style={{ backgroundImage: 'url(/images/export_bg.png)', transform: 'translateZ(-10px) scale(2)' }} // Added transform for parallax effect
      >
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/40 to-transparent backdrop-blur-sm" />
      </div>

      {/* Foreground Content */}
      <div
        // ref={textRef} // Commented out due to missing ref
        className="relative z-10 flex flex-col items-center justify-center h-full text-white text-center px-6 sm:px-12"
        style={{ transform: 'translateZ(0px)' }} // Added transform for parallax effect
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
    </section>

      <main className="flex flex-col gap-[32px] items-center sm:items-start p-8">
        {/* Placeholder for Featured Products Carousel */}
        <section className="w-full text-center mt-8">
          <h2 className="text-3xl font-bold mb-6">Featured Products</h2>
          {/* Carousel component will go here */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Placeholder Product Cards */}
            <div className="bg-white rounded-lg shadow-md p-6">
              <h3 className="text-xl font-semibold mb-2">Product 1</h3>
              <p className="text-gray-600">Brief description of product 1.</p>
            </div>
            <div className="bg-white rounded-lg shadow-md p-6">
              <h3 className="text-xl font-semibold mb-2">Product 2</h3>
              <p className="text-gray-600">Brief description of product 2.</p>
            </div>
            <div className="bg-white rounded-lg shadow-md p-6">
              <h3 className="text-xl font-semibold mb-2">Product 3</h3>
              <p className="text-gray-600">Brief description of product 3.</p>
            </div>
          </div>
        </section>

        {/* Cards Section */}
        <section className="w-full mt-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {cardsData.map((card, index) => (
              <Card key={index} icon={card.icon} title={card.title} description={card.description} />
            ))}
          </div>
        </section>

        {/* Gallery Section */}
        <section className="w-full mt-8">
          <h2 className="text-3xl font-bold text-center mb-6">Gallery</h2>
          <Gallery />
        </section>

      </main>
      {/* Footer */}
      <Footer />
    </div>
  );
}
