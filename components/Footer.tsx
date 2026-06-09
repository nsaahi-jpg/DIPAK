'use client';
import { Mail, Linkedin, MessageCircle } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-[#050505] pl-12 sm:pl-24">
      <div className="max-w-7xl mx-auto px-6 sm:px-12 pt-16 pb-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-16">
          <div className="flex flex-col">
            <span className="font-playfair text-[32px] text-brand-gold mb-2 leading-none">DS</span>
            <span className="font-inter text-[16px] text-brand-cream mb-1">Dipak Singh</span>
            <span className="font-inter text-[13px] text-brand-muted">Operations Lead · BeyondAvg</span>
          </div>

          <div className="flex flex-col gap-3 md:items-center">
            {['About', 'Journey', 'Skills', 'Work', 'Connect'].map(link => (
              <a key={link} href={`#${link.toLowerCase()}`} className="font-inter text-[13px] text-brand-muted hover:text-brand-gold transition-colors inline-block w-fit">
                {link}
              </a>
            ))}
          </div>

          <div className="flex gap-4 md:justify-end items-start">
            <a href="#" className="w-10 h-10 rounded-full border border-[rgba(200,169,110,0.3)] flex items-center justify-center text-brand-gold hover:bg-brand-saffron hover:border-brand-saffron hover:text-white transition-all">
              <Linkedin size={18} />
            </a>
            <a href="#" className="w-10 h-10 rounded-full border border-[rgba(200,169,110,0.3)] flex items-center justify-center text-brand-gold hover:bg-brand-saffron hover:border-brand-saffron hover:text-white transition-all">
              <Mail size={18} />
            </a>
            <a href="#" className="w-10 h-10 rounded-full border border-[rgba(200,169,110,0.3)] flex items-center justify-center text-brand-gold hover:bg-brand-saffron hover:border-brand-saffron hover:text-white transition-all">
              <MessageCircle size={18} />
            </a>
          </div>
        </div>

        <div className="border-t border-[rgba(200,169,110,0.1)] pt-8 text-center">
          <span className="font-inter text-[13px] text-brand-muted">
            Handcrafted with intent. © {new Date().getFullYear()} Dipak Singh. All rights reserved.
          </span>
        </div>
      </div>
    </footer>
  );
}
