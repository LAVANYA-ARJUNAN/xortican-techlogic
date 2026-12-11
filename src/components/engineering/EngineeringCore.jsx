import { Link } from 'react-router-dom';
import { ArrowRight, Code2, Cpu, Database, Server } from 'lucide-react';
import { Reveal, StaggerGroup, StaggerItem } from '../common/MotionPrimitives';

const TECHNICAL_GROUPINGS = [
  {
    code: 'ENG_01',
    title: 'Frontend & UI Engineering',
    tech: 'React · Next.js · TypeScript · Tailwind CSS',
    desc: 'Responsive, component-driven web interfaces engineered for fast loading, semantic accessibility, and consistent layouts across mobile, tablet, and desktop screens.',
    to: '/services/frontend-development',
    icon: Code2,
  },
  {
    code: 'ENG_02',
    title: 'Full-Stack Web & Custom Portals',
    tech: 'Node.js · Express · PostgreSQL · MongoDB',
    desc: 'Database-backed business portals, CRM & ERP admin panels, Healthcare and Education systems, and secure REST APIs built for daily multi-user operations.',
    to: '/services/web-development',
    icon: Server,
  },
  {
    code: 'ENG_03',
    title: 'Cross-Platform Mobile Apps',
    tech: 'React Native · Flutter · REST Sync',
    desc: 'iOS and Android customer, driver, and staff companion applications sharing unified business logic with backend web platforms.',
    to: '/services/mobile-apps',
    icon: Cpu,
  },
  {
    code: 'ENG_04',
    title: 'Cloud Deployment & Applied APIs',
    tech: 'AWS · Docker · FastAPI · GitHub Actions',
    desc: 'Containerized deployments, automated CI/CD release workflows, Python/FastAPI intelligence endpoints, and scheduled cloud database backups.',
    to: '/services/cloud-architecture',
    icon: Database,
  },
];

const EngineeringCore = () => {
  return (
    <section className="bg-[#0B0816] py-16 md:py-24 border-b border-white/10 relative overflow-hidden">
      <div className="container relative z-10">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14">
          <Reveal direction="left" className="max-w-2xl">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#16243B] text-[#22D3EE] text-xs font-bold uppercase tracking-widest mb-4">
              <span className="w-2 h-2 rounded-full bg-[#22D3EE]" />
              <span>Technical Capabilities</span>
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white tracking-tight leading-tight">
              Software &amp; Application{' '}
              <span className="heading-highlight text-[#A855F7]">Engineering</span>
            </h2>
          </Reveal>

          <Reveal direction="right" delay={0.1}>
            <p className="text-[#9CA3AF] text-base max-w-md leading-relaxed">
              Structured frontend, backend, mobile, and cloud engineering tailored for maintainable production software.
            </p>
          </Reveal>
        </div>

        {/* 2x2 Technical Grid */}
        <StaggerGroup staggerDelay={0.1} className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {TECHNICAL_GROUPINGS.map((sys) => {
            const Icon = sys.icon;
            return (
              <StaggerItem key={sys.code} direction="up" className="h-full">
                <Link
                  to={sys.to}
                  className="group bg-[#120D24] border border-white/10 rounded-2xl p-7 sm:p-8 flex flex-col justify-between shadow-xs hover:-translate-y-1.5 hover:border-[#A855F7]/50 hover:shadow-[0_14px_34px_rgba(168,85,247,0.1)] transition-all h-full"
                >
                  <div>
                    <div className="flex items-center justify-between gap-3 mb-5">
                      <div className="w-11 h-11 rounded-xl bg-[#2D1B4E] text-[#A855F7] flex items-center justify-center group-hover:bg-[#A855F7] group-hover:text-white group-hover:scale-105 transition-all">
                        <Icon className="w-5 h-5" />
                      </div>
                      <span className="px-3.5 py-1 rounded-full bg-[#16243B] text-[#22D3EE] text-xs font-bold tracking-wider">
                        {sys.code}
                      </span>
                    </div>

                    <h3 className="text-xl font-bold text-white mb-1.5 group-hover:text-[#A855F7] transition-colors">
                      {sys.title}
                    </h3>
                    <p className="text-[#A855F7] text-xs font-semibold tracking-wider mb-4">
                      {sys.tech}
                    </p>
                    <p className="text-[#9CA3AF] text-sm leading-relaxed mb-6">{sys.desc}</p>
                  </div>

                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#A855F7]">
                    <span>View Engineering Details</span>
                    <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                  </span>
                </Link>
              </StaggerItem>
            );
          })}
        </StaggerGroup>
      </div>
    </section>
  );
};

export default EngineeringCore;
