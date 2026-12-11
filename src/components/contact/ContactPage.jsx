import { useState, useRef, useEffect, useMemo } from 'react';
import { Link } from 'react-router-dom';
import {
  Mail,
  Phone,
  MapPin,
  Clock,
  ExternalLink,
  ChevronDown,
  CheckCircle2,
  AlertCircle,
  Check,
  Search,
  MessageSquare,
  Wrench,
  Briefcase,
  FileText,
  Calendar,
  Rocket,
  ArrowRight,
} from 'lucide-react';
import {
  buildMailtoFallbackUrl,
  FORM_RECIPIENT_EMAIL,
} from '../../config/mailConfig';
import { submitWebsiteEnquiry } from '../../config/apiConfig';
import PageHero from '../common/PageHero';
import { Reveal, StaggerGroup, StaggerItem, TimelineProgressLine } from '../common/MotionPrimitives';
import SectionHeading, { EyebrowLabel, HighlightWord } from '../common/SectionHeading';

const SERVICE_MODULE_GROUPS = [
  {
    group: 'Core Web & Digital Services',
    options: [
      'Website Development',
      'E-Commerce Development',
      'UI/UX Design',
      'Custom Web Applications',
      'SEO & Website Optimization',
      'Website Maintenance',
    ],
  },
  {
    group: 'Strategy & Advisory',
    options: [
      'Digital Product Strategy',
      'Product Discovery & Roadmapping',
      'Rapid Prototyping & MVP',
      'Technology Strategy & Consulting',
    ],
  },
  {
    group: 'Engineering & Cloud',
    options: [
      'Web Development (MERN / Next.js)',
      'Frontend Architecture & UI Engineering',
      'Mobile App Development (iOS & Android)',
      'Cloud Architecture & DevOps',
      'Custom Enterprise Software & APIs',
      'Quality Assurance & Automated Testing',
    ],
  },
  {
    group: 'AI & Data Intelligence',
    options: [
      'Generative AI & Custom LLM Integration',
      'Machine Learning Solutions',
      'Data Analytics & BI Dashboards',
      'Big Data & Pipeline Engineering',
    ],
  },
];

const RESPONSE_STEPS = [
  {
    step: '01',
    title: 'Inquiry Review',
    description:
      'Our team reviews your brief and selected service module, sharing an initial acknowledgment within 24–48 hours.',
    icon: FileText,
  },
  {
    step: '02',
    title: 'Discovery Conversation',
    description:
      'We schedule a focused call with our Coimbatore technical leads to clarify your goals, users, and core workflows.',
    icon: Calendar,
  },
  {
    step: '03',
    title: 'Technical Scope & Quote',
    description:
      'Receive a practical architecture recommendation, milestone breakdown, and transparent project estimate.',
    icon: MessageSquare,
  },
  {
    step: '04',
    title: 'Structured Kickoff',
    description:
      'Once aligned, we initiate design and engineering sprints with clear demos and regular progress check-ins.',
    icon: Rocket,
  },
];

const CONTACT_FAQS = [
  {
    question: 'How quickly will Xortican respond after I submit an inquiry?',
    answer:
      'We review every inquiry directly from our engineering team in Coimbatore and typically respond within 24 to 48 business hours with next steps or available call slots.',
  },
  {
    question: 'Do you work with clients outside Coimbatore or outside India?',
    answer:
      'Yes. While our engineering hub is located in Gandhipuram, Coimbatore, we collaborate with businesses across India and international teams through structured remote calls, demos, and milestone reviews.',
  },
  {
    question: 'What details should I include to get an accurate project estimate?',
    answer:
      'Share the type of website, web app, or system you need, key workflows or user roles, any reference links if available, and your target timeline. If you are still shaping the idea, a brief overview is enough to start.',
  },
  {
    question: 'Do you provide ongoing maintenance and updates after launch?',
    answer:
      'Yes. We offer ongoing website maintenance, security updates, performance optimization, backups, and feature enhancements after deployment.',
  },
  {
    question: 'Can we sign an NDA before sharing sensitive business requirements?',
    answer:
      'Certainly. Mention NDA requirements in your project brief or subject line, and we can formalize mutual confidentiality before detailed technical discovery.',
  },
];

const MAP_DIRECTIONS_URL =
  'https://www.google.com/maps/search/?api=1&query=Xortican+Technologies+Pvt+Ltd,+243,+Vivekananda+Rd,+Ram+Nagar,+Gandhipuram,+Coimbatore,+Tamil+Nadu+641009';

const MAP_EMBED_URL =
  'https://www.google.com/maps?q=Xortican+Technologies+Pvt+Ltd,+243,+Vivekananda+Rd,+Ram+Nagar,+Gandhipuram,+Coimbatore,+Tamil+Nadu+641009&output=embed';

