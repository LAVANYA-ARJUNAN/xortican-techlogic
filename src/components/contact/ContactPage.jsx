import { useState, useRef, useEffect, useMemo } from 'react';
import { Mail, Phone, MapPin, ExternalLink, ChevronDown, CheckCircle2, AlertCircle, Check, Search } from 'lucide-react';
import emailjs from '@emailjs/browser';

const SERVICE_MODULE_GROUPS = [
  {
    group: 'Strategy & Advisory',
    options: [
      'Digital Product Strategy',
      'Product Discovery & Roadmapping',
      'Rapid Prototyping & MVP',
      'Technology Strategy & Consulting'
    ]
  },
  {
    group: 'Engineering & Cloud',
    options: [
      'Web Development (MERN / Next.js)',
      'Frontend Architecture & UI Engineering',
      'Mobile App Development (iOS & Android)',
      'Cloud Architecture & DevOps',
      'Custom Enterprise Software & APIs',
      'Quality Assurance & Automated Testing'
    ]
  },
  {
    group: 'Design & Experience',
    options: [
      'UI/UX Design & Design Systems',
      'Digital Product Design',
      'Brand Identity & Visual Systems',
      'User Research & UX Audits'
    ]
  },
  {
    group: 'AI & Data Intelligence',
    options: [
      'Generative AI & Custom LLM Integration',
      'Machine Learning Solutions',
      'Data Analytics & BI Dashboards',
      'Big Data & Pipeline Engineering'
    ]
  }
];

