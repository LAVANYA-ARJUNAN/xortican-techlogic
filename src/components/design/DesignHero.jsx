import { PenTool } from 'lucide-react';
import PageHero from '../common/PageHero';
import DesignHeroImg from '../../assets/strategy/design-hero.jpg';
import UiuxImg from '../../assets/course/UIUX.jpg';

const DESIGN_META = [
  {
    label: 'Design Core',
    value: 'Figma · Design Systems · Prototypes',
    tone: 'orange',
  },
  {
    label: 'Focus Area',
    value: 'Web, Mobile & Enterprise SaaS UI',
    tone: 'cyan',
  },
];

const DesignHero = () => {
  return (
    <PageHero
      eyebrow="UI/UX & Product Design Studio"
      titlePrefix="Human-Centered"
      titleAccent="Visual Design"
      description="Xortican Techlogic creates intuitive websites, Figma design systems, wireframes, and SaaS product interfaces that balance visual polish with effortless everyday usability."
      primaryCta={{
        label: 'View Design Work',
        to: '/portfolio',
      }}
      secondaryCta={{
        label: 'Discuss a Design Project',
        to: '/contact',
      }}
      metaItems={DESIGN_META}
      visualSlot={
        <div className="relative">
          <div
            aria-hidden="true"
            className="hidden sm:block absolute -inset-2.5 rounded-[28px] bg-gradient-to-br from-[#F6FAFD] via-white to-[#F7F9FC] border border-[#E6ECF4]"
          />
          <div className="group relative z-10 rounded-[24px] bg-white/95 backdrop-blur-sm border border-[#DCE5F0] p-2.5 sm:p-3 shadow-[0_24px_60px_-20px_rgba(29,41,69,0.14),0_8px_20px_-10px_rgba(7,155,208,0.12)]">
            <div className="relative w-full aspect-[16/10] rounded-[16px] overflow-hidden bg-[#F7F9FC]">
              <img
                src={DesignHeroImg}
                alt="Xortican UI/UX Design Studio Collaboration"
                className="w-full h-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.02]"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 rounded-[16px] ring-1 ring-inset ring-[#1D2945]/8"
              />
            </div>

            <div className="mt-2.5 grid grid-cols-12 gap-2.5 items-center">
              <div className="col-span-5 h-16 rounded-[12px] overflow-hidden border border-[#E6ECF4] bg-[#F7F9FC]">
                <img
                  src={UiuxImg}
                  alt="UI Interface Prototyping and Systems"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="col-span-7 px-3 py-2.5 rounded-[12px] bg-[#F7FAFC] border border-[#E6ECF4] flex items-center gap-2.5 h-16">
                <div className="w-7 h-7 rounded-lg bg-[#FFF4EC] text-[#FF8738] flex items-center justify-center shrink-0">
                  <PenTool className="w-3.5 h-3.5" />
                </div>
                <div className="min-w-0">
                  <p className="text-[11px] font-bold uppercase tracking-wider text-[#FF8738] leading-tight">
                    Design Craft
                  </p>
                  <p className="text-xs font-semibold text-[#1D2945] truncate mt-0.5">
                    Wireframes &amp; Component Systems
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      }
    />
  );
};

export default DesignHero;
