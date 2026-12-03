import client1 from '../../assets/portfolio/client-1.png';
import client2 from '../../assets/portfolio/client-2.png';
import client3 from '../../assets/portfolio/client-3.png';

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
    <section className="relative py-16 md:py-24 bg-white overflow-hidden border-b border-[#E8ECF3]">
      <div className="container">
        <div className="mb-14 text-center">
          <span className="inline-block px-4 py-1.5 rounded-full bg-[#EAF0FF] text-[#5279D9] text-xs font-bold uppercase tracking-widest mb-4">
            Client Voices
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-[#202B45] tracking-tight">
            What Our <span className="text-[#5279D9]">Clients</span> Say
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {TESTIMONIALS.map((item, index) => (
            <div
              key={index}
              className="group bg-[#F7F9FC] border border-[#E8ECF3] rounded-2xl p-8 hover:bg-white hover:border-[#5279D9]/40 hover:shadow-[0_14px_34px_rgba(82,121,217,0.1)] transition-all duration-300 flex flex-col justify-between"
            >
              <div>
                <div className="text-5xl font-bold text-[#5279D9]/30 leading-none mb-4">
                  &ldquo;
                </div>
                <p className="text-[#202B45] text-sm md:text-base leading-relaxed mb-8">
                  {item.quote}
                </p>
              </div>

              <div className="flex items-center gap-4 border-t border-[#E8ECF3] pt-5">
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-12 h-12 rounded-full object-cover border border-[#E8ECF3]"
                  loading="lazy"
                />
                <div>
                  <p className="text-[#202B45] text-sm font-bold">{item.name}</p>
                  <p className="text-[#667085] text-xs font-medium">{item.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PortfolioTestimonials;
