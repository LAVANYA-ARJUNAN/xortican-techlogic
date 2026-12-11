import { Link } from 'react-router-dom';
import { Monitor, Server, Database, PenTool, Wrench, Cloud } from 'lucide-react';

const TECH_GROUPS = [
  {
    title: 'Frontend Technologies',
    items: ['React.js', 'Next.js', 'TypeScript', 'Tailwind CSS', 'HTML5 / CSS3'],
    icon: Monitor,
    category: 'frontend',
  },
  {
    title: 'Backend Technologies',
    items: ['Node.js', 'Express.js', 'Python', 'Django', 'Laravel'],
    icon: Server,
    category: 'backend',
  },
  {
    title: 'Database Technologies',
    items: ['PostgreSQL', 'MongoDB', 'MySQL', 'Redis', 'Firebase'],
    icon: Database,
    category: 'database',
  },
  {
    title: 'UI/UX Design Tools',
    items: ['Figma', 'Adobe XD', 'Framer', 'Storybook'],
    icon: PenTool,
    category: 'ui-ux-tools',
  },
  {
    title: 'Development Tools',
    items: ['Git', 'GitHub', 'VS Code', 'Vite', 'Postman'],
    icon: Wrench,
    category: 'dev-tools',
  },
  {
    title: 'Deployment & Hosting',
    items: ['Vercel', 'AWS', 'Docker', 'Netlify', 'Cloudflare'],
    icon: Cloud,
    category: 'deployment',
  },
];

const HomeTechSection = () => {
  return (
    <section className="py-16 md:py-24 bg-[#120D24] border-b border-white/10 overflow-hidden">
      <div className="container">
        <div className="mb-14 text-center max-w-2xl mx-auto">
          <span className="inline-block px-4 py-1.5 rounded-full bg-[#EAF0FF] text-[#5279D9] text-xs font-bold uppercase tracking-widest mb-4">
            Technology Stack
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white tracking-tight mb-4">
            Tools &amp; <span className="heading-highlight text-[#5279D9]">Technologies</span> We Use
          </h2>
          <p className="text-[#9CA3AF] text-base md:text-lg leading-relaxed">
            Proven frameworks, databases, design systems, and cloud infrastructure for modern web engineering.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {TECH_GROUPS.map((group) => {
            const Icon = group.icon;
            return (
              <Link
                key={group.title}
                to={`/technologies?category=${group.category}`}
                className="group p-7 bg-[#0B0816] border border-white/10 rounded-2xl hover:bg-[#120D24] hover:border-[#5279D9]/50 hover:shadow-[0_14px_34px_rgba(82,121,217,0.1)] transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center gap-3.5 mb-5">
                    <div className="w-11 h-11 rounded-xl bg-[#EAF0FF] text-[#5279D9] flex items-center justify-center group-hover:bg-[#5279D9] group-hover:text-white transition-colors shrink-0">
                      <Icon className="w-5 h-5" />
                    </div>
                    <h3 className="text-lg font-bold text-white group-hover:text-[#5279D9] transition-colors">
                      {group.title}
                    </h3>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {group.items.map((tech) => (
                      <span
                        key={tech}
                        className="text-xs font-medium px-3 py-1 rounded-full bg-[#120D24] border border-white/10 text-[#9CA3AF]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </Link>
            );
          })}
        </div>

        <div className="mt-12 flex justify-center">
          <Link
            to="/technologies"
            className="px-8 py-3.5 bg-[#120D24] text-white font-semibold text-sm border border-white/10 rounded-full hover:bg-[#EAF0FF] hover:text-[#5279D9] transition-colors inline-flex items-center gap-2 shadow-xs"
          >
            <span>Explore Full Tech Stack</span>
            <span>→</span>
          </Link>
        </div>
      </div>
    </section>
  );
};

export default HomeTechSection;
