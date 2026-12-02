import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { openPositions } from '../../data/careersData';
import { Search, MapPin, Briefcase, Clock, Filter } from 'lucide-react';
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
  const [expandedStacks, setExpandedStacks] = useState({});

  const toggleStack = (jobId) => {
    setExpandedStacks((prev) => ({ ...prev, [jobId]: !prev[jobId] }));
  };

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
    <section id="open-roles" className="md:py-24 py-16 bg-[#050505] w-full overflow-hidden border-t border-white/5">
      <div className="max-w-7xl mx-auto px-6 md:px-8 lg:px-0">
        
        {/* Header - Matching Home Page */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-16 gap-8">
          <div>
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="flex items-center gap-3 mb-4"
            >
              <div className="h-px w-8 bg-green-500/50" />
              <span className="text-green-500 text-xs font-bold uppercase tracking-[0.4em]">
                Open Positions
              </span>
            </motion.div>
            <motion.h1
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="font-black text-white uppercase tracking-tight text-4xl md:text-5xl"
            >
              Join Our <span className="text-transparent bg-clip-text bg-linear-to-r from-green-400 to-emerald-600">Squad</span>
            </motion.h1>
          </div>

          <div className="flex items-center gap-3">
            <span className="relative flex h-2.5 w-2.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-green-500" />
            </span>
            <span className="text-xs font-bold uppercase tracking-widest text-gray-400">
              {openPositions.length} Open Roles Available
            </span>
          </div>
        </div>

        {/* Filter Controls Bar */}
        <div className="flex flex-col lg:flex-row gap-4 items-stretch lg:items-center justify-between mb-12 p-4 bg-[#0C0C0C] border border-white/10 rounded-sm">
          
          {/* Department Pills */}
          <div className="flex items-center gap-2 overflow-x-auto pb-2 lg:pb-0">
            {departments.map((dept) => {
              const isActive = selectedCategory === dept.id;
              return (
                <button
                  key={dept.id}
                  onClick={() => setSelectedCategory(dept.id)}
                  className={`px-4 py-2 rounded-sm text-xs font-bold uppercase tracking-wider whitespace-nowrap transition-all cursor-pointer ${
                    isActive
                      ? 'bg-green-500 text-black shadow-[0_0_15px_rgba(34,197,94,0.3)]'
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
              placeholder="Search role or skill (e.g. React)..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-[#050505] border border-white/10 rounded-sm py-2.5 pl-11 pr-4 text-xs text-white placeholder-gray-500 focus:outline-none focus:border-green-500/60 transition-colors"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-[10px] font-bold uppercase text-gray-400 hover:text-white cursor-pointer"
              >
                Clear
              </button>
            )}
          </div>
        </div>

        {/* Jobs Grid */}
        {filteredPositions.length > 0 ? (
          <div className="grid grid-cols-1 gap-6">
            <AnimatePresence mode="popLayout">
              {filteredPositions.map((job, index) => {
                const isStackExpanded = !!expandedStacks[job.id];
                const visibleStack = isStackExpanded ? job.stack : job.stack.slice(0, 5);
                return (
                <motion.div
                  key={job.id}
                  layout
                  initial={{ opacity: 0, scale: 0.96, y: 20 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.4, delay: index * 0.05 }}
                  className="group relative p-6 sm:p-8 bg-[#0C0C0C] border border-white/10 rounded-sm hover:border-green-500/50 hover:-translate-y-1.5 hover:shadow-[0_20px_40px_-15px_rgba(34,197,94,0.25)] transition-all duration-500 flex flex-col lg:flex-row lg:items-center justify-between gap-6"
                >
                  {/* Left: Role Info */}
                  <div className="space-y-3 max-w-3xl">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="inline-block px-3 py-1 rounded-full border border-green-500/30 bg-black/50 backdrop-blur-md text-green-400 text-[10px] font-bold uppercase tracking-widest">
                        {job.department}
                      </span>
                      <span className="inline-block px-3 py-1 rounded-full border border-white/10 text-gray-400 text-[10px] font-bold uppercase tracking-widest">
                        {job.badge}
                      </span>
                    </div>

                    <h3 className="text-2xl font-black text-white group-hover:text-green-400 transition-colors duration-300">
                      {job.title}
                    </h3>

                    <p className="text-gray-400 text-sm leading-relaxed line-clamp-2">
                      {job.summary}
                    </p>

                    {/* Meta Chips */}
                    <div className="flex flex-wrap items-center gap-y-2 gap-x-5 pt-1 text-xs text-gray-400">
                      <span className="flex items-center gap-1.5">
                        <MapPin size={14} className="text-green-400" />
                        {job.location}
                      </span>
                      <span className="flex items-center gap-1.5">
                        <Briefcase size={14} className="text-green-400" />
                        {job.type}
                      </span>
                      <span className="flex items-center gap-1.5">
                        <Clock size={14} className="text-green-400" />
                        {job.experience}
                      </span>
                    </div>

                    {/* Tech stack pills matching ProcessSection */}
                    <ul className="flex flex-wrap gap-2 pt-2">
                      {visibleStack.map((tech) => (
                        <li
                          key={tech}
                          className="text-[10px] uppercase tracking-widest border border-white/10 px-3 py-1 rounded-full text-gray-400"
                        >
                          {tech}
                        </li>
                      ))}
                      {job.stack.length > 5 && (
                        <li>
                          <button
                            type="button"
                            onClick={() => toggleStack(job.id)}
                            className="cursor-pointer text-[10px] font-bold uppercase tracking-widest border border-green-500/30 bg-green-500/5 px-3 py-1 rounded-full text-green-400 hover:bg-green-500/15 hover:border-green-400 transition-colors"
                          >
                            {isStackExpanded ? 'Show less' : `+${job.stack.length - 5} more`}
                          </button>
                        </li>
                      )}
                    </ul>
                  </div>

                  {/* Right: Actions matching Home buttons */}
                  <div className="flex flex-col sm:flex-row lg:flex-col items-stretch sm:items-center lg:items-end justify-center gap-3 shrink-0 pt-4 lg:pt-0 border-t border-white/5 lg:border-t-0">
                    <button
                      onClick={() => setActiveJobModal(job)}
                      className="cursor-pointer px-6 py-3 bg-transparent text-white font-bold text-xs uppercase tracking-wider border border-white/20 rounded-sm hover:border-green-500 hover:text-green-400 transition-all duration-300 text-center"
                    >
                      View Details
                    </button>

                    <button
                      onClick={() => handleApplyClick(job)}
                      className="cursor-pointer px-6 py-3 bg-green-500 text-black font-bold text-xs uppercase tracking-wider rounded-sm hover:bg-green-400 transition-all hover:scale-105 flex items-center justify-center gap-2"
                    >
                      <span>Apply Now</span>
                      <span>→</span>
                    </button>
                  </div>
                </motion.div>
                );
              })}
            </AnimatePresence>
          </div>
        ) : (
          <div className="p-16 border border-white/10 bg-[#0C0C0C] rounded-sm text-center">
            <Filter size={32} className="mx-auto text-gray-600 mb-4" />
            <h4 className="text-xl font-black text-white uppercase tracking-tight mb-2">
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
              className="px-8 py-3 bg-transparent text-white font-bold text-xs uppercase tracking-wider border border-white/20 rounded-sm hover:border-green-500 hover:text-green-400 transition-all duration-300 cursor-pointer"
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
