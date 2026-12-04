import { Link } from 'react-router-dom';
import { ArrowRight, Compass, Target } from 'lucide-react';
import AboutImg from '../../assets/home/about.jpg';

const AboutSection = () => {
  return (
    <section className="py-16 md:py-24 bg-white border-b border-[#E8ECF3] overflow-hidden">
      <div className="container">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left: Technology Image with Subtle Decorative Elements */}
          <div className="lg:col-span-6">
            <div className="relative max-w-xl mx-auto lg:mx-0">
              {/* Subtle Offset Light-Blue Frame */}
              <div
                aria-hidden="true"
                className="hidden sm:block absolute -top-4 -left-4 w-full h-full rounded-3xl bg-[#E6F5FB]/60 border border-[#E8ECF3]"
              />

              {/* Subtle Dot Accent */}
              <div
                aria-hidden="true"
                className="hidden sm:block absolute -bottom-5 -right-5 w-24 h-24 rounded-2xl pointer-events-none"
                style={{
                  backgroundImage:
                    'radial-gradient(rgba(8, 148, 204, 0.24) 1.5px, transparent 1.5px)',
                  backgroundSize: '12px 12px',
                }}
              />

              <div className="relative z-10 rounded-3xl bg-white border border-[#E8ECF3] p-3 shadow-[0_20px_50px_-15px_rgba(32,43,69,0.1)] overflow-hidden">
                <img
                  src={AboutImg}
                  alt="Xortican Tech Logic team collaborating in a modern studio"
                  className="w-full aspect-[4/3] rounded-2xl object-cover object-[50%_42%]"
                />
              </div>
            </div>
          </div>

          {/* Right: Company Introduction, Mission & Vision */}
          <div className="lg:col-span-6">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#FFF3E8] text-[#F28533] text-xs font-bold uppercase tracking-widest mb-5">
              <span className="w-2 h-2 rounded-full bg-[#F28533]" />
              <span>ABOUT XORTICAN TECH LOGIC</span>
            </span>

            <h2 className="text-3xl sm:text-4xl md:text-[42px] font-bold text-[#202B45] tracking-tight leading-[1.18] mb-5">
              Technology With Purpose.{' '}
              <span className="text-[#0894CC]">Innovation With Impact.</span>
            </h2>

            <p className="text-[#667085] text-base md:text-lg leading-relaxed mb-8">
              At Xortican, we don&apos;t just build software—we engineer competitive advantages. From frontend precision to scalable architectures, we bridge the gap between complex challenges and elegant digital solutions.
            </p>

            {/* Mission & Vision Highlights */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-9">
              <div className="p-5 rounded-2xl bg-[#F7F9FC] border border-[#E8ECF3]">
                <div className="flex items-center gap-2.5 mb-2.5">
                  <div className="w-8 h-8 rounded-lg bg-[#E6F5FB] text-[#0894CC] flex items-center justify-center">
                    <Target className="w-4 h-4" />
                  </div>
                  <h3 className="text-base font-bold text-[#202B45]">Our Mission</h3>
                </div>
                <p className="text-[#667085] text-sm leading-relaxed">
                  Empowering businesses with digital solutions that are not only functional, but transformative.
                </p>
              </div>

              <div className="p-5 rounded-2xl bg-[#F7F9FC] border border-[#E8ECF3]">
                <div className="flex items-center gap-2.5 mb-2.5">
                  <div className="w-8 h-8 rounded-lg bg-[#FFF3E8] text-[#F28533] flex items-center justify-center">
                    <Compass className="w-4 h-4" />
                  </div>
                  <h3 className="text-base font-bold text-[#202B45]">Our Vision</h3>
                </div>
                <p className="text-[#667085] text-sm leading-relaxed">
                  Architecting purposeful digital experiences that bridge vision and reality with technical excellence.
                </p>
              </div>
            </div>

            <Link
              to="/about"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#0894CC] text-white font-semibold text-sm hover:bg-[#0679A8] transition-all duration-200 shadow-[0_10px_25px_-6px_rgba(8,148,204,0.4)]"
            >
              <span>Learn More</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
