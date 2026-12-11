import DesignHero from './DesignHero';
import DesignPhilosophy from './DesignPhilosophy';
import DesignCapabilities from './DesignCapabilities';
import DesignTicker from './DesignTicker';
import DesignWorkflow from './DesignWorkflow';
import DesignFinalCTA from './DesignFinalCTA';

const DesignIndex = () => {
  return (
    <main className="bg-[#120D24] text-[#9CA3AF]">
      <DesignHero />
      <DesignPhilosophy />
      <DesignCapabilities />
      <DesignTicker />
      <DesignWorkflow />
      <DesignFinalCTA />
    </main>
  );
};

export default DesignIndex;
