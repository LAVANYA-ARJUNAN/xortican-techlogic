import { useState, useEffect, useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ChevronDown } from 'lucide-react';
import BrandLogo from '../BrandLogo';
import ServicesMegaMenu from './ServicesMegaMenu';
import EnquiryModal from './EnquiryModal';

const Navbar = () => {
  const location = useLocation();
  const [isMegaMenuOpen, setIsMegaMenuOpen] = useState(false);
  const [isEnquiryOpen, setIsEnquiryOpen] = useState(false);
  const [activeTab, setActiveTab] = useState('Core Services');
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isMobileServicesOpen, setIsMobileServicesOpen] = useState(false);
  const [expandedCategory, setExpandedCategory] = useState(null);
  const megaMenuRef = useRef(null);

  const isLinkActive = (path) => {
    if (path === '/') return location.pathname === '/';
    if (path === '/careers') {
      return location.pathname === '/careers' || location.pathname === '/career';
    }
    return location.pathname === path || location.pathname.startsWith(`${path}/`);
  };

  const isServicesRouteActive =
    location.pathname === '/services' ||
    location.pathname.startsWith('/services/') ||
    location.pathname.startsWith('/methods') ||
    ['/strategy', '/engineering', '/design', '/ai-and-data', '/solutions'].includes(
      location.pathname
    );

  const isServicesActive = isMegaMenuOpen || isServicesRouteActive;

  const getNavLinkStyle = (path) => {
    const active = isLinkActive(path);
    return `group relative ${
      active ? 'text-[#0894CC] font-semibold' : 'text-[#202B45] font-medium hover:text-[#0894CC]'
    } text-xs xl:text-sm transition-colors inline-block whitespace-nowrap py-1`;
  };

  const getNavUnderline = (path) => {
    const active = isLinkActive(path);
    return `absolute left-0 -bottom-0.5 h-0.5 rounded-full bg-[#0894CC] transition-all duration-300 ${
      active ? 'w-full' : 'w-0 group-hover:w-full'
    }`;
  };

  const coreServicesMenu = [
    { label: 'Website Development', slug: 'website-development' },
    { label: 'E-Commerce Development', slug: 'e-commerce-development' },
    { label: 'UI/UX Design', slug: 'uiux-design' },
    { label: 'Custom Web Applications', slug: 'custom-web-applications' },
    { label: 'SEO & Website Optimization', slug: 'seo-and-website-optimization' },
    { label: 'Website Maintenance', slug: 'website-maintenance' },
  ];

  const servicesDatas = {
    'Core Services': coreServicesMenu.map((item) => item.label),
    Strategy: ['Digital Product Strategy', 'Product Discovery', 'Rapid Prototyping', 'Technology Strategy'],
    Engineering: ['Frontend Development', 'Web Development', 'Mobile Apps', 'Cloud Architecture', 'Quality Assurance'],
    Design: ['UI/UX Design', 'Brand Identity', 'Product Design', 'User Research'],
    'AI & Data': ['Machine Learning', 'Data Analytics', 'Generative AI', 'Big Data'],
  };

  const slugify = (text) =>
    text
      .toLowerCase()
      .replace(/&/g, 'and')
      .replace(/\s+/g, '-')
      .replace(/[^\w-]+/g, '')
      .replace(/--+/g, '-');

  const domainRouteMap = {
    'Core Services': '/services',
    Strategy: '/strategy',
    Engineering: '/engineering',
    Design: '/design',
    'AI & Data': '/ai-and-data',
  };

  const isDomainRouteActive = (category) => {
    if (location.pathname === domainRouteMap[category]) return true;
    return (servicesDatas[category] || []).some(
      (item) => location.pathname === `/services/${slugify(item)}`
    );
  };

  const getActiveServiceDomain = () => {
    if (location.pathname === '/services') return 'Core Services';
    return (
      Object.keys(servicesDatas).find((category) => isDomainRouteActive(category)) || 'Core Services'
    );
  };

  const closeMobileMenu = () => {
    setIsMobileMenuOpen(false);
    setIsMobileServicesOpen(false);
    setExpandedCategory(null);
  };

  useEffect(() => {
    document.body.style.overflow = isMobileMenuOpen ? 'hidden' : 'unset';
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isMobileMenuOpen]);

  useEffect(() => {
    if (!isMegaMenuOpen) return undefined;

    const handlePointerDown = (event) => {
      if (megaMenuRef.current && !megaMenuRef.current.contains(event.target)) {
        setIsMegaMenuOpen(false);
      }
    };

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setIsMegaMenuOpen(false);
      }
    };

    document.addEventListener('pointerdown', handlePointerDown);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('pointerdown', handlePointerDown);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [isMegaMenuOpen]);

  const toggleCategory = (category) => {
    setExpandedCategory(expandedCategory === category ? null : category);
  };

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-50 w-full h-[72px] xl:h-[76px] border-b border-[#E8ECF3] shadow-[0_2px_16px_rgba(32,43,69,0.04)] ${
          isMobileMenuOpen ? 'bg-white' : 'bg-white/95 backdrop-blur-md'
        }`}
      >
        <div className="container h-full flex items-center justify-between relative">
        {/* 1. Logo (Left) */}
        <div className="flex items-center z-60 shrink-0">
          <Link
            to="/"
            onClick={closeMobileMenu}
            aria-label="Xortican Technologies Home"
            className="flex items-center"
          >
            <BrandLogo size="sm" />
          </Link>
        </div>

        {/* 2. Desktop Navigation (Center) */}
        <ul className="hidden lg:flex items-center h-full gap-3 xl:gap-5 2xl:gap-6">
          <li className="flex items-center">
            <Link to="/" className={getNavLinkStyle('/')}>
              Home
              <span className={getNavUnderline('/')}></span>
            </Link>
          </li>

          <li className="flex items-center">
            <Link to="/about" className={getNavLinkStyle('/about')}>
              About Us
              <span className={getNavUnderline('/about')}></span>
            </Link>
          </li>

          {/* Mega Menu Trigger */}
          <li
            ref={megaMenuRef}
            className="static h-full flex items-center"
            onPointerEnter={(e) => {
              if (e.pointerType === 'mouse') {
                setActiveTab(getActiveServiceDomain());
                setIsMegaMenuOpen(true);
              }
            }}
            onPointerLeave={(e) => {
              if (e.pointerType === 'mouse') {
                setIsMegaMenuOpen(false);
              }
            }}
          >
            <button
              type="button"
              aria-expanded={isMegaMenuOpen}
              onClick={() => {
                if (!isMegaMenuOpen) {
                  setActiveTab(getActiveServiceDomain());
                }
                setIsMegaMenuOpen((prev) => !prev);
              }}
              className={`group relative transition-colors text-xs xl:text-sm inline-flex items-center gap-1 whitespace-nowrap py-1 cursor-pointer ${
                isServicesActive
                  ? 'text-[#0894CC] font-semibold'
                  : 'text-[#202B45] font-medium hover:text-[#0894CC]'
              }`}
            >
              <span>Services</span>
              <ChevronDown
                className={`w-3.5 h-3.5 transition-transform duration-300 ${
                  isMegaMenuOpen ? 'rotate-180 text-[#0894CC]' : ''
                }`}
              />
              <span
                className={`absolute left-0 -bottom-0.5 h-0.5 rounded-full bg-[#0894CC] transition-all duration-300 ${
                  isServicesActive ? 'w-full' : 'w-0 group-hover:w-full'
                }`}
              ></span>
            </button>

            {/* Mega Menu Content */}
            {isMegaMenuOpen && (
              <ServicesMegaMenu
                activeTab={activeTab}
                setActiveTab={setActiveTab}
                onClose={() => setIsMegaMenuOpen(false)}
              />
            )}
          </li>

          <li>
            <Link to="/portfolio" className={getNavLinkStyle('/portfolio')}>
              Portfolio
              <span className={getNavUnderline('/portfolio')}></span>
            </Link>
          </li>
          <li>
            <Link to="/technologies" className={getNavLinkStyle('/technologies')}>
              Technologies
              <span className={getNavUnderline('/technologies')}></span>
            </Link>
          </li>
          <li>
            <Link to="/careers" className={getNavLinkStyle('/careers')}>
              Careers
              <span className={getNavUnderline('/careers')}></span>
            </Link>
          </li>
          <li>
            <Link to="/blog" className={getNavLinkStyle('/blog')}>
              Blog
              <span className={getNavUnderline('/blog')}></span>
            </Link>
          </li>
          <li>
            <Link to="/contact" className={getNavLinkStyle('/contact')}>
              Contact Us
              <span className={getNavUnderline('/contact')}></span>
            </Link>
          </li>
        </ul>

        {/* 3. CTA Enquiry Button (Right) & Mobile Toggle */}
        <div className="flex items-center gap-3 sm:gap-4 shrink-0">
          <button
            type="button"
            onClick={() => setIsEnquiryOpen(true)}
            className="hidden lg:inline-flex items-center gap-1.5 bg-[#0894CC] text-white px-4 xl:px-5 py-2.5 rounded-full text-xs xl:text-sm font-semibold hover:bg-[#0679A8] transition-colors shadow-[0_8px_20px_-4px_rgba(8,148,204,0.4)] whitespace-nowrap cursor-pointer"
          >
            Let&apos;s Talk →
          </button>

          <button
            type="button"
            aria-label="Toggle navigation menu"
            className="lg:hidden text-[#202B45] z-60 p-2 cursor-pointer"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            <div className="w-6 h-5 relative flex flex-col justify-between">
              <span
                className={`w-full h-0.5 bg-[#202B45] transition-all duration-300 ${
                  isMobileMenuOpen ? 'rotate-45 translate-y-2' : ''
                }`}
              ></span>
              <span
                className={`w-full h-0.5 bg-[#202B45] transition-all duration-300 ${
                  isMobileMenuOpen ? 'opacity-0' : ''
                }`}
              ></span>
              <span
                className={`w-full h-0.5 bg-[#202B45] transition-all duration-300 ${
                  isMobileMenuOpen ? '-rotate-45 -translate-y-2' : ''
                }`}
              ></span>
            </div>
          </button>
        </div>
        </div>
      </nav>

      {/* Fixed Navbar Spacer */}
      <div aria-hidden="true" className="h-[72px] xl:h-[76px] w-full shrink-0" />

      {/* 4. Mobile Menu Overlay */}
      <div
        className={`fixed inset-0 bg-white z-40 transform transition-transform duration-300 lg:hidden ${
          isMobileMenuOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
          <div className="container flex flex-col h-full pt-24 overflow-y-auto pb-10">
            <ul className="space-y-4 mb-8">
              <li className="text-[#667085] text-xs font-bold uppercase tracking-widest pb-2 border-b border-[#E8ECF3]">
                Main Menu
              </li>

              {[
                { label: 'Home', path: '/' },
                { label: 'About Us', path: '/about' },
                { label: 'Services', path: '/services' },
                { label: 'Portfolio', path: '/portfolio' },
                { label: 'Technologies', path: '/technologies' },
                { label: 'Careers', path: '/careers' },
                { label: 'Blog', path: '/blog' },
                { label: 'Contact Us', path: '/contact' },
              ].map((item) => {
                if (item.path === '/services') {
                  return (
                    <li key={item.path}>
                      <button
                        type="button"
                        onClick={() => setIsMobileServicesOpen((prev) => !prev)}
                        aria-expanded={isMobileServicesOpen}
                        className={`w-full text-xl font-semibold py-2 px-3 rounded-xl flex items-center justify-between transition-colors cursor-pointer ${
                          isServicesRouteActive || isMobileServicesOpen
                            ? 'bg-[#E6F5FB] text-[#0894CC]'
                            : 'text-[#202B45] hover:bg-[#F7F9FC]'
                        }`}
                      >
                        <span className="flex items-center gap-2">
                          <span>{item.label}</span>
                          {isServicesRouteActive && (
                            <span className="w-2 h-2 rounded-full bg-[#F28533]" aria-hidden="true" />
                          )}
                        </span>
                        <ChevronDown
                          className={`w-5 h-5 transition-transform duration-300 ${
                            isMobileServicesOpen ? 'rotate-180 text-[#0894CC]' : 'text-[#667085]'
                          }`}
                        />
                      </button>

                      {isMobileServicesOpen && (
                        <ul className="mt-2 ml-3 pl-3.5 border-l-2 border-[#E6F5FB] space-y-2.5">
                          <li>
                            <Link
                              to="/services"
                              onClick={closeMobileMenu}
                              className={`text-sm font-semibold py-1.5 px-2.5 rounded-lg flex items-center justify-between transition-colors ${
                                location.pathname === '/services'
                                  ? 'bg-[#E6F5FB] text-[#0894CC]'
                                  : 'text-[#0894CC] hover:bg-[#F7F9FC]'
                              }`}
                            >
                              <span>All Services Overview →</span>
                              {location.pathname === '/services' && (
                                <span className="w-1.5 h-1.5 rounded-full bg-[#F28533]" aria-hidden="true" />
                              )}
                            </Link>
                          </li>

                          {Object.keys(servicesDatas).map((category) => {
                            const domainActive = isDomainRouteActive(category);
                            return (
                              <li key={category} className="border-b border-[#E8ECF3] last:border-b-0 pb-2">
                                <div className="w-full flex justify-between items-center py-1">
                                  <Link
                                    to={domainRouteMap[category]}
                                    onClick={closeMobileMenu}
                                    className={`text-base font-semibold transition-colors inline-flex items-center gap-2 ${
                                      domainActive || expandedCategory === category
                                        ? 'text-[#0894CC]'
                                        : 'text-[#202B45]'
                                    }`}
                                  >
                                    <span>{category}</span>
                                    {domainActive && (
                                      <span
                                        className="w-2 h-2 rounded-full bg-[#F28533]"
                                        aria-hidden="true"
                                      />
                                    )}
                                  </Link>
                                  <button
                                    type="button"
                                    onClick={() => toggleCategory(category)}
                                    className="p-1.5 text-[#0894CC] cursor-pointer"
                                    aria-label={`Toggle ${category}`}
                                  >
                                    <ChevronDown
                                      className={`w-4 h-4 transition-transform duration-300 ${
                                        expandedCategory === category ? 'rotate-180' : ''
                                      }`}
                                    />
                                  </button>
                                </div>

                                <div
                                  className={`overflow-hidden transition-all duration-300 ${
                                    expandedCategory === category
                                      ? 'max-h-96 mt-1.5 opacity-100'
                                      : 'max-h-0 opacity-0'
                                  }`}
                                >
                                  <ul className="pl-3 space-y-2 border-l-2 border-[#E6F5FB]">
                                    {servicesDatas[category].map((subItem) => {
                                      const subPath = `/services/${slugify(subItem)}`;
                                      const isSubActive = location.pathname === subPath;
                                      return (
                                        <li key={subItem}>
                                          <Link
                                            to={subPath}
                                            onClick={closeMobileMenu}
                                            className={`text-sm transition-colors flex items-center justify-between py-1 px-2.5 rounded-lg ${
                                              isSubActive
                                                ? 'bg-[#E6F5FB] text-[#0894CC] font-semibold'
                                                : 'text-[#667085] hover:text-[#0894CC]'
                                            }`}
                                          >
                                            <span>{subItem}</span>
                                            {isSubActive && (
                                              <span
                                                className="w-1.5 h-1.5 rounded-full bg-[#F28533]"
                                                aria-hidden="true"
                                              />
                                            )}
                                          </Link>
                                        </li>
                                      );
                                    })}
                                  </ul>
                                </div>
                              </li>
                            );
                          })}
                        </ul>
                      )}
                    </li>
                  );
                }

                const active = isLinkActive(item.path);
                return (
                  <li key={item.path}>
                    <Link
                      to={item.path}
                      onClick={closeMobileMenu}
                      className={`text-xl font-semibold py-2 px-3 rounded-xl flex items-center justify-between transition-colors ${
                        active ? 'bg-[#E6F5FB] text-[#0894CC]' : 'text-[#202B45] hover:bg-[#F7F9FC]'
                      }`}
                    >
                      <span>{item.label}</span>
                      {active && <span className="w-2 h-2 rounded-full bg-[#F28533]"></span>}
                    </Link>
                  </li>
                );
              })}
            </ul>

              <button
                type="button"
                onClick={() => {
                  closeMobileMenu();
                  setIsEnquiryOpen(true);
                }}
                className="w-full bg-[#0894CC] text-white py-3.5 rounded-full font-semibold text-base text-center shadow-[0_10px_25px_-5px_rgba(8,148,204,0.4)] hover:bg-[#0679A8] transition-colors block cursor-pointer"
              >
                Let&apos;s Talk →
              </button>
            </div>
          </div>

          <EnquiryModal isOpen={isEnquiryOpen} onClose={() => setIsEnquiryOpen(false)} />
    </>
  );
};

export default Navbar;
