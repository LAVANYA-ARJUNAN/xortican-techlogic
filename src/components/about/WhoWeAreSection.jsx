import { MapPin, Layers } from 'lucide-react';
import EngineeringTeamImg from '../../assets/strategy/engineering-hero.jpg';

const WhoWeAreSection = () => {
  return (
    <section className="relative py-16 md:py-24 bg-[#0B0816] overflow-hidden border-b border-white/10">
      <div className="relative z-10 container">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
          {/* Left Visual Column */}
          <div className="lg:col-span-6 order-2 lg:order-1">
            <div className="rounded-3xl bg-[#120D24] border border-white/10 shadow-[0_16px_45px_rgba(0,0,0,0.06)] p-3 sm:p-4 overflow-hidden">
              <img
                src={EngineeringTeamImg}
                alt="Xortican Techlogic Software Engineering Workspace"
                className="w-full aspect-[16/10] rounded-2xl object-cover"
              />
            </div>

            <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="bg-[#120D24] border border-white/10 rounded-2xl p-4 flex items-center gap-3.5">
                <div className="w-10 h-10 rounded-xl bg-[#2D1B4E] text-[#A855F7] flex items-center justify-center shrink-0">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs font-bold text-white">Gandhipuram, Coimbatore</p>
                  <p className="text-xs text-[#9CA3AF]">Tamil Nadu, India · Engineering Hub</p>
                </div>
              </div>

              <div className="bg-[#120D24] border border-white/10 rounded-2xl p-4 flex items-center gap-3.5">
                <div className="w-10 h-10 rounded-xl bg-[#16243B] text-[#22D3EE] flex items-center justify-center shrink-0">
                  <Layers className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs font-bold text-white">Four Core Disciplines</p>
                  <p className="text-xs text-[#9CA3AF]">Strategy, Engineering, Design &amp; AI</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Editorial Column */}
          <div className="lg:col-span-6 order-1 lg:order-2">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#16243B] text-[#22D3EE] text-xs font-bold uppercase tracking-widest mb-5">
              <span className="w-2 h-2 rounded-full bg-[#22D3EE]" />
              <span>Who We Are</span>
            </span>

            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white tracking-tight leading-tight mb-6">
              Engineering Precision Meets{' '}
              <span className="heading-highlight text-[#A855F7]">Practical Techlogic</span>
            </h2>

            <div className="space-y-4 text-[#9CA3AF] text-base leading-relaxed">
              <p>
                With engineering roots in Coimbatore stretching back to 2015, Xortican Techlogic (Xortican Technologies) is a software development and technology solutions company specializing in custom digital platforms, web and mobile engineering, and enterprise automation.
              </p>
              <p>
                Beyond bespoke web portals built with React, Next.js, Node.js, and Python/FastAPI, our engineering work encompasses structured business software—including CRM &amp; ERP systems, Hospital and School Management Systems, Project Management platforms, Document Control tools, and real-time fleet dispatch apps.
              </p>
              <p>
                We approach every challenge by aligning technical architecture with real operational workflows—uniting clean frontend craft, dependable backend logic, cloud scalability, and embedded AI so software remains fast, intuitive, and maintainable.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhoWeAreSection;
