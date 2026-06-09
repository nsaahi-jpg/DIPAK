'use client';
import Reveal from './Reveal';

export default function OriginStory() {
  return (
    <section id="about" className="py-[60px] lg:py-[120px] bg-brand-bg-alt1 pl-12 sm:pl-24">
      <div className="max-w-7xl mx-auto px-6 sm:px-12 w-full">
        <Reveal>
          <span className="font-inter text-[11px] uppercase tracking-[0.2em] text-brand-gold mb-6 block">Chapter One</span>
          <h2 className="font-playfair text-[clamp(2rem,4vw,3.5rem)] text-brand-cream leading-[1.2] max-w-4xl mb-16 lg:mb-24">
            He Came Very Close to One of India&apos;s Hardest Jobs. Here&apos;s What That Built.
          </h2>
        </Reveal>

        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-24">
          <div className="w-full lg:w-1/2">
            <Reveal delay={0.2} className="relative w-full aspect-[4/5] max-w-[500px]">
              <div className="absolute inset-0 border border-brand-gold translate-x-4 translate-y-4" style={{ clipPath: 'polygon(0 15%, 100% 0, 100% 85%, 0 100%)' }} />
              <div 
                className="w-full h-full relative z-10 bg-[linear-gradient(135deg,#1a1610_0%,#0f0c08_100%)] border border-[rgba(200,169,110,0.4)] flex items-center justify-center font-inter text-brand-gold text-[13px]"
                style={{ clipPath: 'polygon(0 15%, 100% 0, 100% 85%, 0 100%)' }}
              >
                [Portrait or atmospheric study photo]
              </div>
            </Reveal>
          </div>
          
          <div className="w-full lg:w-1/2">
            <Reveal delay={0.3}>
              <div className="text-brand-cream font-inter text-[16px] lg:text-[18px] leading-[1.8] space-y-6">
                <p>
                  The UPSC Civil Services Examination selects India&apos;s elite government officers. Every year, hundreds of thousands of people sit for it. Most never get past the first stage. Dipak cleared that preliminary round three times.
                </p>
                <p>
                  He passed the second round—known as the Mains—and appeared for it twice. He reached the final, decisive stage—the personal interview—twice. While he wasn&apos;t selected in the end, what those years of intense preparation gave him was far more valuable than a job title.
                </p>
                <p>
                  He learned how to research complex topics deeply and accurately from scratch. He learned how to write with absolute clarity under immense pressure. He learned how to sustain effort for years without a guaranteed outcome. He built a core discipline that simply does not depend on motivation. Today, those same traits drive how he leads operations, solves problems, and delivers flawless work.
                </p>
              </div>
            </Reveal>
            
            <Reveal delay={0.4} className="mt-12">
              <blockquote className="font-playfair italic text-[28px] lg:text-[34px] leading-[1.3] text-brand-gold border-l-2 border-[rgba(200,169,110,0.3)] pl-6">
                &quot;The exam didn&apos;t give me the job. It gave me everything else.&quot;
              </blockquote>
            </Reveal>
          </div>
        </div>

        <Reveal delay={0.5} className="mt-24 lg:mt-32">
          <div className="relative w-full max-w-4xl mx-auto">
            <div className="absolute top-[10px] left-0 right-0 h-[1px] bg-[rgba(200,169,110,0.25)]" />
            <div className="flex justify-between relative z-10 w-full font-inter">
              {/* Dot 1 */}
              <div className="flex flex-col items-center">
                <div className="text-brand-cream text-[12px] mb-4 h-4">UPSC begins</div>
                <div className="w-[20px] h-[20px] rounded-full border-2 border-brand-gold bg-brand-bg-alt1 mb-4" />
                <div className="text-brand-gold text-[12px] tracking-wider">2010</div>
              </div>
              {/* Dot 2 */}
              <div className="flex flex-col items-center">
                <div className="text-brand-cream text-[12px] mb-4 h-4 whitespace-nowrap hidden sm:block">Prelims ×3, Mains ×2, Interview ×2</div>
                <div className="w-[20px] h-[20px] rounded-full border-2 border-brand-gold bg-brand-gold mb-4 shadow-[0_0_12px_rgba(200,169,110,0.4)]" />
                <div className="text-brand-gold text-[12px] tracking-wider">2014</div>
              </div>
              {/* Dot 3 */}
              <div className="flex flex-col items-center">
                <div className="text-brand-cream text-[12px] mb-4 h-4">Freelance begins</div>
                <div className="w-[20px] h-[20px] rounded-full border-2 border-brand-gold bg-brand-bg-alt1 mb-4" />
                <div className="text-brand-gold text-[12px] tracking-wider">2014</div>
              </div>
              {/* Dot 4 */}
              <div className="flex flex-col items-center">
                <div className="text-brand-cream text-[12px] mb-4 h-4">BeyondAvg</div>
                <div className="w-[20px] h-[20px] rounded-full border-2 border-brand-gold bg-brand-bg-alt1 mb-4" />
                <div className="text-brand-gold text-[12px] tracking-wider">2020</div>
              </div>
              {/* Dot 5 */}
              <div className="flex flex-col items-center">
                <div className="text-brand-cream text-[12px] mb-4 h-4">Team Leader</div>
                <div className="w-[20px] h-[20px] rounded-full border-2 border-brand-gold bg-brand-bg-alt1 mb-4" />
                <div className="text-brand-gold text-[12px] tracking-wider">Present</div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
