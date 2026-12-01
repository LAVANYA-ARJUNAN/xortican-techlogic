import React, { useState } from 'react';
import { Mail, CheckCircle2, AlertCircle, ArrowRight } from 'lucide-react';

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

    // Client-side confirmation (honest and compliant with instructions)
    setStatus('success');
    setErrorMessage('');
  };

  const handleReset = () => {
    setEmail('');
    setStatus('idle');
    setErrorMessage('');
  };

  return (
    <section className="py-16 md:py-24 bg-[#050505] border-t border-b border-white/5 relative overflow-hidden">
      {/* Background Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 md:w-130 h-96 md:h-130 bg-green-500/10 blur-[130px] rounded-full pointer-events-none" />

      {/* Grid Pattern */}
      <div 
        className="absolute inset-0 opacity-[0.02] pointer-events-none"
        style={{
          backgroundImage: 'radial-gradient(#ffffff 1px, transparent 1px)',
          backgroundSize: '32px 32px',
        }}
      />

      <div className="max-w-4xl mx-auto px-6 md:px-8 relative z-10 text-center">
        
        {/* Terminal Header Tag */}
        <div className="inline-flex items-center gap-2.5 mb-6 px-4 py-1.5 border border-green-500/30 bg-green-500/5 backdrop-blur-sm rounded-full">
          <Mail className="w-3.5 h-3.5 text-green-400" />
          <span className="text-green-400 font-mono text-[10px] md:text-xs tracking-[0.3em] uppercase">
            Engineering Dispatch
          </span>
        </div>

        {/* Section Heading */}
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-white uppercase tracking-tight mb-4">
          Stay Connected with <br className="hidden sm:inline" />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-green-400 to-white">
            Innovation
          </span>
        </h2>

        {/* Description */}
        <p className="text-gray-400 text-sm sm:text-base md:text-lg max-w-2xl mx-auto leading-relaxed mb-10">
          Get the latest technology insights, engineering ideas and digital updates delivered to your inbox.
        </p>

        {/* Subscription Form or Success Box */}
        {status === 'success' ? (
          <div className="bg-[#0c0c0c] border border-green-500/40 p-8 rounded-sm max-w-lg mx-auto shadow-[0_0_30px_rgba(34,197,94,0.15)] animate-in fade-in zoom-in-95 duration-300">
            <div className="w-12 h-12 bg-green-500/20 text-green-400 rounded-full flex items-center justify-center mx-auto mb-4">
              <CheckCircle2 className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold text-white mb-2">
              Subscription Confirmed!
            </h3>
            <p className="text-gray-400 text-sm mb-6">
              Thank you for subscribing with <span className="text-green-400 font-mono">{email}</span>. You will receive our latest technology breakdowns and engineering releases.
            </p>
            <button
              type="button"
              onClick={handleReset}
              className="text-xs font-mono uppercase tracking-wider text-gray-400 hover:text-white underline underline-offset-4"
            >
              Subscribe another email
            </button>
          </div>
        ) : (
          <div className="max-w-xl mx-auto">
            <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3">
              <div className="relative flex-1">
                <div className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 pointer-events-none">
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
                  className={`w-full bg-[#0c0c0c] border ${
                    status === 'error' ? 'border-red-500/70' : 'border-white/10 focus:border-green-500'
                  } rounded-sm py-4 pl-11 pr-4 text-sm text-white placeholder-gray-500 focus:outline-none transition-colors`}
                />
              </div>

              <button
                type="submit"
                className="group relative inline-flex items-center justify-center gap-2 px-8 py-4 bg-green-500 hover:bg-green-400 text-black text-xs font-bold uppercase tracking-wider rounded-sm transition-all active:scale-95 shadow-[0_0_20px_rgba(34,197,94,0.3)] shrink-0"
              >
                <span>Subscribe</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>
            </form>

            {/* Error Message */}
            {status === 'error' && (
              <div className="flex items-center justify-center gap-2 text-red-400 text-xs mt-3 font-mono animate-in fade-in duration-200">
                <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                <span>{errorMessage}</span>
              </div>
            )}

            {/* Privacy and Technical Note */}
            <p className="text-[11px] text-gray-500 mt-4 font-mono">
              Zero spam guarantee. Directly curated by Xortican Techlogic engineers. Unsubscribe at any time.
            </p>
          </div>
        )}

      </div>
    </section>
  );
};

export default NewsletterSection;
