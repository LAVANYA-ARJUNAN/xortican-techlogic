import EngineeringHero from './EngineeringHero';
import EngineeringCore from './EngineeringCore';
import EngineeringLifecycle from './EngineeringLifecycle';
import EngineeringStack from './EngineeringStack';
import EngineeringCTA from './EngineeringCTA';

const EngineeringIndex = () => {
  return (
    <div className="bg-white text-[#667085]">
      <EngineeringHero />
      <EngineeringCore />
      <EngineeringLifecycle />
      <EngineeringStack />
      <EngineeringCTA />
    </div>
  );
};

export default EngineeringIndex;
