import { perksAndBenefits } from '../../data/careersData';
import { Laptop, Globe, Award, BookOpen, Coffee, Rocket } from 'lucide-react';

const iconMap = {
  Laptop,
  Globe,
  Award,
  BookOpen,
  Coffee,
  Rocket
};

const CareerPerks = () => {
  return (
    <section className="py-16 md:py-24 bg-[#120D24] w-full overflow-hidden border-b border-white/10">
      <div className="container">
        
        <div className="mb-14 md:mb-16 text-center max-w-2xl mx-auto">
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#16243B] text-[#22D3EE] text-xs font-bold uppercase tracking-widest mb-4">
            <span className="w-2 h-2 rounded-full bg-[#22D3EE]" />
            <span>Work Environment</span>
          </span>
          <h2 className="font-bold text-white tracking-tight text-3xl sm:text-4xl md:text-5xl">
            Supportive{' '}
            <span className="heading-highlight text-[#A855F7]">Growth &amp; Benefits</span>
          </h2>
          <p className="mt-4 text-[#9CA3AF] text-base md:text-lg leading-relaxed">
            Practical workplace support designed to help engineers, designers, and strategists focus on quality software and steady growth.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {perksAndBenefits.map((perk, index) => {
            const Icon = iconMap[perk.iconName] || Laptop;
            return (
              <div
                key={index}
                className="group bg-[#0B0816] border border-white/10 rounded-2xl hover:bg-[#120D24] hover:border-[#A855F7]/50 hover:shadow-[0_14px_34px_rgba(168,85,247,0.1)] transition-all duration-300 p-8 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <div className="w-12 h-12 rounded-xl bg-[#2D1B4E] flex items-center justify-center text-[#A855F7] group-hover:bg-[#A855F7] group-hover:text-white transition-colors duration-300">
                      <Icon size={22} />
                    </div>
                    <span className="px-2.5 py-0.5 rounded-full bg-[#16243B] text-[#22D3EE] text-xs font-bold tabular-nums">
                      0{index + 1}
                    </span>
                  </div>

                  <h3 className="text-lg xl:text-xl font-bold text-white mb-3 group-hover:text-[#A855F7] transition-colors">
                    {perk.title}
                  </h3>

                  <p className="text-[#9CA3AF] text-sm leading-relaxed">
                    {perk.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};

export default CareerPerks;
