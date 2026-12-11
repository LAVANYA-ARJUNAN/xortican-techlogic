import { useEffect } from 'react';
import { X, MapPin, Briefcase, DollarSign, Clock, CheckCircle2 } from 'lucide-react';

const JobDetailModal = ({ job, isOpen, onClose, onApply }) => {
  useEffect(() => {
    document.body.style.overflow = isOpen ? 'hidden' : 'unset';
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  if (!isOpen || !job) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 md:p-10">
      <div
        className="fixed inset-0 bg-[#202B45]/50 backdrop-blur-sm transition-opacity"
        onClick={onClose}
      />

      <div className="relative w-full max-w-3xl max-h-[90vh] bg-[#120D24] border border-white/10 rounded-3xl shadow-2xl flex flex-col z-10 overflow-hidden">
        <div className="p-6 md:p-8 border-b border-white/10 flex items-start justify-between gap-4 bg-[#0B0816]">
          <div>
            <div className="flex flex-wrap items-center gap-2 mb-3">
              <span className="inline-block px-3.5 py-1 rounded-full bg-[#16243B] text-[#22D3EE] text-xs font-semibold">
                {job.department}
              </span>
              <span className="inline-block px-3.5 py-1 rounded-full bg-[#120D24] border border-white/10 text-[#9CA3AF] text-xs font-semibold">
                {job.badge}
              </span>
            </div>

            <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
              {job.title}
            </h2>

            <div className="flex flex-wrap items-center gap-y-2 gap-x-5 mt-4 text-xs text-[#9CA3AF]">
              <span className="flex items-center gap-1.5">
                <MapPin size={14} className="text-[#A855F7]" />
                {job.location}
              </span>
              <span className="flex items-center gap-1.5">
                <Briefcase size={14} className="text-[#A855F7]" />
                {job.type}
              </span>
              <span className="flex items-center gap-1.5">
                <Clock size={14} className="text-[#A855F7]" />
                {job.experience}
              </span>
              <span className="flex items-center gap-1.5 text-[#A855F7] font-semibold">
                <DollarSign size={14} />
                {job.salary}
              </span>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="p-2 text-[#9CA3AF] hover:text-white rounded-full hover:bg-[#2D1B4E] transition-colors cursor-pointer"
            aria-label="Close modal"
          >
            <X size={20} />
          </button>
        </div>

        <div className="p-6 md:p-8 overflow-y-auto space-y-8 flex-1 text-sm leading-relaxed text-[#9CA3AF]">
          <div>
            <h4 className="text-xs font-bold uppercase tracking-widest text-[#A855F7] mb-2.5">
              Role Overview
            </h4>
            <p className="text-[#9CA3AF] text-sm md:text-base leading-relaxed">
              {job.summary}
            </p>
          </div>

          <div>
            <h4 className="text-xs font-bold uppercase tracking-widest text-[#A855F7] mb-4">
              Key Responsibilities
            </h4>
            <ul className="space-y-3">
              {job.responsibilities.map((item, idx) => (
                <li key={idx} className="flex items-start gap-3 text-sm text-white">
                  <CheckCircle2 size={16} className="text-[#A855F7] shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-bold uppercase tracking-widest text-[#A855F7] mb-4">
              Qualifications &amp; Expectations
            </h4>
            <ul className="space-y-3">
              {job.requirements.map((item, idx) => (
                <li key={idx} className="flex items-start gap-3 text-sm text-[#9CA3AF]">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#22D3EE] shrink-0 mt-2" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-bold uppercase tracking-widest text-[#A855F7] mb-3">
              Tech Stack &amp; Tooling
            </h4>
            <ul className="flex flex-wrap gap-2">
              {job.stack.map((tech) => (
                <li
                  key={tech}
                  className="text-xs font-medium bg-[#0B0816] border border-white/10 px-3 py-1 rounded-full text-white"
                >
                  {tech}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="p-6 md:p-8 border-t border-white/10 bg-[#0B0816] flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="text-xs text-[#9CA3AF] font-medium">
            Role ID: <span className="text-white font-semibold">{job.id}</span>
          </div>

          <div className="flex items-center gap-3 w-full sm:w-auto">
            <button
              type="button"
              onClick={onClose}
              className="w-full sm:w-auto px-6 py-2.5 bg-[#120D24] border border-white/10 text-white text-xs font-semibold rounded-full hover:bg-[#2D1B4E] hover:text-[#A855F7] transition-colors cursor-pointer"
            >
              Close
            </button>
            <button
              type="button"
              onClick={() => onApply(job)}
              className="w-full sm:w-auto px-7 py-2.5 bg-[#A855F7] text-white text-xs font-semibold rounded-full hover:bg-[#9333EA] transition-colors flex items-center justify-center gap-2 cursor-pointer"
            >
              <span>Apply For This Role</span>
              <span>→</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default JobDetailModal;
