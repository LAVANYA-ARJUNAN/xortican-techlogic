import { useState, useMemo } from 'react';
import { openPositions } from '../../data/careersData';
import { Search, MapPin, Briefcase, Clock, ArrowRight, Filter } from 'lucide-react';
import JobDetailModal from './JobDetailModal';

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
  const [activeJobModal, setActiveJobModal] = useState(null);

  // Filter positions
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
    <section id="open-roles" className="relative py-20 md:py-28 bg-[#0a0a0a] overflow-hidden border-t border-white/5">
      {/* Glow */}
      <div className="absolute top-1/3 right-0 w-96 h-96 bg-green-500/5 blur-[130px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-8 lg:px-0 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-16 gap-8">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="h-0.5 bg-green-500 w-10" />
              <span className="text-green-400 text-xs font-bold uppercase tracking-[0.4em]">
                Active Requisitions
              </span>
            </div>
            <h2 className="text-3xl sm:text-5xl font-black text-white uppercase italic tracking-tight">
              DISCOVER YOUR NEXT <br />
              <span className="text-transparent bg-clip-text bg-linear-to-r from-white via-green-400 to-emerald-500">
                HIGH-IMPACT MISSION
              </span>
            </h2>
          </div>

          <div className="flex items-center gap-3">
            <span className="relative flex h-2.5 w-2.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-green-500" />
            </span>
            <span className="text-xs font-mono font-bold uppercase tracking-wider text-gray-300">
              {openPositions.length} Global Positions Available
            </span>
          </div>
        </div>

        {/* Filter Controls Bar */}
        <div className="flex flex-col lg:flex-row gap-6 items-stretch lg:items-center justify-between mb-12 p-4 bg-white/[0.02] border border-white/10 rounded-sm">
          
          {/* Department Pills */}
          <div className="flex items-center gap-2 overflow-x-auto pb-2 lg:pb-0 scrollbar-none">
            {departments.map((dept) => {
              const isActive = selectedCategory === dept.id;
              return (
                <button
                  key={dept.id}
                  onClick={() => setSelectedCategory(dept.id)}
                  className={`px-4 py-2 rounded-xs text-xs font-mono uppercase tracking-wider whitespace-nowrap transition-all cursor-pointer ${
                    isActive
                      ? 'bg-green-500 text-black font-black shadow-[0_0_15px_rgba(34,197,94,0.3)]'
                      : 'text-gray-400 hover:text-white hover:bg-white/5 border border-transparent'
                  }`}
                >
                  {dept.label}
                </button>
              );
            })}
          </div>

          {/* Search Box */}
          <div className="relative min-w-[280px]">
            <Search size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" />
            <input
              type="text"
              placeholder="Search by role, stack (React, Python)..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-black/60 border border-white/10 rounded-xs py-2.5 pl-11 pr-4 text-xs font-mono text-white placeholder-gray-500 focus:outline-none focus:border-green-500/60 transition-colors"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-[10px] font-mono text-gray-400 hover:text-white"
              >
                Clear
              </button>
            )}
          </div>
        </div>

        {/* Jobs Grid / List */}
        {filteredPositions.length > 0 ? (
          <div className="grid grid-cols-1 gap-4">
            {filteredPositions.map((job) => (
              <div
                key={job.id}
                className="group relative p-6 sm:p-8 bg-white/[0.02] border border-white/10 rounded-sm hover:border-green-500/50 hover:bg-white/[0.04] transition-all duration-300 flex flex-col lg:flex-row lg:items-center justify-between gap-6"
              >
                {/* Left: Role Info */}
                <div className="space-y-3 max-w-3xl">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="px-2.5 py-0.5 rounded-xs bg-green-500/10 border border-green-500/30 text-green-400 text-[10px] font-bold uppercase tracking-widest font-mono">
                      {job.department}
                    </span>
                    <span className="px-2.5 py-0.5 rounded-xs bg-white/5 border border-white/10 text-gray-400 text-[10px] font-mono uppercase tracking-wider">
                      {job.badge}
                    </span>
                  </div>

                  <h3 className="text-xl sm:text-2xl font-bold text-white group-hover:text-green-300 transition-colors">
                    {job.title}
                  </h3>

                  <p className="text-gray-400 text-xs sm:text-sm leading-relaxed font-light line-clamp-2">
                    {job.summary}
                  </p>

                  {/* Meta Chips */}
                  <div className="flex flex-wrap items-center gap-y-2 gap-x-4 pt-1 text-xs font-mono text-gray-400">
                    <span className="flex items-center gap-1.5">
                      <MapPin size={13} className="text-green-400" />
                      {job.location}
                    </span>
                    <span className="flex items-center gap-1.5">
                      <Briefcase size={13} className="text-green-400" />
                      {job.type}
                    </span>
                    <span className="flex items-center gap-1.5">
                      <Clock size={13} className="text-green-400" />
                      {job.experience}
                    </span>
                  </div>

                  {/* Tech stack badges */}
                  <div className="flex flex-wrap gap-1.5 pt-2">
                    {job.stack.slice(0, 5).map((tech) => (
                      <span
                        key={tech}
                        className="px-2 py-0.5 bg-black/40 border border-white/5 rounded-xs text-[10px] font-mono text-gray-300"
                      >
                        {tech}
                      </span>
                    ))}
                    {job.stack.length > 5 && (
                      <span className="px-2 py-0.5 bg-black/40 border border-white/5 rounded-xs text-[10px] font-mono text-gray-400">
                        +{job.stack.length - 5} more
                      </span>
                    )}
                  </div>
                </div>

                {/* Right: Actions */}
                <div className="flex flex-col sm:flex-row lg:flex-col items-stretch sm:items-center lg:items-end justify-center gap-3 shrink-0 pt-4 lg:pt-0 border-t border-white/5 lg:border-t-0">
                  <button
                    onClick={() => setActiveJobModal(job)}
                    className="cursor-pointer px-5 py-2.5 border border-white/20 text-white text-xs font-mono uppercase tracking-wider rounded-sm hover:border-green-400 hover:text-green-300 transition-all text-center"
                  >
                    View Specs
                  </button>

                  <button
                    onClick={() => handleApplyClick(job)}
                    className="cursor-pointer px-6 py-2.5 bg-green-500 text-black text-xs font-bold uppercase tracking-widest rounded-sm hover:bg-green-400 transition-all flex items-center justify-center gap-2 active:scale-95 shadow-[0_0_15px_rgba(34,197,94,0.2)]"
                  >
                    <span>Apply Now</span>
                    <ArrowRight size={14} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        ) : (
          /* Empty Search State */
          <div className="p-16 border border-white/10 bg-white/[0.01] rounded-sm text-center">
            <Filter size={32} className="mx-auto text-gray-600 mb-4" />
            <h4 className="text-lg font-bold text-white uppercase tracking-wider mb-2">
              No matching positions found
            </h4>
            <p className="text-gray-400 text-sm max-w-md mx-auto mb-6">
              We couldn't find any openings matching your filter criteria. Try adjusting your search query or department filter.
            </p>
            <button
              onClick={() => {
                setSelectedCategory('all');
                setSearchQuery('');
              }}
              className="px-6 py-2.5 bg-white/10 border border-white/20 text-white text-xs font-mono uppercase tracking-widest rounded-sm hover:bg-white/20 transition-colors"
            >
              Reset Filters
            </button>
          </div>
        )}

      </div>

      {/* Modal */}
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
