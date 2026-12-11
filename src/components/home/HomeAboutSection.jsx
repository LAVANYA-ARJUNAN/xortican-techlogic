import { Link } from 'react-router-dom';
import { Layers, Code2, ShieldCheck, Sparkles } from 'lucide-react';

const EXPERTISE_PILLARS = [
  {
    title: 'Web & Portal Engineering',
    description: 'Corporate websites, responsive portals, and custom web applications built for speed and reliability.',
    icon: Code2,
  },
  {
    title: 'User-Centered UI/UX',
    description: 'Clean interfaces, interactive prototypes, and accessible experiences tailored to end users.',
    icon: Sparkles,
  },
  {
    title: 'Scalable Architecture',
    description: 'Modular frontend and backend systems designed to evolve seamlessly as your organization grows.',
    icon: Layers,
  },
  {
    title: 'Security & Support',
    description: 'Technical SEO, performance optimization, automated backups, and dependable ongoing maintenance.',
    icon: ShieldCheck,
  },
];

const HomeAboutSection = () => {
  return (
    <section className="py-16 md:py-24 bg-[#120D24] border-b border-white/10 overflow-hidden">
      <div className="container">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-5">
            <span className="inline-block px-4 py-1.5 rounded-full bg-[#EAF0FF] text-[#5279D9] text-xs font-bold uppercase tracking-widest mb-4">
              About Xortican Techlogic
            </span>

            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white tracking-tight leading-[1.15] mb-6">
              Engineering Trustworthy{' '}
              <span className="heading-highlight text-[#5279D9]">Digital Platforms</span>
            </h2>

            <p className="text-[#9CA3AF] text-base md:text-lg leading-relaxed mb-8">
              Xortican Techlogic partners with businesses, institutes, and growing brands to deliver reliable websites, custom CRM/ERP portals, e-commerce stores, and scalable cloud software.
            </p>

            <div className="flex flex-wrap gap-4">
              <Link
                to="/about"
                className="px-7 py-3.5 bg-[#5279D9] text-white font-semibold text-sm rounded-full hover:bg-[#3F66C5] transition-colors shadow-[0_10px_25px_-5px_rgba(82,121,217,0.4)]"
              >
                About Our Company →
              </Link>
              <Link
                to="/contact"
                className="px-7 py-3.5 bg-[#120D24] text-white font-semibold text-sm border border-white/10 rounded-full hover:bg-[#EAF0FF] hover:text-[#5279D9] transition-colors"
              >
                Talk to Our Team
              </Link>
            </div>
          </div>

          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
            {EXPERTISE_PILLARS.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="group p-7 bg-[#0B0816] border border-white/10 rounded-2xl hover:bg-[#120D24] hover:border-[#5279D9]/50 hover:shadow-[0_14px_34px_rgba(82,121,217,0.1)] transition-all duration-300"
                >
                  <div className="w-11 h-11 rounded-xl bg-[#EAF0FF] text-[#5279D9] flex items-center justify-center mb-5 group-hover:bg-[#5279D9] group-hover:text-white transition-colors">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="text-lg font-bold text-white mb-2 group-hover:text-[#5279D9] transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-sm text-[#9CA3AF] leading-relaxed">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default HomeAboutSection;
