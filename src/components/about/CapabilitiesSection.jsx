import { Link } from 'react-router-dom';
import {
  Stethoscope,
  GraduationCap,
  Briefcase,
  FolderKanban,
  Navigation,
  Cpu,
} from 'lucide-react';
import { Reveal, StaggerGroup, StaggerItem } from '../common/MotionPrimitives';

const DOMAIN_SYSTEMS = [
  {
    title: 'Healthcare & Hospital Systems',
    tag: 'Clinical Ops',
    description:
      'Structured patient records, appointment scheduling, billing workflows, and departmental coordination portals tailored for clinics and hospitals.',
    link: '/solutions',
    icon: Stethoscope,
  },
  {
    title: 'Education & School Platforms',
    tag: 'EdTech Systems',
    description:
      'Academic administration, student profiles, attendance management, fee tracking, and institution-to-parent communication portals.',
    link: '/solutions',
    icon: GraduationCap,
  },
  {
    title: 'Custom CRM & ERP Suites',
    tag: 'Enterprise Ops',
    description:
      'Tailored resource planning, inventory workflows, customer relationship tracking, and operational reporting aligned to your internal processes.',
    link: '/engineering',
    icon: Briefcase,
  },
  {
    title: 'Project & Document Control',
    tag: 'Workflow Governance',
    description:
      'Role-based task coordination, versioned document libraries, approval routing, and milestone visibility for structured teams.',
    link: '/strategy',
    icon: FolderKanban,
  },
  {
    title: 'Mobility & Fleet Dispatch',
    tag: 'Real-Time Tracking',
    description:
      'Booking workflows, live GPS tracking, automated cab and fleet dispatch panels, and mobile driver companion experiences.',
    link: '/portfolio',
    icon: Navigation,
  },
  {
    title: 'AI-Enabled SaaS Platforms',
    tag: 'Applied Intelligence',
    description:
      'Multi-tenant cloud software powered by embedded machine learning, document extraction, and automated analytics pipelines.',
    link: '/ai-and-data',
    icon: Cpu,
  },
];

const CapabilitiesSection = () => {
  return (
    <section
      id="about-services"
      className="scroll-mt-20 relative py-16 md:py-24 bg-[#F7F9FC] overflow-hidden border-b border-[#E8ECF3]"
    >
      <div className="container">
        {/* Header */}
        <div className="mb-14 text-center max-w-2xl mx-auto">
          <Reveal direction="down">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#FFF3E8] text-[#F28533] text-xs font-bold uppercase tracking-widest mb-4">
              <span className="w-2 h-2 rounded-full bg-[#F28533]" />
              <span>Systems &amp; Industries</span>
            </span>
          </Reveal>
          <Reveal direction="up" delay={0.08}>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-[#202B45] tracking-tight mb-4">
              Software Systems Built for{' '}
              <span className="text-[#0894CC]">Real Operations</span>
            </h2>
          </Reveal>
          <Reveal direction="up" delay={0.14}>
            <p className="text-[#667085] text-base md:text-lg leading-relaxed">
              Over the years, Xortican Techlogic has engineered dedicated business platforms across diverse operational domains—solving everyday workflow challenges with structured software.
            </p>
          </Reveal>
        </div>

        {/* 3-Column Domain Cards */}
        <StaggerGroup staggerDelay={0.1} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8 items-stretch">
          {DOMAIN_SYSTEMS.map((domain) => {
            const IconComponent = domain.icon;
            return (
              <StaggerItem key={domain.title} direction="up" className="h-full">
                <Link
                  to={domain.link}
                  className="group bg-white border border-[#E8ECF3] rounded-2xl p-7 lg:p-6 xl:p-8 shadow-[0_6px_24px_rgba(32,43,69,0.04)] hover:-translate-y-1.5 hover:border-[#0894CC]/50 hover:shadow-[0_14px_34px_rgba(8,148,204,0.12)] transition-all duration-300 flex flex-col h-full"
                >
                  <div className="flex-1">
                    <div className="flex items-center justify-between gap-2 mb-6">
                      <div className="w-11 h-11 xl:w-12 xl:h-12 rounded-xl bg-[#E6F5FB] text-[#0894CC] flex items-center justify-center group-hover:bg-[#0894CC] group-hover:text-white group-hover:scale-105 transition-all duration-300 shrink-0">
                        <IconComponent className="w-5 h-5 xl:w-6 xl:h-6" />
                      </div>
                      <span className="px-2.5 xl:px-3 py-1 rounded-full bg-[#FFF3E8] text-[#F28533] text-[10px] xl:text-[11px] font-bold uppercase tracking-wider whitespace-nowrap">
                        {domain.tag}
                      </span>
                    </div>

                    <h3 className="text-xl font-bold text-[#202B45] leading-snug mb-3 md:min-h-[3.5rem] group-hover:text-[#0894CC] transition-colors duration-300">
                      {domain.title}
                    </h3>

                    <p className="text-[#667085] text-sm leading-relaxed mb-6">
                      {domain.description}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-[#E8ECF3] flex items-center gap-2 text-[#0894CC] text-sm font-semibold">
                    <span>View Related Work</span>
                    <span className="group-hover:translate-x-1 transition-transform">→</span>
                  </div>
                </Link>
              </StaggerItem>
            );
          })}
        </StaggerGroup>
      </div>
    </section>
  );
};

export default CapabilitiesSection;
