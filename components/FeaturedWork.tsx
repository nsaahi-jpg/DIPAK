'use client';
import Reveal from './Reveal';
import ImagePlaceholder from './ImagePlaceholder';
import { ArrowUpRight } from 'lucide-react';

export default function FeaturedWork() {
  const works = [
    {
      title: 'Operations at BeyondAvg — 5,700 Students and Counting',
      tag: 'Operations · Team Leadership',
      desc: 'What it means to run the content delivery operation for one of the US\'s growing academic support services. Assigning work, checking quality, keeping clients happy, keeping the team running.',
      span: 'col-span-1 md:col-span-2 block-tall',
      placeholder: 'Clean workspace, team coordination feel'
    },
    {
      title: 'A Shopify Store, Built From Scratch',
      tag: 'E-commerce · Shopify',
      desc: 'No agency, no template help, no shortcuts. A complete online store from domain to go-live — theme, products, payments, and shipping all configured by hand.',
      span: 'col-span-1',
      placeholder: 'Shopify dashboard or product flat-lay'
    },
    {
      title: 'Business Development at ZODIAR',
      tag: 'Business Development · Brand Growth',
      desc: 'Finding clients, pitching a t-shirt brand, building a revenue pipeline. What it actually means to grow a business from the outside in.',
      span: 'col-span-1',
      placeholder: 'Branded t-shirt flat-lay or commercial setting'
    },
    {
      title: 'Six Years of Freelance Academic Writing',
      tag: 'Academic Writing · Freelance',
      desc: 'Thousands of assignments, hundreds of clients across four countries, and every referencing style you can name. This is where the foundation was built.',
      span: 'col-span-1',
      placeholder: 'Books, laptop, study atmosphere'
    },
    {
      title: 'The UPSC Years — What Came Before Everything',
      tag: 'Discipline · Foundation',
      desc: 'Three Prelims, two Mains, two Interviews. Most people never get close. These four years built the researcher, the writer, and the person who shows up every day.',
      span: 'col-span-1',
      placeholder: 'Study lamp, stacked books, focused atmosphere'
    }
  ];

  return (
    <section id="work" className="py-[60px] lg:py-[120px] bg-brand-bg-alt1 pl-12 sm:pl-24">
      <div className="max-w-7xl mx-auto px-6 sm:px-12 w-full">
        <Reveal>
          <span className="font-inter text-[11px] uppercase tracking-[0.2em] text-brand-gold mb-6 block">Selected Work</span>
          <h2 className="font-playfair text-[clamp(2rem,4vw,3.5rem)] text-brand-cream leading-[1.2] mb-16 lg:mb-24">
            Five Things Worth Knowing About.
          </h2>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 auto-rows-[minmax(280px,auto)]">
          {works.map((work, i) => (
            <Reveal key={work.title} delay={0.1 * i} className={`${work.span} h-full relative group cursor-none`}>
              <div className="w-full h-full min-h-[280px] rounded-[4px] overflow-hidden relative border border-[rgba(200,169,110,0.15)] group-hover:border-[rgba(200,169,110,0.6)] transition-all duration-500">
                <div className="absolute inset-0 z-0 opacity-40 group-hover:opacity-20 transition-opacity duration-500">
                  <ImagePlaceholder label={`[${work.placeholder}]`} className="scale-105 group-hover:scale-100 transition-transform duration-700" />
                </div>
                
                <div className="absolute inset-0 z-10 bg-gradient-to-t from-[#0F0F0F] via-transparent to-transparent opacity-90" />
                
                <div className="absolute inset-0 z-20 p-8 flex flex-col justify-end">
                  <span className="font-inter text-[11px] tracking-wider text-brand-gold uppercase mb-3 block">
                    {work.tag}
                  </span>
                  <h3 className="font-playfair text-[22px] lg:text-[28px] text-brand-cream leading-[1.2] mb-4">
                    {work.title}
                  </h3>
                  <p className="font-inter text-[14px] leading-[1.6] text-brand-cream opacity-80 max-w-2xl">
                    {work.desc}
                  </p>
                </div>
                
                {/* Hover overlay detail */}
                <div className="absolute top-6 right-6 z-30 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-center gap-2 text-brand-gold">
                  <span className="font-inter text-[12px] uppercase tracking-wider">View Details</span>
                  <ArrowUpRight size={18} />
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
