import PortfolioHero from './PortfolioHero';
import FeaturedLiveProject from './FeaturedLiveProject';
import PortfolioGrid from './PortfolioGrid';
import PortfolioProcess from './PortfolioProcess';
import PortfolioImpact from './PortfolioImpact';
import PortfolioTestimonials from './PortfolioTestimonials';
import PortfolioCTA from './PortfolioCTA';

const PortfolioIndex = () => {
  return (
    <main>
      <PortfolioHero />
      <PortfolioGrid />
      <FeaturedLiveProject />
      <PortfolioProcess />
      <PortfolioImpact />
      <PortfolioTestimonials />
      <PortfolioCTA />
    </main>
  );
};

export default PortfolioIndex;
