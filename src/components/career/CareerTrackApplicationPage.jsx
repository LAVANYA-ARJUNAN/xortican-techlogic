import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  AlertCircle,
  ArrowRight,
  Briefcase,
  CheckCircle2,
  ChevronDown,
  FileText,
  GraduationCap,
  RefreshCw,
  Send,
  Trash2,
  UploadCloud,
} from 'lucide-react';
import { openPositions } from '../../data/careersData';
import { FORM_RECIPIENT_EMAIL, sendFormEmail } from '../../config/mailConfig';
import { EditorialHeroShell, HeroEyebrow } from '../common/PageHero';
import { Reveal } from '../common/MotionPrimitives';

const MAX_RESUME_BYTES = 5 * 1024 * 1024; // 5 MB
const ALLOWED_EXTENSIONS = new Set(['pdf', 'doc', 'docx']);

const INITIAL_COMMON = {
  fullName: '',
  email: '',
  phone: '',
  jobRole: '',
  linkedinUrl: '',
  portfolioUrl: '',
  resumeLink: '',
  additionalInfo: '',
  companyWebsite: '', // Honeypot anti-spam field
};

const INITIAL_FRESHER = {
  qualification: '',
  degreeCourse: '',
  college: '',
  graduationYear: '',
  skills: '',
  projects: '',
  internshipExperience: '',
};

const INITIAL_EXPERIENCED = {
  totalExperience: '',
  currentCompany: '',
  currentDesignation: '',
  previousExperience: '',
  skills: '',
  currentCtc: '',
  expectedCtc: '',
  noticePeriod: '',
  lastWorkingDate: '',
};

const formatFileSize = (bytes) => {
  if (!bytes) return '0 KB';
  if (bytes >= 1024 * 1024) return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
  return `${Math.max(1, Math.round(bytes / 1024))} KB`;
};

const validateUrlOptional = (val, label) => {
  const trimmed = val.trim();
  if (!trimmed) return null;
  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') {
      return `${label} must start with http:// or https://.`;
    }
    return null;
  } catch {
    return `Please enter a valid URL for ${label}.`;
  }
};

const FieldLabel = ({ htmlFor, label, required = false }) => (
  <label htmlFor={htmlFor} className="text-xs font-semibold text-[#202B45] flex items-center gap-1.5">
    <span>{label}</span>
    {required ? (
      <span className="text-[#F28533]" aria-label="required">*</span>
    ) : (
      <span className="text-[11px] font-normal text-[#667085]">(Optional)</span>
    )}
  </label>
);

