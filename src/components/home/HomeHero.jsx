import { useNavigate } from 'react-router-dom';
import HeroIllustration from '../../assets/home/hero-illustration.jpg';

const HomeHero = () => {
  const navigate = useNavigate();

  const scrollToServices = () => {
    const el = document.getElementById('services-overview');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="relative w-full bg-white overflow-hidden py-16 md:py-24 lg:py-28 border-b border-[#E8ECF3]">
      {/* Subtle Soft Light-Blue Organic Corner Shapes */}
      <div
        aria-hidden="true"
        className="absolute -top-28 -right-24 w-[420px] h-[420px] rounded-full bg-[#EAF0FF] opacity-80 pointer-events-none"
      />
      <div
        aria-hidden="true"
        className="absolute top-1/2 right-12 w-72 h-72 rounded-[45%] bg-[#EAF0FF]/60 pointer-events-none hidden lg:block"
      />
      <div
        aria-hidden="true"
        className="absolute -bottom-32 -left-24 w-80 h-80 rounded-full bg-[#F7F9FC] border border-[#EAF0FF] pointer-events-none"
      />

      <div className="relative z-10 container">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
          
          {/* Left Column: Text & CTAs */}
          <div className="lg:col-span-6 flex flex-col items-center lg:items-start text-center lg:text-left">
            {/* Introductory Label */}
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#EAF0FF] text-[#5279D9] text-xs font-bold uppercase tracking-widest mb-6">
              <span className="w-2 h-2 rounded-full bg-[#5279D9]" />
              <span>WELCOME TO XORTICAN TECHNOLOGIES</span>
            </div>

            {/* Bold Headline */}
            <h1 className="text-4xl sm:text-5xl xl:text-[54px] font-extrabold text-[#202B45] leading-[1.14] tracking-tight">
              Building Smart{' '}
              <span className="text-[#5279D9]">IT Solutions</span>{' '}
              for a Digital Future
            </h1>

            {/* Supporting Description */}
            <p className="mt-6 text-[#667085] text-base md:text-lg max-w-xl leading-relaxed">
              We deliver innovative technology solutions, modern software development and digital services that help businesses grow, transform and succeed.
            </p>

            {/* Two Rounded Pill CTA Buttons */}
            <div className="mt-10 flex flex-col sm:flex-row gap-4 w-full sm:w-auto justify-center lg:justify-start">
              <button
                type="button"
                onClick={() => navigate('/contact')}
                className="px-8 py-3.5 cursor-pointer bg-[#5279D9] text-white font-semibold text-sm rounded-full hover:bg-[#3F66C5] transition-colors shadow-[0_10px_25px_-5px_rgba(82,121,217,0.4)]"
              >
                Get Started →
              </button>

              <button
                type="button"
                onClick={scrollToServices}
                className="px-8 py-3.5 cursor-pointer bg-white text-[#202B45] font-semibold text-sm border border-[#E8ECF3] rounded-full hover:bg-[#EAF0FF] hover:text-[#5279D9] hover:border-[#5279D9]/30 transition-colors"
              >
                Explore Our Services
              </button>
            </div>
          </div>

          {/* Right Column: Clean 3D / Isometric Technology Illustration */}
          <div className="lg:col-span-6 flex justify-center lg:justify-end">
            <div className="relative w-full max-w-xl">
              <div className="rounded-3xl bg-white border border-[#E8ECF3] shadow-[0_24px_60px_-15px_rgba(82,121,217,0.16)] p-3 sm:p-4 overflow-hidden">
                <img
                  src={HeroIllustration}
                  alt="Xortican Technologies software engineering team workspace illustration"
                  className="w-full h-auto rounded-2xl object-cover"
                />
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default HomeHero;
