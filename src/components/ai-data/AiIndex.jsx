import AIDataHero from './AIDataHero';
import AIDataOverview from './AIDataOverview';
import AIDataCapabilities from './AIDataCapabilities';
import AIDataUseCases from './AIDataUseCases';
import AIEthicsSecurity from './AIEthicsSecurity';
import AIDataWorkflow from './AIDataWorkflow';
import AIDataFinalCTA from './AIDataFinalCTA';

const AiIndex = () => {
  return (
    <main className="bg-white text-[#667085]">
      <AIDataHero />
      <AIDataOverview />
      <AIDataCapabilities />
      <AIDataUseCases />
      <AIEthicsSecurity />
      <AIDataWorkflow />
      <AIDataFinalCTA />
    </main>
  );
};

export default AiIndex;
