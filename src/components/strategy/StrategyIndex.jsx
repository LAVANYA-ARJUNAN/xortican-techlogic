import StrategyHero from './StrategyHero';
import StrategyOverview from './StrategyOverview';
import StrategicPillars from './StrategicPillars';
import StrategyDiscovery from './StrategyDiscovery';
import TechCapabilities from './TechCapabilities';
import StrategicImpact from './StrategicImpact';
import StrategyContactCTA from './StrategyContactCTA';

const StrategyPage = () => {
  return (
    <main className="bg-white text-[#667085]">
      <StrategyHero />
      <StrategyOverview />
      <StrategicPillars />
      <StrategyDiscovery />
      <TechCapabilities />
      <StrategicImpact />
      <StrategyContactCTA />
    </main>
  );
};

export default StrategyPage;
