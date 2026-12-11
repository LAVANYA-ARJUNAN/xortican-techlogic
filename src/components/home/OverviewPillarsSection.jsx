import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { StaggerGroup, StaggerItem } from '../common/MotionPrimitives';

const PILLARS = [
  {
    code: '01',
    title: 'Our Services',
    description:
      'Full-cycle web engineering, UI/UX design systems, cloud infrastructure, and applied AI delivery.',
    to: '/services',
    cta: 'View Services',
  },
  {
    code: '02',
    title: 'About Xortican',
    description:
      'A senior software engineering studio focused on durable digital architectures and measurable ROI.',
    to: '/about',
    cta: 'Our Story',
  },
  {
    code: '03',
    title: 'Our Advantage',
    description:
      'Structured delivery sprints, transparent code ownership, and reliable performance at enterprise scale.',
    to: '/solutions',
    cta: 'Explore Solutions',
  },
  {
    code: '04',
    title: 'Get Started',
    description:
      'Have a digital product roadmap or modernization scope? Connect directly with our engineering leads.',
    to: '/contact',
    cta: 'Start a Project',
  },
];

const OverviewPillarsSection = () => {
  return (
    <section
      aria-label="Xortican overview pillars"
      className="bg-white border-b border-[#E8ECF3] py-10 md:py-12"
    >
      <div className="container">
        <StaggerGroup
          staggerDelay={0.09}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 lg:divide-x divide-[#E8ECF3]"
        >
          {PILLARS.map((item, idx) => (
            <StaggerItem
              key={item.title}
              direction="up"
              className={`py-6 sm:py-5 ${
                idx === 0
                  ? 'lg:pr-7'
                  : idx === PILLARS.length - 1
                    ? 'lg:pl-7'
                    : 'lg:px-7'
              } ${idx % 2 === 0 ? 'sm:pr-6 lg:pr-7' : 'sm:pl-6 lg:pl-7'}`}
            >
              <div className="flex flex-col justify-between h-full">
                <div>
                  <span className="inline-block text-[11px] font-semibold uppercase tracking-[0.2em] text-[#0894CC] mb-2">
                    {item.code}
                  </span>
                  <h3 className="font-heading text-[clamp(1.25rem,1.1rem+0.4vw,1.5rem)] font-semibold text-[#1D2945] tracking-[-0.015em] leading-snug mb-2">
                    {item.title}
                  </h3>
                  <p className="text-sm text-[#667085] leading-relaxed font-normal mb-4">
                    {item.description}
                  </p>
                </div>

                <Link
                  to={item.to}
                  className="group inline-flex items-center gap-1.5 text-xs font-semibold text-[#0894CC] hover:text-[#0679A8] transition-colors"
                >
                  <span>{item.cta}</span>
                  <ArrowRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
                </Link>
              </div>
            </StaggerItem>
          ))}
        </StaggerGroup>
      </div>
    </section>
  );
};

export default OverviewPillarsSection;
