import { useState } from 'react';
import { Link } from 'react-router-dom';
import { techCategoriesById } from '../../data/technologiesData';

const DEVICON_BASE = 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons';

const TECH_LOGOS = {
  // Frontend
  HTML5: `${DEVICON_BASE}/html5/html5-original.svg`,
  CSS3: `${DEVICON_BASE}/css3/css3-original.svg`,
  JavaScript: `${DEVICON_BASE}/javascript/javascript-original.svg`,
  'React.js': `${DEVICON_BASE}/react/react-original.svg`,
  Angular: `${DEVICON_BASE}/angularjs/angularjs-original.svg`,
  'Vue.js': `${DEVICON_BASE}/vuejs/vuejs-original.svg`,
  'Next.js': `${DEVICON_BASE}/nextjs/nextjs-original.svg`,
  TypeScript: `${DEVICON_BASE}/typescript/typescript-original.svg`,
  Bootstrap: `${DEVICON_BASE}/bootstrap/bootstrap-original.svg`,
  'Tailwind CSS': `${DEVICON_BASE}/tailwindcss/tailwindcss-original.svg`,

  // Backend
  'Node.js': `${DEVICON_BASE}/nodejs/nodejs-original.svg`,
  '.NET': `${DEVICON_BASE}/dot-net/dot-net-original.svg`,
  Django: `${DEVICON_BASE}/django/django-plain.svg`,
  Laravel: `${DEVICON_BASE}/laravel/laravel-original.svg`,
  'Express.js': `${DEVICON_BASE}/express/express-original.svg`,
  'Spring Boot': `${DEVICON_BASE}/spring/spring-original.svg`,
  Flask: `${DEVICON_BASE}/flask/flask-original.svg`,
  FastAPI: `${DEVICON_BASE}/fastapi/fastapi-original.svg`,
  'ASP.NET Core': `${DEVICON_BASE}/dotnetcore/dotnetcore-original.svg`,

  // Programming Languages
  Java: `${DEVICON_BASE}/java/java-original.svg`,
  C: `${DEVICON_BASE}/c/c-original.svg`,
  'C++': `${DEVICON_BASE}/cplusplus/cplusplus-original.svg`,
  'C#': `${DEVICON_BASE}/csharp/csharp-original.svg`,
  Python: `${DEVICON_BASE}/python/python-original.svg`,
  PHP: `${DEVICON_BASE}/php/php-original.svg`,
  Ruby: `${DEVICON_BASE}/ruby/ruby-original.svg`,
  Kotlin: `${DEVICON_BASE}/kotlin/kotlin-original.svg`,
  Swift: `${DEVICON_BASE}/swift/swift-original.svg`,
  Go: `${DEVICON_BASE}/go/go-original.svg`,
  Rust: `${DEVICON_BASE}/rust/rust-original.svg`,

  // Databases
  MySQL: `${DEVICON_BASE}/mysql/mysql-original.svg`,
  PostgreSQL: `${DEVICON_BASE}/postgresql/postgresql-original.svg`,
  MongoDB: `${DEVICON_BASE}/mongodb/mongodb-original.svg`,
  'Microsoft SQL Server': `${DEVICON_BASE}/microsoftsqlserver/microsoftsqlserver-plain.svg`,
  'Oracle Database': `${DEVICON_BASE}/oracle/oracle-original.svg`,
  Redis: `${DEVICON_BASE}/redis/redis-original.svg`,
  Firebase: `${DEVICON_BASE}/firebase/firebase-plain.svg`,
  SQLite: `${DEVICON_BASE}/sqlite/sqlite-original.svg`,

  // Frameworks & Tools
  jQuery: `${DEVICON_BASE}/jquery/jquery-original.svg`,
  Redux: `${DEVICON_BASE}/redux/redux-original.svg`,
  'Material UI': `${DEVICON_BASE}/materialui/materialui-original.svg`,
  Flutter: `${DEVICON_BASE}/flutter/flutter-original.svg`,
  'React Native': `${DEVICON_BASE}/react/react-original.svg`,
  Git: `${DEVICON_BASE}/git/git-original.svg`,
  GitHub: `${DEVICON_BASE}/github/github-original.svg`,
  GitLab: `${DEVICON_BASE}/gitlab/gitlab-original.svg`,
  Bitbucket: `${DEVICON_BASE}/bitbucket/bitbucket-original.svg`,
  Jenkins: `${DEVICON_BASE}/jenkins/jenkins-original.svg`,
  'GitHub Actions': `${DEVICON_BASE}/githubactions/githubactions-original.svg`,
};

const TECH_GROUPS = [
  {
    id: 'frontend',
    title: 'Frontend',
    techs: techCategoriesById.frontend.techs,
  },
  {
    id: 'backend',
    title: 'Backend',
    techs: techCategoriesById.backend.techs,
  },
  {
    id: 'programming',
    title: 'Programming Languages',
    techs: techCategoriesById.programming.techs,
  },
  {
    id: 'databases',
    title: 'Databases',
    techs: techCategoriesById.database.techs,
  },
  {
    id: 'frameworks-tools',
    title: 'Frameworks & Tools',
    techs: [
      ...techCategoriesById.frameworks.techs,
      ...techCategoriesById.devops.techs,
    ],
  },
];

