import { MapPin, Layers } from 'lucide-react';
import EngineeringTeamImg from '../../assets/strategy/engineering-hero.jpg';
import { Reveal, StaggerGroup, StaggerItem } from '../common/MotionPrimitives';
import SectionHeading from '../common/SectionHeading';

const WhoWeAreSection = () => {
  return (
    <section className="relative py-16 md:py-24 bg-[#F7F9FC] overflow-hidden border-b border-[#E8ECF3]">
      <div className="relative z-10 container">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
          {/* Left Visual Column */}
          <Reveal direction="left" className="lg:col-span-6 order-2 lg:order-1">
            <div className="group rounded-3xl bg-white border border-[#E8ECF3] shadow-[0_16px_45px_rgba(32,43,69,0.06)] p-3 sm:p-4 overflow-hidden">
              <img
                src={EngineeringTeamImg}
                alt="Xortican Techlogic Software Engineering Workspace"
                className="w-full aspect-[16/10] rounded-2xl object-cover transition-transform duration-700 group-hover:scale-[1.03]"
              />
            </div>

            <StaggerGroup staggerDelay={0.1} className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-4">
              <StaggerItem direction="up">
                <div className="bg-white border border-[#E8ECF3] rounded-2xl p-4 flex items-center gap-3.5 hover:border-[#0894CC]/40 transition-colors">
                  <div className="w-10 h-10 rounded-xl bg-[#E6F5FB] text-[#0894CC] flex items-center justify-center shrink-0">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-xs font-bold text-[#202B45]">Gandhipuram, Coimbatore</p>
                    <p className="text-xs text-[#667085]">Tamil Nadu, India · Engineering Hub</p>
                  </div>
                </div>
              </StaggerItem>

              <StaggerItem direction="up">
                <div className="bg-white border border-[#E8ECF3] rounded-2xl p-4 flex items-center gap-3.5 hover:border-[#F28533]/40 transition-colors">
                  <div className="w-10 h-10 rounded-xl bg-[#FFF3E8] text-[#F28533] flex items-center justify-center shrink-0">
                    <Layers className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-xs font-bold text-[#202B45]">Four Core Disciplines</p>
                    <p className="text-xs text-[#667085]">Strategy, Engineering, Design &amp; AI</p>
                  </div>
                </div>
              </StaggerItem>
            </StaggerGroup>
          </Reveal>

          {/* Right Editorial Column */}
          <div className="lg:col-span-6 order-1 lg:order-2">
            <SectionHeading
              eyebrow="Who We Are"
              titlePrefix="Engineering Precision Meets"
              titleHighlight="Practical Techlogic"
              align="left"
              className="mb-6"
            />

            <Reveal direction="up" delay={0.14} className="space-y-4 text-[#667085] text-base leading-relaxed">
              <p>
                With engineering roots in Coimbatore stretching back to 2015, Xortican Techlogic is a software development and technology solutions company specializing in custom digital platforms, web and mobile engineering, and enterprise automation.
              </p>
              <p>
                Beyond bespoke web portals built with React, Next.js, Node.js, and Python/FastAPI, our engineering work encompasses structured business software—including CRM &amp; ERP systems, Hospital and School Management Systems, Project Management platforms, Document Control tools, and real-time fleet dispatch apps.
              </p>
              <p>
                We approach every challenge by aligning technical architecture with real operational workflows—uniting clean frontend craft, dependable backend logic, cloud scalability, and embedded AI so software remains fast, intuitive, and maintainable.
              </p>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhoWeAreSection;
