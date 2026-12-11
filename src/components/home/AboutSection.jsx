import { Link } from 'react-router-dom';
import { ArrowRight, Compass, Target } from 'lucide-react';
import AboutImg from '../../assets/home/about.jpg';
import { Reveal, StaggerGroup, StaggerItem } from '../common/MotionPrimitives';
import SectionHeading from '../common/SectionHeading';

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
                className="hidden sm:block absolute -bottom-5 -right-5 w-24 h-24 rounded-2xl pointer-events-none animate-float-slow"
                style={{
                  backgroundImage:
                    'radial-gradient(rgba(168,85,247, 0.24) 1.5px, transparent 1.5px)',
                  backgroundSize: '12px 12px',
                }}
              />

              <div className="relative z-10 rounded-3xl bg-white border border-[#E8ECF3] p-3 shadow-[0_20px_50px_-15px_rgba(32,43,69,0.1)] overflow-hidden group">
                <img
                  src={AboutImg}
                  alt="Xortican Tech Logic team collaborating in a modern studio"
                  className="w-full aspect-[4/3] rounded-2xl object-cover object-[50%_42%] transition-transform duration-700 group-hover:scale-[1.03]"
                />
              </div>
            </div>
          </Reveal>

          {/* Right: Company Introduction, Mission & Vision */}
          <div className="lg:col-span-6">
            <SectionHeading
              eyebrow="ABOUT XORTICAN TECH LOGIC"
              titlePrefix="Your Trusted Technology"
              titleHighlight="Partner"
              description="At Xortican, we build reliable software platforms that solve real business challenges—combining frontend precision, scalable backend architecture, and practical digital design."
              align="left"
              className="mb-8"
            />

            {/* Mission & Vision Highlights */}
            <StaggerGroup staggerDelay={0.12} className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-9">
              <StaggerItem direction="up">
                <div className="p-5 rounded-2xl bg-[#F7F9FC] border border-[#E8ECF3] hover:border-[#0894CC]/40 transition-colors h-full">
                  <div className="flex items-center gap-2.5 mb-2.5">
                    <div className="w-8 h-8 rounded-lg bg-[#E6F5FB] text-[#0894CC] flex items-center justify-center">
                      <Target className="w-4 h-4" />
                    </div>
                    <h3 className="font-heading text-base font-semibold text-[#1D2945]">Our Mission</h3>
                  </div>
                  <p className="text-[#667085] text-sm leading-relaxed">
                    Empowering businesses with digital solutions that are not only functional, but transformative.
                  </p>
                </div>
              </StaggerItem>

              <StaggerItem direction="up">
                <div className="p-5 rounded-2xl bg-[#F7F9FC] border border-[#E8ECF3] hover:border-[#F28533]/40 transition-colors h-full">
                  <div className="flex items-center gap-2.5 mb-2.5">
                    <div className="w-8 h-8 rounded-lg bg-[#FFF3E8] text-[#F28533] flex items-center justify-center">
                      <Compass className="w-4 h-4" />
                    </div>
                    <h3 className="font-heading text-base font-semibold text-[#1D2945]">Our Vision</h3>
                  </div>
                  <p className="text-[#667085] text-sm leading-relaxed">
                    Architecting purposeful digital experiences that bridge vision and reality with technical excellence.
                  </p>
                </div>
              </StaggerItem>
            </StaggerGroup>

            <Reveal direction="scale" delay={0.15}>
              <Link
                to="/about"
                className="group inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#0894CC] text-white font-semibold text-sm hover:bg-[#0679A8] hover:-translate-y-0.5 transition-all duration-200 shadow-[0_10px_25px_-6px_rgba(8,148,204,0.4)]"
              >
                <span>Learn More</span>
                <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5" />
              </Link>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
