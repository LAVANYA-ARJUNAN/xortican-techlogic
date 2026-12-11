import { Link } from 'react-router-dom';
import { CheckCircle2, ShieldCheck, MonitorCheck, Bug } from 'lucide-react';
import { Reveal, StaggerGroup, StaggerItem } from '../common/MotionPrimitives';

const QA_PRACTICES = [
  {
    title: 'Cross-Viewport Verification',
    desc: 'Every page and portal screen is checked across mobile (360px), tablet (768px), laptop (1024px), and desktop (1440px) breakpoints.',
    icon: MonitorCheck,
  },
  {
    title: 'API & Input Validation',
    desc: 'Strict schema checks, form validation, clean HTTP error handling, and role-based permission guards protect data integrity.',
    icon: ShieldCheck,
  },
  {
    title: 'Automated & Regression Checks',
    desc: 'Using Playwright, Jest, and ESLint alongside manual QA walkthroughs catches regressions early before production builds ship.',
    icon: Bug,
  },
];

const EngineeringQuality = () => {
  return (
    <section className="py-16 md:py-24 bg-[#0B0816] border-b border-white/10">
      <div className="container grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
        <Reveal direction="left" className="lg:col-span-5">
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#FFF3E8] text-[#F28533] text-xs font-bold uppercase tracking-widest mb-4">
            <span className="w-2 h-2 rounded-full bg-[#F28533]" />
            <span>Quality &amp; Testing</span>
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight leading-tight mb-5">
            Built With <span className="heading-highlight text-[#A855F7]">QA Discipline</span>
          </h2>
          <p className="text-[#9CA3AF] text-base leading-relaxed mb-6">
            Clean code means very little if forms break on mobile or edge-case states go untested. Quality checks are integrated throughout development—not left as an afterthought.
          </p>
          <ul className="space-y-3 mb-7 text-sm text-white">
            <li className="flex items-center gap-2.5">
              <CheckCircle2 className="w-4 h-4 text-[#A855F7] shrink-0" />
              <span>ESLint &amp; Vite build verification on every update</span>
            </li>
            <li className="flex items-center gap-2.5">
              <CheckCircle2 className="w-4 h-4 text-[#A855F7] shrink-0" />
              <span>Responsive layout &amp; interactive state testing</span>
            </li>
            <li className="flex items-center gap-2.5">
              <CheckCircle2 className="w-4 h-4 text-[#A855F7] shrink-0" />
              <span>Dedicated Quality Assurance service support</span>
            </li>
          </ul>
          <Link
            to="/services/quality-assurance"
            className="inline-flex items-center gap-2 px-6 py-3 bg-[#120D24] border border-white/10 text-white hover:border-[#A855F7] hover:text-[#A855F7] rounded-full text-xs font-semibold transition-colors"
          >
            Explore Quality Assurance →
          </Link>
        </Reveal>

        <StaggerGroup staggerDelay={0.1} className="lg:col-span-7 space-y-4">
          {QA_PRACTICES.map((item) => {
            const Icon = item.icon;
            return (
              <StaggerItem key={item.title} direction="right">
                <div className="p-6 sm:p-7 bg-white border border-[#E8ECF3] rounded-2xl shadow-xs hover:border-[#0894CC]/40 hover:shadow-md transition-all flex items-start gap-5">
                  <div className="w-11 h-11 rounded-xl bg-[#E6F5FB] text-[#0894CC] flex items-center justify-center shrink-0">
                    <Icon className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-[#202B45] mb-1.5">{item.title}</h3>
                    <p className="text-sm text-[#667085] leading-relaxed">{item.desc}</p>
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

export default EngineeringQuality;
