'use client';
import Reveal from './Reveal';
import { Mail, Linkedin, MessageCircle } from 'lucide-react';

export default function Connect() {
  const options = [
    { icon: <Mail size={28} className="stroke-brand-gold stroke-1 mb-4" />, label: 'Email', value: 'hello@dipaksingh.com' },
    { icon: <Linkedin size={28} className="stroke-brand-gold stroke-1 mb-4" />, label: 'LinkedIn', value: 'linkedin.com/in/dipaksingh' },
    { icon: <MessageCircle size={28} className="stroke-brand-gold stroke-1 mb-4" />, label: 'WhatsApp', value: '+91 98765 43210' },
  ];

  return (
    <section id="connect" className="py-[120px] lg:py-[200px] bg-brand-bg relative pl-12 sm:pl-24">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[80px] h-[1px] bg-brand-gold" />
      
      <div className="max-w-4xl mx-auto px-6 sm:px-12 w-full text-center flex flex-col items-center">
        <Reveal>
          <span className="font-inter text-[11px] uppercase tracking-[0.2em] text-brand-gold mb-8 block">Let&apos;s Talk</span>
          <h2 className="font-playfair text-[clamp(2.5rem,5vw,4.5rem)] text-brand-cream leading-[1.1] mb-8">
            Got something in mind?<br />Reach out.
          </h2>
          <p className="font-inter text-[16px] lg:text-[18px] text-brand-muted leading-[1.6] max-w-[540px] mx-auto mb-16 lg:mb-24">
            Whether you need someone to manage content operations, help with academic work, build something new, or just want to have a conversation — Dipak is easy to reach. No pressure, no pitch.
          </p>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full mb-16 lg:mb-24">
          {options.map((opt, i) => (
            <Reveal key={opt.label} delay={0.1 * i} className="h-full">
              <a href="#" className="flex flex-col items-center justify-center p-8 bg-[#111111] border border-transparent hover:border-brand-gold transition-colors duration-300 h-full group">
                {opt.icon}
                <span className="font-inter text-[11px] text-brand-muted uppercase tracking-widest mb-2 group-hover:text-brand-saffron transition-colors">
                  {opt.label}
                </span>
                <span className="font-inter text-[16px] text-brand-cream">
                  {opt.value}
                </span>
              </a>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.3} className="flex flex-col items-center">
          <a href="mailto:hello@dipaksingh.com" className="inline-flex items-center justify-center h-[56px] min-w-[280px] bg-brand-saffron text-white rounded-full font-inter text-[14px] uppercase tracking-[0.12em] hover:scale-105 hover:shadow-[0_8px_24px_rgba(212,116,58,0.3)] transition-all duration-300 mb-6">
            Send Dipak a Message →
          </a>
          <span className="font-inter text-[13px] text-brand-muted italic">
            No pitch. No pressure. Just a conversation.
          </span>
        </Reveal>
      </div>
    </section>
  );
}
