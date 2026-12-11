import { Link } from 'react-router-dom';
import {
  Stethoscope,
  GraduationCap,
  Briefcase,
  FolderKanban,
  Navigation,
  Cpu,
} from 'lucide-react';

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
      className="scroll-mt-20 relative py-16 md:py-24 bg-[#0B0816] overflow-hidden border-b border-white/10"
    >
      <div className="container">
        {/* Header */}
        <div className="mb-14 text-center max-w-2xl mx-auto">
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#16243B] text-[#22D3EE] text-xs font-bold uppercase tracking-widest mb-4">
            <span className="w-2 h-2 rounded-full bg-[#22D3EE]" />
            <span>Systems &amp; Industries</span>
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white tracking-tight mb-4">
            Software Systems Built for{' '}
            <span className="heading-highlight text-[#A855F7]">Real Operations</span>
          </h2>
          <p className="text-[#9CA3AF] text-base md:text-lg leading-relaxed">
            Over the years, Xortican Techlogic has engineered dedicated business platforms across diverse operational domains—solving everyday workflow challenges with structured software.
          </p>
        </div>

        {/* 3-Column Domain Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {DOMAIN_SYSTEMS.map((domain) => {
            const IconComponent = domain.icon;
            return (
              <Link
                key={domain.title}
                to={domain.link}
                className="group bg-[#120D24] border border-white/10 rounded-2xl p-8 shadow-[0_6px_24px_rgba(0,0,0,0.04)] hover:border-[#A855F7]/50 hover:shadow-[0_14px_34px_rgba(168,85,247,0.12)] transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-3 mb-6">
                    <div className="w-12 h-12 rounded-xl bg-[#2D1B4E] text-[#A855F7] flex items-center justify-center group-hover:bg-[#A855F7] group-hover:text-white transition-colors duration-300 shrink-0">
                      <IconComponent className="w-6 h-6" />
                    </div>
                    <span className="px-3 py-1 rounded-full bg-[#16243B] text-[#22D3EE] text-[11px] font-bold uppercase tracking-wider">
                      {domain.tag}
                    </span>
                  </div>

                  <h3 className="text-xl font-bold text-white mb-3 group-hover:text-[#A855F7] transition-colors duration-300">
                    {domain.title}
                  </h3>

                  <p className="text-[#9CA3AF] text-sm leading-relaxed mb-6">
                    {domain.description}
                  </p>
                </div>

                <div className="pt-4 border-t border-white/10 flex items-center gap-2 text-[#A855F7] text-sm font-semibold">
                  <span>View Related Work</span>
                  <span className="group-hover:translate-x-1 transition-transform">→</span>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default CapabilitiesSection;
