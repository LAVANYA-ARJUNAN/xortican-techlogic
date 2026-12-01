import React, { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { technologyColumns } from '../../data/technologiesData';

const Navbar = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const activeTechSlug = new URLSearchParams(location.search).get('tech');
  const [isMegaMenuOpen, setIsMegaMenuOpen] = useState(false);
  const [isTechMenuOpen, setIsTechMenuOpen] = useState(false);
  const [activeTab, setActiveTab] = useState('Strategy');
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [expandedCategory, setExpandedCategory] = useState(null);

  // Helper to check active navigation state
  const isLinkActive = (path) => {
    if (path === '/') return location.pathname === '/';
    return location.pathname === path || location.pathname.startsWith(`${path}/`);
  };

  // Helper styles for active states
  const getNavLinkStyle = (path) => {
    const active = isLinkActive(path);
    return `group relative ${active ? 'text-green-400 font-bold' : 'text-white font-medium hover:text-green-300'} text-xs xl:text-sm transition-colors inline-block whitespace-nowrap`;
  };

  const getNavUnderline = (path) => {
    const active = isLinkActive(path);
    return `absolute left-0 -bottom-1 h-0.5 bg-green-400 transition-all duration-300 ${active ? 'w-full shadow-[0_0_8px_#22c55e]' : 'w-0 group-hover:w-full'}`;
  };

  // Data for the Menu - Consistent with your route structure
  const servicesDatas = {
    'Strategy': ['Digital Product Strategy', 'Product Discovery', 'Rapid Prototyping', 'Technology Strategy'],
    'Engineering': ['Frontend Development', 'Web Development', 'Mobile Apps', 'Cloud Architecture', 'Quality Assurance'],
    'Design': ['UI/UX Design', 'Brand Identity', 'Product Design', 'User Research'],
    'AI & Data': ['Machine Learning', 'Data Analytics', 'Generative AI', 'Big Data'],
  };

  // Improved Slugify: Handles "&" and spaces for clean URLs
  const slugify = (text) => {
    return text
      .toLowerCase()
      .replace(/&/g, 'and')
      .replace(/\s+/g, '-')
      .replace(/[^\w-]+/g, '')
      .replace(/--+/g, '-');
  };

  const closeMobileMenu = () => {
    setIsMobileMenuOpen(false);
    setExpandedCategory(null);
  };

  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
  }, [isMobileMenuOpen]);

  const toggleCategory = (category) => {
    setExpandedCategory(expandedCategory === category ? null : category);
  };

  // Styles
  const navLinkStyle = "group relative text-white text-xs xl:text-sm font-medium transition-colors inline-block whitespace-nowrap";
  const navUnderline = "absolute left-0 -bottom-1 w-0 h-0.5 bg-green-400 transition-all duration-300 group-hover:w-full";
  const megaUnderline = "absolute left-0 bottom-[-4px] w-0 h-[2px] bg-white transition-all duration-300 group-hover:w-full";

  return (
    <nav className="bg-[#0a0a0a] border-b border-gray-800 sticky top-0 z-50 px-6 md:px-8">
      <div className="max-w-7xl mx-auto flex items-center justify-between py-5 relative">

        {/* 1. Logo */}
        <div className="flex items-center gap-2 z-60 shrink-0">
          <Link to="/" className="text-xl xl:text-2xl font-bold text-white flex items-center gap-1 whitespace-nowrap">
            <span className="text-green-500 text-2xl xl:text-3xl font-black">X</span> xortican Tech Logic
          </Link>
        </div>

        {/* 2. Desktop Navigation */}
        <ul className="hidden lg:flex items-center gap-3.5 xl:gap-5 2xl:gap-7">
          <li>
            <Link to="/" className={getNavLinkStyle('/')}>
              Home
              <span className={getNavUnderline('/')}></span>
            </Link>
          </li>

          {/* Mega Menu Trigger */}
          <li
            className="static"
            onMouseEnter={() => setIsMegaMenuOpen(true)}
            onMouseLeave={() => setIsMegaMenuOpen(false)}
          >
            <button className={`group relative pb-7 -mb-7 transition-colors text-xs xl:text-sm font-medium flex items-center gap-1 whitespace-nowrap ${
              isMegaMenuOpen || location.pathname.startsWith('/services') || ['/strategy', '/engineering', '/design', '/ai-and-data'].includes(location.pathname)
                ? 'text-green-400 font-bold'
                : 'text-white'
            }`}>
              Services
              <span className={`transition-transform duration-300 ${isMegaMenuOpen ? 'rotate-180' : ''}`}>▾</span>
              <span className={`absolute left-0 bottom-2 h-0.5 bg-green-400 transition-all duration-300 ${
                isMegaMenuOpen || location.pathname.startsWith('/services') || ['/strategy', '/engineering', '/design', '/ai-and-data'].includes(location.pathname)
                  ? 'w-full shadow-[0_0_8px_#22c55e]'
                  : 'w-0 group-hover:w-full'
              }`}></span>
            </button>

            {/* Mega Menu Content */}
            {isMegaMenuOpen && (
              <div className="absolute top-full left-0 w-full bg-[#111111] border-b border-gray-800 shadow-2xl flex min-h-100 animate-in fade-in slide-in-from-top-2 duration-300">
                {/* Left Side: Categories */}
                <div className="w-1/3 border-r border-gray-800 py-10 px-12 bg-[#0d0d0d]">
                  <ul className="space-y-6">
                    {Object.keys(servicesDatas).map((category) => (
                      <li
                        key={category}
                        onMouseEnter={() => setActiveTab(category)}
                        className={`text-xl font-semibold flex justify-between items-center transition-all duration-300 cursor-pointer ${activeTab === category ? 'text-white translate-x-3' : 'text-gray-500 hover:text-gray-300'
                          }`}
                      >
                        <Link
                          to={`/${slugify(category)}`}
                          onClick={() => setIsMegaMenuOpen(false)}
                          className="grow"
                        >
                          {category}
                        </Link>
                        {activeTab === category && <span className="text-green-500 text-2xl">→</span>}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Right Side: Items */}
                <div className="w-2/3 py-14 px-20 grid grid-cols-2 gap-16">
                  <div>
                    <h4 className="text-gray-600 text-xs font-black uppercase tracking-[0.25em] mb-10">Capabilities</h4>
                    <ul className="space-y-6">
                      {servicesDatas[activeTab].map((item) => (
                        <li key={item}>
                          <Link
                            to={`/services/${slugify(item)}`}
                            onClick={() => setIsMegaMenuOpen(false)}
                            className="group relative text-white text-lg font-medium inline-block"
                          >
                            {item}
                            <span className={megaUnderline}></span>
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <h4 className="text-gray-600 text-xs font-black uppercase tracking-[0.25em] mb-10">Methods</h4>
                    <ul className="space-y-6">
                      {['Design Thinking', 'Lean Product Development', 'Agile Delivery'].map((method) => (
                        <li key={method}>
                          <Link
                            to={`/methods/${slugify(method)}`}
                            onClick={() => setIsMegaMenuOpen(false)}
                            className="group relative text-gray-400 text-lg font-medium inline-block hover:text-white transition-colors"
                          >
                            {method}
                            <span className="absolute left-0 -bottom-1 w-0 h-px bg-gray-400 transition-all duration-300 group-hover:w-full"></span>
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
            <Link to="/about" className={getNavLinkStyle('/about')}>
              About Us
              <span className={getNavUnderline('/about')}></span>
            </Link>
          </li>
          <li>
            <Link to="/solutions" className={getNavLinkStyle('/solutions')}>
              Solutions
              <span className={getNavUnderline('/solutions')}></span>
            </Link>
          </li>
          <li>
            <Link to="/portfolio" className={getNavLinkStyle('/portfolio')}>
              Portfolio
              <span className={getNavUnderline('/portfolio')}></span>
            </Link>
          </li>
          {/* Technologies Mega Menu Trigger */}
          <li
            className="static"
            onMouseEnter={() => setIsTechMenuOpen(true)}
            onMouseLeave={() => setIsTechMenuOpen(false)}
          >
            <Link
              to="/technologies"
              onClick={() => setIsTechMenuOpen(false)}
              className={`group relative pb-7 -mb-7 transition-colors text-xs xl:text-sm font-medium flex items-center gap-1 whitespace-nowrap ${isTechMenuOpen ? 'text-green-400' : 'text-white'}`}
            >
              Technologies
              <span className={`transition-transform duration-300 ${isTechMenuOpen ? 'rotate-180' : ''}`}>▾</span>
              <span className={`absolute left-0 bottom-2 h-0.5 bg-green-400 transition-all duration-300 ${isTechMenuOpen ? 'w-full' : 'w-0 group-hover:w-full'}`}></span>
            </Link>

            {/* Technologies Mega Menu Content */}
            {isTechMenuOpen && (
              <div className="absolute top-full left-0 w-full bg-[#111111] border-b border-gray-800 shadow-2xl flex min-h-96 animate-in fade-in slide-in-from-top-2 duration-300">
                {/* Left Sidebar (~26%) */}
                <div className="w-[26%] border-r border-gray-800 py-10 px-10 bg-[#0d0d0d] flex flex-col justify-between">
                  <div>
                    <h3 className="text-2xl font-bold text-white tracking-tight mb-3">
                      Technologies<span className="text-green-500">.</span>
                    </h3>
                    <p className="text-gray-400 text-xs leading-relaxed mb-6">
                      Get experts in modern technologies. Explore the tools and frameworks we use to build powerful digital solutions.
                    </p>
                    <div className="flex flex-col gap-2.5">
                      <Link
                        to="/contact"
                        onClick={() => setIsTechMenuOpen(false)}
                        className="text-xs font-medium text-gray-200 hover:text-green-400 transition-colors w-fit"
                      >
                        Hire Software Developers
                      </Link>
                      <Link
                        to="/services/technology-strategy"
                        onClick={() => setIsTechMenuOpen(false)}
                        className="text-xs font-medium text-gray-200 hover:text-green-400 transition-colors w-fit"
                      >
                        Our Technology Expertise
                      </Link>
                    </div>
                  </div>

                  {/* Featured Case Study */}
                  <div className="mt-8 pt-6 border-t border-gray-800">
                    <p className="text-white text-sm font-bold tracking-tight mb-1.5">
                      Xortican Cloud Core
                    </p>
                    <p className="text-gray-400 text-xs leading-relaxed mb-3">
                      Re-architected an enterprise analytics platform with React, Node.js, and AWS, cutting latency by 45%.
                    </p>
                    <Link
                      to="/solutions"
                      onClick={() => setIsTechMenuOpen(false)}
                      className="text-xs font-semibold text-gray-200 hover:text-green-400 transition-colors inline-flex items-center gap-1"
                    >
                      Read Case Study <span aria-hidden="true">→</span>
                    </Link>
                  </div>
                </div>

                {/* Right Content Area (~74%) */}
                <div className="w-[74%] py-10 px-14 flex flex-col justify-between">
                  <div className="grid grid-cols-3 gap-10">
                    {technologyColumns.map((column) => (
                      <div key={column.id}>
                        <h4 className="text-gray-500 text-[10px] font-black uppercase tracking-[0.25em] mb-5">
                          {column.title}
                        </h4>
                        <ul className="space-y-3">
                          {column.items.map((tech) => {
                            const isSelected = activeTechSlug === tech.slug;
                            return (
                              <li key={tech.name}>
                                <Link
                                  to={`/technologies?tech=${tech.slug}`}
                                  onClick={() => setIsTechMenuOpen(false)}
                                  className={`text-sm font-medium transition-colors inline-block ${
                                    isSelected
                                      ? 'text-green-400 font-semibold'
                                      : 'text-gray-300 hover:text-green-400'
                                  }`}
                                >
                                  {tech.name}
                                </Link>
                              </li>
                            );
                          })}
                        </ul>
                      </div>
                    ))}
                  </div>

                  <div className="mt-8 pt-6 border-t border-gray-800/80">
                    <Link
                      to="/technologies"
                      onClick={() => setIsTechMenuOpen(false)}
                      className="text-white text-sm font-semibold hover:text-green-400 transition-colors inline-flex items-center gap-2"
                    >
                      <span>All Technologies</span>
                      <span aria-hidden="true">→</span>
                    </Link>
                  </div>
                </div>
              </div>
            )}
          </li>
          <li>
            <Link to="/blog" className={getNavLinkStyle('/blog')}>
              Blog
              <span className={getNavUnderline('/blog')}></span>
            </Link>
          </li>
          <li>
            <Link to="/career" className={getNavLinkStyle('/career')}>
              Career
              <span className={getNavUnderline('/career')}></span>
            </Link>
          </li>
          <li>
            <Link to="/contact" className={getNavLinkStyle('/contact')}>
              Contact Us
              <span className={getNavUnderline('/contact')}></span>
            </Link>
          </li>
        </ul>

        {/* 3. CTA & Mobile Toggle */}
        <div className="flex items-center gap-4 shrink-0">
          <Link to="/contact" className="hidden lg:block bg-green-500 text-black px-4 xl:px-6 py-2 xl:py-2.5 rounded-sm text-xs xl:text-sm font-bold hover:bg-green-400 transition-all active:scale-95 shadow-[0_0_15px_rgba(34,197,94,0.3)] whitespace-nowrap">
            Get in touch →
          </Link>

          <button
            className="lg:hidden text-white z-60 p-2"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            <div className="w-6 h-5 relative flex flex-col justify-between">
              <span className={`w-full h-0.5 bg-white transition-all duration-300 ${isMobileMenuOpen ? 'rotate-45 translate-y-2' : ''}`}></span>
              <span className={`w-full h-0.5 bg-white transition-all duration-300 ${isMobileMenuOpen ? 'opacity-0' : ''}`}></span>
              <span className={`w-full h-0.5 bg-white transition-all duration-300 ${isMobileMenuOpen ? '-rotate-45 -translate-y-2' : ''}`}></span>
            </div>
          </button>
        </div>

        {/* 4. Mobile Menu Overlay */}
        <div className={`fixed inset-0 bg-[#0a0a0a] z-50 transform transition-transform duration-500 lg:hidden ${isMobileMenuOpen ? 'translate-x-0' : 'translate-x-full'}`}>
          <div className="flex flex-col h-full pt-28 px-8 overflow-y-auto pb-10">
            <ul className="space-y-6 mb-10">
              <li className="text-gray-500 text-xs font-bold uppercase tracking-widest text-center lg:text-left">Main Menu</li>
              <li>
                <Link to="/" onClick={closeMobileMenu} className={`text-2xl font-bold block transition-colors flex items-center justify-between ${isLinkActive('/') ? 'text-green-400' : 'text-white'}`}>
                  <span>Home</span>
                  {isLinkActive('/') && <span className="w-2 h-2 rounded-full bg-green-500 shadow-[0_0_8px_#22c55e]"></span>}
                </Link>
              </li>
              <li>
                <Link to="/about" onClick={closeMobileMenu} className={`text-2xl font-bold block transition-colors flex items-center justify-between ${isLinkActive('/about') ? 'text-green-400' : 'text-white'}`}>
                  <span>About Us</span>
                  {isLinkActive('/about') && <span className="w-2 h-2 rounded-full bg-green-500 shadow-[0_0_8px_#22c55e]"></span>}
                </Link>
              </li>
              <li>
                <Link to="/solutions" onClick={closeMobileMenu} className={`text-2xl font-bold block transition-colors flex items-center justify-between ${isLinkActive('/solutions') ? 'text-green-400' : 'text-white'}`}>
                  <span>Solutions</span>
                  {isLinkActive('/solutions') && <span className="w-2 h-2 rounded-full bg-green-500 shadow-[0_0_8px_#22c55e]"></span>}
                </Link>
              </li>
              <li>
                <Link to="/portfolio" onClick={closeMobileMenu} className={`text-2xl font-bold block transition-colors flex items-center justify-between ${isLinkActive('/portfolio') ? 'text-green-400' : 'text-white'}`}>
                  <span>Portfolio</span>
                  {isLinkActive('/portfolio') && <span className="w-2 h-2 rounded-full bg-green-500 shadow-[0_0_8px_#22c55e]"></span>}
                </Link>
              </li>
              <li>
                <Link to="/technologies" onClick={closeMobileMenu} className={`text-2xl font-bold block transition-colors flex items-center justify-between ${isLinkActive('/technologies') ? 'text-green-400' : 'text-white'}`}>
                  <span>Technologies</span>
                  {isLinkActive('/technologies') && <span className="w-2 h-2 rounded-full bg-green-500 shadow-[0_0_8px_#22c55e]"></span>}
                </Link>
              </li>
              <li>
                <Link to="/blog" onClick={closeMobileMenu} className={`text-2xl font-bold block transition-colors flex items-center justify-between ${isLinkActive('/blog') ? 'text-green-400' : 'text-white'}`}>
                  <span>Blog</span>
                  {isLinkActive('/blog') && <span className="w-2 h-2 rounded-full bg-green-500 shadow-[0_0_8px_#22c55e]"></span>}
                </Link>
              </li>
              <li>
                <Link to="/career" onClick={closeMobileMenu} className={`text-2xl font-bold block transition-colors flex items-center justify-between ${isLinkActive('/career') ? 'text-green-400' : 'text-white'}`}>
                  <span>Career</span>
                  {isLinkActive('/career') && <span className="w-2 h-2 rounded-full bg-green-500 shadow-[0_0_8px_#22c55e]"></span>}
                </Link>
              </li>
              <li>
                <Link to="/contact" onClick={closeMobileMenu} className={`text-2xl font-bold block transition-colors flex items-center justify-between ${isLinkActive('/contact') ? 'text-green-400' : 'text-white'}`}>
                  <span>Contact Us</span>
                  {isLinkActive('/contact') && <span className="w-2 h-2 rounded-full bg-green-500 shadow-[0_0_8px_#22c55e]"></span>}
                </Link>
              </li>

              <li className="pt-8 text-gray-500 text-xs font-bold uppercase tracking-widest border-t border-gray-800">Our Services</li>

              {Object.keys(servicesDatas).map((category) => (
                <li key={category} className="border-b border-gray-900 pb-4">
                  <div className="w-full flex justify-between items-center py-2">
                    <Link
                      to={`/${slugify(category)}`}
                      onClick={closeMobileMenu}
                      className={`text-xl font-bold uppercase tracking-tight transition-colors ${expandedCategory === category ? 'text-green-400' : 'text-white'
                        }`}
                    >
                      {category}
                    </Link>
                    <button
                      onClick={() => toggleCategory(category)}
                      className="p-3 -mr-3 text-green-500"
                    >
                      <span className={`inline-block transition-transform duration-300 ${expandedCategory === category ? 'rotate-180' : ''}`}>
                        ▾
                      </span>
                    </button>
                  </div>

                  <div className={`overflow-hidden transition-all duration-300 ${expandedCategory === category ? 'max-h-125 mt-4 opacity-100' : 'max-h-0 opacity-0'}`}>
                    <ul className="pl-4 space-y-4 border-l border-green-500/30">
                      {servicesDatas[category].map(item => (
                        <li key={item}>
                          <Link
                            to={`/services/${slugify(item)}`}
                            onClick={closeMobileMenu}
                            className="text-gray-400 text-lg hover:text-white transition-colors block py-1"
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
              className="w-full bg-green-500 text-black py-4 rounded-sm font-bold text-lg text-center shadow-[0_0_20px_rgba(34,197,94,0.2)] block"
            >
              Get in touch
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;