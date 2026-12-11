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
    <section id="services-overview" className="scroll-mt-20 py-16 md:py-24 bg-[#0B0816] w-full overflow-hidden border-b border-white/10">
      <div className="container">
        {/* Header */}
        <div className="mb-14 md:mb-16 text-center max-w-2xl mx-auto">
          <span className="inline-block px-4 py-1.5 rounded-full bg-[#16243B] text-[#22D3EE] text-xs font-bold uppercase tracking-widest mb-4">
            What We Do
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white tracking-tight mb-4">
            Our Web &amp; Digital <span className="heading-highlight text-[#A855F7]">Services</span>
          </h2>
          <p className="text-[#9CA3AF] text-base md:text-lg leading-relaxed">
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
                onClick={() => navigate(link)}
                className="group bg-[#120D24] border border-white/10 rounded-2xl p-8 shadow-[0_6px_24px_rgba(0,0,0,0.04)] hover:border-[#A855F7]/50 hover:shadow-[0_14px_34px_rgba(168,85,247,0.12)] transition-all duration-300 flex flex-col justify-between cursor-pointer"
              >
                <div>
                  <div className="flex items-center justify-between gap-4 mb-6">
                    <div className="w-12 h-12 rounded-xl bg-[#2D1B4E] text-[#A855F7] flex items-center justify-center group-hover:bg-[#A855F7] group-hover:text-white transition-colors duration-300">
                      <IconComponent className="w-6 h-6" />
                    </div>
                    <span className="px-3 py-1 rounded-full bg-[#16243B] border border-[#22D3EE]/25 text-[#D96E1E] text-[11px] font-semibold uppercase tracking-wider">
                      {service.category}
                    </span>
                  </div>

                  {/* Bold Navy Title */}
                  <h3 className="text-xl font-bold text-white mb-3 group-hover:text-[#A855F7] transition-colors duration-300">
                    {service.title}
                  </h3>

                  <p className="text-[#9CA3AF] text-sm leading-relaxed mb-6">
                    {service.description}
                  </p>
                </div>

                <div className="pt-4 border-t border-white/10">
                  <Link
                    to={link}
                    onClick={(e) => e.stopPropagation()}
                    className="inline-flex items-center gap-2 text-[#A855F7] text-sm font-semibold hover:text-[#9333EA] transition-colors"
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
          <Link
            to="/services"
            className="px-8 py-3.5 bg-[#120D24] text-white font-semibold text-sm border border-white/10 rounded-full hover:bg-[#2D1B4E] hover:text-[#A855F7] hover:border-[#A855F7]/30 transition-colors cursor-pointer flex items-center gap-2 shadow-xs"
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