const TechLogoItem = ({ name }) => {
  const [imgError, setImgError] = useState(false);
  const logoSrc = TECH_LOGOS[name];

  return (
    <div className="group flex items-center gap-3 px-3.5 py-3 rounded-xl bg-[#120D24] border border-[#E6EAF2] hover:border-[#4263EB]/40 hover:bg-[#F5F7FC]/60 hover:-translate-y-0.5 hover:shadow-[0_6px_18px_-6px_rgba(66,99,235,0.14)] transition-all duration-200">
      <div className="w-8 h-8 rounded-lg bg-[#F5F7FC] border border-[#E6EAF2] flex items-center justify-center shrink-0 p-1.5">
        {logoSrc && !imgError ? (
          <img
            src={logoSrc}
            alt={`${name} logo`}
            className="w-full h-full object-contain"
            loading="lazy"
            onError={() => setImgError(true)}
          />
        ) : (
          <span className="text-[11px] font-bold text-[#4263EB]">
            {name.slice(0, 2).toUpperCase()}
          </span>
        )}
      </div>
      <span className="text-xs sm:text-[13px] font-medium text-[#172033] group-hover:text-[#4263EB] transition-colors truncate">
        {name}
      </span>
    </div>
  );
};

const TechnologiesSection = () => {
  const [activeGroup, setActiveGroup] = useState('all');

  const visibleGroups =
    activeGroup === 'all'
      ? TECH_GROUPS
      : TECH_GROUPS.filter((group) => group.id === activeGroup);

  return (
    <section className="py-20 md:py-24 lg:py-28 bg-[#120D24] border-b border-[#E6EAF2]">
      <div className="container">
        {/* Section Header */}
        <div className="max-w-2xl mx-auto text-center mb-10 md:mb-12">
          <span className="inline-flex items-center px-3.5 py-1.5 rounded-full bg-[#F5F7FC] border border-[#E6EAF2] text-[#4263EB] text-[11px] font-bold uppercase tracking-[0.18em] mb-4">
            Technology Stack
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-[42px] font-bold text-[#172033] tracking-tight leading-[1.18] mb-4">
            Built With the Right Technologies
          </h2>
          <p className="text-[#687386] text-base md:text-lg leading-relaxed">
            We use modern technologies and powerful frameworks to build scalable, reliable and high-performing digital solutions.
          </p>
        </div>

        {/* Category Filter Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-12">
          <button
            type="button"
            onClick={() => setActiveGroup('all')}
            className={`px-4 py-2 rounded-full text-xs sm:text-sm font-medium border transition-all duration-200 cursor-pointer ${
              activeGroup === 'all'
                ? 'bg-[#4263EB] text-white border-[#4263EB]'
                : 'bg-[#120D24] text-[#687386] border-[#E6EAF2] hover:border-[#4263EB]/40 hover:text-[#172033]'
            }`}
          >
            All
          </button>
          {TECH_GROUPS.map((group) => (
            <button
              key={group.id}
              type="button"
              onClick={() => setActiveGroup(group.id)}
              className={`px-4 py-2 rounded-full text-xs sm:text-sm font-medium border transition-all duration-200 cursor-pointer ${
                activeGroup === group.id
                  ? 'bg-[#4263EB] text-white border-[#4263EB]'
                  : 'bg-[#120D24] text-[#687386] border-[#E6EAF2] hover:border-[#4263EB]/40 hover:text-[#172033]'
              }`}
            >
              {group.title}
            </button>
          ))}
        </div>

        {/* Grouped Technology Logo Grid */}
        <div className="space-y-10">
          {visibleGroups.map((group) => (
            <div
              key={group.id}
              className="rounded-2xl border border-[#E6EAF2] bg-[#120D24] p-5 sm:p-6 md:p-7"
            >
              <div className="flex items-center justify-between gap-4 pb-4 mb-5 border-b border-[#E6EAF2]">
                <h3 className="text-base sm:text-lg font-bold text-[#172033]">
                  {group.title}
                </h3>
                <span className="text-xs font-medium text-[#687386]">
                  {group.techs.length} technologies
                </span>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3">
                {group.techs.map((techName) => (
                  <TechLogoItem key={techName} name={techName} />
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Explore All Technologies Button */}
        <div className="mt-12 flex justify-center">
          <Link
            to="/technologies"
            className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#4263EB] text-white font-semibold text-sm hover:bg-[#3451C6] transition-all duration-200 shadow-[0_10px_25px_-6px_rgba(66,99,235,0.4)]"
          >
            <span>Explore All Technologies →</span>
          </Link>
        </div>
      </div>
    </section>
  );
};

export default TechnologiesSection;
