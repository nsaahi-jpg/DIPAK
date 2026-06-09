'use client';
import Reveal from './Reveal';
import ImagePlaceholder from './ImagePlaceholder';

export default function CareerJourney() {
  const journeys = [
    {
      id: '01',
      eyebrow: 'UPSC Civil Services · 2010–2014',
      title: 'Four Years of the Hardest Work He Has Ever Done.',
      body: 'Preparing for UPSC means managing an overwhelming volume of complex material, sustaining years of dedicated effort, and handling immense emotional pressure. Dipak cleared the Prelims three times—an extraordinary feat where most candidates fail. He sat for the Mains twice and advanced to the personal interview stage twice. This grueling process fundamentally shaped his skillset. He learned how to research any topic systematically from scratch, write with speed and precision, and maintain total organization under pressure. He discovered how to work relentlessly even when outcomes are uncertain. These deeply ingrained habits are exactly what he relies on today to lead teams at BeyondAvg.',
      tags: ['Research Writing', 'Analytical Thinking', 'Exam Pressure', 'UPSC', 'Discipline'],
      placeholder: 'Study-at-night photograph placeholder — warm lamp, stacked books'
    },
    {
      id: '02',
      eyebrow: 'Freelance Academic Writing · 2014–2020',
      title: 'Six Years of Helping Students Who Were Running Out of Time.',
      body: 'For six years, Dipak stepped in to assist university students in the US, UK, Australia, and Canada who were balancing deadlines, work, and personal demands. He mastered APA, Harvard, MLA, and Chicago reference styles inside and out. He tackled projects across multiple disciplines: MBA strategy, nursing, IT, social science, and engineering. Without an agency or a team behind him, he built a solid client base entirely on merit. His reputation was forged on a single promise: the work was always high quality, and it was always delivered on time. This decade-long chapter is where he became truly fluent in the language of academic success.',
      tags: ['APA · Harvard · MLA', 'Research Papers', 'Dissertations', 'Freelance', '6 Years'],
      placeholder: 'Laptop and journal articles placeholder — warm light, focused atmosphere'
    },
    {
      id: '03',
      eyebrow: 'Operations Team Leader · BeyondAvg · 2020–Present',
      title: 'From Writing Assignments to Running the Whole Operation.',
      body: 'BeyondAvg is a US-based academic support service that helps college students succeed. Dipak joined as a Senior Content Writer, but his exactness and reliability led to two substantial promotions. Now, as Team Leader, he is the engine that keeps operations running smoothly. He assigns work to writers, thoroughly reviews content before delivery to ensure the standard is flawless, and completely manages timelines. He also handles direct communication with corporate clients, often working outside normal hours because critical relationships require that level of commitment. The scale speaks for itself: his team has supported over 5,700 students across more than 90 US universities.',
      tags: ['Team Leadership', 'Quality Control', 'Operations', 'Corporate Clients', 'BeyondAvg'],
      placeholder: 'Clean desk, dual monitor, organised workspace placeholder'
    },
    {
      id: '04',
      eyebrow: 'E-commerce & Business Development',
      title: 'He Also Built a Store From Zero. And Grew a Brand\'s Client List.',
      body: 'Dipak\'s capabilities extend far beyond content operations. He successfully built a Shopify store from the ground up—all by himself. There was no agency or outsourcing. He selected the domain, customized the theme, added products, integrated payment gateways, and configured shipping logistics to launch a live store. At the same time, he worked as a Business Development Manager for ZODIAR, a t-shirt brand. His role focused on identifying potential clients, delivering compelling pitches, building relationships, and directly driving revenue. These parallel experiences prove that he understands the full spectrum of commerce—from how a store is built technically to how a business grows commercially.',
      tags: ['Shopify', 'E-commerce', 'Business Development', 'ZODIAR', 'Built From Scratch'],
      placeholder: 'Shopify dashboard + folded t-shirts product flat-lay placeholder'
    }
  ];

  return (
    <section id="journey" className="py-[60px] lg:py-[120px] bg-brand-bg pl-12 sm:pl-24">
      <div className="max-w-7xl mx-auto px-6 sm:px-12 w-full">
        <Reveal>
          <span className="font-inter text-[11px] uppercase tracking-[0.2em] text-brand-gold mb-6 block">The Journey</span>
          <h2 className="font-playfair text-[clamp(2rem,4vw,3.5rem)] text-brand-cream leading-[1.2] max-w-4xl mb-24">
            Every Chapter Taught Him Something the Last One Couldn&apos;t.
          </h2>
        </Reveal>

        <div className="space-y-[120px] lg:space-y-[200px]">
          {journeys.map((entry, index) => {
            const isLeft = index % 2 !== 0;
            return (
              <div key={entry.id} className="relative group w-full">
                {/* Background decorative number */}
                <span className="absolute top-[-80px] lg:top-[-120px] left-0 font-playfair text-[120px] lg:text-[180px] leading-none text-brand-gold opacity-5 pointer-events-none group-hover:translate-x-2 transition-transform duration-500">
                  {entry.id}
                </span>

                <div className={`flex flex-col ${isLeft ? 'lg:flex-row-reverse' : 'lg:flex-row'} items-center gap-12 lg:gap-24 relative z-10`}>
                  {/* Image */}
                  <div className="w-full lg:w-1/2">
                    <Reveal delay={0.2} className="relative w-full aspect-[4.8/5.6] max-w-[480px] mx-auto lg:mx-0 group-hover:shadow-[0_0_24px_rgba(200,169,110,0.15)] transition-shadow duration-500">
                      <ImagePlaceholder label={`[${entry.placeholder}]`} className="transition-all duration-500 group-hover:border-opacity-100 group-hover:border-brand-gold" />
                    </Reveal>
                  </div>

                  {/* Text */}
                  <div className="w-full lg:w-1/2">
                    <Reveal delay={0.3}>
                      <span className="font-inter text-[11px] uppercase tracking-[0.1em] text-brand-gold mb-4 block">
                        {entry.eyebrow}
                      </span>
                      <h3 className="font-playfair text-[24px] lg:text-[32px] text-brand-cream leading-[1.3] mb-6">
                        {entry.title}
                      </h3>
                      <p className="font-inter text-[16px] leading-[1.8] text-brand-cream mb-8">
                        {entry.body}
                      </p>
                      
                      <div className="flex flex-wrap gap-3">
                        {entry.tags.map(tag => (
                          <span key={tag} className="inline-flex py-1.5 px-4 rounded-full border border-brand-gold text-brand-gold font-inter text-[11px] tracking-wider bg-[#161616]">
                            {tag}
                          </span>
                        ))}
                      </div>
                    </Reveal>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
