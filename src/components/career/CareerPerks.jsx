import { perksAndBenefits } from '../../data/careersData';
import { Laptop, Globe, Award, BookOpen, Coffee, Rocket } from 'lucide-react';
import { Reveal, StaggerGroup, StaggerItem } from '../common/MotionPrimitives';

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
          <Reveal direction="down">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#FFF3E8] text-[#F28533] text-xs font-bold uppercase tracking-widest mb-4">
              <span className="w-2 h-2 rounded-full bg-[#F28533]" />
              <span>Work Environment</span>
            </span>
          </Reveal>
          <Reveal direction="up" delay={0.08}>
            <h2 className="font-bold text-[#202B45] tracking-tight text-3xl sm:text-4xl md:text-5xl">
              Supportive{' '}
              <span className="text-[#0894CC]">Growth &amp; Benefits</span>
            </h2>
          </Reveal>
          <Reveal direction="up" delay={0.14}>
            <p className="mt-4 text-[#667085] text-base md:text-lg leading-relaxed">
              Practical workplace support designed to help engineers, designers, and strategists focus on quality software and steady growth.
            </p>
          </Reveal>
        </div>

        <StaggerGroup staggerDelay={0.09} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {perksAndBenefits.map((perk, index) => {
            const Icon = iconMap[perk.iconName] || Laptop;
            return (
              <StaggerItem key={index} direction="scale" className="h-full">
                <div className="group bg-[#F7F9FC] border border-[#E8ECF3] rounded-2xl hover:-translate-y-1.5 hover:bg-white hover:border-[#0894CC]/50 hover:shadow-[0_14px_34px_rgba(8,148,204,0.1)] transition-all duration-300 p-8 flex flex-col justify-between h-full">
                  <div>
                    <div className="flex items-center justify-between mb-6">
                      <div className="w-12 h-12 rounded-xl bg-[#E6F5FB] flex items-center justify-center text-[#0894CC] group-hover:bg-[#0894CC] group-hover:text-white group-hover:scale-105 transition-all duration-300">
                        <Icon size={22} />
                      </div>
                      <span className="px-2.5 py-0.5 rounded-full bg-[#FFF3E8] text-[#F28533] text-xs font-bold tabular-nums">
                        0{index + 1}
                      </span>
                    </div>

                    <h3 className="text-lg xl:text-xl font-bold text-[#202B45] leading-snug mb-3 md:min-h-[3.5rem] group-hover:text-[#0894CC] transition-colors">
                      {perk.title}
                    </h3>

                    <p className="text-[#667085] text-sm leading-relaxed">
                      {perk.description}
                    </p>
                  </div>
                </div>
              </StaggerItem>
            );
          })}
        </StaggerGroup>

      </div>
    </section>
  );
};

export default CareerPerks;
