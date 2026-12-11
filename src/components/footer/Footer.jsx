import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Mail,
  Phone,
  MapPin,
  Clock,
  CheckCircle2,
  AlertCircle,
} from 'lucide-react';
import BrandLogo from '../BrandLogo';
import { Reveal, StaggerGroup, StaggerItem } from '../common/MotionPrimitives';

const Footer = () => {
  const currentYear = new Date().getFullYear();
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [subscribeStatus, setSubscribeStatus] = useState('idle'); // 'idle' | 'success' | 'error'
  const [subscribeMessage, setSubscribeMessage] = useState('');

  const handleSubscribe = (e) => {
    e.preventDefault();
    const trimmed = newsletterEmail.trim();

    if (!trimmed || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      setSubscribeStatus('error');
      setSubscribeMessage('Please enter a valid email address.');
      return;
    }

    setSubscribeStatus('success');
    setSubscribeMessage('Subscribed! Thank you for joining Xortican updates.');
    setNewsletterEmail('');
  };

  const companyLinks = [
    { name: 'Home', href: '/' },
    { name: 'About Us', href: '/about' },
    { name: 'Services', href: '/services' },
    { name: 'Careers', href: '/careers' },
    { name: 'Contact Us', href: '/contact' },
  ];

  const serviceLinks = [
    { name: 'Website Development', href: '/services/website-development' },
    { name: 'E-Commerce Development', href: '/services/e-commerce-development' },
    { name: 'UI/UX Design', href: '/services/uiux-design' },
    { name: 'Custom Web Applications', href: '/services/custom-web-applications' },
    { name: 'SEO & Optimization', href: '/services/seo-and-website-optimization' },
    { name: 'Website Maintenance', href: '/services/website-maintenance' },
  ];

  const exploreLinks = [
    { name: 'Portfolio', href: '/portfolio' },
    { name: 'Technologies', href: '/technologies' },
    { name: 'Blog / Articles', href: '/blog' },
    { name: 'Solutions', href: '/solutions' },
    { name: 'Live Case Studies', href: '/portfolio' },
  ];

  const socialLinks = [
    {
      name: 'LinkedIn',
      href: 'https://in.linkedin.com/company/xorticantechnologies',
      external: true,
      icon: (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="16"
          height="16"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.9"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
          <rect width="4" height="12" x="2" y="9" />
          <circle cx="4" cy="4" r="2" />
        </svg>
      ),
    },
    {
      name: 'Email Us',
      href: 'mailto:hr@xorticantechlogic.com',
      external: false,
      icon: <Mail className="w-4 h-4" aria-hidden="true" />,
    },
    {
      name: 'Instagram',
      href: 'https://www.instagram.com/',
      external: true,
      icon: (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="16"
          height="16"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.9"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
          <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
          <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
        </svg>
      ),
    },
    {
      name: 'Facebook',
      href: 'https://www.facebook.com/',
      external: true,
      icon: (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="16"
          height="16"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.9"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
        </svg>
      ),
    },
  ];

  return (
    <footer className="relative bg-[#080512] text-white w-full border-t border-white/10 overflow-hidden">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 w-[680px] h-[220px] rounded-full bg-purple-600/15 blur-[110px]"
      />
      {/* Main 4-Column Footer */}
      <div className="py-12 md:py-14">
        <div className="container">
          <StaggerGroup
            staggerDelay={0.1}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-[1.05fr_0.65fr_1.4fr_1.45fr] gap-8 lg:gap-7 xl:gap-10 items-start"
          >
            {/* Column 1: Company Branding */}
            <StaggerItem direction="up" className="flex flex-col items-start">
              <Link
                to="/"
                aria-label="Xortican Techlogic Home"
                className="inline-block mb-4"
              >
                <BrandLogo size="md" />
              </Link>

              <p className="text-slate-300 text-sm leading-relaxed mb-5">
                Xortican Techlogic delivers modern web development, custom web applications, UI/UX design, and scalable digital solutions for growing businesses.
              </p>

              <StaggerGroup staggerDelay={0.07} className="flex items-center gap-2.5">
                {socialLinks.map((social) => (
                  <StaggerItem key={social.name} direction="scale">
                    <a
                      href={social.href}
                      target={social.external ? '_blank' : undefined}
                      rel={social.external ? 'noopener noreferrer' : undefined}
                      aria-label={social.name}
                      title={social.name}
                      className="w-9 h-9 rounded-full border border-white/15 bg-white/5 flex items-center justify-center text-slate-300 hover:border-[#F28533] hover:bg-[#F28533] hover:text-white hover:-translate-y-0.5 hover:scale-105 transition-all duration-200"
                    >
                      {social.icon}
                    </a>
                  </StaggerItem>
                ))}
              </StaggerGroup>
            </StaggerItem>

            {/* Column 2: Company */}
            <StaggerItem direction="up" className="flex flex-col items-start">
              <h4 className="text-white text-sm font-bold tracking-wide mb-4">
                Company
              </h4>
              <ul className="space-y-2.5">
                {companyLinks.map((link) => (
                  <li key={link.name}>
                    <Link
                      to={link.href}
                      className="text-slate-300 text-sm hover:text-[#C084FC] transition-colors duration-200 inline-block"
                    >
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </StaggerItem>

            {/* Column 3: Our Services & Explore */}
            <StaggerItem direction="up" className="grid grid-cols-1 sm:grid-cols-2 gap-6 sm:gap-5 items-start">
              <div>
                <h4 className="text-white text-sm font-bold tracking-wide mb-4">
                  Our Services
                </h4>
                <ul className="space-y-2.5">
                  {serviceLinks.map((link) => (
                    <li key={link.name}>
                      <Link
                        to={link.href}
                        className="text-slate-300 text-sm hover:text-[#C084FC] transition-colors duration-200 inline-block"
                      >
                        {link.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h4 className="text-white text-sm font-bold tracking-wide mb-4">
                  Explore
                </h4>
                <ul className="space-y-2.5">
                  {exploreLinks.map((link) => (
                    <li key={link.name}>
                      <Link
                        to={link.href}
                        className="text-slate-300 text-sm hover:text-[#C084FC] transition-colors duration-200 inline-block"
                      >
                        {link.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </StaggerItem>

            {/* Column 4: Get In Touch & Newsletter */}
            <StaggerItem direction="up" className="flex flex-col items-start w-full">
              <h4 className="text-white text-sm font-bold tracking-wide mb-4">
                Get In Touch
              </h4>

              <ul className="space-y-3 text-sm text-slate-300 w-full">
                <li className="flex items-start gap-2.5">
                  <Mail className="w-4 h-4 text-[#C084FC] shrink-0 mt-1" />
                  <a
                    href="mailto:hr@xorticantechlogic.com"
                    className="hover:text-[#C084FC] transition-colors break-all"
                  >
                    hr@xorticantechlogic.com
                  </a>
                </li>

                <li className="flex items-start gap-2.5">
                  <Phone className="w-4 h-4 text-[#C084FC] shrink-0 mt-1" />
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-0.5">
                    <a
                      href="tel:+918531073444"
                      className="hover:text-[#C084FC] transition-colors"
                    >
                      +91 85310 73444
                    </a>
                    <span className="text-white/25" aria-hidden="true">|</span>
                    <a
                      href="tel:04224218177"
                      className="hover:text-[#C084FC] transition-colors"
                    >
                      0422-4218177
                    </a>
                  </div>
                </li>

                <li className="flex items-start gap-2.5">
                  <MapPin className="w-4 h-4 text-[#C084FC] shrink-0 mt-1" />
                  <a
                    href="https://www.google.com/maps/search/?api=1&query=Xortican+Technologies+Pvt+Ltd,+243,+Vivekananda+Rd,+Ram+Nagar,+Gandhipuram,+Coimbatore,+Tamil+Nadu+641009"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-[#C084FC] transition-colors leading-relaxed"
                  >
                    243, Vivekananda Rd, Ram Nagar, Gandhipuram, Coimbatore, Tamil Nadu 641009
                  </a>
                </li>

                <li className="flex items-start gap-2.5">
                  <Clock className="w-4 h-4 text-[#C084FC] shrink-0 mt-1" />
                  <span className="leading-relaxed">
                    Consultation by Inquiry · 24–48h Response
                  </span>
                </li>
              </ul>

              {/* Newsletter Form inside Column 4 */}
              <div className="w-full mt-5 pt-4 border-t border-white/10">
                <p className="text-[#22D3EE] text-xs font-bold uppercase tracking-wider mb-2.5">
                  NEWSLETTER
                </p>
                <form
                  onSubmit={handleSubscribe}
                  noValidate
                  className="flex flex-col min-[380px]:flex-row items-stretch min-[380px]:items-center gap-2 w-full"
                >
                  <input
                    type="email"
                    value={newsletterEmail}
                    onChange={(e) => {
                      setNewsletterEmail(e.target.value);
                      if (subscribeStatus !== 'idle') {
                        setSubscribeStatus('idle');
                        setSubscribeMessage('');
                      }
                    }}
                    placeholder="Enter email address"
                    aria-label="Email address for newsletter"
                    className="w-full min-w-0 flex-1 bg-white/5 border border-white/15 rounded-full py-2 px-3.5 text-xs text-white placeholder:text-slate-400 focus:outline-none focus:border-[#A855F7] transition-colors"
                  />
                  <button
                    type="submit"
                    className="px-4 py-2 btn-gradient text-white text-xs font-semibold rounded-full transition-all shrink-0 cursor-pointer"
                  >
                    Subscribe
                  </button>
                </form>

                {subscribeStatus === 'success' && (
                  <p className="mt-2 flex items-center gap-1.5 text-xs text-purple-200">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#22D3EE] shrink-0" />
                    <span>{subscribeMessage}</span>
                  </p>
                )}

                {subscribeStatus === 'error' && (
                  <p className="mt-2 flex items-center gap-1.5 text-xs text-red-300">
                    <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                    <span>{subscribeMessage}</span>
                  </p>
                )}
              </div>
            </StaggerItem>
          </StaggerGroup>
        </div>
      </div>

      {/* Bottom Legal & Copyright Bar */}
      <div className="border-t border-white/10 py-5">
        <div className="container">
          <Reveal direction="none" delay={0.12} className="flex flex-col sm:flex-row justify-between items-center gap-4 text-center sm:text-left">
            <p className="text-xs text-slate-300 font-medium">
              © {currentYear} Xortican Techlogic. All Rights Reserved.
            </p>

            <div className="flex flex-wrap items-center justify-center sm:justify-end gap-6 text-xs text-slate-300 font-medium">
              <Link to="/about" className="hover:text-[#C084FC] transition-colors">
                Privacy Policy
              </Link>
              <Link to="/contact" className="hover:text-[#C084FC] transition-colors">
                Terms &amp; Conditions
              </Link>
            </div>
          </Reveal>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
