import DesignHero from './DesignHero';
import DesignCapabilities from './DesignCapabilities';
import DesignTicker from './DesignTicker';
import DesignPhilosophy from './DesignPhilosophy';
import DesignFinalCTA from './DesignFinalCTA';

const DesignIndex = () => {
  return (
    <div className="bg-white text-[#667085]">
      <DesignHero />
      <DesignCapabilities />
      <DesignTicker />
      <DesignPhilosophy />
      <DesignFinalCTA />
    </div>
  );
};

export default DesignIndex;
