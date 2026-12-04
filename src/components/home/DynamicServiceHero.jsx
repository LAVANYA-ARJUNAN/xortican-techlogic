import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Code2, Palette, Smartphone, Bot, Cloud, Compass } from 'lucide-react';
import Fronend from '../../assets/course/Frontend.jpg';
import uiuxdesign from '../../assets/course/UIUX.jpg';
import Appdev from '../../assets/course/App Development.jpg';
import AI from '../../assets/course/AI&ML.jpg';
import CloudImg from '../../assets/course/Cloud Computing .jpg';

const SERVICES_DATA = [
  {
    id: 1,
    category: 'Engineering',
    title: 'Frontend Development',
    description:
      'We create modern, responsive, and engaging user interfaces that deliver seamless experiences across all devices and browsers.',
    image: Fronend,
    link: '/services/frontend-development',
    icon: Code2,
  },
  {
    id: 2,
    category: 'Creative',
    title: 'UI/UX Designing',
    description:
      'Pixel-perfect interfaces designed to convert. We focus on high-end aesthetics and seamless user journeys.',
    image: uiuxdesign,
    link: '/services/uiux-design',
    icon: Palette,
  },
  {
    id: 3,
    category: 'Mobile',
    title: 'App Development',
    description:
      'Native and cross-platform mobile solutions that provide seamless performance across iOS and Android.',
    image: Appdev,
    link: '/services/mobile-apps',
    icon: Smartphone,
  },
  {
    id: 4,
    category: 'Intelligence',
    title: 'AI Integration',
    description:
      'Empowering businesses with custom AI models and automated workflows to stay ahead of the curve.',
    image: AI,
    link: '/services/machine-learning',
    icon: Bot,
  },
  {
    id: 5,
    category: 'Infrastructure',
    title: 'Cloud Solutions',
    description:
      'Architecting resilient, secure, and auto-scaling cloud environments using AWS and Google Cloud for maximum uptime.',
    image: CloudImg,
    link: '/services/cloud-architecture',
    icon: Cloud,
  },
  {
    id: 6,
    category: 'Identity',
    title: 'Brand Strategy',
    description:
      'Defining digital identities that resonate. From logo systems to brand voice, we build the foundation for market authority.',
    image: uiuxdesign,
    link: '/services/brand-identity',
    icon: Compass,
  },
];

const DynamicServiceHero = () => {
  const [showAll, setShowAll] = useState(false);
  const navigate = useNavigate();

  const visibleServices = showAll ? SERVICES_DATA : SERVICES_DATA.slice(0, 3);

  return (
    <section id="services-overview" className="py-16 md:py-24 bg-[#F7F9FC] w-full overflow-hidden border-b border-[#E8ECF3]">
      <div className="container">

        {/* Header */}
        <div className="mb-14 md:mb-16 text-center max-w-2xl mx-auto">
          <span className="inline-block px-4 py-1.5 rounded-full bg-[#FFF3E8] text-[#F28533] text-xs font-bold uppercase tracking-widest mb-4">
            What We Do
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-[#202B45] tracking-tight mb-4">
            Our Technology Services
          </h2>
          <p className="text-[#667085] text-base md:text-lg leading-relaxed">
            Delivering innovative digital solutions to help businesses move forward.
          </p>
        </div>

        {/* 3-Column White Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {visibleServices.map((service) => {
            const IconComponent = service.icon;
            return (
              <div
                key={service.id}
                onClick={() => navigate(service.link)}
                className="group bg-white border border-[#E8ECF3] rounded-2xl p-8 shadow-[0_6px_24px_rgba(32,43,69,0.04)] hover:border-[#0894CC]/50 hover:shadow-[0_14px_34px_rgba(8,148,204,0.12)] transition-all duration-300 flex flex-col justify-between cursor-pointer"
              >
                <div>
                  {/* Light-Blue Icon Badge + Category */}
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

                  {/* Short Grey Description */}
                  <p className="text-[#667085] text-sm leading-relaxed mb-6">
                    {service.description}
                  </p>
                </div>

                <div className="pt-4 border-t border-[#E8ECF3]">
                  <Link
                    to={service.link}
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

        {/* View All Expertise Toggle */}
        <div className="mt-14 flex justify-center">
          <button
            type="button"
            onClick={() => setShowAll((prev) => !prev)}
            className="px-8 py-3.5 bg-white text-[#202B45] font-semibold text-sm border border-[#E8ECF3] rounded-full hover:bg-[#E6F5FB] hover:text-[#0894CC] hover:border-[#0894CC]/30 transition-colors cursor-pointer flex items-center gap-2 shadow-xs"
          >
            <span>{showAll ? 'Show Featured Services' : 'View All Expertise'}</span>
            <span>{showAll ? '↑' : '↓'}</span>
          </button>
        </div>

      </div>
    </section>
  );
};

export default DynamicServiceHero;
