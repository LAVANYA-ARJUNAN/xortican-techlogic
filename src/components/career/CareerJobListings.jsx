import { useState, useMemo } from 'react';
import { openPositions } from '../../data/careersData';
import { Search, MapPin, Clock, Filter } from 'lucide-react';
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
        
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-16 gap-8">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="h-px w-8 bg-green-500/50" />
              <span className="text-green-500 text-xs font-bold uppercase tracking-[0.4em]">
                Open Positions
              </span>
            </div>
            <h1 className="font-black text-white uppercase tracking-tight text-4xl md:text-5xl">
              Join Our <span className="text-transparent bg-clip-text bg-linear-to-r from-green-400 to-emerald-600">Squad</span>
            </h1>
          </div>

          <div className="flex items-center gap-3">
            <span className="relative flex h-2.5 w-2.5">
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
                  className={`px-4 py-2 rounded-sm text-xs font-bold uppercase tracking-wider whitespace-nowrap transition-colors cursor-pointer ${
                    isActive
                      ? 'bg-green-500 text-black'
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

        {/* Jobs Grid - 3 Card Containers Per Row */}
        {filteredPositions.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 items-stretch">
            {filteredPositions.map((job) => (
              <div
                key={job.id}
                className="group relative p-6 sm:p-8 bg-[#0C0C0C] border border-white/10 rounded-sm hover:border-green-500/50 transition-colors duration-300 flex flex-col justify-between h-full"
              >
                {/* Top: Concise Role Info */}
                <div className="flex flex-col flex-1">
                  <div className="mb-4">
                    <span className="inline-block px-3 py-1 rounded-full border border-green-500/30 bg-black/50 text-green-400 text-[10px] font-bold uppercase tracking-widest">
                      {job.department}
                    </span>
                  </div>

                  <h3 className="text-xl font-black text-white group-hover:text-green-400 transition-colors duration-300 mb-3 lg:min-h-[3.5rem]">
                    {job.title}
                  </h3>

                  <p className="text-gray-400 text-sm leading-relaxed line-clamp-2 mb-5">
                    {job.summary}
                  </p>

                  {/* Compact Meta */}
                  <div className="flex flex-wrap items-center gap-y-2 gap-x-4 text-xs text-gray-400 mt-auto">
                    <span className="flex items-center gap-1.5">
                      <MapPin size={14} className="text-green-400 shrink-0" />
                      {job.location}
                    </span>
                    <span className="flex items-center gap-1.5">
                      <Clock size={14} className="text-green-400 shrink-0" />
                      {job.experience}
                    </span>
                  </div>
                </div>

                {/* Bottom: Actions */}
                <div className="mt-6 pt-5 border-t border-white/10 grid grid-cols-2 gap-3 shrink-0">
                  <button
                    onClick={() => setActiveJobModal(job)}
                    className="cursor-pointer px-4 py-2.5 bg-transparent text-white font-bold text-xs uppercase tracking-wider border border-white/20 rounded-sm hover:border-green-500 hover:text-green-400 transition-colors duration-300 text-center"
                  >
                    View Details
                  </button>

                  <button
                    onClick={() => handleApplyClick(job)}
                    className="cursor-pointer px-4 py-2.5 bg-green-500 text-black font-bold text-xs uppercase tracking-wider rounded-sm hover:bg-green-400 transition-colors flex items-center justify-center gap-1.5"
                  >
                    <span>Apply Now</span>
                    <span>→</span>
                  </button>
                </div>
              </div>
            ))}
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
              className="px-8 py-3 bg-transparent text-white font-bold text-xs uppercase tracking-wider border border-white/20 rounded-sm hover:border-green-500 hover:text-green-400 transition-colors duration-300 cursor-pointer"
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
