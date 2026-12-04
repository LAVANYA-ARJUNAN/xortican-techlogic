import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ChevronDown, ArrowRight } from 'lucide-react';
import BrandLogo from '../BrandLogo';

const Navbar = () => {
  const location = useLocation();
  const [isMegaMenuOpen, setIsMegaMenuOpen] = useState(false);
  const [activeTab, setActiveTab] = useState('Strategy');
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [expandedCategory, setExpandedCategory] = useState(null);

  const isLinkActive = (path) => {
    if (path === '/') return location.pathname === '/';
    if (path === '/careers') {
      return location.pathname === '/careers' || location.pathname === '/career';
    }
    return location.pathname === path || location.pathname.startsWith(`${path}/`);
  };

  const isServicesActive =
    isMegaMenuOpen ||
    location.pathname === '/services' ||
    location.pathname.startsWith('/services/') ||
    location.pathname.startsWith('/methods') ||
    ['/strategy', '/engineering', '/design', '/ai-and-data'].includes(location.pathname);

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
      <nav className="sticky top-0 left-0 right-0 z-50 w-full h-[72px] xl:h-[76px] bg-white/95 backdrop-blur-md border-b border-[#E8ECF3] shadow-[0_2px_16px_rgba(32,43,69,0.04)]">
        <div className="container h-full flex items-center justify-between relative">
        {/* 1. Logo (Left) */}
        <div className="flex items-center z-60 shrink-0">
          <Link to="/" aria-label="Xortican Technologies Home" className="flex items-center">
            <BrandLogo size="sm" />
          </Link>
        </div>

        {/* 2. Desktop Navigation (Center) */}
        <ul className="hidden lg:flex items-center h-full gap-3.5 xl:gap-5 2xl:gap-6">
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
              setActiveTab('Core Services');
              setIsMegaMenuOpen(true);
            }}
            onMouseLeave={() => setIsMegaMenuOpen(false)}
          >
            <Link
              to="/services"
              onClick={() => setIsMegaMenuOpen(false)}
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
            </Link>

            {/* Mega Menu Content */}
            {isMegaMenuOpen && (
              <div className="absolute top-full left-0 w-full bg-white border border-[#E8ECF3] rounded-b-2xl shadow-[0_20px_50px_rgba(32,43,69,0.10)] flex min-h-96 overflow-hidden">
                {/* Left Side: Categories */}
                <div className="w-1/3 border-r border-[#E8ECF3] py-8 px-10 bg-[#F7F9FC]">
                  <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#667085] mb-6">
                    Service Domains
                  </p>
                  <ul className="space-y-3">
                    {Object.keys(servicesDatas).map((category) => (
                      <li
                        key={category}
                        onMouseEnter={() => setActiveTab(category)}
                        className={`text-base font-semibold flex justify-between items-center px-4 py-2.5 rounded-xl transition-all duration-200 cursor-pointer ${
                          activeTab === category
                            ? 'bg-[#E6F5FB] text-[#0894CC]'
                            : 'text-[#202B45] hover:bg-white hover:text-[#0894CC]'
                        }`}
                      >
                        <Link
                          to={category === 'Core Services' ? '/services' : `/${slugify(category)}`}
                          onClick={() => setIsMegaMenuOpen(false)}
                          className="grow"
                        >
                          {category}
                        </Link>
                        {activeTab === category && <ArrowRight className="w-4 h-4 text-[#0894CC]" />}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Right Side: Capabilities & Methods */}
                <div className="w-2/3 py-10 px-14 grid grid-cols-2 gap-12 bg-white">
                  <div>
                    <h4 className="text-[#667085] text-xs font-bold uppercase tracking-[0.2em] mb-6">
                      {activeTab === 'Core Services' ? 'Web & Digital Services' : 'Capabilities'}
                    </h4>
                    <ul className="space-y-4">
                      {(servicesDatas[activeTab] || servicesDatas['Core Services']).map((item) => (
                        <li key={item}>
                          <Link
                            to={`/services/${slugify(item)}`}
                            onClick={() => setIsMegaMenuOpen(false)}
                            className="text-[#202B45] hover:text-[#0894CC] text-base font-medium inline-flex items-center gap-2 transition-colors"
                          >
                            <span className="w-1.5 h-1.5 rounded-full bg-[#F28533]/50"></span>
                            <span>{item}</span>
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h4 className="text-[#667085] text-xs font-bold uppercase tracking-[0.2em] mb-6">
                      Explore &amp; Methods
                    </h4>
                    <ul className="space-y-4">
                      <li>
                        <Link
                          to="/services"
                          onClick={() => setIsMegaMenuOpen(false)}
                          className="text-[#0894CC] hover:text-[#0679A8] text-base font-semibold inline-flex items-center gap-2 transition-colors"
                        >
                          <span className="w-1.5 h-1.5 rounded-full bg-[#0894CC]"></span>
                          <span>All 6 Core Services →</span>
                        </Link>
                      </li>
                      {['Design Thinking', 'Lean Product Development', 'Agile Delivery'].map((method) => (
                        <li key={method}>
                          <Link
                            to={`/methods/${slugify(method)}`}
                            onClick={() => setIsMegaMenuOpen(false)}
                            className="text-[#667085] hover:text-[#F28533] text-base font-medium inline-flex items-center gap-2 transition-colors"
                          >
                            <span className="w-1.5 h-1.5 rounded-full bg-[#F28533]/75"></span>
                            <span>{method}</span>
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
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

        {/* 3. CTA (Right) & Mobile Toggle */}
        <div className="flex items-center gap-4 shrink-0">
          <Link
            to="/contact"
            className="hidden lg:inline-flex items-center gap-1.5 bg-[#0894CC] text-white px-5 py-2.5 rounded-full text-xs xl:text-sm font-semibold hover:bg-[#0679A8] transition-colors shadow-[0_8px_20px_-4px_rgba(8,148,204,0.4)] whitespace-nowrap"
          >
            Let&apos;s Talk →
          </Link>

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

      {/* Fixed Header Spacer */}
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

              <li className="pt-6 text-[#667085] text-xs font-bold uppercase tracking-widest border-t border-[#E8ECF3]">
                Our Services
              </li>

              {Object.keys(servicesDatas).map((category) => (
                <li key={category} className="border-b border-[#E8ECF3] pb-3">
                  <div className="w-full flex justify-between items-center py-1.5">
                    <Link
                      to={category === 'Core Services' ? '/services' : `/${slugify(category)}`}
                      onClick={closeMobileMenu}
                      className={`text-lg font-semibold transition-colors ${
                        expandedCategory === category ? 'text-[#0894CC]' : 'text-[#202B45]'
                      }`}
                    >
                      {category}
                    </Link>
                    <button
                      type="button"
                      onClick={() => toggleCategory(category)}
                      className="p-2 text-[#0894CC] cursor-pointer"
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
                    <ul className="pl-4 space-y-2.5 border-l-2 border-[#E6F5FB]">
                      {servicesDatas[category].map((item) => (
                        <li key={item}>
                          <Link
                            to={`/services/${slugify(item)}`}
                            onClick={closeMobileMenu}
                            className="text-[#667085] text-sm hover:text-[#0894CC] transition-colors block py-1"
                          >
                            {item}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                </li>
              ))}
            </ul>

              <Link
                to="/contact"
                onClick={closeMobileMenu}
                className="w-full bg-[#0894CC] text-white py-3.5 rounded-full font-semibold text-base text-center shadow-[0_10px_25px_-5px_rgba(8,148,204,0.4)] hover:bg-[#0679A8] transition-colors block"
              >
                Let&apos;s Talk →
              </Link>
            </div>
          </div>
    </>
  );
};

export default Navbar;
