import StrategyHero from './StrategyHero';
import StrategicPillars from './StrategicPillars';
import StrategyContactCTA from './StrategyContactCTA';
import TechCapabilities from './TechCapabilities';
import StrategicImpact from './StrategicImpact';

const StrategyPage = () => {
  return (
    <div className="bg-white text-[#667085]">
      <StrategyHero />
      <StrategicPillars />
      <StrategyContactCTA />
      <TechCapabilities />
      <StrategicImpact />
    </div>
  );
};

export default StrategyPage;
