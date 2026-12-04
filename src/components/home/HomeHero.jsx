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
    <section className="relative w-full bg-white overflow-hidden pt-8 pb-14 md:pt-10 md:pb-16 lg:pt-12 lg:pb-20 border-b border-[#E8ECF3]">
      {/* Subtle Soft Light-Blue Organic Corner Shapes */}
      <div
        aria-hidden="true"
        className="absolute -top-28 -right-24 w-[420px] h-[420px] rounded-full bg-[#E6F5FB] opacity-80 pointer-events-none"
      />
      <div
        aria-hidden="true"
        className="absolute top-1/2 right-12 w-72 h-72 rounded-[45%] bg-[#E6F5FB]/60 pointer-events-none hidden lg:block"
      />
      <div
        aria-hidden="true"
        className="absolute -bottom-32 -left-24 w-80 h-80 rounded-full bg-[#F7F9FC] border border-[#E6F5FB] pointer-events-none"
      />

      <div className="relative z-10 container">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
          
          {/* Left Column: Text & CTAs */}
          <div className="lg:col-span-6 flex flex-col items-center lg:items-start text-center lg:text-left">
            {/* Introductory Label */}
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#FFF3E8] text-[#F28533] text-xs font-bold uppercase tracking-widest mb-6">
              <span className="w-2 h-2 rounded-full bg-[#F28533]" />
              <span>WELCOME TO XORTICAN TECHNOLOGIES</span>
            </div>

            {/* Bold Headline */}
            <h1 className="text-4xl sm:text-5xl xl:text-[54px] font-extrabold text-[#202B45] leading-[1.14] tracking-tight">
              Building Smart{' '}
              <span className="text-[#0894CC]">IT Solutions</span>{' '}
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
                className="px-8 py-3.5 cursor-pointer bg-[#0894CC] text-white font-semibold text-sm rounded-full hover:bg-[#0679A8] transition-colors shadow-[0_10px_25px_-5px_rgba(8,148,204,0.4)]"
              >
                Get Started →
              </button>

              <button
                type="button"
                onClick={scrollToServices}
                className="px-8 py-3.5 cursor-pointer bg-white text-[#202B45] font-semibold text-sm border border-[#E8ECF3] rounded-full hover:bg-[#FFF3E8] hover:text-[#D96E1E] hover:border-[#F28533]/40 transition-colors"
              >
                Explore Our Services
              </button>
            </div>
          </div>

          {/* Right Column: Clean 3D / Isometric Technology Illustration */}
          <div className="lg:col-span-6 flex justify-center lg:justify-end">
            <div className="relative w-full max-w-xl">
              <div className="rounded-3xl bg-white border border-[#E8ECF3] shadow-[0_24px_60px_-15px_rgba(8,148,204,0.16)] p-3 sm:p-4 overflow-hidden">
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
