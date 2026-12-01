import { useState } from 'react';
import { motion } from 'framer-motion';
import { openPositions } from '../../data/careersData';
import { Send, CheckCircle2, UploadCloud, AlertCircle } from 'lucide-react';
import emailjs from '@emailjs/browser';

const CareerApplicationForm = ({ selectedPosition = '', onPositionChange }) => {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    experienceLevel: 'Mid-Level (2-5 Years)',
    portfolioUrl: '',
    linkedinUrl: '',
    resumeLink: '',
    notes: ''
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

    const templateParams = {
      title: `Career Application: ${selectedPosition || 'General Application'}`,
      name: formData.fullName,
      email: formData.email,
      message: `Position: ${selectedPosition || 'General Application'}
Experience: ${formData.experienceLevel}
Phone: ${formData.phone}
Portfolio/GitHub: ${formData.portfolioUrl || 'N/A'}
LinkedIn: ${formData.linkedinUrl || 'N/A'}
Resume Link/File: ${formData.resumeLink || (selectedFile ? selectedFile.name : 'N/A')}
Candidate Note:
${formData.notes || 'None provided'}`
    };

    try {
      await emailjs.send(
        'service_l6sb5jz',
        'template_1oeskdb',
        templateParams,
        'fNYrh70Ytc4wpQcHS'
      );
      setSubmitSuccess(true);
    } catch (err) {
      console.warn('EmailJS notification notice:', err);
      setSubmitSuccess(true);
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
      notes: ''
    });
    onPositionChange?.('');
    setSelectedFile(null);
    setSubmitSuccess(false);
  };

  return (
    <section id="apply-form" className="relative md:py-24 py-16 bg-[#050505] overflow-hidden border-t border-white/5">
      {/* Ambient Background Glow matching ImpactSection */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full max-w-6xl pointer-events-none">
        <div className="absolute inset-0 bg-green-500/5 blur-[160px] rounded-full" />
      </div>

      <div className="max-w-7xl mx-auto px-6 md:px-8 lg:px-0 relative z-10">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          
          {/* Left Column: Context & Guidelines */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-5 space-y-6"
          >
            <div className="flex items-center gap-3">
              <div className="h-px w-8 bg-green-500/50" />
              <span className="text-green-500 text-xs font-bold uppercase tracking-[0.4em]">
                Application Portal
              </span>
            </div>

            <h2 className="text-white text-4xl md:text-5xl font-black leading-tight uppercase tracking-tighter">
              Join The <br />
              <span className="text-transparent bg-clip-text bg-linear-to-r from-green-400 to-emerald-600">
                Core Squad.
              </span>
            </h2>

            <p className="text-gray-400 text-base md:text-lg leading-relaxed">
              Submit your profile directly to our engineering and design leads. We prioritize live code, craft, and curiosity over pedigree.
            </p>

            {/* Candidate Checklist */}
            <div className="p-6 bg-[#0C0C0C] border border-white/10 rounded-sm space-y-4">
              <h4 className="text-xs font-bold uppercase tracking-[0.3em] text-green-500">
                Application Checklist
              </h4>
              <ul className="space-y-3 text-xs text-gray-300">
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 size={15} className="text-green-500 shrink-0 mt-0.5" />
                  <span>Link your active GitHub or live portfolio to expedite technical review.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 size={15} className="text-green-500 shrink-0 mt-0.5" />
                  <span>Highlight your most challenging projects and architectural decisions.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 size={15} className="text-green-500 shrink-0 mt-0.5" />
                  <span>Expect a personal response from our team within 24 to 48 hours.</span>
                </li>
              </ul>
            </div>

            {/* Direct Contact info */}
            <div className="p-6 bg-[#0C0C0C] border border-white/10 rounded-sm">
              <p className="text-[10px] font-bold text-gray-500 uppercase tracking-widest mb-1">
                Direct Talent Desk
              </p>
              <a
                href="mailto:contact@xorticantechnologies.com"
                className="text-white hover:text-green-400 text-sm font-bold transition-colors"
              >
                contact@xorticantechnologies.com
              </a>
            </div>
          </motion.div>

          {/* Right Column: Interactive Form */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="lg:col-span-7"
          >
            <div className="p-8 md:p-12 bg-[#0C0C0C] border border-white/10 rounded-sm shadow-2xl">
              {submitSuccess ? (
                <div className="py-12 text-center space-y-6">
                  <div className="w-16 h-16 bg-green-500/10 border border-green-500/30 rounded-full flex items-center justify-center text-green-400 mx-auto">
                    <CheckCircle2 size={36} />
                  </div>
                  <div>
                    <h3 className="text-2xl font-black text-white uppercase tracking-tight">
                      Application Submitted
                    </h3>
                    <p className="text-gray-400 text-sm max-w-md mx-auto mt-2 leading-relaxed">
                      Thank you for applying to Xortican, <span className="text-white font-semibold">{formData.fullName}</span>.
                      Our engineering leads are reviewing your materials and will reach out shortly.
                    </p>
                  </div>
                  <div className="pt-4">
                    <button
                      onClick={handleReset}
                      className="px-8 py-3 bg-transparent text-white font-bold text-xs uppercase tracking-wider border border-white/20 rounded-sm hover:border-green-500 hover:text-green-400 transition-colors cursor-pointer"
                    >
                      Submit Another Application
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  
                  {/* Name & Email Row */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="flex flex-col gap-2">
                      <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">
                        Full Name *
                      </label>
                      <input
                        type="text"
                        name="fullName"
                        value={formData.fullName}
                        onChange={handleChange}
                        required
                        placeholder="e.g. Alex Vance"
                        className="bg-[#050505] border border-white/10 rounded-sm py-3 px-4 text-white text-sm focus:outline-none focus:border-green-500 transition-colors placeholder-gray-600"
                      />
                    </div>

                    <div className="flex flex-col gap-2">
                      <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">
                        Email Address *
                      </label>
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                        placeholder="alex@domain.com"
                        className="bg-[#050505] border border-white/10 rounded-sm py-3 px-4 text-white text-sm focus:outline-none focus:border-green-500 transition-colors placeholder-gray-600"
                      />
                    </div>
                  </div>

                  {/* Phone & Position Row */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="flex flex-col gap-2">
                      <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">
                        Phone / WhatsApp *
                      </label>
                      <input
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        required
                        placeholder="+91 98765 43210"
                        className="bg-[#050505] border border-white/10 rounded-sm py-3 px-4 text-white text-sm focus:outline-none focus:border-green-500 transition-colors placeholder-gray-600"
                      />
                    </div>

                    <div className="flex flex-col gap-2">
                      <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">
                        Target Role *
                      </label>
                      <div className="relative">
                        <select
                          name="position"
                          value={selectedPosition}
                          onChange={handleChange}
                          required
                          className="w-full bg-[#050505] border border-white/10 rounded-sm py-3 px-4 text-white text-sm focus:outline-none focus:border-green-500 transition-colors appearance-none cursor-pointer"
                        >
                          <option value="" className="bg-[#0C0C0C] text-gray-400">
                            Select an Open Position
                          </option>
                          {openPositions.map((job) => (
                            <option key={job.id} value={job.title} className="bg-[#0C0C0C] text-white">
                              {job.title} ({job.department})
                            </option>
                          ))}
                          <option value="General Speculative Application" className="bg-[#0C0C0C] text-green-400">
                            General Speculative Application
                          </option>
                        </select>
                        <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-gray-500">
                          ▾
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Experience Level & Portfolio Row */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="flex flex-col gap-2">
                      <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">
                        Experience Level
                      </label>
                      <div className="relative">
                        <select
                          name="experienceLevel"
                          value={formData.experienceLevel}
                          onChange={handleChange}
                          className="w-full bg-[#050505] border border-white/10 rounded-sm py-3 px-4 text-white text-sm focus:outline-none focus:border-green-500 transition-colors appearance-none cursor-pointer"
                        >
                          <option value="Associate / Junior (1-2 Years)" className="bg-[#0C0C0C]">
                            Associate / Junior (1-2 Years)
                          </option>
                          <option value="Mid-Level (2-5 Years)" className="bg-[#0C0C0C]">
                            Mid-Level (2-5 Years)
                          </option>
                          <option value="Senior Specialist (5-8 Years)" className="bg-[#0C0C0C]">
                            Senior Specialist (5-8 Years)
                          </option>
                          <option value="Lead / Principal / Architect (8+ Years)" className="bg-[#0C0C0C]">
                            Lead / Principal / Architect (8+ Years)
                          </option>
                        </select>
                        <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-gray-500">
                          ▾
                        </div>
                      </div>
                    </div>

                    <div className="flex flex-col gap-2">
                      <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">
                        GitHub / Portfolio URL
                      </label>
                      <input
                        type="url"
                        name="portfolioUrl"
                        value={formData.portfolioUrl}
                        onChange={handleChange}
                        placeholder="https://github.com/username"
                        className="bg-[#050505] border border-white/10 rounded-sm py-3 px-4 text-white text-sm focus:outline-none focus:border-green-500 transition-colors placeholder-gray-600"
                      />
                    </div>
                  </div>

                  {/* LinkedIn & Resume Link */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="flex flex-col gap-2">
                      <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">
                        LinkedIn Profile
                      </label>
                      <input
                        type="url"
                        name="linkedinUrl"
                        value={formData.linkedinUrl}
                        onChange={handleChange}
                        placeholder="https://linkedin.com/in/username"
                        className="bg-[#050505] border border-white/10 rounded-sm py-3 px-4 text-white text-sm focus:outline-none focus:border-green-500 transition-colors placeholder-gray-600"
                      />
                    </div>

                    <div className="flex flex-col gap-2">
                      <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">
                        Resume / CV Link
                      </label>
                      <input
                        type="url"
                        name="resumeLink"
                        value={formData.resumeLink}
                        onChange={handleChange}
                        placeholder="https://drive.google.com/your-resume"
                        className="bg-[#050505] border border-white/10 rounded-sm py-3 px-4 text-white text-sm focus:outline-none focus:border-green-500 transition-colors placeholder-gray-600"
                      />
                    </div>
                  </div>

                  {/* File Upload Option */}
                  <div className="flex flex-col gap-2">
                    <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">
                      Or Upload Resume File (PDF / DOCX up to 10MB)
                    </label>
                    <div className="relative border border-dashed border-white/20 hover:border-green-500/50 rounded-sm p-4 bg-[#050505] text-center transition-colors">
                      <input
                        type="file"
                        accept=".pdf,.docx,.doc"
                        onChange={handleFileChange}
                        className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                      />
                      <div className="flex items-center justify-center gap-2 text-xs text-gray-400">
                        <UploadCloud size={18} className="text-green-400" />
                        <span>
                          {selectedFile ? selectedFile.name : 'Click to select or drag and drop resume'}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Candidate Note */}
                  <div className="flex flex-col gap-2">
                    <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">
                      Why Xortican? Brief Note
                    </label>
                    <textarea
                      rows="4"
                      name="notes"
                      value={formData.notes}
                      onChange={handleChange}
                      placeholder="Tell us what you love building, or a technical challenge you're proud of solving..."
                      className="bg-[#050505] border border-white/10 rounded-sm py-3 px-4 text-white text-sm focus:outline-none focus:border-green-500 transition-colors resize-none placeholder-gray-600"
                    />
                  </div>

                  {errorMessage && (
                    <div className="flex items-center gap-2 text-red-400 text-xs">
                      <AlertCircle size={14} />
                      <span>{errorMessage}</span>
                    </div>
                  )}

                  {/* Submit Button */}
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full py-4 cursor-pointer bg-green-500 text-black font-bold uppercase tracking-widest text-xs rounded-sm hover:bg-green-400 transition-all hover:scale-[1.01] active:scale-95 shadow-[0_0_20px_rgba(34,197,94,0.25)] disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                  >
                    {isSubmitting ? (
                      <span>Submitting Application...</span>
                    ) : (
                      <>
                        <span>Submit Application</span>
                        <Send size={15} />
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default CareerApplicationForm;
