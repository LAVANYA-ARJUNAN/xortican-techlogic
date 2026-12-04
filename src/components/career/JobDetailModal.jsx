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

      <div className="relative w-full max-w-3xl max-h-[90vh] bg-white border border-[#E8ECF3] rounded-3xl shadow-2xl flex flex-col z-10 overflow-hidden">
        <div className="p-6 md:p-8 border-b border-[#E8ECF3] flex items-start justify-between gap-4 bg-[#F7F9FC]">
          <div>
            <div className="flex flex-wrap items-center gap-2 mb-3">
              <span className="inline-block px-3.5 py-1 rounded-full bg-[#FFF3E8] text-[#F28533] text-xs font-semibold">
                {job.department}
              </span>
              <span className="inline-block px-3.5 py-1 rounded-full bg-white border border-[#E8ECF3] text-[#667085] text-xs font-semibold">
                {job.badge}
              </span>
            </div>

            <h2 className="text-2xl sm:text-3xl font-bold text-[#202B45] tracking-tight">
              {job.title}
            </h2>

            <div className="flex flex-wrap items-center gap-y-2 gap-x-5 mt-4 text-xs text-[#667085]">
              <span className="flex items-center gap-1.5">
                <MapPin size={14} className="text-[#0894CC]" />
                {job.location}
              </span>
              <span className="flex items-center gap-1.5">
                <Briefcase size={14} className="text-[#0894CC]" />
                {job.type}
              </span>
              <span className="flex items-center gap-1.5">
                <Clock size={14} className="text-[#0894CC]" />
                {job.experience}
              </span>
              <span className="flex items-center gap-1.5 text-[#0894CC] font-semibold">
                <DollarSign size={14} />
                {job.salary}
              </span>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="p-2 text-[#667085] hover:text-[#202B45] rounded-full hover:bg-[#E6F5FB] transition-colors cursor-pointer"
            aria-label="Close modal"
          >
            <X size={20} />
          </button>
        </div>

        <div className="p-6 md:p-8 overflow-y-auto space-y-8 flex-1 text-sm leading-relaxed text-[#667085]">
          <div>
            <h4 className="text-xs font-bold uppercase tracking-widest text-[#0894CC] mb-2.5">
              Role Overview
            </h4>
            <p className="text-[#667085] text-sm md:text-base leading-relaxed">
              {job.summary}
            </p>
          </div>

          <div>
            <h4 className="text-xs font-bold uppercase tracking-widest text-[#0894CC] mb-4">
              Key Responsibilities
            </h4>
            <ul className="space-y-3">
              {job.responsibilities.map((item, idx) => (
                <li key={idx} className="flex items-start gap-3 text-sm text-[#202B45]">
                  <CheckCircle2 size={16} className="text-[#0894CC] shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-bold uppercase tracking-widest text-[#0894CC] mb-4">
              Qualifications &amp; Expectations
            </h4>
            <ul className="space-y-3">
              {job.requirements.map((item, idx) => (
                <li key={idx} className="flex items-start gap-3 text-sm text-[#667085]">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#F28533] shrink-0 mt-2" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-bold uppercase tracking-widest text-[#0894CC] mb-3">
              Tech Stack &amp; Tooling
            </h4>
            <ul className="flex flex-wrap gap-2">
              {job.stack.map((tech) => (
                <li
                  key={tech}
                  className="text-xs font-medium bg-[#F7F9FC] border border-[#E8ECF3] px-3 py-1 rounded-full text-[#202B45]"
                >
                  {tech}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="p-6 md:p-8 border-t border-[#E8ECF3] bg-[#F7F9FC] flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="text-xs text-[#667085] font-medium">
            Role ID: <span className="text-[#202B45] font-semibold">{job.id}</span>
          </div>

          <div className="flex items-center gap-3 w-full sm:w-auto">
            <button
              type="button"
              onClick={onClose}
              className="w-full sm:w-auto px-6 py-2.5 bg-white border border-[#E8ECF3] text-[#202B45] text-xs font-semibold rounded-full hover:bg-[#E6F5FB] hover:text-[#0894CC] transition-colors cursor-pointer"
            >
              Close
            </button>
            <button
              type="button"
              onClick={() => onApply(job)}
              className="w-full sm:w-auto px-7 py-2.5 bg-[#0894CC] text-white text-xs font-semibold rounded-full hover:bg-[#0679A8] transition-colors flex items-center justify-center gap-2 cursor-pointer"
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
