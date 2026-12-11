import { ShieldCheck, Lock, EyeOff, Scale } from 'lucide-react';

const AIEthicsSecurity = () => {
  const protocols = [
    {
      icon: <ShieldCheck size={20} />,
      title: 'Data Sovereignty',
      desc: 'Your data remains yours. We implement localized training environments ensuring zero leakage to public LLMs.',
      status: 'Active Protection',
    },
    {
      icon: <Scale size={20} />,
      title: 'Algorithmic Bias Audit',
      desc: 'Continuous monitoring of neural outputs to identify and neutralize bias in decision-making.',
      status: 'Neutral Bias',
    },
    {
      icon: <Lock size={20} />,
      title: 'Encrypted Data Flows',
      desc: 'TLS transport security and encrypted storage practices for sensitive application and analytics payloads.',
      status: 'Access Controlled',
    },
    {
      icon: <EyeOff size={20} />,
      title: 'Anonymization Engines',
      desc: 'Automated PII scrubbing before data enters the training pipeline to ensure complete privacy.',
      status: 'PII Cleared',
    },
  ];

  return (
    <section className="bg-[#120D24] py-16 md:py-24 relative overflow-hidden border-b border-white/10">
      <div className="container relative z-10">
        {/* Header */}
        <div className="max-w-3xl mx-auto text-center mb-16">
          <p className="text-[#A855F7] text-xs font-bold tracking-[0.2em] uppercase mb-3">
            Security Verification
          </p>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white tracking-tight mb-5">
            Ethics <span className="heading-highlight text-[#A855F7]">&amp; Integrity.</span>
          </h2>
          <div className="h-1 w-16 bg-[#A855F7] rounded-full mx-auto mb-6" />
          <p className="text-[#9CA3AF] text-sm md:text-base leading-relaxed max-w-2xl mx-auto">
            Artificial Intelligence is only as powerful as the trust behind it. We architect systems that are transparent and secure.
          </p>
        </div>

        {/* Protocol List */}
        <div className="max-w-5xl mx-auto space-y-4">
          {protocols.map((item, i) => (
            <div
              key={i}
              className="group bg-[#0B0816] hover:bg-[#120D24] border border-white/10 hover:border-[#A855F7]/50 rounded-2xl p-6 md:p-8 flex flex-col md:flex-row gap-6 items-start md:items-center transition-all duration-300 shadow-xs hover:shadow-md"
            >
              {/* Left Side: Meta Info */}
              <div className="w-full md:w-1/4 flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-[#2D1B4E] text-[#A855F7] flex items-center justify-center shrink-0 group-hover:bg-[#A855F7] group-hover:text-white transition-colors">
                  {item.icon}
                </div>
                <div>
                  <span className="text-xs font-semibold text-[#A855F7] block">{item.status}</span>
                  <span className="text-xs font-bold text-[#9CA3AF]">0{i + 1}</span>
                </div>
              </div>

              {/* Center Side: Title */}
              <div className="w-full md:w-1/4">
                <h5 className="text-lg font-bold text-white group-hover:text-[#A855F7] transition-colors">
                  {item.title}
                </h5>
              </div>

              {/* Right Side: Description */}
              <div className="w-full md:w-2/4">
                <p className="text-[#9CA3AF] text-sm leading-relaxed">
                  {item.desc}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom Compliance Metadata */}
        <div className="mt-12 flex flex-wrap justify-center gap-4 text-xs font-semibold text-[#9CA3AF]">
          <span className="px-4 py-1.5 rounded-full bg-[#0B0816] border border-white/10">Role-Based Access</span>
          <span className="px-4 py-1.5 rounded-full bg-[#0B0816] border border-white/10">Input Validation</span>
          <span className="px-4 py-1.5 rounded-full bg-[#0B0816] border border-white/10">Scoped API Keys</span>
        </div>
      </div>
    </section>
  );
};

export default AIEthicsSecurity;
