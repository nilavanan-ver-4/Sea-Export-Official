import React, { useEffect, useRef } from 'react';
import Image from 'next/image';
import styles from '../styles/Gallery.module.css';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/dist/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const Gallery = () => {
  const images = [
    '/images/download.jpeg',
    '/images/export_bg.png',
    '/images/harbour.png',
    '/images/seafood-hero.jpeg',
    '/images/seafood-logo-full.jpeg',
    '/images/image1.jpg',
    '/images/image2.jpg',
    '/images/image3.jpg',
    '/images/image4.jpg',
    '/images/image5.jpg',
    '/images/image6.jpg',
    '/images/image7.jpg',
  ];

  const galleryRef = useRef(null);

  useEffect(() => {
    const galleryElement = galleryRef.current;
    if (!galleryElement) return;

    // Remove previous mousemove listener if it exists
    const handleMouseMove = (e) => {
      const { clientX, clientY } = e;
      const { offsetLeft, offsetTop, offsetWidth, offsetHeight } = galleryElement;

      const x = (clientX - offsetLeft) / offsetWidth - 0.5;
      const y = (clientY - offsetTop) / offsetHeight - 0.5;

      const images = galleryElement.querySelectorAll('.' + styles.galleryImage);

      images.forEach((image, index) => {
        const depth = (index + 1) * 5; // Adjust depth multiplier as needed
        gsap.to(image, { x: x * depth, y: y * depth, duration: 0.5, ease: 'power2.out' });
      });
    };

    // Remove the mousemove listener since we are implementing scroll-based animation
    // galleryElement.addEventListener('mousemove', handleMouseMove);

    // Cinematic Slide Reveal Animation
    gsap.utils.toArray('.' + styles.imageWrapper).forEach((wrapper, index) => {
      gsap.fromTo(wrapper, 
        {
          x: index % 2 === 0 ? -100 : 100, // Slide from left or right based on index
          opacity: 0,
          clipPath: index % 2 === 0 ? 'inset(0 100% 0 0)' : 'inset(0 0 0 100%)' // Initial clip path
        },
        {
          x: 0,
          opacity: 1,
          clipPath: 'inset(0 0 0 0)', // Final clip path
          duration: 1.5,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: wrapper,
            start: 'top 80%',
            end: 'bottom 20%',
            scrub: 1, // Smooth animation with scrolling
          },
          delay: index * 0.1, // Staggered delay for each image
        }
      );
    });

    return () => {
      // Clean up ScrollTrigger instances when the component unmounts
      ScrollTrigger.getAll().forEach(trigger => trigger.kill());
      // Clean up previous mousemove listener if it was added
      // galleryElement.removeEventListener('mousemove', handleMouseMove);
    };
  }, []);

  return (
    <section className={styles.gallerySection}>
      <div ref={galleryRef} className={styles.galleryContainer}>
        {images.map((image, index) => (
          <div key={index} className={styles.imageWrapper}>
            <Image
              src={image}
              alt={`Gallery image ${index + 1}`}
              fill={true}
              objectFit="cover"
              className={styles.galleryImage}
            />
          </div>
        ))}
      </div>
    </section>
  );
};

export default Gallery;