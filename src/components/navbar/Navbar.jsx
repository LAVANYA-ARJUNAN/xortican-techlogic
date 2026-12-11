import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ChevronDown } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import BrandLogo from '../BrandLogo';
import ServicesMegaMenu from './ServicesMegaMenu';
import EnquiryModal from './EnquiryModal';

const Navbar = () => {
  const location = useLocation();
  const [isMegaMenuOpen, setIsMegaMenuOpen] = useState(false);
  const [isEnquiryOpen, setIsEnquiryOpen] = useState(false);
  const [activeTab, setActiveTab] = useState('Core Services');
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [expandedCategory, setExpandedCategory] = useState(null);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setIsScrolled(window.scrollY > 16);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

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
      active ? 'text-[#C084FC] font-semibold' : 'text-[#D4D4D8] font-medium hover:text-[#C084FC]'
    } text-xs xl:text-sm transition-colors inline-block whitespace-nowrap py-1`;
  };

  const getNavUnderline = (path) => {
    const active = isLinkActive(path);
    return `absolute left-0 -bottom-0.5 h-0.5 rounded-full bg-gradient-to-r from-[#8B5CF6] to-[#22D3EE] transition-all duration-300 ${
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
    setExpandedCategory(null);
  };

  useEffect(() => {
    document.body.style.overflow = isMobileMenuOpen ? 'hidden' : 'unset';
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isMobileMenuOpen]);

  const toggleCategory = (category) => {
    setExpandedCategory(expandedCategory === category ? null : category);
  };

  return (
    <>
      <nav
        className={`sticky top-0 left-0 right-0 z-50 w-full h-[72px] xl:h-[76px] transition-all duration-300 border-b ${
          isScrolled
            ? 'bg-[#0B0816]/95 backdrop-blur-xl border-white/15 shadow-[0_8px_32px_rgba(0,0,0,0.6)]'
            : 'bg-[#0B0816]/85 backdrop-blur-xl border-white/10 shadow-[0_4px_24px_rgba(0,0,0,0.35)]'
        }`}
      >
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="container h-full flex items-center justify-between relative"
        >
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
              className="static h-full flex items-center"
              onMouseEnter={() => {
                setActiveTab(getActiveServiceDomain());
                setIsMegaMenuOpen(true);
              }}
              onMouseLeave={() => setIsMegaMenuOpen(false)}
            >
              <Link
                to="/services"
                onClick={() => setIsMegaMenuOpen(false)}
                className={`group relative transition-colors text-xs xl:text-sm inline-flex items-center gap-1 whitespace-nowrap py-1 cursor-pointer ${
                  isServicesActive
                    ? 'text-[#C084FC] font-semibold'
                    : 'text-[#D4D4D8] font-medium hover:text-[#C084FC]'
                }`}
              >
                <span>Services</span>
                <ChevronDown
                  className={`w-3.5 h-3.5 transition-transform duration-300 ${
                    isMegaMenuOpen ? 'rotate-180 text-[#C084FC]' : ''
                  }`}
                />
                <span
                  className={`absolute left-0 -bottom-0.5 h-0.5 rounded-full bg-gradient-to-r from-[#8B5CF6] to-[#22D3EE] transition-all duration-300 ${
                    isServicesActive ? 'w-full' : 'w-0 group-hover:w-full'
                  }`}
                ></span>
              </Link>

              {/* Mega Menu Content with smooth fade & slide */}
              <AnimatePresence>
                {isMegaMenuOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 8 }}
                    transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                    className="contents"
                  >
                    <ServicesMegaMenu
                      activeTab={activeTab}
                      setActiveTab={setActiveTab}
                      onClose={() => setIsMegaMenuOpen(false)}
                    />
                  </motion.div>
                )}
              </AnimatePresence>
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
              className="hidden lg:inline-flex items-center gap-1.5 btn-gradient text-white px-4 xl:px-5 py-2.5 rounded-full text-xs xl:text-sm font-semibold transition-all duration-200 hover:scale-[1.03] active:scale-[0.98] whitespace-nowrap cursor-pointer"
            >
              Let&apos;s Talk →
            </button>

            <button
              type="button"
              aria-label="Toggle navigation menu"
              className="lg:hidden text-white z-60 p-2 cursor-pointer"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
              <div className="w-6 h-5 relative flex flex-col justify-between">
                <span
                  className={`w-full h-0.5 bg-white transition-all duration-300 ${
                    isMobileMenuOpen ? 'rotate-45 translate-y-2' : ''
                  }`}
                ></span>
                <span
                  className={`w-full h-0.5 bg-white transition-all duration-300 ${
                    isMobileMenuOpen ? 'opacity-0' : ''
                  }`}
                ></span>
                <span
                  className={`w-full h-0.5 bg-white transition-all duration-300 ${
                    isMobileMenuOpen ? '-rotate-45 -translate-y-2' : ''
                  }`}
                ></span>
              </div>
            </button>
          </div>
        </motion.div>
      </nav>

      {/* 4. Mobile Menu Overlay */}
      <div
        className={`fixed inset-0 bg-[#0B0816]/98 backdrop-blur-xl z-40 transform transition-transform duration-300 lg:hidden ${
          isMobileMenuOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        <div className="container flex flex-col h-full pt-24 overflow-y-auto pb-10">
          <ul className="space-y-4 mb-8">
            <li className="text-[#9CA3AF] text-xs font-bold uppercase tracking-widest pb-2 border-b border-white/10">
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
              const active =
                item.path === '/services' ? isServicesRouteActive : isLinkActive(item.path);
              return (
                <li key={item.path}>
                  <Link
                    to={item.path}
                    onClick={closeMobileMenu}
                    className={`text-xl font-semibold py-2 px-3 rounded-xl flex items-center justify-between transition-colors ${
                      active
                        ? 'bg-[#2D1B4E] text-[#C084FC]'
                        : 'text-white hover:bg-[#16102C]'
                    }`}
                  >
                    <span>{item.label}</span>
                    {active && <span className="w-2 h-2 rounded-full bg-[#22D3EE]"></span>}
                  </Link>
                </li>
              );
            })}

            <li className="pt-6 text-[#9CA3AF] text-xs font-bold uppercase tracking-widest border-t border-white/10">
              Our Services
            </li>

            {Object.keys(servicesDatas).map((category) => {
              const domainActive = isDomainRouteActive(category);
              return (
                <li key={category} className="border-b border-white/10 pb-3">
                  <div className="w-full flex justify-between items-center py-1.5">
                    <Link
                      to={domainRouteMap[category]}
                      onClick={closeMobileMenu}
                      className={`text-lg font-semibold transition-colors inline-flex items-center gap-2 ${
                        domainActive || expandedCategory === category
                          ? 'text-[#C084FC]'
                          : 'text-white'
                      }`}
                    >
                      <span>{category}</span>
                      {domainActive && (
                        <span className="w-2 h-2 rounded-full bg-[#22D3EE]" aria-hidden="true" />
                      )}
                    </Link>
                    <button
                      type="button"
                      onClick={() => toggleCategory(category)}
                      className="p-2 text-[#C084FC] cursor-pointer"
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
                      expandedCategory === category ? 'max-h-96 mt-2 opacity-100' : 'max-h-0 opacity-0'
                    }`}
                  >
                    <ul className="pl-4 space-y-2.5 border-l-2 border-[#2D1B4E]">
                      {servicesDatas[category].map((item) => {
                        const subPath = `/services/${slugify(item)}`;
                        const isSubActive = location.pathname === subPath;
                        return (
                          <li key={item}>
                            <Link
                              to={subPath}
                              onClick={closeMobileMenu}
                              className={`text-sm transition-colors flex items-center justify-between py-1.5 px-2.5 rounded-lg ${
                                isSubActive
                                  ? 'bg-[#2D1B4E] text-[#C084FC] font-semibold'
                                  : 'text-[#9CA3AF] hover:text-[#C084FC]'
                              }`}
                            >
                              <span>{item}</span>
                              {isSubActive && (
                                <span
                                  className="w-1.5 h-1.5 rounded-full bg-[#22D3EE]"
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

          <button
            type="button"
            onClick={() => {
              closeMobileMenu();
              setIsEnquiryOpen(true);
            }}
            className="w-full btn-gradient text-white py-3.5 rounded-full font-semibold text-base text-center transition-all block cursor-pointer"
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
