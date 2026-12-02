import React, { useState } from 'react';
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
    <section className="py-16 md:py-24 bg-[#050505] border-b border-white/5 relative overflow-hidden">
      {/* Ambient Background Glow (matching Home ImpactSection) */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full max-w-6xl pointer-events-none">
        <div className="absolute inset-0 bg-green-500/5 blur-[160px] rounded-full" />
      </div>

      <div className="max-w-7xl mx-auto px-6 md:px-8 lg:px-0 relative z-10">
        {/* Stealth Glass Container (matching Home ImpactSection) */}
        <div className="relative bg-[#0a0a0a]/40 backdrop-blur-2xl border border-white/5 rounded-2xl sm:rounded-4xl p-6 sm:p-8 md:p-16 overflow-hidden shadow-2xl text-center">
          {/* Top Edge Light Accent */}
          <div className="absolute top-0 left-0 right-0 h-px bg-linear-to-r from-transparent via-white/10 to-transparent" />

          <div className="max-w-3xl mx-auto relative z-10">
            {/* Eyebrow */}
            <div className="inline-flex items-center gap-2.5 mb-6 px-3.5 py-1 border border-green-500/30 bg-green-500/10 rounded-full">
              <Mail className="w-3.5 h-3.5 text-green-400" />
              <span className="text-green-400 text-xs font-bold tracking-[0.25em] uppercase">
                Engineering Dispatch
              </span>
            </div>

            {/* Section Heading (matching Home gradient) */}
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-white uppercase tracking-tight mb-4">
              Stay Connected with{' '}
              <span className="text-transparent bg-clip-text bg-linear-to-r from-green-400 to-emerald-600">
                Innovation
              </span>
            </h2>

            {/* Description */}
            <p className="text-gray-400 text-sm sm:text-base md:text-lg max-w-2xl mx-auto leading-relaxed mb-10">
              Get the latest technology insights, engineering ideas and digital updates delivered to your inbox.
            </p>

            {/* Subscription Form or Success Box */}
            {status === 'success' ? (
              <div className="bg-[#0C0C0C] border border-green-500/40 p-8 rounded-sm max-w-lg mx-auto shadow-[0_20px_40px_-15px_rgba(34,197,94,0.25)]">
                <div className="w-12 h-12 bg-green-500/20 text-green-400 rounded-full flex items-center justify-center mx-auto mb-4">
                  <CheckCircle2 className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-black text-white mb-2">
                  Subscription Confirmed!
                </h3>
                <p className="text-gray-400 text-sm mb-6 leading-relaxed">
                  Thank you for subscribing with <span className="text-green-400 font-bold">{email}</span>. You will receive our latest technology breakdowns and engineering releases.
                </p>
                <button
                  type="button"
                  onClick={handleReset}
                  className="text-xs font-bold uppercase tracking-wider text-gray-400 hover:text-green-400 underline underline-offset-4 cursor-pointer"
                >
                  Subscribe another email
                </button>
              </div>
            ) : (
              <div className="max-w-xl mx-auto">
                <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3">
                  <div className="relative flex-1">
                    <div className="absolute left-4 top-1/2 -translate-y-1/2 text-green-500 pointer-events-none">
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
                      className={`w-full bg-[#0C0C0C] border ${
                        status === 'error'
                          ? 'border-red-500/70'
                          : 'border-white/10 focus:border-green-500/60 focus:shadow-[0_0_20px_rgba(34,197,94,0.15)]'
                      } rounded-sm py-4 pl-11 pr-4 text-sm text-white placeholder-gray-500 focus:outline-none transition-all`}
                    />
                  </div>

                  <button
                    type="submit"
                    className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-green-500 hover:bg-green-400 text-black text-xs font-bold uppercase tracking-wider rounded-sm transition-all hover:scale-105 active:scale-95 shrink-0 cursor-pointer"
                  >
                    <span>Subscribe</span>
                    <span>→</span>
                  </button>
                </form>

                {/* Error Message */}
                {status === 'error' && (
                  <div className="flex items-center justify-center gap-2 text-red-400 text-xs mt-3 font-medium">
                    <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                    <span>{errorMessage}</span>
                  </div>
                )}

                <p className="text-xs text-gray-500 mt-4">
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