const ContactPage = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    location: '',
    serviceType: '',
    customService: '',
    message: ''
  });
  const [isManualEntry, setIsManualEntry] = useState(false);
  const [isSending, setIsSending] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null); // 'success' | 'error' | null
  const [isServiceOpen, setIsServiceOpen] = useState(false);
  const [serviceSearch, setServiceSearch] = useState('');
  const [serviceError, setServiceError] = useState('');
  const dropdownRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsServiceOpen(false);
      }
    };
    const handleEscape = (event) => {
      if (event.key === 'Escape') setIsServiceOpen(false);
    };
    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleEscape);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleEscape);
    };
  }, []);

  const filteredServiceGroups = useMemo(() => {
    const q = serviceSearch.trim().toLowerCase();
    if (!q) return SERVICE_MODULE_GROUPS;
    return SERVICE_MODULE_GROUPS.map((group) => ({
      ...group,
      options: group.options.filter(
        (opt) => opt.toLowerCase().includes(q) || group.group.toLowerCase().includes(q)
      )
    })).filter((group) => group.options.length > 0);
  }, [serviceSearch]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (submitStatus) setSubmitStatus(null);
  };

  const handleSelectService = (value) => {
    setFormData(prev => ({ ...prev, serviceType: value }));
    setIsManualEntry(value === 'OTHER');
    setIsServiceOpen(false);
    setServiceSearch('');
    setServiceError('');
    if (submitStatus) setSubmitStatus(null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.serviceType) {
      setServiceError('Please select a service module.');
      setIsServiceOpen(true);
      return;
    }
    setIsSending(true);
    setSubmitStatus(null);

    const finalService = isManualEntry ? formData.customService : formData.serviceType;
    const templateParams = {
      title: `Project Inquiry - ${finalService || 'General'}`,
      name: formData.name,
      email: formData.email,
      message: `Selected Module: ${finalService}
Phone: ${formData.phone || 'Not provided'}
Location / City: ${formData.location || 'Not provided'}

Project Brief:
${formData.message}`
    };

    try {
      await emailjs.send(
        'service_l6sb5jz',
        'template_1oeskdb',
        templateParams,
        'fNYrh70Ytc4wpQcHS'
      );

      setSubmitStatus('success');
      setFormData({
        name: '',
        email: '',
        phone: '',
        location: '',
        serviceType: '',
        customService: '',
        message: ''
      });
      setIsManualEntry(false);
    } catch (error) {
      console.error('EmailJS Error:', error);
      setSubmitStatus('error');
    } finally {
      setIsSending(false);
    }
  };

  const inputBaseClass =
    'w-full bg-transparent border-b border-white/15 py-3 text-sm text-white placeholder:text-gray-500 placeholder:uppercase focus:outline-none focus:border-green-500 transition-colors';

  const labelBaseClass = 'text-xs font-medium text-gray-400 tracking-wide';

  return (
    <section className="relative min-h-screen w-full bg-[#0a0a0a] py-12 md:py-24 overflow-hidden">
      {/* Background Glow Effect */}
      <div className="absolute top-0 right-0 w-125 h-125 bg-green-500/10 blur-[120px] rounded-full z-0 pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-6 md:px-8 lg:px-0 grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-20 relative z-10 items-center">
        
        {/* Left Side: Info & Branding */}
        <div className="flex flex-col justify-center">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-green-500/30 bg-green-500/10 text-green-400 text-xs font-bold uppercase tracking-widest mb-6 w-fit">
            System.Contact_Initiated
          </div>

          <h1 className="text-5xl md:text-7xl font-black text-white leading-tight uppercase tracking-tighter">
            LET’S BUILD <br />
            <span className="text-transparent bg-clip-text bg-linear-to-r from-green-400 to-emerald-600">
              SOMETHING NEXT.
            </span>
          </h1>

          <p className="mt-8 text-gray-400 max-w-md leading-relaxed uppercase tracking-wide text-sm">
            Based in Coimbatore, engineering global solutions. Reach out to architect your digital future.
          </p>

          <div className="mt-12 space-y-8">
            {/* Email Section */}
            <div className="flex items-start gap-5 group">
              <div className="w-12 h-12 rounded-sm bg-white/5 border border-white/10 flex items-center justify-center text-green-500 group-hover:border-green-500/50 transition-colors shrink-0">
                <Mail size={20} />
              </div>
              <div>
                <h4 className="text-white font-bold text-xs uppercase tracking-[0.2em]">Official Inquiry</h4>
                <p className="text-gray-400 mt-1 font-medium select-all">contact@xorticantechnologies.com</p>
              </div>
            </div>

            {/* Phone Section */}
            <div className="flex items-start gap-5 group">
              <div className="w-12 h-12 rounded-sm bg-white/5 border border-white/10 flex items-center justify-center text-green-500 group-hover:border-green-500/50 transition-colors shrink-0">
                <Phone size={20} />
              </div>
              <div>
                <h4 className="text-white font-bold text-xs uppercase tracking-[0.2em]">Direct Line</h4>
                <div className="space-y-1 mt-1">
                  <p className="text-gray-400 font-medium">+91 85310 73444</p>
                  <p className="text-gray-500 text-xs font-mono">0422-4218177</p>
                </div>
              </div>
            </div>

            {/* Address Section */}
            <div className="flex items-start gap-5 group">
              <div className="w-12 h-12 rounded-sm bg-white/5 border border-white/10 flex items-center justify-center text-green-500 group-hover:border-green-500/50 transition-colors shrink-0">
                <MapPin size={20} />
              </div>
              <div>
                <h4 className="text-white font-bold text-xs uppercase tracking-[0.2em]">Operational Base</h4>
                <p className="text-gray-400 mt-1 leading-relaxed max-w-70 text-sm uppercase tracking-wider">
                  243, Vivekananda Rd, Ram Nagar,<br />
                  Gandhipuram, Coimbatore,<br />
                  Tamil Nadu 641009
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Right Side: Modern Form Card matching uploaded design */}
        <div className="relative">
          <div className="relative p-8 md:p-12 bg-linear-to-br from-[#121613] via-[#0e100e] to-[#0a0a0a] border border-white/10 rounded-sm shadow-2xl overflow-visible">
            {/* Subtle Ambient Emerald Glow inside Form Card */}
            <div className="absolute inset-0 overflow-hidden rounded-sm pointer-events-none">
              <div className="absolute -top-20 -right-20 w-72 h-72 bg-green-500/10 blur-[100px] rounded-full" />
            </div>

            <form className="relative z-10 space-y-7" onSubmit={handleSubmit}>
              {/* Row 1: Client Name & Email Address */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="flex flex-col gap-1.5">
                  <label className={labelBaseClass}>Client Name *</label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    required
                    placeholder="E.G. HARVEY SPECTER"
                    className={inputBaseClass}
                  />
                </div>
                <div className="flex flex-col gap-1.5">
                  <label className={labelBaseClass}>Email Address *</label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    required
                    placeholder="CLIENT@COMPANY.COM"
                    className={inputBaseClass}
                  />
                </div>
              </div>

              {/* Row 2: Phone Number & Location / City */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="flex flex-col gap-1.5">
                  <label className={labelBaseClass}>Phone Number</label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleInputChange}
                    placeholder="E.G. +91 98765 43210"
                    className={inputBaseClass}
                  />
                </div>
                <div className="flex flex-col gap-1.5">
                  <label className={labelBaseClass}>Location / City</label>
                  <input
                    type="text"
                    name="location"
                    value={formData.location}
                    onChange={handleInputChange}
                    placeholder="E.G. COIMBATORE / CHENNAI / GLOBAL"
                    className={inputBaseClass}
                  />
                </div>
              </div>

              {/* Row 3: Custom Modern Service Module Dropdown */}
              <div className="flex flex-col gap-1.5 relative z-30" ref={dropdownRef}>
                <label className={labelBaseClass}>Service Module *</label>
                <div className="relative">
                  <button
                    type="button"
                    aria-haspopup="listbox"
                    aria-expanded={isServiceOpen}
                    onClick={() => setIsServiceOpen((prev) => !prev)}
                    className={`w-full bg-transparent border-b py-3 pr-8 text-sm text-left flex items-center justify-between transition-colors cursor-pointer ${
                      isServiceOpen
                        ? 'border-green-500'
                        : serviceError
                        ? 'border-red-500/70'
                        : 'border-white/15 hover:border-white/30'
                    }`}
                  >
                    <span className={`truncate uppercase ${formData.serviceType ? 'text-white font-medium' : 'text-gray-400'}`}>
                      {formData.serviceType === 'OTHER'
                        ? 'Other (Specify Custom Requirement)'
                        : formData.serviceType || 'SELECT A SERVICE MODULE'}
                    </span>
                    <ChevronDown
                      size={16}
                      className={`absolute right-0 top-1/2 -translate-y-1/2 transition-transform duration-200 ${
                        isServiceOpen ? 'rotate-180 text-green-400' : 'text-gray-400'
                      }`}
                    />
                  </button>

                  {isServiceOpen && (
                    <div
                      role="listbox"
                      className="absolute left-0 right-0 top-full mt-2 z-50 bg-[#0d110e]/95 backdrop-blur-xl border border-white/15 rounded-sm shadow-[0_24px_60px_rgba(0,0,0,0.9)] overflow-hidden"
                    >
                      {/* Quick Filter Input */}
                      <div className="p-2.5 border-b border-white/10 bg-[#080a08]">
                        <div className="relative">
                          <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" />
                          <input
                            type="text"
                            value={serviceSearch}
                            onChange={(e) => setServiceSearch(e.target.value)}
                            placeholder="Search service module..."
                            autoFocus
                            className="w-full bg-[#111512] border border-white/10 rounded-xs py-2 pl-8 pr-3 text-xs text-white placeholder:text-gray-500 focus:outline-none focus:border-green-500/60"
                          />
                        </div>
                      </div>

                      {/* Scrollable Options List */}
                      <div className="max-h-64 overflow-y-auto py-1 [&::-webkit-scrollbar]:w-1.5 [&::-webkit-scrollbar-track]:bg-transparent [&::-webkit-scrollbar-thumb]:bg-white/15 [&::-webkit-scrollbar-thumb]:rounded-full">
                        {filteredServiceGroups.map((group) => (
                          <div key={group.group} className="py-1">
                            <div className="px-4 py-1.5 text-[10px] font-bold uppercase tracking-[0.25em] text-green-500">
                              {group.group}
                            </div>
                            {group.options.map((service) => {
                              const isSelected = formData.serviceType === service;
                              return (
                                <button
                                  key={service}
                                  type="button"
                                  role="option"
                                  aria-selected={isSelected}
                                  onClick={() => handleSelectService(service)}
                                  className={`w-full px-4 py-2.5 text-left text-xs uppercase tracking-wide flex items-center justify-between gap-2 transition-colors cursor-pointer ${
                                    isSelected
                                      ? 'bg-green-500/15 text-green-400 font-semibold'
                                      : 'text-gray-300 hover:bg-white/5 hover:text-white'
                                  }`}
                                >
                                  <span>{service}</span>
                                  {isSelected && <Check size={14} className="text-green-400 shrink-0" />}
                                </button>
                              );
                            })}
                          </div>
                        ))}

                        {filteredServiceGroups.length === 0 && (
                          <div className="px-4 py-4 text-xs text-gray-500 text-center">
                            No matching module. Choose &ldquo;Other&rdquo; below.
                          </div>
                        )}

                        <div className="border-t border-white/10 mt-1 pt-1">
                          <button
                            type="button"
                            role="option"
                            aria-selected={formData.serviceType === 'OTHER'}
                            onClick={() => handleSelectService('OTHER')}
                            className={`w-full px-4 py-2.5 text-left text-xs uppercase tracking-wide flex items-center justify-between gap-2 transition-colors cursor-pointer ${
                              formData.serviceType === 'OTHER'
                                ? 'bg-green-500/15 text-green-400 font-semibold'
                                : 'text-green-400/90 hover:bg-white/5 hover:text-green-300'
                            }`}
                          >
                            <span>Other (Specify Custom Requirement)</span>
                            {formData.serviceType === 'OTHER' && <Check size={14} className="text-green-400 shrink-0" />}
                          </button>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
                {serviceError && (
                  <span className="text-red-400 text-[11px] font-medium mt-1">{serviceError}</span>
                )}
              </div>

              {/* Conditional Manual Entry Field */}
              {isManualEntry && (
                <div className="flex flex-col gap-1.5 animate-[fadeIn_0.3s_ease-out]">
                  <label className="text-xs font-medium text-green-400 tracking-wide">
                    Specify Service *
                  </label>
                  <input
                    type="text"
                    name="customService"
                    value={formData.customService}
                    onChange={handleInputChange}
                    required={isManualEntry}
                    placeholder="E.G. BLOCKCHAIN / SECURITY AUDIT / ERP"
                    className="w-full bg-transparent border-b border-green-500/60 py-3 text-sm text-white placeholder:text-gray-500 placeholder:uppercase focus:outline-none focus:border-green-400 transition-colors"
                  />
                </div>
              )}

              {/* Row 4: Project Brief */}
              <div className="flex flex-col gap-1.5">
                <label className={labelBaseClass}>Project Brief *</label>
                <textarea
                  rows="4"
                  name="message"
                  value={formData.message}
                  onChange={handleInputChange}
                  required
                  placeholder="DESCRIBE THE TECHNICAL CHALLENGE OR REQUIREMENTS..."
                  className={`${inputBaseClass} resize-none`}
                ></textarea>
              </div>

              {/* Inline Status Feedback */}
              {submitStatus === 'success' && (
                <div className="flex items-center gap-2.5 px-4 py-3 bg-green-500/10 border border-green-500/30 rounded-sm text-green-400 text-xs font-medium">
                  <CheckCircle2 size={16} className="shrink-0" />
                  <span>Message deployed successfully! Our engineering team will connect with you shortly.</span>
                </div>
              )}

              {submitStatus === 'error' && (
                <div className="flex items-center gap-2.5 px-4 py-3 bg-red-500/10 border border-red-500/30 rounded-sm text-red-400 text-xs font-medium">
                  <AlertCircle size={16} className="shrink-0" />
                  <span>Failed to deploy message. Please try again or email contact@xorticantechnologies.com.</span>
                </div>
              )}

              {/* Deploy Button */}
              <button
                type="submit"
                disabled={isSending}
                className="w-full py-4 mt-2 cursor-pointer bg-green-500 text-black font-black uppercase tracking-[0.25em] text-xs rounded-xs hover:bg-green-400 transition-colors shadow-[0_0_25px_rgba(34,197,94,0.35)] disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isSending ? 'DEPLOYING...' : 'DEPLOY MESSAGE →'}
              </button>
            </form>
          </div>
        </div>
      </div>

      {/* Real Google Map Section */}
      <div className="max-w-7xl mx-auto px-6 md:px-8 lg:px-0 mt-20 md:mt-28 relative z-10">
        <div className="border-t border-white/10 pt-14">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8">
            <div>
              <span className="text-xs font-bold tracking-[0.35em] text-green-500 uppercase block mb-3">
                Location // Google Maps
              </span>
              <h2 className="text-2xl md:text-4xl font-black text-white uppercase tracking-tight">
                Xortican Technologies Pvt Ltd
              </h2>
              <p className="text-gray-400 text-sm mt-2">
                243, Vivekananda Rd, Ram Nagar, Gandhipuram, Coimbatore, Tamil Nadu 641009
              </p>
            </div>

            <a
              href="https://www.google.com/maps/search/?api=1&query=Xortican+Technologies+Pvt+Ltd,+243,+Vivekananda+Rd,+Ram+Nagar,+Gandhipuram,+Coimbatore,+Tamil+Nadu+641009"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 bg-green-500 text-black font-black text-xs uppercase tracking-wider rounded-sm hover:bg-white transition-all w-fit shrink-0"
            >
              <span>Get Directions</span>
              <ExternalLink className="w-4 h-4" />
            </a>
          </div>

          <div className="relative max-w-4xl mx-auto border border-white/10 bg-[#0C0C0C] rounded-sm overflow-hidden shadow-[0_20px_50px_-20px_rgba(34,197,94,0.15)]">
            <iframe
              title="Xortican Technologies Pvt Ltd — Gandhipuram, Coimbatore"
              src="https://www.google.com/maps?q=Xortican+Technologies+Pvt+Ltd,+243,+Vivekananda+Rd,+Ram+Nagar,+Gandhipuram,+Coimbatore,+Tamil+Nadu+641009&output=embed"
              className="w-full h-[260px] md:h-[320px] border-0"
              loading="lazy"
              allowFullScreen
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </div>

      {/* Simple fade-in for conditional custom service field */}
      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(-5px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </section>
  );
};

export default ContactPage;