const ContactPage = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    phone: '',
    location: '',
    serviceType: '',
    customService: '',
    message: '',
  });
  const [isManualEntry, setIsManualEntry] = useState(false);
  const [isSending, setIsSending] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null);
  const [submissionInfo, setSubmissionInfo] = useState(null);
  const [submitErrorMsg, setSubmitErrorMsg] = useState('');
  const [isServiceOpen, setIsServiceOpen] = useState(false);
  const [serviceSearch, setServiceSearch] = useState('');
  const [serviceError, setServiceError] = useState('');
  const [openFaqIndex, setOpenFaqIndex] = useState(0);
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
      ),
    })).filter((group) => group.options.length > 0);
  }, [serviceSearch]);

  const scrollToSection = (sectionId, presetService = null) => {
    if (presetService) {
      setFormData((prev) => ({ ...prev, serviceType: presetService }));
      setIsManualEntry(false);
      setServiceError('');
    }
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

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
    if (isSending) return;
    if (!formData.serviceType) {
      setServiceError('Please select a service module.');
      setIsServiceOpen(true);
      return;
    }
    setIsSending(true);
    setSubmitStatus(null);
    setSubmissionInfo(null);
    setSubmitErrorMsg('');

    const finalService = isManualEntry ? formData.customService.trim() : formData.serviceType;

    try {
      const response = await submitWebsiteEnquiry({
        name: formData.name,
        email: formData.email,
        phone: formData.phone,
        location: formData.location,
        service: finalService,
        subject: formData.subject,
        message: formData.message,
        source: 'contact-page',
      });

      setSubmissionInfo(response?.enquiry || null);
      setSubmitStatus('success');
      setFormData({
        name: '',
        email: '',
        subject: '',
        phone: '',
        location: '',
        serviceType: '',
        customService: '',
        message: '',
      });
      setIsManualEntry(false);
    } catch (error) {
      console.error('Contact Enquiry Error:', error);
      setSubmitStatus('error');
      setSubmitErrorMsg(
        error.message ||
          `Could not submit enquiry right now. Please try again or email ${FORM_RECIPIENT_EMAIL}.`
      );
    } finally {
      setIsSending(false);
    }
  };

  const inputBaseClass =
    'w-full bg-[#120D24] border-b border-white/10 py-3 text-sm text-white placeholder:text-[#9CA3AF]/60 focus:outline-none focus:border-[#A855F7] transition-colors';

  const labelBaseClass = 'text-xs font-semibold text-white tracking-wide';

  return (
    <div className="bg-[#120D24] text-[#9CA3AF] w-full overflow-x-clip">
      {/* 1. CONTACT HERO */}
      <PageHero
        eyebrow="Contact Xortican"
        titlePrefix="Let's Discuss Your"
        titleAccent="Next Digital Project"
        description="Whether you need a custom business website, enterprise web application, UI/UX redesign, or technical consultation, connect directly with our engineering studio in Coimbatore."
        primaryCta={{
          label: 'Send an Inquiry',
          onClick: () => scrollToSection('contact-form'),
        }}
        secondaryCta={{
          label: '+91 85310 73444',
          href: 'tel:+918531073444',
          icon: Phone,
        }}
        visualSlot={
          <div className="relative">
            <div
              aria-hidden="true"
              className="hidden sm:block absolute -inset-2.5 rounded-[28px] bg-gradient-to-br from-[#F6FAFD] via-white to-[#F7F9FC] border border-[#E6ECF4]"
            />
            <div className="relative z-10 rounded-[24px] bg-white/95 backdrop-blur-sm border border-[#DCE5F0] p-2.5 sm:p-3 shadow-[0_24px_60px_-20px_rgba(29,41,69,0.14),0_8px_20px_-10px_rgba(7,155,208,0.12)]">
              <div className="bg-[#F7FAFC] border border-[#E6ECF4] rounded-[18px] p-5 sm:p-7 space-y-5">
                <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-[#E6ECF4]">
                  <div>
                    <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#FF8738]">
                      Xortican Techlogic Pvt Ltd
                    </p>
                    <p className="text-sm font-bold text-[#1D2945] mt-1">
                      Gandhipuram, Coimbatore
                    </p>
                  </div>
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#E6F5FB] text-[#079BD0] text-xs font-semibold shrink-0">
                    <span className="w-2 h-2 rounded-full bg-[#079BD0]" />
                    Active Desk
                  </span>
                </div>

                <div className="space-y-4">
                  <div className="flex items-start gap-3">
                    <div className="w-8 h-8 rounded-lg bg-white border border-[#E6ECF4] flex items-center justify-center shrink-0">
                      <Mail className="w-4 h-4 text-[#079BD0]" />
                    </div>
                    <div>
                      <p className="text-xs font-semibold text-[#1D2945] mb-0.5">Official Email</p>
                      <a
                        href="mailto:hr@xorticantechlogic.com"
                        className="text-sm text-[#5B667E] hover:text-[#079BD0] transition-colors break-all"
                      >
                        hr@xorticantechlogic.com
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <div className="w-8 h-8 rounded-lg bg-white border border-[#E6ECF4] flex items-center justify-center shrink-0">
                      <Clock className="w-4 h-4 text-[#FF8738]" />
                    </div>
                    <div>
                      <p className="text-xs font-semibold text-[#1D2945] mb-0.5">Response Window</p>
                      <p className="text-sm text-[#5B667E]">
                        Consultation by Inquiry · 24–48h Response
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <div className="w-8 h-8 rounded-lg bg-white border border-[#E6ECF4] flex items-center justify-center shrink-0">
                      <MapPin className="w-4 h-4 text-[#079BD0]" />
                    </div>
                    <div>
                      <p className="text-xs font-semibold text-[#1D2945] mb-0.5">Studio Address</p>
                      <p className="text-sm text-[#5B667E] leading-relaxed">
                        243, Vivekananda Rd, Ram Nagar, Gandhipuram, Coimbatore, Tamil Nadu 641009
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        }
      />

      {/* 2. DIRECT CONTACT CHANNELS */}
      <section className="py-16 md:py-24 bg-[#0B0816] border-b border-white/10">
        <div className="container">
          <SectionHeading
            eyebrow="Direct Channels"
            titlePrefix="Multiple Ways to"
            titleHighlight="Reach Us"
            align="center"
            className="mb-12 md:mb-14"
          />

          <StaggerGroup staggerDelay={0.09} className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6 items-stretch">
            {/* Card 1: Email */}
            <StaggerItem direction="up" className="h-full">
              <a
                href="mailto:hr@xorticantechlogic.com"
                className="group min-w-0 h-full bg-white border border-[#E8ECF3] rounded-2xl p-6 shadow-[0_6px_24px_rgba(32,43,69,0.04)] hover:-translate-y-1.5 hover:border-[#0894CC]/50 hover:shadow-[0_14px_34px_rgba(8,148,204,0.1)] transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  <div className="w-11 h-11 rounded-xl bg-[#E6F5FB] text-[#0894CC] flex items-center justify-center mb-5 group-hover:bg-[#0894CC] group-hover:text-white transition-colors">
                    <Mail className="w-5 h-5" />
                  </div>
                  <h3 className="text-lg font-bold text-[#202B45] leading-snug mb-2 xl:min-h-[3.25rem] 2xl:min-h-0 group-hover:text-[#0894CC] transition-colors">
                    Email Inquiry
                  </h3>
                  <p className="text-xs text-[#667085] leading-relaxed sm:min-h-[3.5rem] mb-5">
                    Share project briefs, RFPs, or general business questions with our team anytime.
                  </p>
                </div>
                <div className="pt-4 border-t border-[#E8ECF3] min-h-[3.5rem] flex items-center">
                  <p className="text-xs sm:text-[13px] font-semibold text-[#0894CC] break-all leading-snug">
                    hr@xorticantechlogic.com
                  </p>
                </div>
              </a>
            </StaggerItem>

            {/* Card 2: Phone */}
            <StaggerItem direction="up" className="h-full">
              <div className="group min-w-0 h-full bg-white border border-[#E8ECF3] rounded-2xl p-6 shadow-[0_6px_24px_rgba(32,43,69,0.04)] hover:-translate-y-1.5 hover:border-[#0894CC]/50 hover:shadow-[0_14px_34px_rgba(8,148,204,0.1)] transition-all duration-300 flex flex-col justify-between">
                <div>
                  <div className="w-11 h-11 rounded-xl bg-[#FFF3E8] text-[#F28533] flex items-center justify-center mb-5 group-hover:bg-[#F28533] group-hover:text-white transition-colors">
                    <Phone className="w-5 h-5" />
                  </div>
                  <h3 className="text-lg font-bold text-[#202B45] leading-snug mb-2 xl:min-h-[3.25rem] 2xl:min-h-0 group-hover:text-[#0894CC] transition-colors">
                    Phone &amp; Landline
                  </h3>
                  <p className="text-xs text-[#667085] leading-relaxed sm:min-h-[3.5rem] mb-5">
                    Speak directly with our Coimbatore office desk for quick project consultations.
                  </p>
                </div>
                <div className="pt-4 border-t border-[#E8ECF3] min-h-[3.5rem] flex flex-col justify-center space-y-0.5">
                  <a
                    href="tel:+918531073444"
                    className="block text-xs sm:text-[13px] font-semibold text-[#202B45] hover:text-[#0894CC] transition-colors"
                  >
                    +91 85310 73444
                  </a>
                  <a
                    href="tel:04224218177"
                    className="block text-xs font-medium text-[#667085] hover:text-[#0894CC] transition-colors"
                  >
                    0422-4218177
                  </a>
                </div>
              </div>
            </StaggerItem>

            {/* Card 3: Office */}
            <StaggerItem direction="up" className="h-full">
              <a
                href={MAP_DIRECTIONS_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="group min-w-0 h-full bg-white border border-[#E8ECF3] rounded-2xl p-6 shadow-[0_6px_24px_rgba(32,43,69,0.04)] hover:-translate-y-1.5 hover:border-[#0894CC]/50 hover:shadow-[0_14px_34px_rgba(8,148,204,0.1)] transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  <div className="w-11 h-11 rounded-xl bg-[#E6F5FB] text-[#0894CC] flex items-center justify-center mb-5 group-hover:bg-[#0894CC] group-hover:text-white transition-colors">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <h3 className="text-lg font-bold text-[#202B45] leading-snug mb-2 xl:min-h-[3.25rem] 2xl:min-h-0 group-hover:text-[#0894CC] transition-colors">
                    Office Location
                  </h3>
                  <p className="text-xs text-[#667085] leading-relaxed sm:min-h-[3.5rem] mb-5">
                    243, Vivekananda Rd, Ram Nagar, Gandhipuram, Coimbatore, Tamil Nadu 641009
                  </p>
                </div>
                <div className="pt-4 border-t border-[#E8ECF3] min-h-[3.5rem] flex items-center">
                  <span className="inline-flex items-center gap-1.5 text-xs sm:text-[13px] font-semibold text-[#0894CC]">
                    <span>Open in Maps</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </span>
                </div>
              </a>
            </StaggerItem>

            {/* Card 4: Hours & Social */}
            <StaggerItem direction="up" className="h-full">
              <a
                href="https://in.linkedin.com/company/xorticantechnologies"
                target="_blank"
                rel="noopener noreferrer"
                className="group min-w-0 h-full bg-white border border-[#E8ECF3] rounded-2xl p-6 shadow-[0_6px_24px_rgba(32,43,69,0.04)] hover:-translate-y-1.5 hover:border-[#0894CC]/50 hover:shadow-[0_14px_34px_rgba(8,148,204,0.1)] transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  <div className="w-11 h-11 rounded-xl bg-[#FFF3E8] text-[#F28533] flex items-center justify-center mb-5 group-hover:bg-[#F28533] group-hover:text-white transition-colors">
                    <Clock className="w-5 h-5" />
                  </div>
                  <h3 className="text-lg font-bold text-[#202B45] leading-snug mb-2 xl:min-h-[3.25rem] 2xl:min-h-0 group-hover:text-[#0894CC] transition-colors">
                    Consultation &amp; Social
                  </h3>
                  <p className="text-xs text-[#667085] leading-relaxed sm:min-h-[3.5rem] mb-5">
                    Consultation by inquiry with a 24–48h response window and LinkedIn updates.
                  </p>
                </div>
                <div className="pt-4 border-t border-[#E8ECF3] min-h-[3.5rem] flex items-center">
                  <span className="inline-flex items-center gap-1.5 text-xs sm:text-[13px] font-semibold text-[#0894CC]">
                    <span>Connect on LinkedIn</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </span>
                </div>
              </a>
            </StaggerItem>
          </StaggerGroup>
        </div>
      </section>

      {/* 3. PROJECT INQUIRY FORM */}
      <section id="contact-form" className="scroll-mt-20 py-16 md:py-24 bg-white border-b border-[#E8ECF3] overflow-x-clip">
        <div className="container grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Column */}
          <Reveal direction="left" className="lg:col-span-5 space-y-6">
            <EyebrowLabel>Project Inquiry Form</EyebrowLabel>

            <h2 className="font-heading text-[clamp(1.875rem,1.4rem+1.55vw,2.75rem)] font-bold text-[#1D2945] leading-[1.15] tracking-[-0.025em]">
              Tell Us About Your{' '}
              <HighlightWord>Requirements</HighlightWord>
            </h2>

            <p className="text-[#9CA3AF] text-base leading-relaxed">
              Select the service area closest to your goals and share a brief summary. Our technical team will review your requirements and get back to you promptly.
            </p>

            <div className="p-6 bg-[#0B0816] border border-white/10 rounded-2xl space-y-3.5">
              <h3 className="text-xs font-bold uppercase tracking-wider text-[#A855F7]">
                Helpful Details to Share
              </h3>
              <ul className="space-y-3 text-sm text-[#9CA3AF]">
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-[#A855F7] shrink-0 mt-0.5" />
                  <span>Main business goal or operational workflow you want to solve.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-[#A855F7] shrink-0 mt-0.5" />
                  <span>Whether you need a fresh build, redesign, or existing platform upgrade.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-[#A855F7] shrink-0 mt-0.5" />
                  <span>Any preferred launch timeline or integration requirements.</span>
                </li>
              </ul>
            </div>
          </Reveal>

          {/* Right Form Card */}
          <Reveal direction="right" delay={0.1} className="lg:col-span-7">
            <div className="relative p-5 sm:p-8 md:p-10 bg-white border border-[#E8ECF3] rounded-3xl shadow-[0_20px_50px_rgba(32,43,69,0.06)] overflow-visible">
              <form className="relative z-10 space-y-6" onSubmit={handleSubmit}>
                {/* Row 1: Client Name & Email Address */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="flex flex-col gap-1.5">
                    <label className={labelBaseClass}>Full Name *</label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      required
                      placeholder="e.g. Karthik Subramanian"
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
                      placeholder="name@company.com"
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
                    <label className={labelBaseClass}>Phone Number *</label>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleInputChange}
                      required
                      placeholder="e.g. +91 98765 43210"
                      className={inputBaseClass}
                    />
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <label className={labelBaseClass}>Location / City *</label>
                    <input
                      type="text"
                      name="location"
                      value={formData.location}
                      onChange={handleInputChange}
                      required
                      placeholder="e.g. Coimbatore / Chennai / Remote"
                      className={inputBaseClass}
                    />
                  </div>
                </div>

                {/* Row 3: Custom Searchable Service Module Dropdown */}
                <div className="flex flex-col gap-1.5 relative z-30" ref={dropdownRef}>
                  <label className={labelBaseClass}>Service Module *</label>
                  <div className="relative">
                    <button
                      type="button"
                      aria-haspopup="listbox"
                      aria-expanded={isServiceOpen}
                      onClick={() => setIsServiceOpen((prev) => !prev)}
                      className={`w-full bg-[#120D24] border-b py-3 pr-8 text-sm text-left flex items-center justify-between transition-colors cursor-pointer ${
                        isServiceOpen
                          ? 'border-[#A855F7]'
                          : serviceError
                          ? 'border-red-500'
                          : 'border-white/10 hover:border-[#A855F7]/60'
                      }`}
                    >
                      <span
                        className={`truncate ${
                          formData.serviceType ? 'text-white font-medium' : 'text-[#9CA3AF]/70'
                        }`}
                      >
                        {formData.serviceType === 'OTHER'
                          ? 'Other (Specify Custom Requirement)'
                          : formData.serviceType || 'Select a Service Module'}
                      </span>
                      <ChevronDown
                        size={16}
                        className={`absolute right-0 top-1/2 -translate-y-1/2 transition-transform duration-200 ${
                          isServiceOpen ? 'rotate-180 text-[#A855F7]' : 'text-[#9CA3AF]'
                        }`}
                      />
                    </button>

                    {isServiceOpen && (
                      <div
                        role="listbox"
                        className="absolute left-0 right-0 top-full mt-2 z-50 bg-[#120D24] border border-white/10 rounded-2xl shadow-[0_24px_60px_rgba(0,0,0,0.12)] overflow-hidden"
                      >
                        {/* Quick Filter Input */}
                        <div className="p-2.5 border-b border-white/10 bg-[#0B0816]">
                          <div className="relative">
                            <Search
                              size={14}
                              className="absolute left-3 top-1/2 -translate-y-1/2 text-[#9CA3AF]"
                            />
                            <input
                              type="text"
                              value={serviceSearch}
                              onChange={(e) => setServiceSearch(e.target.value)}
                              placeholder="Search service module..."
                              autoFocus
                              className="w-full bg-[#120D24] border border-white/10 rounded-xl py-2 pl-8 pr-3 text-xs text-white placeholder:text-[#9CA3AF] focus:outline-none focus:border-[#A855F7]"
                            />
                          </div>
                        </div>

                        {/* Scrollable Options List */}
                        <div className="max-h-64 overflow-y-auto py-1">
                          {filteredServiceGroups.map((group) => (
                            <div key={group.group} className="py-1">
                              <div className="px-4 py-1.5 text-[11px] font-bold uppercase tracking-wider text-[#A855F7]">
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
                                        ? 'bg-[#2D1B4E] text-[#A855F7] font-semibold'
                                        : 'text-white hover:bg-[#0B0816] hover:text-[#A855F7]'
                                    }`}
                                  >
                                    <span>{service}</span>
                                    {isSelected && <Check size={14} className="text-[#A855F7] shrink-0" />}
                                  </button>
                                );
                              })}
                            </div>
                          ))}

                          {filteredServiceGroups.length === 0 && (
                            <div className="px-4 py-4 text-xs text-[#9CA3AF] text-center">
                              No matching module. Choose &ldquo;Other&rdquo; below.
                            </div>
                          )}

                          <div className="border-t border-white/10 mt-1 pt-1">
                            <button
                              type="button"
                              role="option"
                              aria-selected={formData.serviceType === 'OTHER'}
                              onClick={() => handleSelectService('OTHER')}
                              className={`w-full px-4 py-2.5 text-left text-xs flex items-center justify-between gap-2 transition-colors cursor-pointer ${
                                formData.serviceType === 'OTHER'
                                  ? 'bg-[#2D1B4E] text-[#A855F7] font-semibold'
                                  : 'text-[#A855F7] hover:bg-[#0B0816]'
                              }`}
                            >
                              <span>Other (Specify Custom Requirement)</span>
                              {formData.serviceType === 'OTHER' && (
                                <Check size={14} className="text-[#A855F7] shrink-0" />
                              )}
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
                    <label className="text-xs font-semibold text-[#A855F7] tracking-wide">
                      Specify Service *
                    </label>
                    <input
                      type="text"
                      name="customService"
                      value={formData.customService}
                      onChange={handleInputChange}
                      required={isManualEntry}
                      placeholder="e.g. Custom ERP / Workflow Portal"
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
                    placeholder="Describe your project goals, features, or requirements..."
                    className={`${inputBaseClass} resize-none`}
                  />
                </div>

                {/* Inline Status Feedback */}
                {submitStatus === 'success' && (
                  <div className="flex items-start gap-2.5 px-4 py-3 bg-[#16243B] border border-[#22D3EE]/30 rounded-xl text-white text-xs font-medium">
                    <CheckCircle2 size={16} className="text-[#A855F7] shrink-0 mt-0.5" />
                    <div className="space-y-1">
                      <p>
                        {submissionInfo?.emailStatus === 'sent'
                          ? 'Enquiry saved and delivered successfully! Our team will reach out within 24–48 hours.'
                          : 'Your enquiry has been saved in our system and queued for email delivery. Our team will reach out within 24–48 hours.'}
                      </p>
                      {submissionInfo?.enquiryId && (
                        <p className="text-[11px] font-semibold text-[#A855F7]">
                          Enquiry ID: {submissionInfo.enquiryId}
                        </p>
                      )}
                    </div>
                  </div>
                )}

                {submitStatus === 'error' && (
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 px-4 py-3 bg-red-50 border border-red-200 rounded-xl text-red-700 text-xs font-medium">
                    <div className="flex items-start gap-2">
                      <AlertCircle size={16} className="shrink-0 mt-0.5" />
                      <span>
                        {submitErrorMsg ||
                          `Could not send message right now. Please email ${FORM_RECIPIENT_EMAIL}.`}
                      </span>
                    </div>
                    <a
                      href={buildMailtoFallbackUrl({
                        title:
                          formData.subject ||
                          `Project Inquiry - ${isManualEntry ? formData.customService : formData.serviceType}`,
                        message: `Name: ${formData.name}\nEmail: ${formData.email}\nPhone: ${formData.phone}\nLocation: ${formData.location}\n\n${formData.message}`,
                      })}
                      className="px-3 py-1.5 rounded-full bg-[#120D24] border border-red-200 text-[#A855F7] font-semibold whitespace-nowrap hover:bg-[#2D1B4E] transition-colors shrink-0 text-center"
                    >
                      Open in Email App →
                    </a>
                  </div>
                )}

                {/* Submit Pill Button */}
                <div className="pt-2">
                  <button
                    type="submit"
                    disabled={isSending}
                    className="w-full sm:w-auto px-9 py-3.5 cursor-pointer bg-[#A855F7] text-white font-semibold text-sm rounded-full hover:bg-[#9333EA] transition-colors shadow-[0_10px_25px_-5px_rgba(168,85,247,0.4)] disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {isSending ? 'Sending Message...' : 'Send Message →'}
                  </button>
                </div>
              </form>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 4. INQUIRY CATEGORIES / HOW WE CAN HELP */}
      <section className="py-16 md:py-24 bg-[#0B0816] border-b border-white/10">
        <div className="container">
          <div className="text-center max-w-2xl mx-auto mb-12 md:mb-14">
            <Reveal direction="down">
              <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#FFF3E8] text-[#F28533] text-xs font-bold uppercase tracking-widest mb-4">
                <span className="w-2 h-2 rounded-full bg-[#F28533]" />
                <span>Inquiry Departments</span>
              </span>
            </Reveal>
            <Reveal direction="up" delay={0.08}>
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-[#202B45] tracking-tight">
                How Can We <span className="text-[#0894CC]">Assist You?</span>
              </h2>
            </Reveal>
          </div>

          <StaggerGroup staggerDelay={0.1} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-6 xl:gap-8 items-stretch">
            {/* Department 1 */}
            <StaggerItem direction="up" className="h-full">
              <div className="bg-white border border-[#E8ECF3] rounded-2xl p-7 lg:p-6 xl:p-8 shadow-[0_6px_24px_rgba(32,43,69,0.04)] hover:-translate-y-1.5 hover:border-[#0894CC]/50 transition-all duration-300 flex flex-col h-full">
                <div className="flex-1">
                  <div className="w-12 h-12 rounded-xl bg-[#E6F5FB] text-[#0894CC] flex items-center justify-center mb-6">
                    <MessageSquare className="w-6 h-6" />
                  </div>
                  <h3 className="text-xl font-bold text-[#202B45] leading-snug mb-3 md:min-h-[3.5rem]">
                    New Software &amp; Web Projects
                  </h3>
                  <p className="text-[#667085] text-sm leading-relaxed mb-6">
                    Planning a business website, e-commerce store, custom CRM/ERP portal, or AI-enabled SaaS platform? Start with a scoping conversation.
                  </p>
                </div>
                <div className="pt-5 border-t border-[#E8ECF3]">
                  <button
                    type="button"
                    onClick={() => scrollToSection('contact-form', 'Custom Web Applications')}
                    className="inline-flex items-center gap-2 text-sm lg:text-[13px] xl:text-sm font-semibold text-[#0894CC] hover:text-[#0679A8] cursor-pointer text-left whitespace-nowrap"
                  >
                    <span>Request Project Consultation</span>
                    <ArrowRight className="w-4 h-4 shrink-0" />
                  </button>
                </div>
              </div>
            </StaggerItem>

            {/* Department 2 */}
            <StaggerItem direction="up" className="h-full">
              <div className="bg-white border border-[#E8ECF3] rounded-2xl p-7 lg:p-6 xl:p-8 shadow-[0_6px_24px_rgba(32,43,69,0.04)] hover:-translate-y-1.5 hover:border-[#0894CC]/50 transition-all duration-300 flex flex-col h-full">
                <div className="flex-1">
                  <div className="w-12 h-12 rounded-xl bg-[#FFF3E8] text-[#F28533] flex items-center justify-center mb-6">
                    <Wrench className="w-6 h-6" />
                  </div>
                  <h3 className="text-xl font-bold text-[#202B45] leading-snug mb-3 md:min-h-[3.5rem]">
                    Support &amp; Website Maintenance
                  </h3>
                  <p className="text-[#667085] text-sm leading-relaxed mb-6">
                    Need ongoing maintenance, UI refinements, technical SEO improvements, or cloud reliability support for an existing platform?
                  </p>
                </div>
                <div className="pt-5 border-t border-[#E8ECF3]">
                  <button
                    type="button"
                    onClick={() => scrollToSection('contact-form', 'Website Maintenance')}
                    className="inline-flex items-center gap-2 text-sm lg:text-[13px] xl:text-sm font-semibold text-[#0894CC] hover:text-[#0679A8] cursor-pointer text-left whitespace-nowrap"
                  >
                    <span>Reach Support Team</span>
                    <ArrowRight className="w-4 h-4 shrink-0" />
                  </button>
                </div>
              </div>
            </StaggerItem>

            {/* Department 3 */}
            <StaggerItem direction="up" className="md:col-span-2 lg:col-span-1 h-full">
              <div className="bg-white border border-[#E8ECF3] rounded-2xl p-7 lg:p-6 xl:p-8 shadow-[0_6px_24px_rgba(32,43,69,0.04)] hover:-translate-y-1.5 hover:border-[#0894CC]/50 transition-all duration-300 flex flex-col h-full">
                <div className="flex-1">
                  <div className="w-12 h-12 rounded-xl bg-[#E6F5FB] text-[#0894CC] flex items-center justify-center mb-6">
                    <Briefcase className="w-6 h-6" />
                  </div>
                  <h3 className="text-xl font-bold text-[#202B45] leading-snug mb-3 md:min-h-[3.5rem] lg:min-h-[3.5rem]">
                    Careers &amp; Talent Desk
                  </h3>
                  <p className="text-[#667085] text-sm leading-relaxed mb-6">
                    Interested in joining our Coimbatore engineering or UI/UX design team? Explore open roles or submit your portfolio directly.
                  </p>
                </div>
                <div className="pt-5 border-t border-[#E8ECF3]">
                  <Link
                    to="/careers"
                    className="inline-flex items-center gap-2 text-sm lg:text-[13px] xl:text-sm font-semibold text-[#0894CC] hover:text-[#0679A8] text-left whitespace-nowrap"
                  >
                    <span>Explore Open Positions</span>
                    <ArrowRight className="w-4 h-4 shrink-0" />
                  </Link>
                </div>
              </div>
            </StaggerItem>
          </StaggerGroup>
        </div>
      </section>

      {/* 5. WHAT HAPPENS NEXT (RESPONSE PROCESS) */}
      <section className="py-16 md:py-24 bg-white border-b border-[#E8ECF3] overflow-hidden">
        <div className="container">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12 md:mb-14">
            <Reveal direction="left" className="max-w-2xl">
              <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#FFF3E8] text-[#F28533] text-xs font-bold uppercase tracking-widest mb-4">
                <span className="w-2 h-2 rounded-full bg-[#F28533]" />
                <span>What To Expect</span>
              </span>
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white tracking-tight">
                Our Inquiry <span className="heading-highlight text-[#A855F7]">Response Process</span>
              </h2>
            </Reveal>

            <Reveal direction="right" delay={0.1}>
              <p className="text-[#667085] text-base max-w-md leading-relaxed">
                Clear communication from your first message through discovery, technical scoping, and project kickoff.
              </p>
            </Reveal>
          </div>

          <div className="relative">
            <TimelineProgressLine className="hidden xl:block absolute top-12 left-[12%] right-[12%] h-px bg-[#E8ECF3] z-0" />
            <StaggerGroup staggerDelay={0.1} className="relative z-10 grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6 items-stretch">
              {RESPONSE_STEPS.map((item, idx) => {
                const Icon = item.icon;
                return (
                  <StaggerItem
                    key={item.step}
                    direction={idx % 2 === 0 ? 'left' : 'right'}
                    className="h-full"
                  >
                    <div className="group bg-[#F7F9FC] border border-[#E8ECF3] rounded-2xl p-7 hover:-translate-y-1.5 hover:bg-white hover:border-[#0894CC]/50 hover:shadow-[0_14px_34px_rgba(8,148,204,0.1)] transition-all duration-300 flex flex-col justify-between h-full">
                      <div>
                        <div className="flex items-center justify-between gap-4 mb-6">
                          <div className="w-12 h-12 rounded-xl bg-[#E6F5FB] text-[#0894CC] flex items-center justify-center group-hover:bg-[#0894CC] group-hover:text-white group-hover:scale-105 transition-all">
                            <Icon className="w-5 h-5" />
                          </div>
                          <span className="px-3 py-1 rounded-full bg-[#FFF3E8] text-[#F28533] text-xs font-bold tabular-nums">
                            {item.step}
                          </span>
                        </div>
                        <h3 className="text-lg font-bold text-[#202B45] leading-snug mb-2.5 sm:min-h-[3.25rem] group-hover:text-[#0894CC] transition-colors">
                          {item.title}
                        </h3>
                        <p className="text-[#667085] text-sm leading-relaxed">
                          {item.description}
                        </p>
                      </div>
                    </div>
                  </StaggerItem>
                );
              })}
            </StaggerGroup>
          </div>
        </div>
      </section>

      {/* 6. OFFICE LOCATION & INTERACTIVE GOOGLE MAP */}
      <section className="py-16 md:py-24 bg-[#F7F9FC] border-b border-[#E8ECF3] overflow-hidden">
        <div className="container">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8">
            <Reveal direction="left">
              <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#FFF3E8] text-[#F28533] text-xs font-bold uppercase tracking-widest mb-3">
                <span className="w-2 h-2 rounded-full bg-[#F28533]" />
                <span>Our Location</span>
              </span>
              <h2 className="text-2xl md:text-4xl font-bold text-[#202B45] tracking-tight">
                Xortican Techlogic{' '}
                <span className="text-[#0894CC]">Pvt Ltd</span>
              </h2>
              <p className="text-[#9CA3AF] text-sm mt-2">
                243, Vivekananda Rd, Ram Nagar, Gandhipuram, Coimbatore, Tamil Nadu 641009
              </p>
            </Reveal>

            <Reveal direction="right" delay={0.1}>
              <a
                href={MAP_DIRECTIONS_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 bg-[#0894CC] text-white font-semibold text-xs uppercase tracking-wider rounded-full hover:bg-[#0679A8] transition-colors w-fit shrink-0 shadow-sm"
              >
                <span>Get Directions</span>
                <ExternalLink className="w-4 h-4" />
              </a>
            </Reveal>
          </div>

          <Reveal direction="scale" className="relative border border-[#E8ECF3] bg-white rounded-3xl overflow-hidden shadow-[0_12px_40px_rgba(32,43,69,0.06)]">
            <iframe
              title="Xortican Techlogic Pvt Ltd — Gandhipuram, Coimbatore"
              src={MAP_EMBED_URL}
              className="w-full h-[360px] md:h-[440px] border-0"
              loading="lazy"
              allowFullScreen
              referrerPolicy="no-referrer-when-downgrade"
            />
          </Reveal>
        </div>
      </section>

      {/* 7. FREQUENTLY ASKED QUESTIONS & NEXT STEPS */}
      <section className="py-16 md:py-24 bg-white overflow-x-clip">
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            {/* Left Info + Quick Links */}
            <Reveal direction="left" className="lg:col-span-5 space-y-6">
              <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#FFF3E8] text-[#F28533] text-xs font-bold uppercase tracking-widest">
                <span className="w-2 h-2 rounded-full bg-[#F28533]" />
                <span>Common Questions</span>
              </span>

              <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight leading-tight">
                Quick Answers Before You{' '}
                <span className="heading-highlight text-[#A855F7]">Reach Out</span>
              </h2>

              <p className="text-[#9CA3AF] text-base leading-relaxed">
                Explore our services or recent case studies anytime, or jump back up to send us your project brief directly.
              </p>

              <div className="flex flex-col sm:flex-row gap-3 pt-2">
                <Link
                  to="/services"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-[#A855F7] text-white font-semibold text-sm rounded-full hover:bg-[#9333EA] transition-colors"
                >
                  <span>Explore Services</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  to="/portfolio"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-[#120D24] text-white font-semibold text-sm border border-white/10 rounded-full hover:bg-[#2D1B4E] hover:text-[#A855F7] transition-colors"
                >
                  <span>View Portfolio</span>
                </Link>
              </div>
            </Reveal>

            {/* Right Accordion FAQs */}
            <StaggerGroup staggerDelay={0.08} className="lg:col-span-7 space-y-3">
              {CONTACT_FAQS.map((faq, idx) => {
                const isOpen = openFaqIndex === idx;
                return (
                  <StaggerItem key={faq.question} direction="up">
                    <div
                      className={`border rounded-2xl transition-colors ${
                        isOpen
                          ? 'bg-[#F7F9FC] border-[#0894CC]/40'
                          : 'bg-white border-[#E8ECF3] hover:border-[#0894CC]/30'
                      }`}
                    >
                      <button
                        type="button"
                        onClick={() => setOpenFaqIndex(isOpen ? -1 : idx)}
                        aria-expanded={isOpen}
                        className="w-full px-6 py-5 flex items-center justify-between gap-4 text-left cursor-pointer"
                      >
                        <span className="text-sm sm:text-base font-bold text-[#202B45]">
                          {faq.question}
                        </span>
                        <span
                          className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 transition-colors ${
                            isOpen
                              ? 'bg-[#0894CC] text-white'
                              : 'bg-[#FFF3E8] text-[#F28533]'
                          }`}
                        >
                          <ChevronDown
                            className={`w-4 h-4 transition-transform duration-200 ${
                              isOpen ? 'rotate-180' : ''
                            }`}
                          />
                        </span>
                      </button>
                      {isOpen && (
                        <div className="px-6 pb-5 text-sm text-[#667085] leading-relaxed">
                          {faq.answer}
                        </div>
                      )}
                    </div>
                  </StaggerItem>
                );
              })}
            </StaggerGroup>
          </div>
        </div>
      </section>
    </div>
  );
};

export default ContactPage;
