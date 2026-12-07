import EngineeringHero from './EngineeringHero';
import EngineeringCore from './EngineeringCore';
import EngineeringLifecycle from './EngineeringLifecycle';
import EngineeringQuality from './EngineeringQuality';
import EngineeringStack from './EngineeringStack';
import EngineeringCTA from './EngineeringCTA';

const EngineeringIndex = () => {
  return (
    <main className="bg-white text-[#667085]">
      <EngineeringHero />
      <EngineeringCore />
      <EngineeringLifecycle />
      <EngineeringQuality />
      <EngineeringStack />
      <EngineeringCTA />
    </main>
  );
};

export default EngineeringIndex;
