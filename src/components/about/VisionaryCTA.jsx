import { useNavigate } from 'react-router-dom';

const VisionaryCTA = () => {
  const navigate = useNavigate();

  return (
    <section className="relative py-16 md:py-24 bg-white overflow-hidden">
      <div className="container">
        <div className="relative border border-[#E8ECF3] bg-[#F7F9FC] p-10 md:p-20 overflow-hidden rounded-3xl text-center shadow-[0_12px_40px_rgba(32,43,69,0.04)]">
          <div
            aria-hidden="true"
            className="absolute -top-20 -right-20 w-60 h-60 rounded-full bg-[#EAF0FF] opacity-80 pointer-events-none"
          />

          <div className="relative z-10 flex flex-col items-center">
            <span className="px-4 py-1.5 rounded-full bg-[#EAF0FF] text-[#5279D9] text-xs font-bold uppercase tracking-widest mb-6">
              The Xortican Philosophy
            </span>

            <h2 className="text-3xl md:text-5xl font-bold text-[#202B45] tracking-tight leading-tight max-w-3xl">
              We Don&apos;t Just Predict The Future.{' '}
              <span className="text-[#5279D9]">We Engineer It.</span>
            </h2>

            <p className="mt-6 text-[#667085] text-base md:text-lg max-w-xl leading-relaxed">
              Ready to redefine your digital presence with a team that values precision as much as you do? Let’s start the next chapter together.
            </p>

            <div className="mt-10 flex flex-col sm:flex-row gap-4 items-center">
              <button
                type="button"
                onClick={() => navigate('/contact')}
                className="cursor-pointer px-8 py-3.5 bg-[#5279D9] text-white font-semibold text-sm rounded-full hover:bg-[#3F66C5] transition-colors shadow-[0_10px_25px_-5px_rgba(82,121,217,0.4)]"
              >
                Start a Project →
              </button>

              <button
                type="button"
                onClick={() => navigate('/portfolio')}
                className="cursor-pointer px-8 py-3.5 bg-white text-[#202B45] font-semibold text-sm border border-[#E8ECF3] rounded-full hover:bg-[#EAF0FF] hover:text-[#5279D9] transition-colors"
              >
                View Our Works
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default VisionaryCTA;
