import { Link } from 'react-router-dom';
import { ArrowRight, LayoutGrid, Palette, Sparkles, Users } from 'lucide-react';
import ResponsiveImg from '../../assets/course/Responsive.jpg';
import { Reveal, StaggerGroup, StaggerItem } from '../common/MotionPrimitives';

const DESIGN_SERVICES = [
  {
    title: 'UI/UX Design',
    tag: 'Interfaces & Flows',
    desc: 'Modern, user-friendly website and application screens designed with clear visual hierarchy.',
    to: '/services/uiux-design',
    icon: Palette,
  },
  {
    title: 'Wireframing & Prototyping',
    tag: 'Early Validation',
    desc: 'Structured wireframes and clickable Figma prototypes to test user navigation before coding.',
    to: '/services/rapid-prototyping',
    icon: LayoutGrid,
  },
  {
    title: 'Product & Brand Systems',
    tag: 'Visual Consistency',
    desc: 'Reusable component libraries, color tokens, and typography kits for SaaS portals and brands.',
    to: '/services/product-design',
    icon: Sparkles,
  },
  {
    title: 'User Research & UX Audits',
    tag: 'Evidence-Led',
    desc: 'Heuristic usability reviews and task walkthroughs that identify and fix navigation friction.',
    to: '/services/user-research',
    icon: Users,
  },
];

const DesignCapabilities = () => {
  return (
    <section className="bg-[#120D24] py-16 md:py-24 border-b border-white/10 relative overflow-hidden">
      <div className="container relative z-10">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14">
          <div className="max-w-2xl">
            <Reveal direction="down" distance={16} duration={0.5}>
              <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#FFF3E8] text-[#F28533] text-xs font-bold uppercase tracking-widest mb-4">
                <span className="w-2 h-2 rounded-full bg-[#F28533]" />
                <span>Design Capabilities</span>
              </span>
            </Reveal>
            <Reveal direction="up" delay={0.08}>
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-[#202B45] tracking-tight">
                Visual Craft Across{' '}
                <span className="text-[#0894CC]">Every Screen</span>
              </h2>
            </Reveal>
          </div>

          <Reveal direction="up" delay={0.14}>
            <p className="text-[#667085] text-base max-w-md leading-relaxed">
              From early user research and Figma wireframes to full design systems and responsive visual polish.
            </p>
          </Reveal>
        </div>

        {/* Left Visual Showcase + Right 2x2 Design Offerings */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <Reveal direction="left" className="lg:col-span-5">
            <div className="group rounded-3xl bg-[#F7F9FC] border border-[#E8ECF3] p-3 sm:p-4 shadow-xs xrt-card-hover">
              <div className="overflow-hidden rounded-2xl mb-4">
                <img
                  src={ResponsiveImg}
                  alt="Responsive UI across desktop, tablet, and mobile devices"
                  className="w-full aspect-[4/3] object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <div className="px-2 pb-2">
                <p className="text-xs font-bold uppercase tracking-wider text-[#A855F7] mb-1">
                  Responsive &amp; Accessible
                </p>
                <p className="text-sm text-[#9CA3AF] leading-relaxed">
                  Every design system accounts for 360px mobile views, readable text contrast, and keyboard-friendly controls.
                </p>
              </div>
            </div>
          </Reveal>

          <StaggerGroup staggerDelay={0.1} className="lg:col-span-7 grid sm:grid-cols-2 gap-6">
            {DESIGN_SERVICES.map((item) => {
              const Icon = item.icon;
              return (
                <StaggerItem key={item.title} direction="up" className="h-full">
                  <Link
                    to={item.to}
                    className="group bg-[#F7F9FC] border border-[#E8ECF3] border-t-4 border-t-[#0894CC] rounded-2xl p-7 hover:bg-white hover:shadow-[0_14px_34px_rgba(8,148,204,0.1)] hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between h-full"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2 mb-5">
                        <span className="w-10 h-10 rounded-xl bg-[#FFF3E8] text-[#F28533] flex items-center justify-center transition-transform duration-300 group-hover:scale-110">
                          <Icon className="w-5 h-5" />
                        </span>
                        <span className="px-3 py-1 rounded-full bg-white border border-[#E8ECF3] text-[#667085] text-[10px] font-bold uppercase tracking-wider">
                          {item.tag}
                        </span>
                      </div>
                      <h3 className="text-lg font-bold text-[#202B45] leading-snug mb-2 sm:min-h-[3.25rem] group-hover:text-[#0894CC] transition-colors">
                        {item.title}
                      </h3>
                      <p className="text-sm text-[#667085] leading-relaxed mb-5">{item.desc}</p>
                    </div>

                    <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0894CC]">
                      <span>Explore Service</span>
                      <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                    </span>
                  </Link>
                </StaggerItem>
              );
            })}
          </StaggerGroup>
        </div>
      </div>
    </section>
  );
};

export default DesignCapabilities;
