import { useState } from 'react';
import { openPositions } from '../../data/careersData';
import { Send, CheckCircle2, UploadCloud, AlertCircle, ChevronDown } from 'lucide-react';
import {
  buildMailtoFallbackUrl,
  FORM_RECIPIENT_EMAIL,
  sendFormEmail,
} from '../../config/mailConfig';

const CareerApplicationForm = ({ selectedPosition = '', onPositionChange }) => {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    experienceLevel: 'Mid-Level (2-5 Years)',
    portfolioUrl: '',
    linkedinUrl: '',
    resumeLink: '',
    notes: '',
  });

  const [selectedFile, setSelectedFile] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;
    if (name === 'position') {
      onPositionChange?.(value);
      return;
    }
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleFileChange = (e) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      if (file.size > 10 * 1024 * 1024) {
        setErrorMessage('File size must be under 10MB.');
        return;
      }
      setSelectedFile(file);
      setErrorMessage('');
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setErrorMessage('');

    const messageBody = `Position: ${selectedPosition || 'General Application'}
Experience: ${formData.experienceLevel}
Phone: ${formData.phone}
Portfolio/GitHub: ${formData.portfolioUrl || 'N/A'}
LinkedIn: ${formData.linkedinUrl || 'N/A'}
Resume Link/File: ${formData.resumeLink || (selectedFile ? selectedFile.name : 'N/A')}
Candidate Note:
${formData.notes || 'None provided'}`;

    try {
      await sendFormEmail({
        title: `Career Application: ${selectedPosition || 'General Application'}`,
        name: formData.fullName,
        email: formData.email,
        message: messageBody,
      });
      setSubmitSuccess(true);
    } catch (err) {
      console.error('Career application mail error:', err);
      setErrorMessage(
        err.message ||
          `Could not submit application right now. Please try again or email ${FORM_RECIPIENT_EMAIL}.`
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleReset = () => {
    setFormData({
      fullName: '',
      email: '',
      phone: '',
      experienceLevel: 'Mid-Level (2-5 Years)',
      portfolioUrl: '',
      linkedinUrl: '',
      resumeLink: '',
      notes: '',
    });
    onPositionChange?.('');
    setSelectedFile(null);
    setErrorMessage('');
    setSubmitSuccess(false);
  };

  const inputClass =
    'w-full bg-[#0B0816] border border-white/10 rounded-xl py-3 px-4 text-white text-sm focus:outline-none focus:border-[#A855F7] focus:bg-[#120D24] transition-colors placeholder:text-[#9CA3AF]/60';
  const labelClass = 'text-xs font-semibold text-white';

  return (
    <section id="apply-form" className="scroll-mt-20 relative py-16 md:py-24 bg-[#0B0816] overflow-hidden border-b border-white/10">
      <div className="container relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          <div className="lg:col-span-5 space-y-6">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#16243B] text-[#22D3EE] text-xs font-bold uppercase tracking-widest">
              <span className="w-2 h-2 rounded-full bg-[#22D3EE]" />
              <span>Application Portal</span>
            </span>

            <h2 className="text-white text-3xl sm:text-4xl md:text-5xl font-bold leading-tight tracking-tight">
              Apply to{' '}
              <span className="heading-highlight text-[#A855F7]">Xortican Techlogic</span>
            </h2>

            <p className="text-[#9CA3AF] text-base md:text-lg leading-relaxed">
              Submit your profile directly to our engineering and design leads in Coimbatore. We review practical projects, portfolios, and clear problem-solving ability.
            </p>

            <div className="p-6 bg-[#120D24] border border-white/10 rounded-2xl space-y-4">
              <h4 className="text-xs font-bold uppercase tracking-wider text-[#A855F7]">
                Application Checklist
              </h4>
              <ul className="space-y-3 text-sm text-[#9CA3AF]">
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 size={16} className="text-[#A855F7] shrink-0 mt-0.5" />
                  <span>Include your active GitHub or design portfolio for faster technical review.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 size={16} className="text-[#A855F7] shrink-0 mt-0.5" />
                  <span>Mention real projects, frameworks, or systems you have built or contributed to.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 size={16} className="text-[#A855F7] shrink-0 mt-0.5" />
                  <span>Our hiring team typically responds within 2–3 business days after review.</span>
                </li>
              </ul>
            </div>

            <div className="p-6 bg-[#120D24] border border-white/10 rounded-2xl">
              <p className="text-xs font-semibold text-[#9CA3AF] uppercase tracking-wider mb-1">
                Direct Talent Desk
              </p>
              <a
                href="mailto:hr@xorticantechlogic.com"
                className="text-white hover:text-[#A855F7] text-sm font-bold transition-colors break-all"
              >
                hr@xorticantechlogic.com
              </a>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="p-5 sm:p-8 md:p-10 bg-[#120D24] border border-white/10 rounded-3xl shadow-[0_20px_50px_rgba(0,0,0,0.06)]">
              {submitSuccess ? (
                <div className="py-12 text-center space-y-6">
                  <div className="w-16 h-16 bg-[#2D1B4E] rounded-full flex items-center justify-center text-[#A855F7] mx-auto">
                    <CheckCircle2 size={36} />
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold text-white">
                      Application Submitted
                    </h3>
                    <p className="text-[#9CA3AF] text-sm max-w-md mx-auto mt-2 leading-relaxed">
                      Thank you for applying to Xortican, <span className="text-white font-semibold">{formData.fullName}</span>.
                      Our engineering leads are reviewing your materials and will reach out shortly.
                    </p>
                  </div>
                  <div className="pt-4">
                    <button
                      type="button"
                      onClick={handleReset}
                      className="px-7 py-2.5 bg-[#120D24] text-white font-semibold text-xs border border-white/10 rounded-full hover:bg-[#2D1B4E] hover:text-[#A855F7] transition-colors cursor-pointer"
                    >
                      Submit Another Application
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    <div className="flex flex-col gap-1.5">
                      <label className={labelClass}>Full Name *</label>
                      <input
                        type="text"
                        name="fullName"
                        value={formData.fullName}
                        onChange={handleChange}
                        required
                        placeholder="e.g. Karthik Subramanian"
                        className={inputClass}
                      />
                    </div>
                    <div className="flex flex-col gap-1.5">
                      <label className={labelClass}>Email Address *</label>
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                        placeholder="name@example.com"
                        className={inputClass}
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    <div className="flex flex-col gap-1.5">
                      <label className={labelClass}>Phone / WhatsApp *</label>
                      <input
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
                      <label className={labelClass}>Target Role *</label>
                      <div className="relative">
                        <select
                          name="position"
                          value={selectedPosition}
                          onChange={handleChange}
                          required
                          className={`${inputClass} appearance-none pr-10 cursor-pointer`}
                        >
                          <option value="">Select an Open Position</option>
                          {openPositions.map((job) => (
                            <option key={job.id} value={job.title}>
                              {job.title} ({job.department})
                            </option>
                          ))}
                          <option value="General Application">
                            General Application
                          </option>
                        </select>
                        <ChevronDown size={16} className="absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none text-[#9CA3AF]" />
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    <div className="flex flex-col gap-1.5">
                      <label className={labelClass}>Experience Level</label>
                      <div className="relative">
                        <select
                          name="experienceLevel"
                          value={formData.experienceLevel}
                          onChange={handleChange}
                          className={`${inputClass} appearance-none pr-10 cursor-pointer`}
                        >
                          <option value="Associate / Junior (1-2 Years)">Associate / Junior (1-2 Years)</option>
                          <option value="Mid-Level (2-5 Years)">Mid-Level (2-5 Years)</option>
                          <option value="Senior Specialist (5-8 Years)">Senior Specialist (5-8 Years)</option>
                          <option value="Lead / Principal / Architect (8+ Years)">Lead / Principal / Architect (8+ Years)</option>
                        </select>
                        <ChevronDown size={16} className="absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none text-[#9CA3AF]" />
                      </div>
                    </div>
                    <div className="flex flex-col gap-1.5">
                      <label className={labelClass}>GitHub / Portfolio URL</label>
                      <input
                        type="url"
                        name="portfolioUrl"
                        value={formData.portfolioUrl}
                        onChange={handleChange}
                        placeholder="https://github.com/username"
                        className={inputClass}
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    <div className="flex flex-col gap-1.5">
                      <label className={labelClass}>LinkedIn Profile</label>
                      <input
                        type="url"
                        name="linkedinUrl"
                        value={formData.linkedinUrl}
                        onChange={handleChange}
                        placeholder="https://linkedin.com/in/username"
                        className={inputClass}
                      />
                    </div>
                    <div className="flex flex-col gap-1.5">
                      <label className={labelClass}>Resume / CV Link</label>
                      <input
                        type="url"
                        name="resumeLink"
                        value={formData.resumeLink}
                        onChange={handleChange}
                        placeholder="https://drive.google.com/your-resume"
                        className={inputClass}
                      />
                    </div>
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <label className={labelClass}>Or Upload Resume File (PDF / DOCX up to 10MB)</label>
                    <div className="relative border border-dashed border-white/10 hover:border-[#A855F7] rounded-xl p-4 bg-[#0B0816] text-center transition-colors">
                      <input
                        type="file"
                        accept=".pdf,.docx,.doc"
                        onChange={handleFileChange}
                        className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                      />
                      <div className="flex items-center justify-center gap-2 text-xs text-[#9CA3AF] break-all">
                        <UploadCloud size={18} className="text-[#A855F7] shrink-0" />
                        <span>{selectedFile ? selectedFile.name : 'Click to select or drag and drop resume'}</span>
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <label className={labelClass}>Why Xortican? Brief Note</label>
                    <textarea
                      rows="4"
                      name="notes"
                      value={formData.notes}
                      onChange={handleChange}
                      placeholder="Tell us what you love building, or a technical challenge you're proud of solving..."
                      className={`${inputClass} resize-none`}
                    />
                  </div>

                  {errorMessage && (
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 p-3 rounded-xl bg-red-50 border border-red-200 text-red-700 text-xs">
                      <div className="flex items-start gap-2">
                        <AlertCircle size={15} className="shrink-0 mt-0.5" />
                        <span>{errorMessage}</span>
                      </div>
                      <a
                        href={buildMailtoFallbackUrl({
                          title: `Career Application: ${selectedPosition || 'General Application'}`,
                          message: `Name: ${formData.fullName}\nEmail: ${formData.email}\nPhone: ${formData.phone}\nRole: ${selectedPosition || 'General Application'}\nExperience: ${formData.experienceLevel}\nPortfolio: ${formData.portfolioUrl}\nLinkedIn: ${formData.linkedinUrl}\nResume Link: ${formData.resumeLink}\n\n${formData.notes}`,
                        })}
                        className="px-3 py-1.5 rounded-full bg-[#120D24] border border-red-200 text-[#A855F7] font-semibold whitespace-nowrap hover:bg-[#2D1B4E] transition-colors shrink-0 text-center"
                      >
                        Open in Email App →
                      </a>
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full sm:w-auto px-8 py-3 cursor-pointer bg-[#A855F7] text-white font-semibold text-xs uppercase tracking-wider rounded-full hover:bg-[#9333EA] transition-colors shadow-[0_10px_25px_-5px_rgba(168,85,247,0.4)] disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                  >
                    {isSubmitting ? (
                      <span>Submitting Application...</span>
                    ) : (
                      <>
                        <span>Submit Application</span>
                        <Send size={14} />
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CareerApplicationForm;
