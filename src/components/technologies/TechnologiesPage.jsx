import { useState, useEffect, useRef } from 'react';
import { useSearchParams } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import { technologyColumns, technologiesBySlug } from '../../data/technologiesData';
import TechnologyListing from './TechnologyListing';
import TechnologyDetail from './TechnologyDetail';

const TechnologiesPage = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const queryTech = searchParams.get('tech');

  const [selectedSlug, setSelectedSlug] = useState(
    queryTech && technologiesBySlug[queryTech] ? queryTech : null
  );
  const [isMobileDrawerOpen, setIsMobileDrawerOpen] = useState(false);

  const mainContentRef = useRef(null);

  const activeSlug = queryTech && technologiesBySlug[queryTech] ? queryTech : selectedSlug;
  const selectedTechnology = activeSlug ? technologiesBySlug[activeSlug] : null;

  // Reset right-side content scroll to top whenever the selected technology changes
  useEffect(() => {
    if (selectedTechnology && mainContentRef.current) {
      mainContentRef.current.scrollTo({ top: 0, behavior: 'auto' });
    }
  }, [selectedTechnology]);

  // Prevent outer page scrolling while independent detail view is active
  useEffect(() => {
    if (selectedTechnology) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }

    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [selectedTechnology]);

  const handleSelectTechnology = (slug) => {
    if (!technologiesBySlug[slug]) return;
    setSelectedSlug(slug);
    setSearchParams({ tech: slug }, { replace: false });
    setIsMobileDrawerOpen(false);
    if (mainContentRef.current) {
      mainContentRef.current.scrollTo({ top: 0, behavior: 'auto' });
    }
  };

  const handleBackToAll = () => {
    setSelectedSlug(null);
    setSearchParams({}, { replace: false });
    setIsMobileDrawerOpen(false);
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  const renderSidebarNav = () => (
    <div className="space-y-6">
      {technologyColumns.map((column) => (
        <div key={column.id}>
          <h3 className="text-[10px] font-black uppercase tracking-[0.25em] text-gray-500 mb-3">
            {column.title}
          </h3>
          <ul className="space-y-1.5">
            {column.items.map((tech) => {
              const isActive = tech.slug === selectedTechnology?.slug;
              return (
                <li key={tech.slug}>
                  <button
                    type="button"
                    onClick={() => handleSelectTechnology(tech.slug)}
                    className={`w-full text-left px-3 py-1.5 rounded-sm text-sm transition-colors duration-200 cursor-pointer flex items-center justify-between ${
                      isActive
                        ? 'bg-green-500/15 text-green-400 font-semibold border-l-2 border-green-500'
                        : 'text-gray-400 hover:text-green-400 hover:bg-white/[0.02]'
                    }`}
                  >
                    <span>{tech.name}</span>
                    {isActive && <span className="text-green-500 text-xs">●</span>}
                  </button>
                </li>
              );
            })}
          </ul>
        </div>
      ))}
    </div>
  );

  if (!selectedTechnology) {
    return (
      <AnimatePresence mode="wait">
        <TechnologyListing onSelectTechnology={handleSelectTechnology} />
      </AnimatePresence>
    );
  }

  return (
    <div className="fixed inset-x-0 top-[73px] lg:top-[77px] bottom-0 z-40 bg-[#050505] text-white flex flex-col md:flex-row overflow-hidden selection:bg-green-500 selection:text-black">
      {/* Mobile Top Bar & Drawer Trigger */}
      <div className="md:hidden flex items-center justify-between px-5 py-3.5 bg-[#0a0a0a] border-b border-white/10 shrink-0">
        <div className="flex items-center gap-2 min-w-0">
          <span className="w-2 h-2 rounded-full bg-green-500 shrink-0"></span>
          <span className="text-sm font-bold text-white truncate">
            {selectedTechnology.name}
          </span>
        </div>
        <button
          type="button"
          onClick={() => setIsMobileDrawerOpen((prev) => !prev)}
          className="px-3 py-1.5 text-xs font-bold uppercase tracking-wider border border-white/15 rounded-sm text-green-400 hover:border-green-500 transition-colors cursor-pointer shrink-0"
        >
          {isMobileDrawerOpen ? 'Close Menu' : 'All Tech ▾'}
        </button>
      </div>

      {/* Mobile Slide-Over Drawer */}
      {isMobileDrawerOpen && (
        <div className="md:hidden fixed inset-x-0 top-[125px] bottom-0 z-50 bg-[#0a0a0a] border-t border-white/10 overflow-y-auto p-6">
          <div className="mb-5 pb-4 border-b border-white/10 flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-[0.25em] text-green-500">
              Technologies
            </span>
            <button
              type="button"
              onClick={handleBackToAll}
              className="text-xs font-semibold text-gray-300 hover:text-green-400 cursor-pointer"
            >
              ← Overview
            </button>
          </div>
          {renderSidebarNav()}
        </div>
      )}

      {/* Fixed Desktop/Tablet Left Sidebar */}
      <aside className="hidden md:flex md:flex-col md:w-[30%] lg:w-[26%] lg:min-w-[260px] h-full bg-[#0a0a0a] border-r border-white/10 overflow-y-auto p-8 lg:p-10 shrink-0">
        <div className="mb-6 pb-5 border-b border-white/10">
          <p className="text-[10px] font-bold uppercase tracking-[0.3em] text-green-500 mb-2">
            Our Stack
          </p>
          <h2 className="text-2xl font-black tracking-tight text-white mb-2">
            Technologies<span className="text-green-500">.</span>
          </h2>
          <p className="text-xs text-gray-400 leading-relaxed">
            Select any technology to view its dedicated architecture, features, and solutions.
          </p>
        </div>

        {renderSidebarNav()}
      </aside>

      {/* Independently Scrollable Right Content Area */}
      <div
        ref={mainContentRef}
        className="w-full md:w-[70%] lg:w-[74%] h-full overflow-y-auto overflow-x-hidden bg-[#050505] px-6 py-10 md:px-12 md:py-14 lg:px-16 lg:py-16"
      >
        <div className="max-w-4xl mx-auto">
          <AnimatePresence mode="wait">
            <TechnologyDetail
              key={selectedTechnology.slug}
              technology={selectedTechnology}
              onSelectTechnology={handleSelectTechnology}
              onBackToAll={handleBackToAll}
            />
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
};

export default TechnologiesPage;
