import { useParams, useNavigate } from 'react-router-dom';
import { methodsContent } from '../../data/methodsData';

const MethodDetail = () => {
  const { methodSlug } = useParams();
  const navigate = useNavigate();
  const content = methodsContent[methodSlug];

  if (!content) {
    return (
      <div className="min-h-[70vh] flex flex-col items-center justify-center bg-white text-[#202B45] px-6 text-center">
        <h1 className="text-2xl font-bold mb-4">
          Method &ldquo;{methodSlug}&rdquo; Not Found
        </h1>
        <button
          type="button"
          onClick={() => navigate('/')}
          className="px-6 py-2.5 bg-[#0894CC] text-white rounded-full text-sm font-semibold hover:bg-[#0679A8] cursor-pointer"
        >
          Back to Home
        </button>
      </div>
    );
  }

  return (
    <div className="bg-white min-h-screen text-[#667085] pt-8 pb-16 md:pt-12 md:pb-24">
      <div className="container lg:flex gap-16">
        {/* LEFT SIDE: Sticky Title Area */}
        <div className="lg:w-1/2 lg:sticky lg:top-28 lg:self-start pb-12 lg:pb-0">
          <span className="inline-block px-4 py-1.5 rounded-full bg-[#FFF3E8] text-[#F28533] text-xs font-bold uppercase tracking-widest mb-6">
            {content.subtitle}
          </span>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-[#202B45] tracking-tight leading-[1.1] mb-6">
            {content.title.split(' ')[0]}{' '}
            <span className="text-[#0894CC]">
              {content.title.split(' ').slice(1).join(' ')}
            </span>
          </h1>
          <p className="text-[#667085] text-base md:text-lg max-w-md leading-relaxed">
            {content.description}
          </p>

          <div className="mt-10 flex items-center gap-4">
            <div className="h-0.5 w-16 bg-[#0894CC] rounded-full"></div>
            <span className="text-xs font-bold text-[#667085] uppercase tracking-widest">
              Core Methodology
            </span>
          </div>
        </div>

        {/* RIGHT SIDE: Process Stages */}
        <div className="lg:w-1/2 space-y-6">
          {content.steps.map((step, index) => (
            <div
              key={index}
              className="group p-8 bg-[#F7F9FC] border border-[#E8ECF3] rounded-2xl hover:bg-white hover:border-[#0894CC]/50 hover:shadow-[0_14px_34px_rgba(8,148,204,0.1)] transition-all duration-300"
            >
              <div className="flex items-center justify-between mb-4">
                <span className="px-3.5 py-1 rounded-full bg-[#FFF3E8] text-[#F28533] text-xs font-bold">
                  {step.num}
                </span>
                <span className="w-2 h-2 rounded-full bg-[#F28533]" />
              </div>

              <h3 className="text-xl font-bold text-[#202B45] mb-3 group-hover:text-[#0894CC] transition-colors">
                {step.label}
              </h3>

              <p className="text-[#667085] leading-relaxed text-sm md:text-base">
                {step.text}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default MethodDetail;