const CareerTrackApplicationPage = () => {
  const [candidateType, setCandidateType] = useState('Fresher');
  const [commonData, setCommonData] = useState(INITIAL_COMMON);
  const [fresherData, setFresherData] = useState(INITIAL_FRESHER);
  const [experiencedData, setExperiencedData] = useState(INITIAL_EXPERIENCED);

  const [resumeFile, setResumeFile] = useState(null);
  const [fieldErrors, setFieldErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitResult, setSubmitResult] = useState(null);
  const [errorMessage, setErrorMessage] = useState('');
  const [submittedEntries, setSubmittedEntries] = useState([]);

  const fileInputRef = useRef(null);

  const clearFieldError = (field) => {
    setFieldErrors((prev) => {
      if (!prev[field]) return prev;
      const next = { ...prev };
      delete next[field];
      return next;
    });
  };

  const handleCandidateTypeChange = (nextType) => {
    if (nextType === candidateType) return;
    setCandidateType(nextType);
    setErrorMessage('');
    setFieldErrors((prev) => {
      const preserved = {};
      for (const key of ['fullName', 'email', 'phone', 'jobRole', 'resumeFile', 'linkedinUrl', 'portfolioUrl', 'resumeLink']) {
        if (prev[key]) preserved[key] = prev[key];
      }
      return preserved;
    });
  };

  const handleCommonChange = (e) => {
    const { name, value } = e.target;
    setCommonData((prev) => ({ ...prev, [name]: value }));
    clearFieldError(name);
  };

  const handleFresherChange = (e) => {
    const { name, value } = e.target;
    setFresherData((prev) => ({ ...prev, [name]: value }));
    clearFieldError(name);
  };

  const handleExperiencedChange = (e) => {
    const { name, value } = e.target;
    setExperiencedData((prev) => ({ ...prev, [name]: value }));
    clearFieldError(name);
  };

  const processSelectedFile = (file) => {
    if (!file) return;
    const ext = file.name.split('.').pop()?.toLowerCase() || '';

    if (!ALLOWED_EXTENSIONS.has(ext)) {
      const msg = 'Invalid file format. Please upload a PDF, DOC, or DOCX resume.';
      setFieldErrors((prev) => ({ ...prev, resumeFile: msg }));
      setErrorMessage(msg);
      return;
    }

    if (file.size <= 0 || file.size > MAX_RESUME_BYTES) {
      const msg = 'Resume file size must be between 1 KB and 5 MB.';
      setFieldErrors((prev) => ({ ...prev, resumeFile: msg }));
      setErrorMessage(msg);
      return;
    }

    setResumeFile(file);
    clearFieldError('resumeFile');
    setErrorMessage('');
  };

  const handleFileChange = (e) => {
    if (e.target.files && e.target.files[0]) {
      processSelectedFile(e.target.files[0]);
    }
  };

  const handleReplaceClick = () => {
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
      fileInputRef.current.click();
    }
  };

  const handleRemoveFile = () => {
    setResumeFile(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
    setFieldErrors((prev) => ({
      ...prev,
      resumeFile: 'Resume upload is required.',
    }));
  };

  const validateClientForm = () => {
    const errors = {};

    if (commonData.companyWebsite.trim()) {
      errors.form = 'Spam check failed.';
      return errors;
    }

    if (commonData.fullName.trim().length < 2) errors.fullName = 'Full Name is required.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(commonData.email.trim())) {
      errors.email = 'Please enter a valid Email Address.';
    }
    const digits = commonData.phone.replace(/\D/g, '');
    if (!/^[+\d\s\-()]{7,20}$/.test(commonData.phone.trim()) || digits.length < 7 || digits.length > 15) {
      errors.phone = 'Please enter a valid Phone Number.';
    }
    if (!commonData.jobRole.trim()) errors.jobRole = 'Please select the Job Role you are applying for.';
    if (!resumeFile) errors.resumeFile = 'Please upload your resume (PDF, DOC, or DOCX, max 5 MB).';

    const linkedinErr = validateUrlOptional(commonData.linkedinUrl, 'LinkedIn Profile');
    if (linkedinErr) errors.linkedinUrl = linkedinErr;

    const portfolioErr = validateUrlOptional(commonData.portfolioUrl, 'Portfolio / GitHub URL');
    if (portfolioErr) errors.portfolioUrl = portfolioErr;

    const resumeLinkErr = validateUrlOptional(commonData.resumeLink, 'Resume Link');
    if (resumeLinkErr) errors.resumeLink = resumeLinkErr;

    if (candidateType === 'Fresher') {
      if (!fresherData.qualification.trim()) errors.qualification = 'Highest Qualification is required.';
      if (!fresherData.degreeCourse.trim()) errors.degreeCourse = 'Degree / Course is required.';
      if (!fresherData.college.trim()) errors.college = 'College / University Name is required.';
      if (!/^(19[89]\d|20[0-3]\d)$/.test(fresherData.graduationYear.trim())) {
        errors.graduationYear = 'Enter a valid 4-digit Graduation Year (e.g. 2025).';
      }
      if (!fresherData.skills.trim()) errors.skills = 'Technical Skills are required.';
      if (!fresherData.projects.trim()) errors.projects = 'Relevant Projects are required.';
    } else {
      if (!experiencedData.totalExperience.trim()) {
        errors.totalExperience = 'Total Years of Experience is required.';
      }
      if (!experiencedData.currentCompany.trim()) errors.currentCompany = 'Current Company is required.';
      if (!experiencedData.currentDesignation.trim()) {
        errors.currentDesignation = 'Current Designation is required.';
      }
      if (!experiencedData.previousExperience.trim()) {
        errors.previousExperience = 'Previous Company / Work Experience is required.';
      }
      if (!experiencedData.skills.trim()) errors.skills = 'Relevant Technical Skills are required.';
      if (!experiencedData.expectedCtc.trim()) errors.expectedCtc = 'Expected CTC is required.';
      if (!experiencedData.noticePeriod.trim()) errors.noticePeriod = 'Notice Period is required.';
    }

    return errors;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMessage('');

    const errors = validateClientForm();
    if (Object.keys(errors).length > 0) {
      setFieldErrors(errors);
      setErrorMessage(errors.form || 'Please complete all required fields highlighted below.');
      return;
    }

    const dedupeKey = `${commonData.email.trim().toLowerCase()}::${commonData.jobRole.trim().toLowerCase()}`;
    if (submittedEntries.includes(dedupeKey)) {
      setErrorMessage(
        `You already submitted an application from ${commonData.email.trim()} for "${commonData.jobRole.trim()}" in this session.`
      );
      return;
    }

    setIsSubmitting(true);

    const conditionalSummary =
      candidateType === 'Fresher'
        ? [
            `Highest Qualification: ${fresherData.qualification.trim()}`,
            `Degree / Course: ${fresherData.degreeCourse.trim()}`,
            `College / University: ${fresherData.college.trim()}`,
            `Graduation Year: ${fresherData.graduationYear.trim()}`,
            `Technical Skills: ${fresherData.skills.trim()}`,
            `Relevant Projects:\n${fresherData.projects.trim()}`,
            `Internship Experience: ${fresherData.internshipExperience.trim() || 'None provided'}`,
          ].join('\n')
        : [
            `Total Experience: ${experiencedData.totalExperience.trim()}`,
            `Current Company: ${experiencedData.currentCompany.trim()}`,
            `Current Designation: ${experiencedData.currentDesignation.trim()}`,
            `Previous Work Experience:\n${experiencedData.previousExperience.trim()}`,
            `Relevant Technical Skills: ${experiencedData.skills.trim()}`,
            `Current CTC: ${experiencedData.currentCtc.trim() || 'Not provided'}`,
            `Expected CTC: ${experiencedData.expectedCtc.trim()}`,
            `Notice Period: ${experiencedData.noticePeriod.trim()}`,
            `Last Working Date: ${experiencedData.lastWorkingDate || 'Not provided'}`,
          ].join('\n');

    const messageBody = [
      `Candidate Category: ${candidateType}`,
      `Full Name: ${commonData.fullName.trim()}`,
      `Email Address: ${commonData.email.trim()}`,
      `Phone Number: ${commonData.phone.trim()}`,
      `Applying For / Job Role: ${commonData.jobRole.trim()}`,
      '',
      conditionalSummary,
      '',
      `Resume File Uploaded: ${resumeFile.name} (${formatFileSize(resumeFile.size)})`,
      `Resume Drive Link: ${commonData.resumeLink.trim() || 'Not provided'}`,
      `LinkedIn Profile: ${commonData.linkedinUrl.trim() || 'Not provided'}`,
      `Portfolio / GitHub URL: ${commonData.portfolioUrl.trim() || 'Not provided'}`,
      `Additional Information:\n${commonData.additionalInfo.trim() || 'None provided'}`,
    ].join('\n');

    try {
      await sendFormEmail({
        title: `New Job Application – ${commonData.fullName.trim()} – ${commonData.jobRole.trim()}`,
        name: commonData.fullName.trim(),
        email: commonData.email.trim(),
        message: messageBody,
      });

      setSubmittedEntries((prev) => [...prev, dedupeKey]);
      setSubmitResult({
        candidateName: commonData.fullName.trim(),
        email: commonData.email.trim(),
        jobRole: commonData.jobRole.trim(),
        candidateType,
        resumeFileName: resumeFile.name,
      });
    } catch (err) {
      console.error('Career Application Mail Error:', err);
      setErrorMessage(
        err.message ||
          `Unable to send your application right now. Please try again or email ${FORM_RECIPIENT_EMAIL}.`
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleReset = () => {
    setCommonData(INITIAL_COMMON);
    setFresherData(INITIAL_FRESHER);
    setExperiencedData(INITIAL_EXPERIENCED);
    setResumeFile(null);
    setFieldErrors({});
    setErrorMessage('');
    setSubmitResult(null);
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  const getInputClass = (fieldName) =>
    `w-full bg-[#F7F9FC] border rounded-xl py-3 px-4 text-[#202B45] text-sm focus:outline-none focus:bg-white transition-colors placeholder:text-[#667085]/60 ${
      fieldErrors[fieldName]
        ? 'border-red-400 focus:border-red-500'
        : 'border-[#E8ECF3] focus:border-[#0894CC]'
    }`;

  return (
    <div className="bg-[#F7F9FC] min-h-screen text-[#667085]">
      <EditorialHeroShell compact>
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <div className="mb-4">
              <HeroEyebrow>Let&apos;s Talk · Careers</HeroEyebrow>
            </div>
            <h1 className="text-[32px] sm:text-[42px] lg:text-[46px] font-bold text-[#1D2945] tracking-[-0.025em] leading-[1.1]">
              Career <span className="text-[#079BD0]">Application</span> Portal
            </h1>
            <p className="mt-4 text-[#5B667E] text-base md:text-[17px] leading-[1.68]">
              Apply directly as a <strong className="text-[#1D2945]">Fresher</strong> or{' '}
              <strong className="text-[#1D2945]">Experienced</strong> professional. Your full application is emailed directly to our recruitment desk.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white border border-[#DCE4F0] text-xs font-semibold text-[#1D2945] hover:border-[#079BD0]/50 hover:text-[#079BD0] hover:bg-[#F3FAFD] transition-all"
            >
              <span>Looking for Project Enquiry?</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </EditorialHeroShell>

      <section className="py-12 md:py-20 overflow-x-clip">
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
            {/* Left Info Sidebar */}
            <div className="lg:col-span-5 lg:sticky lg:top-24 space-y-6">
              <Reveal direction="left">
                <div className="p-6 sm:p-7 bg-white border border-[#E8ECF3] rounded-2xl space-y-4 xrt-card-hover">
                  <h2 className="text-xs font-bold uppercase tracking-wider text-[#0894CC]">
                    Two Tailored Application Tracks
                  </h2>
                  <ul className="space-y-3.5 text-sm text-[#667085]">
                    <li className="flex items-start gap-2.5">
                      <CheckCircle2 size={16} className="text-[#0894CC] shrink-0 mt-0.5" />
                      <span>
                        <strong className="text-[#202B45]">Fresher Track:</strong> Share qualification, degree, college, graduation year, skills, academic projects, and internships.
                      </span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <CheckCircle2 size={16} className="text-[#0894CC] shrink-0 mt-0.5" />
                      <span>
                        <strong className="text-[#202B45]">Experienced Track:</strong> Share total experience, current role, previous companies, CTC expectations, and notice period.
                      </span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <CheckCircle2 size={16} className="text-[#0894CC] shrink-0 mt-0.5" />
                      <span>
                        Upload your latest resume in PDF, DOC, or DOCX format (up to 5 MB).
                      </span>
                    </li>
                  </ul>
                </div>
              </Reveal>

              <Reveal direction="left" delay={0.1}>
                <div className="p-6 sm:p-7 bg-white border border-[#E8ECF3] rounded-2xl space-y-3 xrt-card-hover">
                  <p className="text-xs font-semibold text-[#667085] uppercase tracking-wider">
                    Need Open Role Details First?
                  </p>
                  <p className="text-sm text-[#667085] leading-relaxed">
                    Browse current engineering, UI/UX, and AI openings at our Coimbatore studio before applying.
                  </p>
                  <Link
                    to="/careers"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0894CC] hover:text-[#0679A8] transition-colors"
                  >
                    <span>Explore Careers Page</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </Reveal>
            </div>

            {/* Right Application Card */}
            <div className="lg:col-span-7">
              <Reveal direction="right" delay={0.08}>
                <div className="p-5 sm:p-8 md:p-10 bg-white border border-[#E8ECF3] rounded-3xl shadow-[0_20px_50px_rgba(32,43,69,0.06)]">
                {submitResult ? (
                  <div className="py-10 text-center space-y-6">
                    <div className="w-16 h-16 bg-[#E6F5FB] rounded-full flex items-center justify-center text-[#0894CC] mx-auto">
                      <CheckCircle2 size={36} />
                    </div>
                    <div className="space-y-2">
                      <h3 className="text-2xl font-bold text-[#202B45]">
                        Application Submitted Successfully
                      </h3>
                      <p className="text-[#667085] text-sm max-w-md mx-auto leading-relaxed">
                        Thank you for applying,{' '}
                        <span className="text-[#202B45] font-semibold">{submitResult.candidateName}</span>.
                        Your <span className="text-[#0894CC] font-semibold">{submitResult.candidateType}</span> application for{' '}
                        <span className="text-[#202B45] font-semibold">{submitResult.jobRole}</span> has been emailed to our recruitment team.
                      </p>
                    </div>

                    <div className="max-w-md mx-auto bg-[#F7F9FC] border border-[#E8ECF3] rounded-2xl p-4 text-left text-xs space-y-2">
                      <div className="flex justify-between gap-3">
                        <span className="text-[#667085]">Candidate Track</span>
                        <span className="px-2.5 py-0.5 rounded-full bg-[#E6F5FB] text-[#0894CC] font-bold">
                          {submitResult.candidateType}
                        </span>
                      </div>
                      <div className="flex justify-between gap-3">
                        <span className="text-[#667085]">Job Role</span>
                        <span className="font-semibold text-[#202B45]">{submitResult.jobRole}</span>
                      </div>
                      <div className="flex justify-between gap-3">
                        <span className="text-[#667085]">Resume</span>
                        <span className="font-semibold text-[#202B45] truncate">{submitResult.resumeFileName}</span>
                      </div>
                    </div>

                    <div className="pt-2">
                      <button
                        type="button"
                        onClick={handleReset}
                        className="px-7 py-2.5 bg-white text-[#202B45] font-semibold text-xs border border-[#E8ECF3] rounded-full hover:bg-[#E6F5FB] hover:text-[#0894CC] transition-colors cursor-pointer"
                      >
                        Submit Another Application
                      </button>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} noValidate className="space-y-6">
                    <input
                      type="text"
                      name="companyWebsite"
                      value={commonData.companyWebsite}
                      onChange={handleCommonChange}
                      tabIndex={-1}
                      autoComplete="off"
                      aria-hidden="true"
                      className="hidden"
                    />

                    {/* Candidate Type Selector */}
                    <div className="space-y-2.5">
                      <div className="flex items-center justify-between">
                        <FieldLabel label="Candidate Type" required />
                        <span className="text-[11px] text-[#667085]">Fields with * are required</span>
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                        {[
                          {
                            value: 'Fresher',
                            title: 'Fresher',
                            desc: 'Recent graduates & entry-level applicants',
                            icon: GraduationCap,
                          },
                          {
                            value: 'Experienced',
                            title: 'Experienced',
                            desc: 'Candidates with prior work experience',
                            icon: Briefcase,
                          },
                        ].map((option) => {
                          const Icon = option.icon;
                          const active = candidateType === option.value;
                          return (
                            <button
                              key={option.value}
                              type="button"
                              onClick={() => handleCandidateTypeChange(option.value)}
                              aria-pressed={active}
                              className={`text-left p-4 rounded-2xl border transition-all flex items-start gap-3.5 cursor-pointer ${
                                active
                                  ? 'bg-[#E6F5FB]/60 border-[#0894CC] shadow-xs'
                                  : 'bg-[#F7F9FC] border-[#E8ECF3] hover:border-[#0894CC]/50 hover:bg-white'
                              }`}
                            >
                              <span
                                className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 transition-colors ${
                                  active
                                    ? 'bg-[#0894CC] text-white'
                                    : 'bg-white border border-[#E8ECF3] text-[#F28533]'
                                }`}
                              >
                                <Icon size={18} />
                              </span>
                              <span className="min-w-0">
                                <span
                                  className={`block text-sm font-bold ${
                                    active ? 'text-[#0894CC]' : 'text-[#202B45]'
                                  }`}
                                >
                                  {option.title}
                                </span>
                                <span className="block text-xs text-[#667085] mt-0.5 leading-snug">
                                  {option.desc}
                                </span>
                              </span>
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    {/* Common Candidate Details */}
                    <div className="pt-2 border-t border-[#E8ECF3] space-y-5">
                      <p className="text-xs font-bold uppercase tracking-wider text-[#0894CC]">
                        Candidate Details
                      </p>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                        <div className="flex flex-col gap-1.5">
                          <FieldLabel htmlFor="lt-fullName" label="Full Name" required />
                          <input
                            id="lt-fullName"
                            type="text"
                            name="fullName"
                            value={commonData.fullName}
                            onChange={handleCommonChange}
                            placeholder="e.g. Karthik Subramanian"
                            className={getInputClass('fullName')}
                          />
                          {fieldErrors.fullName && (
                            <span className="text-xs text-red-500">{fieldErrors.fullName}</span>
                          )}
                        </div>

                        <div className="flex flex-col gap-1.5">
                          <FieldLabel htmlFor="lt-email" label="Email Address" required />
                          <input
                            id="lt-email"
                            type="email"
                            name="email"
                            value={commonData.email}
                            onChange={handleCommonChange}
                            placeholder="name@example.com"
                            className={getInputClass('email')}
                          />
                          {fieldErrors.email && (
                            <span className="text-xs text-red-500">{fieldErrors.email}</span>
                          )}
                        </div>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                        <div className="flex flex-col gap-1.5">
                          <FieldLabel htmlFor="lt-phone" label="Phone Number" required />
                          <input
                            id="lt-phone"
                            type="tel"
                            name="phone"
                            value={commonData.phone}
                            onChange={handleCommonChange}
                            placeholder="+91 98765 43210"
                            className={getInputClass('phone')}
                          />
                          {fieldErrors.phone && (
                            <span className="text-xs text-red-500">{fieldErrors.phone}</span>
                          )}
                        </div>

                        <div className="flex flex-col gap-1.5">
                          <FieldLabel htmlFor="lt-jobRole" label="Applying For / Job Role" required />
                          <div className="relative">
                            <select
                              id="lt-jobRole"
                              name="jobRole"
                              value={commonData.jobRole}
                              onChange={handleCommonChange}
                              className={`${getInputClass('jobRole')} appearance-none pr-10 cursor-pointer`}
                            >
                              <option value="">Select an Open Position</option>
                              {openPositions.map((job) => (
                                <option key={job.id} value={job.title}>
                                  {job.title} ({job.department})
                                </option>
                              ))}
                              <option value="General Application">General Application</option>
                            </select>
                            <ChevronDown
                              size={16}
                              className="absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none text-[#667085]"
                            />
                          </div>
                          {fieldErrors.jobRole && (
                            <span className="text-xs text-red-500">{fieldErrors.jobRole}</span>
                          )}
                        </div>
                      </div>
                    </div>

                    {/* Conditional Fields */}
                    <AnimatePresence mode="wait">
                      {candidateType === 'Fresher' ? (
                        <motion.div
                          key="fresher-fields"
                          initial={{ opacity: 0, y: 8 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -8 }}
                          transition={{ duration: 0.2 }}
                          className="pt-4 border-t border-[#E8ECF3] space-y-5"
                        >
                          <div className="flex items-center justify-between gap-2">
                            <p className="text-xs font-bold uppercase tracking-wider text-[#F28533]">
                              Education &amp; Fresher Details
                            </p>
                            <span className="px-2.5 py-0.5 rounded-full bg-[#FFF3E8] text-[#F28533] text-[11px] font-semibold">
                              Fresher
                            </span>
                          </div>

                          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                            <div className="flex flex-col gap-1.5">
                              <FieldLabel htmlFor="lt-qualification" label="Highest Qualification" required />
                              <div className="relative">
                                <select
                                  id="lt-qualification"
                                  name="qualification"
                                  value={fresherData.qualification}
                                  onChange={handleFresherChange}
                                  className={`${getInputClass('qualification')} appearance-none pr-10 cursor-pointer`}
                                >
                                  <option value="">Select Qualification</option>
                                  <option value="B.E. / B.Tech">B.E. / B.Tech</option>
                                  <option value="M.E. / M.Tech">M.E. / M.Tech</option>
                                  <option value="BCA / B.Sc">BCA / B.Sc</option>
                                  <option value="MCA / M.Sc">MCA / M.Sc</option>
                                  <option value="Diploma">Diploma</option>
                                  <option value="Other Graduate / Postgraduate">Other Graduate / Postgraduate</option>
                                </select>
                                <ChevronDown
                                  size={16}
                                  className="absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none text-[#667085]"
                                />
                              </div>
                              {fieldErrors.qualification && (
                                <span className="text-xs text-red-500">{fieldErrors.qualification}</span>
                              )}
                            </div>

                            <div className="flex flex-col gap-1.5">
                              <FieldLabel htmlFor="lt-degreeCourse" label="Degree / Course" required />
                              <input
                                id="lt-degreeCourse"
                                type="text"
                                name="degreeCourse"
                                value={fresherData.degreeCourse}
                                onChange={handleFresherChange}
                                placeholder="e.g. Computer Science & Engineering"
                                className={getInputClass('degreeCourse')}
                              />
                              {fieldErrors.degreeCourse && (
                                <span className="text-xs text-red-500">{fieldErrors.degreeCourse}</span>
                              )}
                            </div>
                          </div>

                          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                            <div className="flex flex-col gap-1.5">
                              <FieldLabel htmlFor="lt-college" label="College / University Name" required />
                              <input
                                id="lt-college"
                                type="text"
                                name="college"
                                value={fresherData.college}
                                onChange={handleFresherChange}
                                placeholder="e.g. PSG College of Technology"
                                className={getInputClass('college')}
                              />
                              {fieldErrors.college && (
                                <span className="text-xs text-red-500">{fieldErrors.college}</span>
                              )}
                            </div>

                            <div className="flex flex-col gap-1.5">
                              <FieldLabel htmlFor="lt-graduationYear" label="Graduation Year" required />
                              <input
                                id="lt-graduationYear"
                                type="text"
                                name="graduationYear"
                                inputMode="numeric"
                                maxLength={4}
                                value={fresherData.graduationYear}
                                onChange={handleFresherChange}
                                placeholder="e.g. 2025"
                                className={getInputClass('graduationYear')}
                              />
                              {fieldErrors.graduationYear && (
                                <span className="text-xs text-red-500">{fieldErrors.graduationYear}</span>
                              )}
                            </div>
                          </div>

                          <div className="flex flex-col gap-1.5">
                            <FieldLabel htmlFor="lt-fresherSkills" label="Technical Skills" required />
                            <input
                              id="lt-fresherSkills"
                              type="text"
                              name="skills"
                              value={fresherData.skills}
                              onChange={handleFresherChange}
                              placeholder="e.g. React.js, JavaScript, Tailwind CSS, Node.js, SQL, Git"
                              className={getInputClass('skills')}
                            />
                            {fieldErrors.skills && (
                              <span className="text-xs text-red-500">{fieldErrors.skills}</span>
                            )}
                          </div>

                          <div className="flex flex-col gap-1.5">
                            <FieldLabel htmlFor="lt-projects" label="Relevant Projects" required />
                            <textarea
                              id="lt-projects"
                              rows="3"
                              name="projects"
                              value={fresherData.projects}
                              onChange={handleFresherChange}
                              placeholder="Describe academic, personal, or hackathon projects built, tech stack used, and live/GitHub links..."
                              className={`${getInputClass('projects')} resize-y`}
                            />
                            {fieldErrors.projects && (
                              <span className="text-xs text-red-500">{fieldErrors.projects}</span>
                            )}
                          </div>

                          <div className="flex flex-col gap-1.5">
                            <FieldLabel htmlFor="lt-internshipExperience" label="Internship Experience" />
                            <textarea
                              id="lt-internshipExperience"
                              rows="2"
                              name="internshipExperience"
                              value={fresherData.internshipExperience}
                              onChange={handleFresherChange}
                              placeholder="Mention any summer or final-year internships, duration, and key contributions..."
                              className={`${getInputClass('internshipExperience')} resize-y`}
                            />
                          </div>
                        </motion.div>
                      ) : (
                        <motion.div
                          key="experienced-fields"
                          initial={{ opacity: 0, y: 8 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -8 }}
                          transition={{ duration: 0.2 }}
                          className="pt-4 border-t border-[#E8ECF3] space-y-5"
                        >
                          <div className="flex items-center justify-between gap-2">
                            <p className="text-xs font-bold uppercase tracking-wider text-[#F28533]">
                              Experience &amp; Compensation Details
                            </p>
                            <span className="px-2.5 py-0.5 rounded-full bg-[#FFF3E8] text-[#F28533] text-[11px] font-semibold">
                              Experienced
                            </span>
                          </div>

                          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                            <div className="flex flex-col gap-1.5">
                              <FieldLabel htmlFor="lt-totalExperience" label="Total Years of Experience" required />
                              <input
                                id="lt-totalExperience"
                                type="text"
                                name="totalExperience"
                                value={experiencedData.totalExperience}
                                onChange={handleExperiencedChange}
                                placeholder="e.g. 3.5 Years"
                                className={getInputClass('totalExperience')}
                              />
                              {fieldErrors.totalExperience && (
                                <span className="text-xs text-red-500">{fieldErrors.totalExperience}</span>
                              )}
                            </div>

                            <div className="flex flex-col gap-1.5">
                              <FieldLabel htmlFor="lt-currentCompany" label="Current Company" required />
                              <input
                                id="lt-currentCompany"
                                type="text"
                                name="currentCompany"
                                value={experiencedData.currentCompany}
                                onChange={handleExperiencedChange}
                                placeholder="Company Name"
                                className={getInputClass('currentCompany')}
                              />
                              {fieldErrors.currentCompany && (
                                <span className="text-xs text-red-500">{fieldErrors.currentCompany}</span>
                              )}
                            </div>

                            <div className="flex flex-col gap-1.5">
                              <FieldLabel htmlFor="lt-currentDesignation" label="Current Designation" required />
                              <input
                                id="lt-currentDesignation"
                                type="text"
                                name="currentDesignation"
                                value={experiencedData.currentDesignation}
                                onChange={handleExperiencedChange}
                                placeholder="e.g. Senior React Developer"
                                className={getInputClass('currentDesignation')}
                              />
                              {fieldErrors.currentDesignation && (
                                <span className="text-xs text-red-500">{fieldErrors.currentDesignation}</span>
                              )}
                            </div>
                          </div>

                          <div className="flex flex-col gap-1.5">
                            <FieldLabel
                              htmlFor="lt-previousExperience"
                              label="Previous Company / Work Experience"
                              required
                            />
                            <textarea
                              id="lt-previousExperience"
                              rows="3"
                              name="previousExperience"
                              value={experiencedData.previousExperience}
                              onChange={handleExperiencedChange}
                              placeholder="Summarize previous employers, roles held, and key systems or projects delivered..."
                              className={`${getInputClass('previousExperience')} resize-y`}
                            />
                            {fieldErrors.previousExperience && (
                              <span className="text-xs text-red-500">{fieldErrors.previousExperience}</span>
                            )}
                          </div>

                          <div className="flex flex-col gap-1.5">
                            <FieldLabel htmlFor="lt-expSkills" label="Relevant Technical Skills" required />
                            <input
                              id="lt-expSkills"
                              type="text"
                              name="skills"
                              value={experiencedData.skills}
                              onChange={handleExperiencedChange}
                              placeholder="e.g. React, TypeScript, Node.js, PostgreSQL, AWS, Docker"
                              className={getInputClass('skills')}
                            />
                            {fieldErrors.skills && (
                              <span className="text-xs text-red-500">{fieldErrors.skills}</span>
                            )}
                          </div>

                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                            <div className="flex flex-col gap-1.5">
                              <FieldLabel htmlFor="lt-currentCtc" label="Current CTC" />
                              <input
                                id="lt-currentCtc"
                                type="text"
                                name="currentCtc"
                                value={experiencedData.currentCtc}
                                onChange={handleExperiencedChange}
                                placeholder="e.g. 6.5 LPA"
                                className={getInputClass('currentCtc')}
                              />
                            </div>

                            <div className="flex flex-col gap-1.5">
                              <FieldLabel htmlFor="lt-expectedCtc" label="Expected CTC" required />
                              <input
                                id="lt-expectedCtc"
                                type="text"
                                name="expectedCtc"
                                value={experiencedData.expectedCtc}
                                onChange={handleExperiencedChange}
                                placeholder="e.g. 9 LPA"
                                className={getInputClass('expectedCtc')}
                              />
                              {fieldErrors.expectedCtc && (
                                <span className="text-xs text-red-500">{fieldErrors.expectedCtc}</span>
                              )}
                            </div>
                          </div>

                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                            <div className="flex flex-col gap-1.5">
                              <FieldLabel htmlFor="lt-noticePeriod" label="Notice Period" required />
                              <div className="relative">
                                <select
                                  id="lt-noticePeriod"
                                  name="noticePeriod"
                                  value={experiencedData.noticePeriod}
                                  onChange={handleExperiencedChange}
                                  className={`${getInputClass('noticePeriod')} appearance-none pr-10 cursor-pointer`}
                                >
                                  <option value="">Select Notice Period</option>
                                  <option value="Immediate">Immediate Joiner</option>
                                  <option value="15 Days">15 Days</option>
                                  <option value="30 Days">30 Days</option>
                                  <option value="60 Days">60 Days</option>
                                  <option value="90 Days">90 Days</option>
                                  <option value="Serving Notice Period">Serving Notice Period</option>
                                </select>
                                <ChevronDown
                                  size={16}
                                  className="absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none text-[#667085]"
                                />
                              </div>
                              {fieldErrors.noticePeriod && (
                                <span className="text-xs text-red-500">{fieldErrors.noticePeriod}</span>
                              )}
                            </div>

                            <div className="flex flex-col gap-1.5">
                              <FieldLabel htmlFor="lt-lastWorkingDate" label="Last Working Date" />
                              <input
                                id="lt-lastWorkingDate"
                                type="date"
                                name="lastWorkingDate"
                                value={experiencedData.lastWorkingDate}
                                onChange={handleExperiencedChange}
                                className={getInputClass('lastWorkingDate')}
                              />
                            </div>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>

                    {/* Resume & Links */}
                    <div className="pt-4 border-t border-[#E8ECF3] space-y-5">
                      <p className="text-xs font-bold uppercase tracking-wider text-[#0894CC]">
                        Resume &amp; Profiles
                      </p>

                      <div className="flex flex-col gap-1.5">
                        <FieldLabel htmlFor="lt-resumeUpload" label="Resume Upload (PDF, DOC, DOCX · Max 5 MB)" required />
                        <input
                          ref={fileInputRef}
                          id="lt-resumeUpload"
                          type="file"
                          accept=".pdf,.doc,.docx,application/pdf,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
                          onChange={handleFileChange}
                          className="hidden"
                        />

                        {resumeFile ? (
                          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-4 rounded-xl bg-[#E6F5FB]/60 border border-[#0894CC]/40">
                            <div className="flex items-center gap-3 min-w-0">
                              <span className="w-10 h-10 rounded-lg bg-[#0894CC] text-white flex items-center justify-center shrink-0">
                                <FileText size={18} />
                              </span>
                              <div className="min-w-0">
                                <p className="text-sm font-semibold text-[#202B45] truncate">
                                  {resumeFile.name}
                                </p>
                                <p className="text-xs text-[#667085]">
                                  {formatFileSize(resumeFile.size)} · Ready to send
                                </p>
                              </div>
                            </div>

                            <div className="flex items-center gap-2 shrink-0">
                              <button
                                type="button"
                                onClick={handleReplaceClick}
                                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-white border border-[#E8ECF3] text-xs font-semibold text-[#202B45] hover:border-[#0894CC] hover:text-[#0894CC] transition-colors cursor-pointer"
                              >
                                <RefreshCw size={13} />
                                <span>Replace</span>
                              </button>
                              <button
                                type="button"
                                onClick={handleRemoveFile}
                                aria-label="Remove uploaded resume"
                                className="p-2 rounded-full bg-white border border-[#E8ECF3] text-[#667085] hover:text-red-500 hover:border-red-300 transition-colors cursor-pointer"
                              >
                                <Trash2 size={14} />
                              </button>
                            </div>
                          </div>
                        ) : (
                          <div
                            onClick={handleReplaceClick}
                            onDragOver={(e) => e.preventDefault()}
                            onDrop={(e) => {
                              e.preventDefault();
                              if (e.dataTransfer.files?.[0]) {
                                processSelectedFile(e.dataTransfer.files[0]);
                              }
                            }}
                            role="button"
                            tabIndex={0}
                            onKeyDown={(e) => {
                              if (e.key === 'Enter' || e.key === ' ') {
                                e.preventDefault();
                                handleReplaceClick();
                              }
                            }}
                            className={`border border-dashed rounded-xl p-5 bg-[#F7F9FC] text-center transition-colors cursor-pointer ${
                              fieldErrors.resumeFile
                                ? 'border-red-400 hover:border-red-500'
                                : 'border-[#E8ECF3] hover:border-[#0894CC]'
                            }`}
                          >
                            <div className="flex flex-col items-center justify-center gap-1.5 text-xs text-[#667085]">
                              <UploadCloud size={22} className="text-[#0894CC]" />
                              <span className="font-semibold text-[#202B45]">
                                Click to upload or drag &amp; drop your resume
                              </span>
                              <span>Accepted formats: PDF, DOC, DOCX · Max file size: 5 MB</span>
                            </div>
                          </div>
                        )}

                        {fieldErrors.resumeFile && (
                          <span className="text-xs text-red-500">{fieldErrors.resumeFile}</span>
                        )}
                      </div>

                      <div className="flex flex-col gap-1.5">
                        <FieldLabel htmlFor="lt-resumeLink" label="Hosted Resume Link (Google Drive / Dropbox)" />
                        <input
                          id="lt-resumeLink"
                          type="url"
                          name="resumeLink"
                          value={commonData.resumeLink}
                          onChange={handleCommonChange}
                          placeholder="https://drive.google.com/..."
                          className={getInputClass('resumeLink')}
                        />
                        {fieldErrors.resumeLink && (
                          <span className="text-xs text-red-500">{fieldErrors.resumeLink}</span>
                        )}
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                        <div className="flex flex-col gap-1.5">
                          <FieldLabel htmlFor="lt-linkedinUrl" label="LinkedIn Profile" />
                          <input
                            id="lt-linkedinUrl"
                            type="url"
                            name="linkedinUrl"
                            value={commonData.linkedinUrl}
                            onChange={handleCommonChange}
                            placeholder="https://linkedin.com/in/username"
                            className={getInputClass('linkedinUrl')}
                          />
                          {fieldErrors.linkedinUrl && (
                            <span className="text-xs text-red-500">{fieldErrors.linkedinUrl}</span>
                          )}
                        </div>

                        <div className="flex flex-col gap-1.5">
                          <FieldLabel htmlFor="lt-portfolioUrl" label="Portfolio / GitHub URL" />
                          <input
                            id="lt-portfolioUrl"
                            type="url"
                            name="portfolioUrl"
                            value={commonData.portfolioUrl}
                            onChange={handleCommonChange}
                            placeholder="https://github.com/username"
                            className={getInputClass('portfolioUrl')}
                          />
                          {fieldErrors.portfolioUrl && (
                            <span className="text-xs text-red-500">{fieldErrors.portfolioUrl}</span>
                          )}
                        </div>
                      </div>

                      <div className="flex flex-col gap-1.5">
                        <FieldLabel htmlFor="lt-additionalInfo" label="Additional Information" />
                        <textarea
                          id="lt-additionalInfo"
                          rows="3"
                          name="additionalInfo"
                          value={commonData.additionalInfo}
                          onChange={handleCommonChange}
                          placeholder="Share availability, relocation preference, or any extra context for our recruitment team..."
                          className={`${getInputClass('additionalInfo')} resize-y`}
                        />
                      </div>
                    </div>

                    {errorMessage && (
                      <div className="flex items-start gap-2.5 p-3.5 rounded-xl bg-red-50 border border-red-200 text-red-700 text-xs">
                        <AlertCircle size={16} className="shrink-0 mt-0.5" />
                        <span>{errorMessage}</span>
                      </div>
                    )}

                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full sm:w-auto px-8 py-3.5 cursor-pointer bg-[#0894CC] text-white font-semibold text-xs uppercase tracking-wider rounded-full hover:bg-[#0679A8] hover:-translate-y-0.5 active:scale-[0.98] transition-all shadow-[0_10px_25px_-5px_rgba(8,148,204,0.4)] disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                    >
                      {isSubmitting ? (
                        <span>Sending Application...</span>
                      ) : (
                        <>
                          <span>Submit Career Application</span>
                          <Send size={14} />
                        </>
                      )}
                    </button>
                  </form>
                )}
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default CareerTrackApplicationPage;
