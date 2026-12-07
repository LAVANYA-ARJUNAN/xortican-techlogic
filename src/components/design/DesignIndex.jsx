import DesignHero from './DesignHero';
import DesignPhilosophy from './DesignPhilosophy';
import DesignCapabilities from './DesignCapabilities';
import DesignTicker from './DesignTicker';
import DesignWorkflow from './DesignWorkflow';
import DesignFinalCTA from './DesignFinalCTA';

const DesignIndex = () => {
  return (
    <main className="bg-white text-[#667085]">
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
