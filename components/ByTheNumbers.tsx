'use client';
import Reveal from './Reveal';
import AnimatedCounter from './AnimatedCounter';

export default function ByTheNumbers() {
  const stats = [
    { num: 5700, suffix: '+', label: 'Students Supported at BeyondAvg' },
    { num: 90, suffix: '+', label: 'US Universities Served' },
    { num: 10, suffix: '+', label: 'Years of Writing Excellence' },
    { num: 1, suffix: '', label: 'Shopify Store Built From Zero' },
  ];

  return (
    <section className="py-[120px] lg:py-[180px] bg-brand-bg relative pl-12 sm:pl-24 overflow-hidden">
      {/* Subtle texture background */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none" style={{ backgroundImage: 'repeating-linear-gradient(45deg, #C8A96E 0, #C8A96E 1px, transparent 1px, transparent 12px)' }} />
      
      <div className="max-w-7xl mx-auto px-6 sm:px-12 w-full relative z-10 flex flex-col items-center">
        <div className="flex flex-wrap justify-center w-full gap-x-12 gap-y-16 lg:gap-x-24 mb-24 lg:mb-32">
          {stats.map((stat, i) => (
            <Reveal key={stat.label} delay={0.1 * i} className="flex flex-col items-center text-center">
              <div className="font-playfair text-[clamp(4rem,8vw,7rem)] text-brand-gold leading-none mb-6">
                <AnimatedCounter endValue={stat.num} suffix={stat.suffix} />
              </div>
              <div className="w-[60px] h-[1px] bg-brand-gold mb-6" />
              <div className="font-inter text-[13px] tracking-widest text-brand-cream uppercase max-w-[200px]">
                {stat.label}
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.4} className="w-full flex flex-col items-center">
          <div className="w-full max-w-[200px] h-[1px] bg-[rgba(200,169,110,0.2)] mb-16" />
          <blockquote className="font-playfair italic text-[24px] lg:text-[28px] text-brand-gold text-center max-w-4xl px-4">
            &quot;Numbers are just the evidence. The real story is in every deadline met and every client who came back.&quot;
          </blockquote>
        </Reveal>
      </div>
    </section>
  );
}
