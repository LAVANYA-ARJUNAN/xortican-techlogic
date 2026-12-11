import { Link } from 'react-router-dom';
import { ArrowRight, Compass, Target } from 'lucide-react';
import AboutImg from '../../assets/home/about.jpg';
import { Reveal, StaggerGrid, StaggerItem } from '../animations/Reveal';

const AboutSection = () => {
  return (
    <section className="py-16 md:py-24 bg-[#120D24] border-b border-white/10 overflow-hidden">
      <div className="container">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left: Technology Image with Subtle Decorative Elements */}
          <Reveal direction="left" className="lg:col-span-6">
            <div className="relative max-w-xl mx-auto lg:mx-0">
              {/* Subtle Offset Light-Blue Frame */}
              <div
                aria-hidden="true"
                className="hidden sm:block absolute -top-4 -left-4 w-full h-full rounded-3xl bg-[#2D1B4E]/60 border border-white/10"
              />

              {/* Subtle Dot Accent */}
              <div
                aria-hidden="true"
                className="hidden sm:block absolute -bottom-5 -right-5 w-24 h-24 rounded-2xl pointer-events-none"
                style={{
                  backgroundImage:
                    'radial-gradient(rgba(168,85,247, 0.24) 1.5px, transparent 1.5px)',
                  backgroundSize: '12px 12px',
                }}
              />

              <div className="relative z-10 rounded-3xl bg-[#120D24] border border-white/10 p-3 shadow-[0_20px_50px_-15px_rgba(0,0,0,0.1)] overflow-hidden">
                <img
                  src={AboutImg}
                  alt="Xortican Tech Logic team collaborating in a modern studio"
                  className="w-full aspect-[4/3] rounded-2xl object-cover object-[50%_42%]"
                />
              </div>
            </div>
          </Reveal>

          {/* Right: Company Introduction, Mission & Vision */}
          <div className="lg:col-span-6">
            <Reveal direction="down">
              <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#16243B] text-[#22D3EE] text-xs font-bold uppercase tracking-widest mb-5">
                <span className="w-2 h-2 rounded-full bg-[#22D3EE]" />
                <span>ABOUT XORTICAN TECH LOGIC</span>
              </span>
            </Reveal>

            <Reveal direction="up" delay={0.08}>
              <h2 className="text-3xl sm:text-4xl md:text-[42px] font-bold text-white tracking-tight leading-[1.18] mb-5">
                Technology With Purpose.{' '}
                <span className="heading-highlight text-[#A855F7]">Innovation With Impact.</span>
              </h2>
            </Reveal>

            <Reveal direction="up" delay={0.16}>
              <p className="text-[#9CA3AF] text-base md:text-lg leading-relaxed mb-8">
                At Xortican, we don&apos;t just build software—we engineer competitive advantages. From frontend precision to scalable architectures, we bridge the gap between complex challenges and elegant digital solutions.
              </p>
            </Reveal>

            {/* Mission & Vision Highlights */}
            <StaggerGrid staggerDelay={0.12} className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-9">
              <StaggerItem direction="up" className="p-5 rounded-2xl bg-[#0B0816] border border-white/10 hover:border-[#A855F7]/40 transition-colors">
                <div className="flex items-center gap-2.5 mb-2.5">
                  <div className="w-8 h-8 rounded-lg bg-[#2D1B4E] text-[#A855F7] flex items-center justify-center">
                    <Target className="w-4 h-4" />
                  </div>
                  <h3 className="text-base font-bold text-white">Our Mission</h3>
                </div>
                <p className="text-[#9CA3AF] text-sm leading-relaxed">
                  Empowering businesses with digital solutions that are not only functional, but transformative.
                </p>
              </StaggerItem>

              <StaggerItem direction="up" className="p-5 rounded-2xl bg-[#0B0816] border border-white/10 hover:border-[#22D3EE]/40 transition-colors">
                <div className="flex items-center gap-2.5 mb-2.5">
                  <div className="w-8 h-8 rounded-lg bg-[#16243B] text-[#22D3EE] flex items-center justify-center">
                    <Compass className="w-4 h-4" />
                  </div>
                  <h3 className="text-base font-bold text-white">Our Vision</h3>
                </div>
                <p className="text-[#9CA3AF] text-sm leading-relaxed">
                  Architecting purposeful digital experiences that bridge vision and reality with technical excellence.
                </p>
              </StaggerItem>
            </StaggerGrid>

            <Reveal direction="scale" delay={0.18}>
              <Link
                to="/about"
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full btn-gradient text-white font-semibold text-sm transition-all duration-200 hover:scale-[1.03] active:scale-[0.98]"
              >
                <span>Learn More</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
