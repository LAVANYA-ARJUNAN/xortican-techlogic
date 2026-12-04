import { Link } from 'react-router-dom';
import { slugByTechName } from '../../data/technologiesData';

const TechnologyDetail = ({ technology, onSelectTechnology, onBackToAll }) => {
  if (!technology) return null;

  return (
    <div className="w-full">
      <div className="flex flex-wrap items-center justify-between gap-4 pb-8 mb-8 border-b border-[#E8ECF3]">
        <button
          type="button"
          onClick={onBackToAll}
          className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#202B45] hover:text-[#0894CC] transition-colors cursor-pointer"
        >
          <span aria-hidden="true">←</span>
          <span>Back to All Technologies</span>
        </button>

        <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#FFF3E8] text-[#F28533] text-xs font-semibold">
          {technology.category}
        </span>
      </div>

      <div className="mb-10">
        <span className="inline-block px-4 py-1.5 rounded-full bg-[#FFF3E8] text-[#F28533] text-xs font-bold uppercase tracking-widest mb-4">
          {technology.category}
        </span>
        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#202B45] tracking-tight mb-5">
          {technology.name}
          <span className="text-[#0894CC]">.</span>
        </h2>

        <p className="text-[#667085] text-base lg:text-lg leading-relaxed max-w-3xl">
          {technology.overview}
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-10">
        <div className="p-6 md:p-8 bg-[#F7F9FC] border border-[#E8ECF3] rounded-2xl">
          <h3 className="text-xs font-bold uppercase tracking-widest text-[#0894CC] mb-5">
            Key Features
          </h3>
          <ul className="space-y-3.5">
            {technology.keyFeatures.map((feature, idx) => (
              <li key={idx} className="flex items-start gap-3 text-sm text-[#202B45] leading-relaxed">
                <span className="mt-2 w-1.5 h-1.5 rounded-full bg-[#F28533] shrink-0" />
                <span>{feature}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="space-y-6">
          <div className="p-6 md:p-8 bg-[#F7F9FC] border border-[#E8ECF3] rounded-2xl">
            <h3 className="text-xs font-bold uppercase tracking-widest text-[#0894CC] mb-3">
              Applications
            </h3>
            <p className="text-sm text-[#667085] leading-relaxed">
              {technology.applications}
            </p>
          </div>

          <div className="p-6 md:p-8 bg-[#F7F9FC] border border-[#E8ECF3] rounded-2xl">
            <h3 className="text-xs font-bold uppercase tracking-widest text-[#0894CC] mb-3">
              What We Build
            </h3>
            <p className="text-sm text-[#667085] leading-relaxed">
              {technology.whatWeBuild}
            </p>
          </div>
        </div>
      </div>

      <div className="p-6 md:p-8 bg-[#F7F9FC] border border-[#E8ECF3] rounded-2xl mb-12">
        <h3 className="text-xs font-bold uppercase tracking-widest text-[#0894CC] mb-3">
          Business &amp; Engineering Benefits
        </h3>
        <p className="text-sm md:text-base text-[#202B45] leading-relaxed">
          {technology.benefits}
        </p>
      </div>

      <div className="pt-8 border-t border-[#E8ECF3] flex flex-col sm:flex-row sm:items-center justify-between gap-6">
        <div>
          <h3 className="text-xs font-bold uppercase tracking-widest text-[#667085] mb-4">
            Related Technologies
          </h3>
          <div className="flex flex-wrap gap-3">
            {technology.related.map((relatedName) => {
              const relatedSlug = slugByTechName[relatedName];
              return (
                <button
                  key={relatedName}
                  type="button"
                  onClick={() => relatedSlug && onSelectTechnology(relatedSlug)}
                  className="px-4 py-2 text-xs font-semibold text-[#202B45] bg-[#F7F9FC] border border-[#E8ECF3] rounded-full hover:bg-[#E6F5FB] hover:text-[#0894CC] hover:border-[#0894CC]/40 transition-colors cursor-pointer"
                >
                  {relatedName} →
                </button>
              );
            })}
          </div>
        </div>

        <Link
          to="/contact"
          className="px-7 py-3.5 bg-[#0894CC] text-white text-xs font-semibold uppercase tracking-wider rounded-full hover:bg-[#0679A8] transition-colors text-center shrink-0 shadow-sm"
        >
          Build With {technology.name} →
        </Link>
      </div>
    </div>
  );
};

export default TechnologyDetail;
