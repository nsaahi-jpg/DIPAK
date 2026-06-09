'use client';
import Reveal from './Reveal';
import ImagePlaceholder from './ImagePlaceholder';

export default function BeyondTheWork() {
  const panels = [
    {
      title: 'A Reader',
      desc: 'Books are not a hobby for Dipak. They are how he thinks. He reads to understand things more clearly — history, ideas, people.',
      placeholder: 'Person reading by a window, warm light'
    },
    {
      title: 'A Devotee',
      desc: 'He visits Hindu pilgrimage sites across India — not as a tourist but as someone who finds real grounding and calm in those places. It resets him.',
      placeholder: 'Hindu temple at golden hour, Varanasi or Kedarnath'
    },
    {
      title: 'A Cricket Fan',
      desc: 'Intense matches, tight finishes, pressure situations — he loves it. Cricket taught him something about performing when it actually matters.',
      placeholder: 'Floodlit cricket stadium, intense match atmosphere'
    }
  ];

  return (
    <section className="py-[60px] lg:py-[120px] bg-brand-bg pl-12 sm:pl-24">
      <div className="max-w-7xl mx-auto px-6 sm:px-12 w-full">
        <Reveal>
          <span className="font-inter text-[11px] uppercase tracking-[0.2em] text-brand-gold mb-6 block">The Person</span>
          <h2 className="font-playfair text-[clamp(2rem,4vw,3.5rem)] text-brand-cream leading-[1.2] mb-16 lg:mb-24">
            Work Is What He Does. This Is Who He Is.
          </h2>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12 w-full">
          {panels.map((panel, i) => (
            <Reveal key={panel.title} delay={0.1 * i} className="flex flex-col group w-full">
              <div className="w-full aspect-[3/4] mb-6 overflow-hidden relative border border-[rgba(200,169,110,0.15)] group-hover:border-[rgba(200,169,110,0.4)] transition-all duration-500">
                <ImagePlaceholder label={`[${panel.placeholder}]`} className="group-hover:scale-105 transition-transform duration-700" />
              </div>
              <h3 className="font-playfair text-[20px] text-brand-cream mb-3">{panel.title}</h3>
              <p className="font-inter text-[15px] leading-[1.6] text-brand-muted">
                {panel.desc}
              </p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
