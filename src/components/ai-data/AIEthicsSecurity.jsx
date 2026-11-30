import React from 'react';
import { ShieldCheck, Lock, EyeOff, Scale } from 'lucide-react';

const AIEthicsSecurity = () => {
  const protocols = [
    {
      icon: <ShieldCheck size={20} />,
      title: "Data Sovereignty",
      desc: "YOUR DATA REMAINS YOURS. WE IMPLEMENT LOCALIZED TRAINING ENVIRONMENTS ENSURING ZERO LEAKAGE TO PUBLIC LLMS.",
      status: "Active_Protection"
    },
    {
      icon: <Scale size={20} />,
      title: "Algorithmic Bias Audit",
      desc: "CONTINUOUS MONITORING OF NEURAL OUTPUTS TO IDENTIFY AND NEUTRALIZE COGNITIVE BIAS IN DECISION-MAKING.",
      status: "Neutral_Bias"
    },
    {
      icon: <Lock size={20} />,
      title: "End-to-End Encryption",
      desc: "MILITARY-GRADE AES-256 ENCRYPTION FOR DATA AT REST AND IN TRANSIT ACROSS ALL INTELLIGENCE NODES.",
      status: "AES_256_Standard"
    },
    {
      icon: <EyeOff size={20} />,
      title: "Anonymization Engines",
      desc: "AUTOMATED PII SCRUBBING BEFORE DATA ENTERS THE TRAINING PIPELINE TO ENSURE ABSOLUTE PRIVACY.",
      status: "PII_Cleared"
    }
  ];

  return (
    <section className="bg-black  px-6 md:px-8 lg:px-0 relative overflow-hidden">
      {/* Background Grid - Very faint */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none" 
           style={{ backgroundImage: 'radial-gradient(#6366f1 1px, transparent 1px)', backgroundSize: '40px 40px' }}>
      </div>

      <div className="container mx-auto relative z-10">
        
        {/* Header - Centered and Borderless */}
        <div className="max-w-4xl mx-auto text-center mb-32">
          <p className="text-green-500 font-mono text-[10px] tracking-[0.6em] uppercase mb-6">Security_Verification</p>
          <h2 className=" font-black text-white uppercase tracking-tighter leading-none mb-10">
            Ethics <span className="text-green-600">&</span> Integrity.
          </h2>
          <div className="h-px w-24 bg-green-600/50 mx-auto mb-10"></div>
          <p className="text-gray-500 text-xs md:text-sm leading-relaxed tracking-[0.3em] uppercase max-w-2xl mx-auto">
            Artificial Intelligence is only as powerful as the trust behind it. We architect systems that are transparent and secure.
          </p>
        </div>

        {/* Protocol List - No Boxes, Just Lines and Space */}
        <div className="max-w-5xl mx-auto">
          {protocols.map((item, i) => (
            <div key={i} className="group flex flex-col md:flex-row gap-8 py-16 border-t border-white/5 items-start transition-all duration-500 hover:bg-white/1">
              
              {/* Left Side: Meta Info */}
              <div className="w-full md:w-1/4 flex flex-col gap-4">
                <div className="flex items-center gap-3 text-green-500">
                  {item.icon}
                  <span className="font-mono text-[10px] tracking-widest uppercase">{item.status}</span>
                </div>
                <span className="text-white/10 font-black text-4xl">0{i + 1}</span>
              </div>

              {/* Center Side: Title */}
              <div className="w-full md:w-1/4">
                <h5 className=" font-bold text-white uppercase tracking-tight group-hover:text-green-400 transition-colors">
                  {item.title}
                </h5>
              </div>

              {/* Right Side: Description */}
              <div className="w-full md:w-2/4">
                <p className="text-gray-500 text-xs md:text-sm leading-loose tracking-widest uppercase group-hover:text-gray-300 transition-colors">
                  {item.desc}
                </p>
              </div>

            </div>
          ))}
          {/* Final closing line */}
          <div className="border-t border-white/5 w-full"></div>
        </div>

        {/* Bottom Compliance Metadata */}
        <div className="mt-24 flex justify-center gap-12 opacity-20">
          <span className="text-[9px] text-white font-mono uppercase tracking-[0.4em]">GDPR_READY</span>
          <span className="text-[9px] text-white font-mono uppercase tracking-[0.4em]">SOC2_AUDITED</span>
          <span className="text-[9px] text-white font-mono uppercase tracking-[0.4em]">ISO_27001</span>
        </div>
      </div>
    </section>
  );
};

export default AIEthicsSecurity;