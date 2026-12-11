import client1 from '../../assets/portfolio/client-1.png';
import client2 from '../../assets/portfolio/client-2.png';
import client3 from '../../assets/portfolio/client-3.png';
import { Reveal, StaggerGroup, StaggerItem } from '../common/MotionPrimitives';

const TESTIMONIALS = [
  {
    quote:
      "Xortican didn't just build our platform — they engineered a competitive weapon. The speed and quality were unprecedented.",
    name: 'Arjun Mehta',
    role: 'CTO, NexaTrade',
    image: client1,
  },
  {
    quote:
      "The design system Xortican built for us unified 12 product teams overnight. It's the foundation our entire product org now runs on.",
    name: 'Priya Nair',
    role: 'Head of Product, Luminary',
    image: client2,
  },
  {
    quote:
      'Going from 3 nines to 99.99% uptime felt impossible — until Xortican rebuilt our cloud architecture. Flawless execution.',
    name: 'David Chen',
    role: 'VP Engineering, CloudShield',
    image: client3,
  },
];

const PortfolioTestimonials = () => {
  return (
    <section className="relative py-16 md:py-24 bg-[#120D24] overflow-hidden border-b border-white/10">
      <div className="container">
        <div className="mb-14 text-center">
          <Reveal direction="down">
            <span className="inline-block px-4 py-1.5 rounded-full bg-[#16243B] text-[#22D3EE] text-xs font-bold uppercase tracking-widest mb-4">
              Client Voices
            </span>
          </Reveal>
          <Reveal direction="up" delay={0.08}>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white tracking-tight">
              What Our <span className="text-[#22D3EE]">Clients</span> Say
            </h2>
          </Reveal>
        </div>

        <StaggerGroup staggerDelay={0.12} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8 items-stretch">
          {TESTIMONIALS.map((item, index) => (
            <StaggerItem
              key={index}
              direction="up"
              className={`h-full ${index === 2 ? 'md:col-span-2 lg:col-span-1' : ''}`}
            >
              <div className="group bg-[#0B0816] border border-white/10 rounded-2xl p-7 lg:p-8 hover:-translate-y-1.5 hover:bg-[#120D24] hover:border-[#A855F7]/40 hover:shadow-[0_14px_34px_rgba(168,85,247,0.1)] transition-all duration-300 flex flex-col h-full">
                <div className="flex-1">
                  <div className="text-5xl font-bold text-[#A855F7]/30 leading-none mb-4">
                    &ldquo;
                  </div>
                  <p className="text-white text-sm md:text-base leading-relaxed mb-8">
                    {item.quote}
                  </p>
                </div>

                <div className="flex items-center gap-4 border-t border-white/10 pt-5 min-h-[4.5rem]">
                  <Reveal direction="scale" delay={0.1 + index * 0.06} className="shrink-0">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-12 h-12 rounded-full object-cover border border-white/10"
                      loading="lazy"
                    />
                  </Reveal>
                  <div className="min-w-0">
                    <p className="text-white text-sm font-bold leading-snug">{item.name}</p>
                    <p className="text-[#9CA3AF] text-xs font-medium leading-snug">{item.role}</p>
                  </div>
                </div>
              </div>
            </StaggerItem>
          ))}
        </StaggerGroup>
      </div>
    </section>
  );
};

export default PortfolioTestimonials;
