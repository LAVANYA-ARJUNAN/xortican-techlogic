import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Reveal } from '../common/MotionPrimitives';
import { MOTION_EASE } from '../common/motionConfig';

const solutions = [
  {
    id: '01',
    tag: 'Intelligence',
    title: 'Neural Network Architecture',
    desc: 'Custom-trained LLMs and computer vision systems integrated directly into your proprietary workflow.',
  },
  {
    id: '02',
    tag: 'Infrastructure',
    title: 'Cloud Mesh Systems',
    desc: 'Decentralized server clusters that self-heal and scale based on real-time traffic surges.',
  },
  {
    id: '03',
    tag: 'Security',
    title: 'Quantum-Safe Encryption',
    desc: 'Hardened security layers designed to withstand the next generation of cryptographic threats.',
  }
];

const SolutionProcess = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const navigate = useNavigate();

  return (
    <section className="relative bg-[#120D24] py-16 md:py-24 overflow-hidden border-b border-white/10">
      <div className="container w-full">
        {/* Desktop Interactive View */}
        <div className="hidden lg:grid grid-cols-12 gap-12 items-center">
          <Reveal direction="left" className="col-span-6 flex flex-col gap-8">
            {solutions.map((item, index) => (
              <div
                key={item.id}
                onMouseEnter={() => setActiveIndex(index)}
                onClick={() => setActiveIndex(index)}
                className={`cursor-pointer transition-all duration-300 border-l-4 pl-6 py-2 ${
                  activeIndex === index ? 'border-[#A855F7]' : 'border-white/10 opacity-60 hover:opacity-100'
                }`}
              >
                <span className={`text-xs font-bold tracking-widest uppercase mb-1.5 block ${
                  activeIndex === index ? 'text-[#A855F7]' : 'text-[#9CA3AF]'
                }`}>
                  {item.tag}
                </span>
                <h3 className={`text-2xl font-bold transition-colors ${
                  activeIndex === index ? 'text-white' : 'text-[#9CA3AF]'
                }`}>
                  {item.title}
                </h3>
              </div>
            ))}
          </Reveal>

          <Reveal direction="right" delay={0.1} className="col-span-6 flex justify-center">
            <div className="relative w-full max-w-md min-h-[360px] bg-[#F7F9FC] border border-[#E8ECF3] rounded-3xl p-10 flex flex-col justify-between shadow-[0_12px_40px_rgba(32,43,69,0.05)] overflow-hidden">
              <AnimatePresence mode="wait">
                <motion.div
                  key={solutions[activeIndex].id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.24, ease: MOTION_EASE }}
                  className="flex flex-col justify-between flex-1"
                >
                  <div className="font-heading text-7xl font-bold text-[#E6F5FB] select-none leading-none">
                    {solutions[activeIndex].id}
                  </div>

                  <div>
                    <div className="h-1 w-16 mb-6 bg-[#0894CC] rounded-full"></div>
                    <p className="text-[#202B45] leading-relaxed text-xl font-medium mb-8">
                      &ldquo;{solutions[activeIndex].desc}&rdquo;
                    </p>

                    <button
                      type="button"
                      onClick={() => navigate('/portfolio')}
                      className="inline-flex items-center gap-3 text-[#0894CC] font-semibold text-sm hover:text-[#0679A8] transition-colors cursor-pointer"
                    >
                      <span className="w-10 h-10 rounded-full bg-[#E6F5FB] flex items-center justify-center">
                        →
                      </span>
                      <span>View Case Studies</span>
                    </button>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </Reveal>
        </div>

        {/* Mobile View */}
        <div className="lg:hidden flex flex-col gap-6">
          <div className="mb-4">
            <span className="inline-block px-3.5 py-1 rounded-full bg-[#16243B] text-[#22D3EE] text-xs font-bold uppercase tracking-widest mb-3">
              Capabilities
            </span>
            <h2 className="text-3xl font-bold text-white">
              The <span className="heading-highlight text-[#22D3EE]">Edge</span>
            </h2>
          </div>

          {solutions.map((item) => (
            <div
              key={item.id}
              className="bg-[#0B0816] border border-white/10 rounded-2xl p-8 relative"
            >
              <span className="text-[#A855F7] text-xs font-bold uppercase tracking-wider mb-2 block">
                {item.id} · {item.tag}
              </span>
              <h3 className="text-xl font-bold text-white mb-3">{item.title}</h3>
              <p className="text-[#9CA3AF] text-sm leading-relaxed mb-5">{item.desc}</p>
              <button
                type="button"
                onClick={() => navigate('/portfolio')}
                className="text-[#A855F7] text-xs font-semibold hover:underline cursor-pointer"
              >
                Learn More →
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SolutionProcess;
