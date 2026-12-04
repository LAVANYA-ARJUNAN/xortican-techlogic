import { useState } from 'react';
import { Mail, CheckCircle2, AlertCircle } from 'lucide-react';

const NewsletterSection = () => {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState('idle'); // 'idle' | 'success' | 'error'
  const [errorMessage, setErrorMessage] = useState('');

  const validateEmail = (val) => {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val);
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!email.trim()) {
      setStatus('error');
      setErrorMessage('Please enter your email address.');
      return;
    }

    if (!validateEmail(email.trim())) {
      setStatus('error');
      setErrorMessage('Please enter a valid email address (e.g. name@company.com).');
      return;
    }

    setStatus('success');
    setErrorMessage('');
  };

  const handleReset = () => {
    setEmail('');
    setStatus('idle');
    setErrorMessage('');
  };

  return (
    <section className="py-16 md:py-24 bg-[#F7F9FC] border-y border-[#E8ECF3] relative overflow-hidden">
      {/* Subtle Corner Accent */}
      <div className="absolute -top-24 -left-24 w-80 h-80 bg-[#E6F5FB] rounded-full opacity-70 pointer-events-none" />

      <div className="container relative z-10">
        <div className="relative bg-white border border-[#E8ECF3] rounded-3xl p-8 md:p-16 overflow-hidden shadow-sm text-center">
          <div className="max-w-3xl mx-auto relative z-10">
            {/* Eyebrow */}
            <div className="inline-flex items-center gap-2.5 mb-6 px-4 py-1.5 border border-[#F28533]/25 bg-[#FFF3E8] rounded-full">
              <Mail className="w-3.5 h-3.5 text-[#F28533]" />
              <span className="text-[#F28533] text-xs font-bold tracking-[0.2em] uppercase">
                Engineering Dispatch
              </span>
            </div>

            {/* Section Heading */}
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-[#202B45] tracking-tight mb-4">
              Stay Connected with{' '}
              <span className="text-[#0894CC]">Innovation</span>
            </h2>

            {/* Description */}
            <p className="text-[#667085] text-sm sm:text-base md:text-lg max-w-2xl mx-auto leading-relaxed mb-10">
              Get the latest technology insights, engineering ideas and digital updates delivered to your inbox.
            </p>

            {/* Subscription Form or Success Box */}
            {status === 'success' ? (
              <div className="bg-[#F7F9FC] border border-[#0894CC]/30 p-8 rounded-2xl max-w-lg mx-auto shadow-xs">
                <div className="w-12 h-12 bg-[#E6F5FB] text-[#0894CC] rounded-full flex items-center justify-center mx-auto mb-4">
                  <CheckCircle2 className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold text-[#202B45] mb-2">
                  Subscription Confirmed!
                </h3>
                <p className="text-[#667085] text-sm mb-6 leading-relaxed">
                  Thank you for subscribing with <span className="text-[#0894CC] font-semibold">{email}</span>. You will receive our latest technology breakdowns and engineering releases.
                </p>
                <button
                  type="button"
                  onClick={handleReset}
                  className="text-xs font-semibold uppercase tracking-wider text-[#667085] hover:text-[#0894CC] underline underline-offset-4 cursor-pointer"
                >
                  Subscribe another email
                </button>
              </div>
            ) : (
              <div className="max-w-xl mx-auto">
                <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3">
                  <div className="relative flex-1">
                    <div className="absolute left-4 top-1/2 -translate-y-1/2 text-[#0894CC] pointer-events-none">
                      <Mail className="w-4 h-4" />
                    </div>
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => {
                        setEmail(e.target.value);
                        if (status === 'error') {
                          setStatus('idle');
                          setErrorMessage('');
                        }
                      }}
                      placeholder="Enter your corporate email address"
                      aria-label="Email address for newsletter"
                      className={`w-full bg-[#F7F9FC] border ${
                        status === 'error'
                          ? 'border-red-400'
                          : 'border-[#E8ECF3] focus:border-[#0894CC] focus:bg-white'
                      } rounded-full py-3.5 pl-11 pr-5 text-sm text-[#202B45] placeholder-[#667085] focus:outline-none transition-all`}
                    />
                  </div>

                  <button
                    type="submit"
                    className="inline-flex items-center justify-center gap-2 px-8 py-3.5 bg-[#0894CC] hover:bg-[#0679A8] text-white text-sm font-semibold rounded-full shadow-sm transition-all shrink-0 cursor-pointer"
                  >
                    <span>Subscribe</span>
                    <span>→</span>
                  </button>
                </form>

                {/* Error Message */}
                {status === 'error' && (
                  <div className="flex items-center justify-center gap-2 text-red-600 text-xs mt-3 font-medium">
                    <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                    <span>{errorMessage}</span>
                  </div>
                )}

                <p className="text-xs text-[#667085] mt-4">
                  Zero spam guarantee. Directly curated by Xortican Techlogic engineers. Unsubscribe at any time.
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default NewsletterSection;
