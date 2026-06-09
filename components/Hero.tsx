'use client';
import { motion } from 'motion/react';
import Reveal from './Reveal';
import AnimatedCounter from './AnimatedCounter';

export default function Hero() {
  return (
    <section id="hero" className="relative min-h-screen flex items-center pt-24 pb-16 lg:py-0 overflow-hidden pl-12 sm:pl-24 bg-brand-bg">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_40%,_rgba(200,169,110,0.04),_transparent_40%)] pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-6 sm:px-12 w-full flex flex-col lg:flex-row items-center justify-between gap-12 relative z-10">
        
        <div className="w-full lg:w-[55%] pt-12 lg:pt-0">
          <Reveal delay={0.1}>
            <span className="font-inter text-[11px] uppercase tracking-[0.2em] text-brand-gold mb-6 block">
              Operations · Content · Strategy · Commerce
            </span>
          </Reveal>
          
          <Reveal delay={0.2}>
            <h1 className="font-playfair text-[clamp(3rem,6vw,5.5rem)] text-brand-cream leading-[1.1] mb-8">
              Built on Discipline.<br />
              Delivered With <em className="text-brand-gold not-italic italic">Care</em>.
            </h1>
          </Reveal>
          
          <Reveal delay={0.3}>
            <p className="font-inter text-[16px] sm:text-[18px] leading-[1.8] text-brand-cream max-w-xl mb-12">
              Dipak Singh has spent over a decade doing work that actually matters — helping students succeed, building teams that deliver, and taking on challenges that most people walk away from.
            </p>
          </Reveal>
          
          <Reveal delay={0.4} className="flex flex-col sm:flex-row gap-4 mb-16">
            <a href="#journey" className="inline-flex items-center justify-center bg-brand-saffron text-white font-inter text-[13px] uppercase tracking-[0.12em] px-8 py-4 hover:scale-105 transition-transform">
              Explore My Story →
            </a>
            <a href="#work" className="inline-flex items-center justify-center border border-brand-gold text-brand-gold font-inter text-[13px] uppercase tracking-[0.12em] px-8 py-4 hover:bg-[rgba(200,169,110,0.1)] transition-colors">
              See My Work
            </a>
          </Reveal>
          
          <Reveal delay={0.5} className="flex flex-wrap gap-12 sm:gap-16">
            <div>
              <div className="font-playfair text-[32px] sm:text-[40px] text-brand-gold leading-none mb-2">
                <AnimatedCounter endValue={5700} suffix="+" />
              </div>
              <div className="font-inter text-[13px] text-brand-cream">Students Supported</div>
            </div>
            <div>
              <div className="font-playfair text-[32px] sm:text-[40px] text-brand-gold leading-none mb-2">
                <AnimatedCounter endValue={90} suffix="+" />
              </div>
              <div className="font-inter text-[13px] text-brand-cream">US Universities</div>
            </div>
            <div>
              <div className="font-playfair text-[32px] sm:text-[40px] text-brand-gold leading-none mb-2">
                <AnimatedCounter endValue={10} suffix="+" />
              </div>
              <div className="font-inter text-[13px] text-brand-cream">Years of Excellence</div>
            </div>
          </Reveal>
        </div>

        <div className="w-full lg:w-[45%] h-[500px] lg:h-[700px] relative mt-12 lg:mt-0">
          <Reveal delay={0.4} className="w-full h-full relative">
            <div className="absolute inset-0 border border-brand-gold translate-x-4 translate-y-4" style={{ clipPath: 'polygon(15% 0, 100% 0, 85% 100%, 0 100%)' }} />
            <div 
              className="w-full h-full relative z-10 bg-[linear-gradient(135deg,#1a1610_0%,#0f0c08_100%)] border border-[rgba(200,169,110,0.4)] flex items-center justify-center font-inter text-brand-gold text-[13px]"
              style={{ clipPath: 'polygon(15% 0, 100% 0, 85% 100%, 0 100%)' }}
            >
              [Portrait placeholder]
            </div>
          </Reveal>
        </div>
      </div>
      
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center">
        <motion.div 
          className="w-[1px] h-12 bg-[rgba(200,169,110,0.3)] relative overflow-hidden mb-2"
        >
          <motion.div 
            className="w-full h-4 bg-brand-gold absolute top-0"
            animate={{ top: ['-100%', '100%'] }}
            transition={{ repeat: Infinity, duration: 1.5, ease: 'linear' }}
          />
        </motion.div>
        <span className="font-inter text-[11px] text-brand-muted uppercase tracking-[0.2em]">scroll</span>
      </div>
    </section>
  );
}
