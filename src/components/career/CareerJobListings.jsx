import { useState, useMemo } from 'react';
import { openPositions } from '../../data/careersData';
import { Search, MapPin, Clock, Filter } from 'lucide-react';
import JobDetailModal from './JobDetailModal';
import { Reveal, StaggerGroup, StaggerItem } from '../common/MotionPrimitives';

const departments = [
  { id: 'all', label: 'All Roles' },
  { id: 'engineering', label: 'Engineering' },
  { id: 'ai-data', label: 'AI & Data' },
  { id: 'design', label: 'Design' },
  { id: 'cloud', label: 'DevOps & Cloud' },
  { id: 'strategy', label: 'Strategy' },
];

const CareerJobListings = ({ onSelectJobToApply }) => {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [hasFiltered, setHasFiltered] = useState(false);
  const [activeJobModal, setActiveJobModal] = useState(null);

  const filteredPositions = useMemo(() => {
    return openPositions.filter((job) => {
      const matchesCategory = selectedCategory === 'all' || job.category === selectedCategory;
      const matchesSearch =
        job.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        job.department.toLowerCase().includes(searchQuery.toLowerCase()) ||
        job.summary.toLowerCase().includes(searchQuery.toLowerCase()) ||
        job.stack.some((tech) => tech.toLowerCase().includes(searchQuery.toLowerCase()));
      return matchesCategory && matchesSearch;
    });
  }, [selectedCategory, searchQuery]);

  const handleApplyClick = (job) => {
    setActiveJobModal(null);
    onSelectJobToApply(job);
  };

  return (
    <section id="open-roles" className="scroll-mt-20 py-16 md:py-24 bg-[#0B0816] w-full overflow-hidden border-b border-white/10">
      <div className="container">
        
        <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-12 gap-6">
          <Reveal direction="left">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#FFF3E8] text-[#F28533] text-xs font-bold uppercase tracking-widest mb-4">
              <span className="w-2 h-2 rounded-full bg-[#F28533]" />
              <span>Open Positions</span>
            </span>
            <h2 className="font-bold text-white tracking-tight text-3xl sm:text-4xl md:text-5xl">
              Current <span className="heading-highlight text-[#A855F7]">Opportunities</span>
            </h2>
          </Reveal>

          <Reveal direction="right" delay={0.1} className="flex items-center gap-2.5 bg-white border border-[#E8ECF3] px-4 py-2 rounded-full w-fit">
            <span className="w-2 h-2 rounded-full bg-[#F28533]" />
            <span className="text-xs font-semibold text-[#202B45]">
              {openPositions.length} Open Roles Available
            </span>
          </Reveal>
        </div>

        {/* Filter Controls Bar */}
        <Reveal direction="up" delay={0.12} className="flex flex-col lg:flex-row gap-4 items-stretch lg:items-center justify-between mb-12 p-3 bg-white border border-[#E8ECF3] rounded-2xl shadow-xs">
          <div className="grid grid-cols-2 sm:flex sm:flex-wrap items-center gap-2">
            {departments.map((dept) => {
              const isActive = selectedCategory === dept.id;
              return (
                <button
                  key={dept.id}
                  type="button"
                  onClick={() => {
                    setHasFiltered(true);
                    setSelectedCategory(dept.id);
                  }}
                  className={`px-3 sm:px-4 py-2 rounded-full text-xs font-semibold whitespace-nowrap text-center transition-colors cursor-pointer ${
                    isActive
                      ? 'bg-[#0894CC] text-white'
                      : 'bg-[#F7F9FC] sm:bg-transparent text-[#667085] hover:text-[#0894CC] hover:bg-[#E6F5FB]'
                  }`}
                >
                  {dept.label}
                </button>
              );
            })}
          </div>

          <div className="relative w-full lg:w-72">
            <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#9CA3AF]" />
            <input
              type="text"
              placeholder="Search role or skill (e.g. React)..."
              value={searchQuery}
              onChange={(e) => {
                setHasFiltered(true);
                setSearchQuery(e.target.value);
              }}
              className="w-full bg-[#F7F9FC] border border-[#E8ECF3] rounded-full py-2.5 pl-10 pr-14 text-xs text-[#202B45] placeholder:text-[#667085] focus:outline-none focus:border-[#0894CC] transition-colors"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                className="absolute right-3.5 top-1/2 -translate-y-1/2 text-[11px] font-semibold text-[#A855F7] hover:text-[#9333EA] cursor-pointer"
              >
                Clear
              </button>
            )}
          </div>
        </Reveal>

        {/* 3 Card Containers Per Row */}
        {filteredPositions.length > 0 ? (
          <StaggerGroup
            key={`${selectedCategory}-${searchQuery}`}
            trigger={hasFiltered ? 'mount' : 'view'}
            staggerDelay={0.08}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 items-stretch"
          >
            {filteredPositions.map((job) => (
              <StaggerItem key={job.id} direction="up" className="h-full">
                <div className="group p-6 sm:p-8 lg:p-6 xl:p-8 bg-white border border-[#E8ECF3] rounded-2xl shadow-[0_6px_24px_rgba(32,43,69,0.04)] hover:-translate-y-1.5 hover:border-[#0894CC]/50 hover:shadow-[0_14px_34px_rgba(8,148,204,0.1)] transition-all duration-300 flex flex-col justify-between h-full">
                <div className="flex flex-col flex-1">
                  <div className="mb-4">
                    <span className="inline-block px-3.5 py-1 rounded-full bg-[#16243B] text-[#22D3EE] text-[11px] font-semibold uppercase tracking-wider">
                      {job.department}
                    </span>
                  </div>

                  <h3 className="text-xl font-bold text-[#202B45] leading-snug group-hover:text-[#0894CC] transition-colors mb-3 md:min-h-[3.5rem]">
                    {job.title}
                  </h3>

                  <p className="text-[#9CA3AF] text-sm leading-relaxed line-clamp-2 min-h-[2.75rem] mb-4">
                    {job.summary}
                  </p>

                  {job.stack && job.stack.length > 0 && (
                    <div className="mb-5">
                      <p className="text-[10px] font-bold uppercase tracking-wider text-white mb-2">
                        Required Skills
                      </p>
                      <div className="flex flex-wrap items-start content-start gap-1.5 md:min-h-[5.5rem] xl:min-h-[3.75rem]">
                        {job.stack.slice(0, 4).map((skill) => (
                          <span
                            key={skill}
                            className="text-[11px] font-medium px-2.5 py-0.5 rounded-full bg-[#0B0816] border border-white/10 text-[#9CA3AF]"
                          >
                            {skill}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}

                  <div className="flex flex-wrap items-start content-start gap-y-2 gap-x-4 text-xs text-[#667085] mt-auto md:min-h-[2.75rem] xl:min-h-[1.25rem]">
                    <span className="flex items-center gap-1.5">
                      <MapPin size={14} className="text-[#A855F7] shrink-0" />
                      {job.location}
                    </span>
                    <span className="flex items-center gap-1.5">
                      <Clock size={14} className="text-[#A855F7] shrink-0" />
                      {job.experience}
                    </span>
                  </div>
                </div>

                <div className="mt-6 pt-5 border-t border-[#E8ECF3] grid grid-cols-1 sm:grid-cols-2 gap-2.5 xl:gap-3 shrink-0">
                  <button
                    type="button"
                    onClick={() => setActiveJobModal(job)}
                    className="cursor-pointer px-4 lg:px-3 xl:px-4 py-2.5 bg-white text-[#202B45] font-semibold text-xs border border-[#E8ECF3] rounded-full hover:bg-[#E6F5FB] hover:text-[#0894CC] hover:border-[#0894CC]/30 transition-colors text-center whitespace-nowrap"
                  >
                    View Details
                  </button>

                  <button
                    type="button"
                    onClick={() => handleApplyClick(job)}
                    className="cursor-pointer px-4 lg:px-3 xl:px-4 py-2.5 bg-[#0894CC] text-white font-semibold text-xs rounded-full hover:bg-[#0679A8] transition-colors flex items-center justify-center gap-1.5 whitespace-nowrap"
                  >
                    <span>Apply Now</span>
                    <span>→</span>
                  </button>
                </div>
              </div>
              </StaggerItem>
            ))}
          </StaggerGroup>
        ) : (
          <div className="p-16 border border-white/10 bg-[#120D24] rounded-2xl text-center">
            <Filter size={32} className="mx-auto text-[#A855F7] mb-4" />
            <h4 className="text-xl font-bold text-white mb-2">
              No matching positions found
            </h4>
            <p className="text-[#9CA3AF] text-sm max-w-md mx-auto mb-6">
              We couldn&apos;t find any openings matching your filter criteria. Try adjusting your search query or department filter.
            </p>
            <button
              type="button"
              onClick={() => {
                setSelectedCategory('all');
                setSearchQuery('');
              }}
              className="px-7 py-2.5 bg-[#120D24] text-white font-semibold text-xs border border-white/10 rounded-full hover:bg-[#2D1B4E] hover:text-[#A855F7] transition-colors cursor-pointer"
            >
              Reset Filters
            </button>
          </div>
        )}
      </div>

      <JobDetailModal
        job={activeJobModal}
        isOpen={!!activeJobModal}
        onClose={() => setActiveJobModal(null)}
        onApply={handleApplyClick}
      />
    </section>
  );
};

export default CareerJobListings;
