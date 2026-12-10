import { culturePillars } from '../../data/careersData';
import { StaggerGroup, StaggerItem } from '../common/MotionPrimitives';
import SectionHeading from '../common/SectionHeading';

const CareerValues = () => {
  return (
    <section id="culture" className="py-16 md:py-24 bg-[#F7F9FC] w-full overflow-hidden border-b border-[#E8ECF3]">
      <div className="container">
        
        <SectionHeading
          eyebrow="Work Culture & Values"
          titlePrefix="How We Work at"
          titleHighlight="Xortican Techlogic"
          description="We keep teams focused, collaborative, and close to real product decisions—giving engineers and designers room to do thoughtful work."
          align="center"
          className="mb-14 md:mb-16"
        />

        <StaggerGroup staggerDelay={0.1} className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8 items-stretch">
          {culturePillars.map((pillar, idx) => (
            <StaggerItem
              key={pillar.number}
              direction={idx % 2 === 0 ? 'left' : 'right'}
              className="h-full"
            >
              <div className="group bg-white border border-[#E8ECF3] rounded-2xl hover:-translate-y-1 hover:border-[#0894CC]/50 hover:shadow-[0_14px_34px_rgba(8,148,204,0.1)] transition-all duration-300 p-7 lg:p-9 flex flex-col justify-between h-full">
                <div>
                  <div className="flex items-center justify-between gap-4 mb-6">
                    <span className="inline-block px-3.5 py-1 rounded-full bg-[#E6F5FB] text-[#0894CC] text-xs font-semibold">
                      {pillar.subtitle}
                    </span>
                    <span className="px-2.5 py-0.5 rounded-full bg-[#FFF3E8] text-[#F28533] text-xs font-bold tabular-nums">
                      {pillar.number}
                    </span>
                  </div>

                  <h3 className="text-xl font-bold text-[#202B45] leading-snug mb-3 md:min-h-[3.75rem] lg:min-h-0 group-hover:text-[#0894CC] transition-colors">
                    {pillar.title}
                  </h3>

                  <p className="text-[#667085] text-sm leading-relaxed">
                    {pillar.description}
                  </p>
                </div>
              </div>
            </StaggerItem>
          ))}
        </StaggerGroup>

      </div>
    </section>
  );
};

export default CareerValues;
