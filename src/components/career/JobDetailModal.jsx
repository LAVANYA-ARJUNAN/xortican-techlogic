import { useEffect } from 'react';
import { X, MapPin, Briefcase, DollarSign, Clock, CheckCircle2 } from 'lucide-react';

const JobDetailModal = ({ job, isOpen, onClose, onApply }) => {
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  if (!isOpen || !job) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 md:p-10">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/80 backdrop-blur-md transition-opacity"
        onClick={onClose}
      />

      {/* Modal Dialog Card */}
      <div className="relative w-full max-w-3xl max-h-[90vh] bg-[#0C0C0C] border border-white/10 rounded-sm shadow-2xl flex flex-col z-10 overflow-hidden">
        
        {/* Top Header Bar */}
        <div className="p-6 md:p-8 border-b border-white/10 flex items-start justify-between gap-4 bg-[#050505]">
          <div>
            <div className="flex flex-wrap items-center gap-2 mb-3">
              <span className="inline-block px-3 py-1 rounded-full border border-green-500/30 bg-black/50 text-green-400 text-[10px] font-bold uppercase tracking-widest">
                {job.department}
              </span>
              <span className="inline-block px-3 py-1 rounded-full border border-white/10 text-gray-400 text-[10px] font-bold uppercase tracking-widest">
                {job.badge}
              </span>
            </div>

            <h2 className="text-2xl sm:text-3xl font-black text-white uppercase tracking-tight">
              {job.title}
            </h2>

            {/* Quick Meta Items */}
            <div className="flex flex-wrap items-center gap-y-2 gap-x-5 mt-4 text-xs text-gray-400">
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
              <span className="flex items-center gap-1.5 text-green-400 font-semibold">
                <DollarSign size={14} />
                {job.salary}
              </span>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 text-gray-400 hover:text-white rounded-sm hover:bg-white/10 transition-colors cursor-pointer"
            aria-label="Close modal"
          >
            <X size={20} />
          </button>
        </div>

        {/* Modal Scrollable Body */}
        <div className="p-6 md:p-8 overflow-y-auto space-y-8 flex-1 text-sm leading-relaxed text-gray-300">
          
          <div>
            <h4 className="text-xs font-bold uppercase tracking-[0.3em] text-green-500 mb-3">
              The Mission
            </h4>
            <p className="text-gray-400 text-sm md:text-base leading-relaxed">
              {job.summary}
            </p>
          </div>

          <div>
            <h4 className="text-xs font-bold uppercase tracking-[0.3em] text-green-500 mb-4">
              Key Responsibilities
            </h4>
            <ul className="space-y-3">
              {job.responsibilities.map((item, idx) => (
                <li key={idx} className="flex items-start gap-3 text-sm text-gray-300">
                  <CheckCircle2 size={16} className="text-green-500 shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-bold uppercase tracking-[0.3em] text-green-500 mb-4">
              Qualifications & Expectations
            </h4>
            <ul className="space-y-3">
              {job.requirements.map((item, idx) => (
                <li key={idx} className="flex items-start gap-3 text-sm text-gray-300">
                  <span className="w-1.5 h-1.5 rounded-full bg-green-500 shrink-0 mt-2" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-bold uppercase tracking-[0.3em] text-green-500 mb-3">
              Tech Stack & Tooling
            </h4>
            <ul className="flex flex-wrap gap-2">
              {job.stack.map((tech) => (
                <li
                  key={tech}
                  className="text-[10px] uppercase tracking-widest border border-white/10 px-3 py-1 rounded-full text-gray-400"
                >
                  {tech}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Modal Footer Actions */}
        <div className="p-6 md:p-8 border-t border-white/10 bg-[#050505] flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="text-xs text-gray-500 font-bold uppercase tracking-widest">
            Role ID: <span className="text-gray-300">{job.id}</span>
          </div>

          <div className="flex items-center gap-4 w-full sm:w-auto">
            <button
              type="button"
              onClick={onClose}
              className="w-full sm:w-auto px-6 py-3 border border-white/20 text-white text-xs font-bold uppercase tracking-wider rounded-sm hover:border-green-500 hover:text-green-400 transition-colors cursor-pointer"
            >
              Close
            </button>
            <button
              type="button"
              onClick={() => onApply(job)}
              className="w-full sm:w-auto px-8 py-3 bg-green-500 text-black text-xs font-bold uppercase tracking-wider rounded-sm hover:bg-green-400 transition-all flex items-center justify-center gap-2 hover:scale-105 cursor-pointer"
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
