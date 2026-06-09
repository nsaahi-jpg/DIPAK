'use client';
import Reveal from './Reveal';

export default function Testimonials() {
  const testimonials = [
    {
      quote: "Dipak is one of those rare people who actually does exactly what he says he will do, exactly when he says he will do it. As a student juggling full-time work and finals, finding his service was the only reason I passed a brutal semester. The work wasn't just on time—it was impeccable.",
      author: 'SARAH J.',
      role: 'Former Student Client',
      company: 'Purdue Global'
    },
    {
      quote: "Running operations requires a level of detailed anxiety that most people simply can't handle long-term. Dipak embraces it. He doesn't just manage the writers; he manages the outcomes. If a piece of content goes out under his watch, I already know it's flawless before I even look at it.",
      author: 'MICHAEL T.',
      role: 'Operations Director',
      company: 'BeyondAvg'
    },
    {
      quote: "When we were launching the e-commerce side of ZODIAR, we were completely lost in the weeds of Shopify setups and vendor pitches. Dipak just stepped in and built the whole architecture himself. He thinks like a founder but executes like a senior engineer. A truly uncommon combination of skills.",
      author: 'RAJIV M.',
      role: 'Founder',
      company: 'ZODIAR Apparel'
    }
  ];

  return (
    <section className="py-[60px] lg:py-[120px] bg-brand-bg-alt1 pl-12 sm:pl-24">
      <div className="max-w-7xl mx-auto px-6 sm:px-12 w-full">
        <Reveal>
          <span className="font-inter text-[11px] uppercase tracking-[0.2em] text-brand-gold mb-6 block">What People Say</span>
          <h2 className="font-playfair text-[clamp(2rem,4vw,3.5rem)] text-brand-cream leading-[1.2] mb-16 lg:mb-24">
            Trusted by the People He Works With.
          </h2>
        </Reveal>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {testimonials.map((t, i) => (
            <Reveal key={t.author} delay={0.1 * i}>
              <div className="bg-[#111111] border border-[rgba(200,169,110,0.15)] p-10 h-full relative group hover:-translate-y-2 hover:shadow-[0_12px_40px_rgba(0,0,0,0.6)] hover:border-[rgba(200,169,110,0.3)] transition-all duration-300">
                <span className="absolute top-4 left-6 font-playfair text-[80px] leading-none text-brand-gold opacity-20 pointer-events-none select-none">
                  &quot;
                </span>
                <div className="relative z-10 pt-6">
                  <p className="font-playfair italic text-[17px] leading-[1.8] text-brand-cream opacity-90 mb-10">
                    {t.quote}
                  </p>
                  <div>
                    <div className="font-inter text-[11px] uppercase tracking-widest text-brand-gold mb-1">
                      {t.author} · {t.role}
                    </div>
                    <div className="font-inter text-[11px] uppercase tracking-widest text-brand-muted">
                      {t.company}
                    </div>
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
