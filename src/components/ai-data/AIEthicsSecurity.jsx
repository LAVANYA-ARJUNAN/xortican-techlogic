import { ShieldCheck, Lock, EyeOff, Scale } from 'lucide-react';
import { Reveal, StaggerGroup, StaggerItem } from '../common/MotionPrimitives';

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
          <Reveal direction="down" distance={16} duration={0.5}>
            <p className="text-[#0894CC] text-xs font-bold tracking-[0.2em] uppercase mb-3">
              Security Verification
            </p>
          </Reveal>
          <Reveal direction="up" delay={0.08}>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-[#202B45] tracking-tight mb-5">
              Ethics <span className="text-[#0894CC]">&amp; Integrity.</span>
            </h2>
          </Reveal>
          <Reveal direction="up" delay={0.14}>
            <p className="text-[#667085] text-sm md:text-base leading-relaxed max-w-2xl mx-auto">
              Artificial Intelligence is only as powerful as the trust behind it. We architect systems that are transparent and secure.
            </p>
          </Reveal>
        </div>

        {/* Protocol List */}
        <StaggerGroup staggerDelay={0.1} className="max-w-5xl mx-auto space-y-4">
          {protocols.map((item, i) => (
            <StaggerItem key={i} direction="left">
              <div className="group bg-[#F7F9FC] hover:bg-white border border-[#E8ECF3] hover:border-[#0894CC]/50 rounded-2xl p-6 md:p-8 flex flex-col md:flex-row gap-6 items-start md:items-center transition-all duration-300 shadow-xs hover:shadow-md hover:-translate-y-0.5">
                {/* Left Side: Meta Info */}
                <div className="w-full md:w-1/4 flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-[#E6F5FB] text-[#0894CC] flex items-center justify-center shrink-0 group-hover:bg-[#0894CC] group-hover:text-white group-hover:scale-110 transition-all duration-300">
                    {item.icon}
                  </div>
                  <div>
                    <span className="text-xs font-semibold text-[#0894CC] block">{item.status}</span>
                    <span className="text-xs font-bold text-[#667085]">0{i + 1}</span>
                  </div>
                </div>

                {/* Center Side: Title */}
                <div className="w-full md:w-1/4">
                  <h5 className="text-lg font-bold text-[#202B45] group-hover:text-[#0894CC] transition-colors">
                    {item.title}
                  </h5>
                </div>

                {/* Right Side: Description */}
                <div className="w-full md:w-2/4">
                  <p className="text-[#667085] text-sm leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              </div>
            </StaggerItem>
          ))}
        </StaggerGroup>

        {/* Bottom Compliance Metadata */}
        <StaggerGroup staggerDelay={0.08} className="mt-12 flex flex-wrap justify-center gap-4 text-xs font-semibold text-[#667085]">
          <StaggerItem direction="scale"><span className="inline-block px-4 py-1.5 rounded-full bg-[#F7F9FC] border border-[#E8ECF3]">Role-Based Access</span></StaggerItem>
          <StaggerItem direction="scale"><span className="inline-block px-4 py-1.5 rounded-full bg-[#F7F9FC] border border-[#E8ECF3]">Input Validation</span></StaggerItem>
          <StaggerItem direction="scale"><span className="inline-block px-4 py-1.5 rounded-full bg-[#F7F9FC] border border-[#E8ECF3]">Scoped API Keys</span></StaggerItem>
        </StaggerGroup>
      </div>
    </section>
  );
};

export default AIEthicsSecurity;
