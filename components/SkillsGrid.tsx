'use client';
import Reveal from './Reveal';
import { BookOpen, Network, MessageSquare, ShoppingBag, TrendingUp, FileText } from 'lucide-react';

export default function SkillsGrid() {
  const skills = [
    {
      icon: <BookOpen size={40} className="stroke-brand-gold stroke-1 mb-6" />,
      title: 'Academic Writing',
      body: 'Dipak knows how to write university-level work across multiple subjects and disciplines, backed by over ten years of experience. He is perfectly fluent in APA, Harvard, MLA, and Chicago formatting. Having written thousands of essays, case studies, and research papers, he understands the structure of academic success.'
    },
    {
      icon: <Network size={40} className="stroke-brand-gold stroke-1 mb-6" />,
      title: 'Running an Operations Team',
      body: 'He actively manages a daily team of writers at BeyondAvg. He assigns tasks, verifies quality, pre-empts issues before they reach clients, and carefully coordinates delivery deadlines. The operational systems function dependably because of the rigorous standards he maintains at every stage.'
    },
    {
      icon: <MessageSquare size={40} className="stroke-brand-gold stroke-1 mb-6" />,
      title: 'Talking to Clients — At Any Hour',
      body: 'Clear, direct communication with corporate clients is a cornerstone of his current role. He responds precisely when needed, keeps stakeholders fully updated, and cultivates the exact kind of reliability that makes people trust him deeply with their business operations.'
    },
    {
      icon: <ShoppingBag size={40} className="stroke-brand-gold stroke-1 mb-6" />,
      title: 'Building a Shopify Store',
      body: 'Dipak has built a comprehensive e-commerce environment entirely from scratch. From securing the domain to configuring themes, product listings, payment gateways, and shipping models, he understands exactly how a Shopify architecture works because he built one himself.'
    },
    {
      icon: <TrendingUp size={40} className="stroke-brand-gold stroke-1 mb-6" />,
      title: 'Growing a Business',
      body: 'Working as Business Development Manager for ZODIAR, he sourced prospective clients, pitched the brand identity, built durable relationships, and significantly expanded the sales pipeline. He is highly comfortable steering commercial conversations toward concrete business outcomes.'
    },
    {
      icon: <FileText size={40} className="stroke-brand-gold stroke-1 mb-6" />,
      title: 'Content That Actually Works',
      body: 'He has an intuitive grasp of effective written content. For years, he has produced engaging copy for LinkedIn, academic platforms, and sensitive client communications. The core objective remains consistent: articulate the right message to the right audience with absolute clarity.'
    }
  ];

  return (
    <section id="skills" className="py-[60px] lg:py-[120px] bg-brand-bg-alt1 pl-12 sm:pl-24">
      <div className="max-w-7xl mx-auto px-6 sm:px-12 w-full">
        <Reveal>
          <span className="font-inter text-[11px] uppercase tracking-[0.2em] text-brand-gold mb-6 block">What I Bring</span>
          <h2 className="font-playfair text-[clamp(2rem,4vw,3.5rem)] text-brand-cream leading-[1.2] mb-4">
            Ten Years Builds a Particular Kind of Skill Set.
          </h2>
          <p className="font-inter text-[18px] text-brand-muted mb-16 lg:mb-24">
            Here is what I am actually good at — explained plainly, without jargon.
          </p>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skills.map((skill, i) => (
            <Reveal key={skill.title} delay={0.1 * i} className="h-full">
              <div className="bg-[#161616] border border-[rgba(200,169,110,0.15)] p-8 h-full transition-all duration-300 hover:border-[rgba(200,169,110,1)] hover:-translate-y-2 hover:shadow-[0_8px_30px_rgba(0,0,0,0.5)] flex flex-col group">
                {skill.icon}
                <h3 className="font-playfair text-[20px] text-brand-cream mb-4">{skill.title}</h3>
                <p className="font-inter text-[15px] leading-[1.7] text-brand-cream opacity-80 group-hover:opacity-100 transition-opacity">
                  {skill.body}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
