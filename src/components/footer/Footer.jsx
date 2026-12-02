import React from 'react';
import { motion } from 'framer-motion';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const footerLinks = {
    Company: [
      { name: 'About Us', href: '/about' },
      { name: 'Our Process', href: '/#' },
      { name: 'Careers', href: '/#' },
      { name: 'Contact', href: '/contact' },
    ],
    Services: [
      { name: 'Web Development', href: '/services/web-development' },
      { name: 'Mobile Apps', href: '/services/mobile-apps' },
      { name: 'UI/UX Design', href: '/services/uiux-design' },
      { name: 'AI Integration', href: '/services/ai-and-data' },
    ],
    Resources: [
      { name: 'Case Studies', href: '/#' },
      { name: 'Insights', href: '/blog' },
      { name: 'Documentation', href: '/#' },
      { name: 'Open Source', href: '/#' },
    ],
  };

  return (
    <footer className="bg-[#050505] border-t border-white/5 pt-20 pb-8 w-full">
      <div className="max-w-7xl mx-auto px-6 md:px-8 lg:px-0">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 mb-16">
          {/* Brand Block */}
          <div className="lg:col-span-4">
            <div className="flex items-center gap-2 mb-6">
              <span className="text-green-500 text-3xl font-black">X</span>
              <span className="text-white text-xl font-bold tracking-tight uppercase">xortican</span>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed max-w-sm mb-8">
              Architecting high-performance digital products for visionary brands. 
              We blend engineering precision with creative intuition.
            </p>
            
            <form className="relative max-w-xs" onSubmit={(e) => e.preventDefault()}>
              <input 
                type="email" 
                placeholder="Updates in your inbox" 
                className="w-full bg-[#0C0C0C] border border-white/10 rounded-sm py-3 px-4 text-xs text-white focus:outline-none focus:border-green-500/50 transition-colors"
              />
              <button type="submit" className="absolute right-2 top-1/2 -translate-y-1/2 text-green-500 hover:text-white transition-colors">
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>
              </button>
            </form>
          </div>

          {/* Links Columns */}
          <div className="lg:col-span-8 grid grid-cols-2 md:grid-cols-3 gap-8">
            {Object.entries(footerLinks).map(([title, links]) => (
              <div key={title}>
                <h4 className="text-white text-[10px] font-black uppercase tracking-[0.3em] mb-6">
                  {title}
                </h4>
                <ul className="space-y-4">
                  {links.map((link) => (
                    <li key={link.name}>
                      <a href={link.href} className="text-gray-500 text-sm hover:text-green-400 transition-colors duration-300">
                        {link.name}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Business Contact Section */}
        <div className="py-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="text-center md:text-left">
            <p className="text-gray-500 text-[10px] font-bold uppercase tracking-widest mb-1">New Business</p>
            <a href="mailto:hello@xortican.com" className="text-md md:text-2xl font-bold text-white hover:text-green-500 transition-colors">
              contact@xorticantechnologies.com
            </a>
          </div>
          
          <div className="flex gap-4">
            {[
              {
                name: 'LinkedIn',
                href: 'https://in.linkedin.com/company/xorticantechnologies',
                icon: (
                  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
                    <rect width="4" height="12" x="2" y="9" />
                    <circle cx="4" cy="4" r="2" />
                  </svg>
                ),
              },
              {
                name: 'Instagram',
                href: '#',
                icon: (
                  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                    <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                  </svg>
                ),
              },
              {
                name: 'Facebook',
                href: '#',
                icon: (
                  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
                  </svg>
                ),
              },
            ].map((social) => (
              <a
                key={social.name}
                href={social.href}
                target={social.href !== '#' ? '_blank' : undefined}
                rel={social.href !== '#' ? 'noopener noreferrer' : undefined}
                aria-label={social.name}
                className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-gray-500 hover:border-green-500/50 hover:text-green-500 transition-all duration-300"
              >
                {social.icon}
              </a>
            ))}
          </div>
        </div>

        {/* Copyright and System Status */}
        <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4 text-center md:text-left">
          <div className="flex flex-wrap justify-center md:justify-start gap-4 md:gap-6 text-[10px] font-bold text-gray-600 uppercase tracking-widest">
            <p>© {currentYear} Xortican All Rights Reserved</p>
            <a href="/#" className="hover:text-white transition-colors">Privacy</a>
            <a href="/#" className="hover:text-white transition-colors">Terms</a>
          </div>

          <div className="flex items-center gap-3 bg-[#0C0C0C] border border-white/5 px-4 py-1.5 rounded-full">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
            </span>
            <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">
              Systems Operational
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;