'use client';

import Link from 'next/link';
import React, { useEffect } from 'react'
import { Button } from './ui/button';
import Image from 'next/image';
import { useRef } from 'react';

const HeroSection = () => {

  const imageRef = useRef(null);

  useEffect(() => {
    const imageElement = imageRef.current;

    const handleScroll = () => {
      const scrollPosition = window.scrollY;
      const scrollThreshold = 100;

      if(scrollPosition > scrollThreshold){
        imageElement.classList.add('scrolled');
      } else {
        imageElement.classList.remove('scrolled');
      }
    }
    
    window.addEventListener('scroll',handleScroll);
    return () => {
      window.removeEventListener('scroll',handleScroll);
    }
  }, []);

  return (
    <section className='w-full pt-36 md:pt-48 pb-10'>
        <div className='space-y-6 text-center'>
            <div className='space-y-6 mx-auto'>
                <h1 className='text-5xl font-bold md:text-6xl lg:text-7xl xl:text-8xl gradient-title'>
                    AI-Powered Career  
                    <br />
                    Mentorship for Developers
                </h1>
                <p className='mx-auto max-w-[600px] text-muted-foreground md:text-xl'>
                  Advance your career with AI-driven coaching, resume building, and interview preparation tailored to your goals.
                </p>
            </div>

            <div className='flex justify-center gap-4 flex-wrap'>
              <Link href="/dashboard">
                <Button size="lg" className='px-8'>Get Started</Button>
              </Link>
              <Link href="/dashboard">
                <Button size="lg" className='px-8' variant="outline">Get Started</Button>
              </Link>
            </div>

            <div className='hero-image-wrapper mt-5 md:mt-0'>
              <div ref={imageRef} className='hero-image'>
                <Image 
                  src="/banner1.jpeg"
                  alt="Hero Banner"
                  width={1280}
                  height={720}
                  className="rounded-lg shadow-2xl border mx-auto"
                  priority
                />
              </div>
            </div>
        </div>
    </section>
  )
}

export default HeroSection;