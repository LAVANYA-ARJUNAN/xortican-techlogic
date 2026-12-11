import { useState } from 'react';
import { Mail, CheckCircle2, AlertCircle } from 'lucide-react';
import { Reveal } from '../common/MotionPrimitives';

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
    <section className="py-16 md:py-24 bg-[#0B0816] border-y border-white/10 relative overflow-hidden">
      <div className="container relative z-10">
        <Reveal direction="scale" className="relative bg-[#120D24] border border-white/10 rounded-3xl p-8 md:p-16 overflow-hidden shadow-sm text-center">
          <div className="max-w-3xl mx-auto relative z-10">
            {/* Eyebrow */}
            <div className="inline-flex items-center gap-2.5 mb-6 px-4 py-1.5 border border-[#22D3EE]/25 bg-[#16243B] rounded-full">
              <Mail className="w-3.5 h-3.5 text-[#22D3EE]" />
              <span className="text-[#22D3EE] text-xs font-bold tracking-[0.2em] uppercase">
                Engineering Dispatch
              </span>
            </div>

            {/* Section Heading */}
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white tracking-tight mb-4">
              Stay Connected with{' '}
              <span className="heading-highlight text-[#A855F7]">Innovation</span>
            </h2>

            {/* Description */}
            <p className="text-[#9CA3AF] text-sm sm:text-base md:text-lg max-w-2xl mx-auto leading-relaxed mb-10">
              Get the latest technology insights, engineering ideas and digital updates delivered to your inbox.
            </p>

            {/* Subscription Form or Success Box */}
            {status === 'success' ? (
              <div className="bg-[#0B0816] border border-[#A855F7]/30 p-8 rounded-2xl max-w-lg mx-auto shadow-xs">
                <div className="w-12 h-12 bg-[#2D1B4E] text-[#A855F7] rounded-full flex items-center justify-center mx-auto mb-4">
                  <CheckCircle2 className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold text-white mb-2">
                  Subscription Confirmed!
                </h3>
                <p className="text-[#9CA3AF] text-sm mb-6 leading-relaxed">
                  Thank you for subscribing with <span className="text-[#A855F7] font-semibold">{email}</span>. You will receive our latest technology breakdowns and engineering releases.
                </p>
                <button
                  type="button"
                  onClick={handleReset}
                  className="text-xs font-semibold uppercase tracking-wider text-[#9CA3AF] hover:text-[#A855F7] underline underline-offset-4 cursor-pointer"
                >
                  Subscribe another email
                </button>
              </div>
            ) : (
              <div className="max-w-xl mx-auto">
                <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3">
                  <div className="relative flex-1">
                    <div className="absolute left-4 top-1/2 -translate-y-1/2 text-[#A855F7] pointer-events-none">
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
                      className={`w-full bg-[#0B0816] border ${
                        status === 'error'
                          ? 'border-red-400'
                          : 'border-white/10 focus:border-[#A855F7] focus:bg-[#120D24]'
                      } rounded-full py-3.5 pl-11 pr-5 text-sm text-white placeholder-[#667085] focus:outline-none transition-all`}
                    />
                  </div>

                  <button
                    type="submit"
                    className="inline-flex items-center justify-center gap-2 px-8 py-3.5 bg-[#A855F7] hover:bg-[#9333EA] text-white text-sm font-semibold rounded-full shadow-sm transition-all shrink-0 cursor-pointer"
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

                <p className="text-xs text-[#9CA3AF] mt-4">
                  Zero spam guarantee. Directly curated by Xortican Techlogic engineers. Unsubscribe at any time.
                </p>
              </div>
            )}
          </div>
        </Reveal>
      </div>
    </section>
  );
};

export default NewsletterSection;
