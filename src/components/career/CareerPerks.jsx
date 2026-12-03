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
    <section className="py-16 md:py-24 bg-white w-full overflow-hidden border-b border-[#E8ECF3]">
      <div className="container">
        
        <div className="mb-14 md:mb-16 text-center max-w-2xl mx-auto">
          <span className="inline-block px-4 py-1.5 rounded-full bg-[#EAF0FF] text-[#5279D9] text-xs font-bold uppercase tracking-widest mb-4">
            Total Rewards
          </span>
          <h2 className="font-bold text-[#202B45] tracking-tight text-3xl sm:text-4xl md:text-5xl">
            Perks &amp; <span className="text-[#5279D9]">Benefits</span>
          </h2>
          <p className="mt-4 text-[#667085] text-base md:text-lg leading-relaxed">
            Comprehensive infrastructure, competitive upside, and holistic wellness support so you can focus purely on solving hard problems.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {perksAndBenefits.map((perk, index) => {
            const Icon = iconMap[perk.iconName] || Laptop;
            return (
              <div
                key={index}
                className="group bg-[#F7F9FC] border border-[#E8ECF3] rounded-2xl hover:bg-white hover:border-[#5279D9]/50 hover:shadow-[0_14px_34px_rgba(82,121,217,0.1)] transition-all duration-300 p-8 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <div className="w-12 h-12 rounded-xl bg-[#EAF0FF] flex items-center justify-center text-[#5279D9] group-hover:bg-[#5279D9] group-hover:text-white transition-colors duration-300">
                      <Icon size={22} />
                    </div>
                    <span className="text-2xl font-bold text-[#202B45]/15 group-hover:text-[#5279D9]/35 transition-colors select-none leading-none">
                      0{index + 1}
                    </span>
                  </div>

                  <h3 className="text-xl font-bold text-[#202B45] mb-3 group-hover:text-[#5279D9] transition-colors">
                    {perk.title}
                  </h3>

                  <p className="text-[#667085] text-sm leading-relaxed">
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
