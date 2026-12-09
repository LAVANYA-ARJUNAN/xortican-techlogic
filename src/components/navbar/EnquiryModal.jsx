import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  AlertCircle,
  CheckCircle2,
  ChevronDown,
  MessageSquare,
  Send,
  X,
} from 'lucide-react';
import {
  buildMailtoFallbackUrl,
  FORM_RECIPIENT_EMAIL,
} from '../../config/mailConfig';
import { submitWebsiteEnquiry } from '../../config/apiConfig';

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

const INITIAL_ENQUIRY = {
  name: '',
  email: '',
  phone: '',
  location: '',
  serviceType: '',
  customService: '',
  subject: '',
  message: '',
  botcheck: '',
};

const EnquiryModal = ({ isOpen, onClose }) => {
  const [formData, setFormData] = useState(INITIAL_ENQUIRY);
  const [isSending, setIsSending] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null); // 'success' | 'error' | null
  const [submissionInfo, setSubmissionInfo] = useState(null);
  const [errorMessage, setErrorMessage] = useState('');

  useEffect(() => {
    if (!isOpen) return undefined;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow || 'unset';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const isOtherService = formData.serviceType === 'OTHER';

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (submitStatus) {
      setSubmitStatus(null);
      setErrorMessage('');
    }
  };

  const handleReset = () => {
    setFormData(INITIAL_ENQUIRY);
    setSubmitStatus(null);
    setSubmissionInfo(null);
    setErrorMessage('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (isSending) return;
    setErrorMessage('');

    const finalService = isOtherService ? formData.customService.trim() : formData.serviceType;

    setIsSending(true);
    setSubmitStatus(null);
    setSubmissionInfo(null);

    try {
      const response = await submitWebsiteEnquiry({
        name: formData.name,
        email: formData.email,
        phone: formData.phone,
        location: formData.location,
        service: finalService,
        subject: formData.subject,
        message: formData.message,
        source: 'quick-modal',
        botcheck: formData.botcheck,
      });
      setSubmissionInfo(response?.enquiry || null);
      setSubmitStatus('success');
      setFormData(INITIAL_ENQUIRY);
    } catch (err) {
      console.error('Enquiry Submission Error:', err);
      setSubmitStatus('error');
      setErrorMessage(
        err.message ||
          `Could not submit enquiry right now. Please try again or email ${FORM_RECIPIENT_EMAIL}.`
      );
    } finally {
      setIsSending(false);
    }
  };

  const inputClass =
    'w-full bg-[#F7F9FC] border border-[#E8ECF3] rounded-xl py-2.5 px-3.5 text-sm text-[#202B45] placeholder:text-[#667085]/60 focus:outline-none focus:border-[#0894CC] focus:bg-white transition-colors';
  const labelClass = 'text-xs font-semibold text-[#202B45]';

  return (
    <div
      className="fixed inset-0 z-70 flex items-center justify-center p-4 sm:p-6 bg-[#202B45]/55 backdrop-blur-sm"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="lets-talk-enquiry-title"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto bg-white border border-[#E8ECF3] rounded-3xl shadow-[0_28px_70px_rgba(32,43,69,0.22)]"
      >
        {/* Header */}
        <div className="sticky top-0 z-10 bg-white/95 backdrop-blur-md border-b border-[#E8ECF3] px-5 sm:px-8 py-4 sm:py-5 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 min-w-0">
            <span className="w-10 h-10 rounded-xl bg-[#E6F5FB] text-[#0894CC] flex items-center justify-center shrink-0">
              <MessageSquare className="w-5 h-5" />
            </span>
            <div className="min-w-0">
              <span className="text-[11px] font-bold uppercase tracking-wider text-[#F28533] block">
                Quick Project Enquiry
              </span>
              <h2
                id="lets-talk-enquiry-title"
                className="text-lg sm:text-xl font-bold text-[#202B45] truncate"
              >
                Let&apos;s Talk About Your Project
              </h2>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close enquiry form"
            className="p-2 rounded-full border border-[#E8ECF3] text-[#667085] hover:bg-[#E6F5FB] hover:text-[#0894CC] hover:border-[#0894CC]/40 transition-colors cursor-pointer shrink-0"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Body */}
        <div className="p-5 sm:p-8">
          {submitStatus === 'success' ? (
            <div className="py-8 text-center space-y-5">
              <div className="w-16 h-16 bg-[#E6F5FB] text-[#0894CC] rounded-full flex items-center justify-center mx-auto">
                <CheckCircle2 className="w-9 h-9" />
              </div>
              <div>
                <h3 className="text-2xl font-bold text-[#202B45]">Enquiry Sent Successfully</h3>
                <p className="text-sm text-[#667085] max-w-md mx-auto mt-2 leading-relaxed">
                  {submissionInfo?.emailStatus === 'sent'
                    ? 'Thank you for reaching out to Xortican Techlogic. Your enquiry has been saved and emailed to our team—we will respond within 24–48 hours.'
                    : 'Thank you for reaching out to Xortican Techlogic. Your enquiry has been safely saved in our database and queued for email delivery.'}
                </p>
                {submissionInfo?.enquiryId && (
                  <p className="mt-3 inline-block px-3.5 py-1 rounded-full bg-[#F7F9FC] border border-[#E8ECF3] text-xs font-semibold text-[#0894CC]">
                    Enquiry ID: {submissionInfo.enquiryId}
                  </p>
                )}
              </div>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
                <button
                  type="button"
                  onClick={handleReset}
                  className="w-full sm:w-auto px-6 py-2.5 bg-[#0894CC] text-white text-xs font-semibold rounded-full hover:bg-[#0679A8] transition-colors cursor-pointer"
                >
                  Send Another Enquiry
                </button>
                <button
                  type="button"
                  onClick={onClose}
                  className="w-full sm:w-auto px-6 py-2.5 bg-white text-[#202B45] border border-[#E8ECF3] text-xs font-semibold rounded-full hover:bg-[#E6F5FB] hover:text-[#0894CC] transition-colors cursor-pointer"
                >
                  Close
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="space-y-4">
              <input
                type="checkbox"
                name="botcheck"
                checked={Boolean(formData.botcheck)}
                onChange={(e) =>
                  setFormData((prev) => ({ ...prev, botcheck: e.target.checked ? '1' : '' }))
                }
                tabIndex={-1}
                aria-hidden="true"
                className="hidden"
              />
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="flex flex-col gap-1.5">
                  <label htmlFor="enq-name" className={labelClass}>
                    Full Name <span className="text-[#F28533]">*</span>
                  </label>
                  <input
                    id="enq-name"
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    placeholder="Your full name"
                    className={inputClass}
                  />
                </div>

                <div className="flex flex-col gap-1.5">
                  <label htmlFor="enq-email" className={labelClass}>
                    Email Address <span className="text-[#F28533]">*</span>
                  </label>
                  <input
                    id="enq-email"
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    placeholder="you@company.com"
                    className={inputClass}
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="flex flex-col gap-1.5">
                  <label htmlFor="enq-phone" className={labelClass}>
                    Phone / WhatsApp <span className="text-[#F28533]">*</span>
                  </label>
                  <input
                    id="enq-phone"
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    required
                    placeholder="+91 98765 43210"
                    className={inputClass}
                  />
                </div>

                <div className="flex flex-col gap-1.5">
                  <label htmlFor="enq-location" className={labelClass}>
                    Company / City <span className="text-[#F28533]">*</span>
                  </label>
                  <input
                    id="enq-location"
                    type="text"
                    name="location"
                    value={formData.location}
                    onChange={handleChange}
                    required
                    placeholder="Coimbatore / Company Name"
                    className={inputClass}
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="flex flex-col gap-1.5">
                  <label htmlFor="enq-service" className={labelClass}>
                    Service Needed <span className="text-[#F28533]">*</span>
                  </label>
                  <div className="relative">
                    <select
                      id="enq-service"
                      name="serviceType"
                      value={formData.serviceType}
                      onChange={handleChange}
                      required
                      className={`${inputClass} appearance-none pr-9 cursor-pointer`}
                    >
                      <option value="">Select a Service Module</option>
                      {SERVICE_MODULE_GROUPS.map((grp) => (
                        <optgroup key={grp.group} label={grp.group}>
                          {grp.options.map((opt) => (
                            <option key={opt} value={opt}>
                              {opt}
                            </option>
                          ))}
                        </optgroup>
                      ))}
                      <option value="OTHER">Other (Custom Requirement)</option>
                    </select>
                    <ChevronDown className="w-4 h-4 text-[#667085] absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                  </div>
                </div>

                <div className="flex flex-col gap-1.5">
                  <label htmlFor="enq-subject" className={labelClass}>
                    Subject <span className="text-[#F28533]">*</span>
                  </label>
                  <input
                    id="enq-subject"
                    type="text"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    required
                    placeholder="e.g. Company Website Redesign"
                    className={inputClass}
                  />
                </div>
              </div>

              {isOtherService && (
                <div className="flex flex-col gap-1.5">
                  <label htmlFor="enq-customService" className={labelClass}>
                    Specify Custom Requirement <span className="text-[#F28533]">*</span>
                  </label>
                  <input
                    id="enq-customService"
                    type="text"
                    name="customService"
                    value={formData.customService}
                    onChange={handleChange}
                    required
                    placeholder="Describe the type of software or digital solution you need"
                    className={inputClass}
                  />
                </div>
              )}

              <div className="flex flex-col gap-1.5">
                <label htmlFor="enq-message" className={labelClass}>
                  Project Brief <span className="text-[#F28533]">*</span>
                </label>
                <textarea
                  id="enq-message"
                  rows="3"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  placeholder="Tell us about your project scope, features needed, or preferred timeline..."
                  className={`${inputClass} resize-y`}
                />
              </div>

              {submitStatus === 'error' && errorMessage && (
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 p-3 rounded-xl bg-red-50 border border-red-200 text-red-700 text-xs">
                  <div className="flex items-start gap-2">
                    <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                    <span>{errorMessage}</span>
                  </div>
                  <a
                    href={buildMailtoFallbackUrl({
                      title:
                        formData.subject.trim() ||
                        `Project Enquiry - ${isOtherService ? formData.customService : formData.serviceType}`,
                      message: `Name: ${formData.name}\nEmail: ${formData.email}\nPhone: ${formData.phone}\nCompany/City: ${formData.location}\n\n${formData.message}`,
                    })}
                    className="px-3 py-1.5 rounded-full bg-white border border-red-200 text-[#0894CC] font-semibold whitespace-nowrap hover:bg-[#E6F5FB] transition-colors shrink-0 text-center"
                  >
                    Open in Email App →
                  </a>
                </div>
              )}

              <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <Link
                  to="/contact"
                  onClick={onClose}
                  className="text-xs font-semibold text-[#0894CC] hover:text-[#0679A8] transition-colors"
                >
                  Open full Contact Us page →
                </Link>

                <button
                  type="submit"
                  disabled={isSending}
                  className="w-full sm:w-auto px-7 py-3 bg-[#0894CC] hover:bg-[#0679A8] text-white text-xs font-semibold uppercase tracking-wider rounded-full transition-colors shadow-[0_10px_25px_-5px_rgba(8,148,204,0.4)] disabled:opacity-50 disabled:cursor-not-allowed inline-flex items-center justify-center gap-2 cursor-pointer"
                >
                  <span>{isSending ? 'Sending Enquiry...' : 'Send Enquiry'}</span>
                  <Send className="w-3.5 h-3.5" />
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};

export default EnquiryModal;
