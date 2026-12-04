import { Link, useNavigate } from 'react-router-dom';
import {
  Globe,
  ShoppingCart,
  Palette,
  LayoutDashboard,
  Gauge,
  ShieldCheck,
} from 'lucide-react';
import { CORE_SERVICES } from '../../data/servicesData';

const ICON_MAP = {
  Globe,
  ShoppingCart,
  Palette,
  LayoutDashboard,
  Gauge,
  ShieldCheck,
};

const DynamicServiceHero = () => {
  const navigate = useNavigate();

  return (
    <section id="services-overview" className="py-16 md:py-24 bg-[#F7F9FC] w-full overflow-hidden border-b border-[#E8ECF3]">
      <div className="container">
        {/* Header */}
        <div className="mb-14 md:mb-16 text-center max-w-2xl mx-auto">
          <span className="inline-block px-4 py-1.5 rounded-full bg-[#FFF3E8] text-[#F28533] text-xs font-bold uppercase tracking-widest mb-4">
            What We Do
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-[#202B45] tracking-tight mb-4">
            Our Web &amp; Digital <span className="text-[#5279D9]">Services</span>
          </h2>
          <p className="text-[#667085] text-base md:text-lg leading-relaxed">
            Six focused services designed to launch, optimize, and maintain high-performing digital platforms.
          </p>
        </div>

        {/* 3-Column White Cards Grid (All 6 Core Services) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {CORE_SERVICES.map((service) => {
            const IconComponent = ICON_MAP[service.iconName] || Globe;
            const link = `/services/${service.slug}`;
            return (
              <div
                key={service.id}
                onClick={() => navigate(service.link)}
                className="group bg-white border border-[#E8ECF3] rounded-2xl p-8 shadow-[0_6px_24px_rgba(32,43,69,0.04)] hover:border-[#0894CC]/50 hover:shadow-[0_14px_34px_rgba(8,148,204,0.12)] transition-all duration-300 flex flex-col justify-between cursor-pointer"
              >
                <div>
                  <div className="flex items-center justify-between gap-4 mb-6">
                    <div className="w-12 h-12 rounded-xl bg-[#E6F5FB] text-[#0894CC] flex items-center justify-center group-hover:bg-[#0894CC] group-hover:text-white transition-colors duration-300">
                      <IconComponent className="w-6 h-6" />
                    </div>
                    <span className="px-3 py-1 rounded-full bg-[#FFF3E8] border border-[#F28533]/25 text-[#D96E1E] text-[11px] font-semibold uppercase tracking-wider">
                      {service.category}
                    </span>
                  </div>

                  {/* Bold Navy Title */}
                  <h3 className="text-xl font-bold text-[#202B45] mb-3 group-hover:text-[#0894CC] transition-colors duration-300">
                    {service.title}
                  </h3>

                  <p className="text-[#667085] text-sm leading-relaxed mb-6">
                    {service.description}
                  </p>
                </div>

                <div className="pt-4 border-t border-[#E8ECF3]">
                  <Link
                    to={link}
                    onClick={(e) => e.stopPropagation()}
                    className="inline-flex items-center gap-2 text-[#0894CC] text-sm font-semibold hover:text-[#0679A8] transition-colors"
                  >
                    <span>Learn More</span>
                    <span className="group-hover:translate-x-1 transition-transform">→</span>
                  </Link>
                </div>
              </div>
            );
          })}
        </div>

        {/* View All Services Page Link */}
        <div className="mt-14 flex justify-center">
          <button
            type="button"
            onClick={() => setShowAll((prev) => !prev)}
            className="px-8 py-3.5 bg-white text-[#202B45] font-semibold text-sm border border-[#E8ECF3] rounded-full hover:bg-[#E6F5FB] hover:text-[#0894CC] hover:border-[#0894CC]/30 transition-colors cursor-pointer flex items-center gap-2 shadow-xs"
          >
            <span>Explore Full Services Page</span>
            <span>→</span>
          </Link>
        </div>
      </div>
    </section>
  );
};

export default DynamicServiceHero;
