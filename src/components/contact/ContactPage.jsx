import { useState, useRef, useEffect, useMemo } from 'react';
import { Mail, Phone, MapPin, ExternalLink, ChevronDown, CheckCircle2, AlertCircle, Check, Search } from 'lucide-react';
import emailjs from '@emailjs/browser';

const SERVICE_MODULE_GROUPS = [
  {
    group: 'Core Web & Digital Services',
    options: [
      'Website Development',
      'E-Commerce Development',
      'UI/UX Design',
      'Custom Web Applications',
      'SEO & Website Optimization',
      'Website Maintenance'
    ]
  },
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
    subject: '',
    phone: '',
    location: '',
    serviceType: '',
    customService: '',
    message: ''
  });
  const [isManualEntry, setIsManualEntry] = useState(false);
  const [isSending, setIsSending] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null);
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
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (submitStatus) setSubmitStatus(null);
  };

  const handleSelectService = (value) => {
    setFormData((prev) => ({ ...prev, serviceType: value }));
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
      title: formData.subject || `Project Inquiry - ${finalService || 'General'}`,
      name: formData.name,
      email: formData.email,
      message: `Subject: ${formData.subject || 'Project Inquiry'}
Selected Module: ${finalService}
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
        subject: '',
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
    'w-full bg-white border-b border-[#E8ECF3] py-3 text-sm text-[#202B45] placeholder:text-[#667085]/60 focus:outline-none focus:border-[#0894CC] transition-colors';

  const labelBaseClass = 'text-xs font-semibold text-[#202B45] tracking-wide';

  return (
    <section className="relative min-h-screen w-full bg-white pt-8 pb-14 md:pt-10 md:pb-20 overflow-hidden">
      {/* Subtle Light-Blue Background Shape */}
      <div
        aria-hidden="true"
        className="absolute -top-24 -right-24 w-96 h-96 bg-[#E6F5FB] rounded-full opacity-70 pointer-events-none"
      />

      <div className="container grid grid-cols-1 lg:grid-cols-2 gap-14 lg:gap-20 relative z-10 items-center">
        
        {/* Left Side: Info & Branding */}
        <div className="flex flex-col justify-center">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#FFF3E8] text-[#F28533] text-xs font-bold uppercase tracking-widest mb-6 w-fit">
            Contact Us
          </div>

          <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-[#202B45] leading-tight tracking-tight">
            Let’s Build{' '}
            <span className="text-[#0894CC]">Something Next.</span>
          </h1>

          <p className="mt-6 text-[#667085] max-w-md leading-relaxed text-base md:text-lg">
            Based in Coimbatore, engineering global solutions. Reach out to architect your digital future.
          </p>

          <div className="mt-10 space-y-6">
            {/* Email Section */}
            <div className="flex items-start gap-4 group p-4 rounded-2xl bg-[#F7F9FC] border border-[#E8ECF3]">
              <div className="w-11 h-11 rounded-xl bg-[#E6F5FB] flex items-center justify-center text-[#0894CC] shrink-0">
                <Mail size={20} />
              </div>
              <div>
                <h4 className="text-[#202B45] font-bold text-xs uppercase tracking-wider">Official Inquiry</h4>
                <p className="text-[#667085] text-sm mt-1 font-medium select-all">
                  contact@xorticantechnologies.com
                </p>
              </div>
            </div>

            {/* Phone Section */}
            <div className="flex items-start gap-4 group p-4 rounded-2xl bg-[#F7F9FC] border border-[#E8ECF3]">
              <div className="w-11 h-11 rounded-xl bg-[#FFF3E8] flex items-center justify-center text-[#F28533] shrink-0">
                <Phone size={20} />
              </div>
              <div>
                <h4 className="text-[#202B45] font-bold text-xs uppercase tracking-wider">Direct Line</h4>
                <div className="space-y-0.5 mt-1">
                  <p className="text-[#667085] text-sm font-medium">+91 85310 73444</p>
                  <p className="text-[#667085] text-xs">0422-4218177</p>
                </div>
              </div>
            </div>

            {/* Address Section */}
            <div className="flex items-start gap-4 group p-4 rounded-2xl bg-[#F7F9FC] border border-[#E8ECF3]">
              <div className="w-11 h-11 rounded-xl bg-[#E6F5FB] flex items-center justify-center text-[#0894CC] shrink-0">
                <MapPin size={20} />
              </div>
              <div>
                <h4 className="text-[#202B45] font-bold text-xs uppercase tracking-wider">Operational Base</h4>
                <p className="text-[#667085] mt-1 leading-relaxed text-sm">
                  243, Vivekananda Rd, Ram Nagar, Gandhipuram, Coimbatore, Tamil Nadu 641009
                </p>
                <a
                  href="https://in.linkedin.com/company/xorticantechnologies"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#5279D9] hover:text-[#3F66C5] mt-2 transition-colors"
                >
                  <span>Connect on LinkedIn</span>
                  <ExternalLink size={12} />
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Right Side: Clean Modern White Form Card */}
        <div className="relative">
          <div className="relative p-8 md:p-10 bg-white border border-[#E8ECF3] rounded-3xl shadow-[0_20px_50px_rgba(32,43,69,0.06)] overflow-visible">
            <form className="relative z-10 space-y-6" onSubmit={handleSubmit}>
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
                    placeholder="e.g. Harvey Specter"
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
                    placeholder="client@company.com"
                    className={inputBaseClass}
                  />
                </div>
              </div>

              {/* Subject Field */}
              <div className="flex flex-col gap-1.5">
                <label className={labelBaseClass}>Subject *</label>
                <input
                  type="text"
                  name="subject"
                  value={formData.subject}
                  onChange={handleInputChange}
                  required
                  placeholder="e.g. Business Website Development Enquiry"
                  className={inputBaseClass}
                />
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
                    placeholder="e.g. +91 98765 43210"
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
                    placeholder="e.g. Coimbatore / Chennai / Global"
                    className={inputBaseClass}
                  />
                </div>
              </div>

              {/* Row 3: Custom Modern White Service Module Dropdown */}
              <div className="flex flex-col gap-1.5 relative z-30" ref={dropdownRef}>
                <label className={labelBaseClass}>Service Module *</label>
                <div className="relative">
                  <button
                    type="button"
                    aria-haspopup="listbox"
                    aria-expanded={isServiceOpen}
                    onClick={() => setIsServiceOpen((prev) => !prev)}
                    className={`w-full bg-white border-b py-3 pr-8 text-sm text-left flex items-center justify-between transition-colors cursor-pointer ${
                      isServiceOpen
                        ? 'border-[#0894CC]'
                        : serviceError
                        ? 'border-red-500'
                        : 'border-[#E8ECF3] hover:border-[#0894CC]/60'
                    }`}
                  >
                    <span className={`truncate ${formData.serviceType ? 'text-[#202B45] font-medium' : 'text-[#667085]/70'}`}>
                      {formData.serviceType === 'OTHER'
                        ? 'Other (Specify Custom Requirement)'
                        : formData.serviceType || 'Select a Service Module'}
                    </span>
                    <ChevronDown
                      size={16}
                      className={`absolute right-0 top-1/2 -translate-y-1/2 transition-transform duration-200 ${
                        isServiceOpen ? 'rotate-180 text-[#0894CC]' : 'text-[#667085]'
                      }`}
                    />
                  </button>

                  {isServiceOpen && (
                    <div
                      role="listbox"
                      className="absolute left-0 right-0 top-full mt-2 z-50 bg-white border border-[#E8ECF3] rounded-2xl shadow-[0_24px_60px_rgba(32,43,69,0.12)] overflow-hidden"
                    >
                      {/* Quick Filter Input */}
                      <div className="p-2.5 border-b border-[#E8ECF3] bg-[#F7F9FC]">
                        <div className="relative">
                          <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#667085]" />
                          <input
                            type="text"
                            value={serviceSearch}
                            onChange={(e) => setServiceSearch(e.target.value)}
                            placeholder="Search service module..."
                            autoFocus
                            className="w-full bg-white border border-[#E8ECF3] rounded-xl py-2 pl-8 pr-3 text-xs text-[#202B45] placeholder:text-[#667085] focus:outline-none focus:border-[#0894CC]"
                          />
                        </div>
                      </div>

                      {/* Scrollable Options List */}
                      <div className="max-h-64 overflow-y-auto py-1">
                        {filteredServiceGroups.map((group) => (
                          <div key={group.group} className="py-1">
                            <div className="px-4 py-1.5 text-[11px] font-bold uppercase tracking-wider text-[#0894CC]">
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
                                  className={`w-full px-4 py-2.5 text-left text-xs flex items-center justify-between gap-2 transition-colors cursor-pointer ${
                                    isSelected
                                      ? 'bg-[#E6F5FB] text-[#0894CC] font-semibold'
                                      : 'text-[#202B45] hover:bg-[#F7F9FC] hover:text-[#0894CC]'
                                  }`}
                                >
                                  <span>{service}</span>
                                  {isSelected && <Check size={14} className="text-[#0894CC] shrink-0" />}
                                </button>
                              );
                            })}
                          </div>
                        ))}

                        {filteredServiceGroups.length === 0 && (
                          <div className="px-4 py-4 text-xs text-[#667085] text-center">
                            No matching module. Choose &ldquo;Other&rdquo; below.
                          </div>
                        )}

                        <div className="border-t border-[#E8ECF3] mt-1 pt-1">
                          <button
                            type="button"
                            role="option"
                            aria-selected={formData.serviceType === 'OTHER'}
                            onClick={() => handleSelectService('OTHER')}
                            className={`w-full px-4 py-2.5 text-left text-xs flex items-center justify-between gap-2 transition-colors cursor-pointer ${
                              formData.serviceType === 'OTHER'
                                ? 'bg-[#E6F5FB] text-[#0894CC] font-semibold'
                                : 'text-[#0894CC] hover:bg-[#F7F9FC]'
                            }`}
                          >
                            <span>Other (Specify Custom Requirement)</span>
                            {formData.serviceType === 'OTHER' && <Check size={14} className="text-[#0894CC] shrink-0" />}
                          </button>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
                {serviceError && (
                  <span className="text-red-500 text-xs font-medium mt-1">{serviceError}</span>
                )}
              </div>

              {/* Conditional Manual Entry Field */}
              {isManualEntry && (
                <div className="flex flex-col gap-1.5">
                  <label className="text-xs font-semibold text-[#0894CC] tracking-wide">
                    Specify Service *
                  </label>
                  <input
                    type="text"
                    name="customService"
                    value={formData.customService}
                    onChange={handleInputChange}
                    required={isManualEntry}
                    placeholder="e.g. Blockchain / Security Audit / ERP"
                    className={inputBaseClass}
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
                  placeholder="Describe the technical challenge or requirements..."
                  className={`${inputBaseClass} resize-none`}
                ></textarea>
              </div>

              {/* Inline Status Feedback */}
              {submitStatus === 'success' && (
                <div className="flex items-center gap-2.5 px-4 py-3 bg-[#FFF3E8] border border-[#F28533]/30 rounded-xl text-[#202B45] text-xs font-medium">
                  <CheckCircle2 size={16} className="text-[#0894CC] shrink-0" />
                  <span>Message deployed successfully! Our engineering team will connect with you shortly.</span>
                </div>
              )}

              {submitStatus === 'error' && (
                <div className="flex items-center gap-2.5 px-4 py-3 bg-red-50 border border-red-200 rounded-xl text-red-600 text-xs font-medium">
                  <AlertCircle size={16} className="shrink-0" />
                  <span>Failed to deploy message. Please try again or email contact@xorticantechnologies.com.</span>
                </div>
              )}

              {/* Deploy Pill Button */}
              <button
                type="submit"
                disabled={isSending}
                className="w-full py-3.5 mt-2 cursor-pointer bg-[#0894CC] text-white font-semibold text-sm rounded-full hover:bg-[#0679A8] transition-colors shadow-[0_10px_25px_-5px_rgba(8,148,204,0.4)] disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isSending ? 'Deploying...' : 'Deploy Message →'}
              </button>
            </form>
          </div>
        </div>
      </div>

      {/* Real Google Map Section */}
      <div className="container mt-20 md:mt-28 relative z-10">
        <div className="border-t border-[#E8ECF3] pt-14">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8">
            <div>
              <span className="inline-block px-3.5 py-1 rounded-full bg-[#FFF3E8] text-[#F28533] text-xs font-bold uppercase tracking-widest mb-3">
                Our Location
              </span>
              <h2 className="text-2xl md:text-4xl font-bold text-[#202B45] tracking-tight">
                Xortican Technologies Pvt Ltd
              </h2>
              <p className="text-[#667085] text-sm mt-2">
                243, Vivekananda Rd, Ram Nagar, Gandhipuram, Coimbatore, Tamil Nadu 641009
              </p>
            </div>

            <a
              href="https://www.google.com/maps/search/?api=1&query=Xortican+Technologies+Pvt+Ltd,+243,+Vivekananda+Rd,+Ram+Nagar,+Gandhipuram,+Coimbatore,+Tamil+Nadu+641009"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 bg-[#0894CC] text-white font-semibold text-xs uppercase tracking-wider rounded-full hover:bg-[#0679A8] transition-colors w-fit shrink-0 shadow-sm"
            >
              <span>Get Directions</span>
              <ExternalLink className="w-4 h-4" />
            </a>
          </div>

          <div className="relative border border-[#E8ECF3] bg-[#F7F9FC] rounded-3xl overflow-hidden shadow-[0_12px_40px_rgba(32,43,69,0.06)]">
            <iframe
              title="Xortican Technologies Pvt Ltd — Gandhipuram, Coimbatore"
              src="https://www.google.com/maps?q=Xortican+Technologies+Pvt+Ltd,+243,+Vivekananda+Rd,+Ram+Nagar,+Gandhipuram,+Coimbatore,+Tamil+Nadu+641009&output=embed"
              className="w-full h-[360px] md:h-[440px] border-0"
              loading="lazy"
              allowFullScreen
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactPage;
