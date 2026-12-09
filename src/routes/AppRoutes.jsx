import { Routes, Route, Navigate } from 'react-router-dom';
import HomeIndex from '../components/home/HomeIndex';
import CareerIndex from '../components/career/CareerIndex';
import CareerTrackApplicationPage from '../components/career/CareerTrackApplicationPage';
import AboutIndex from '../components/about/AboutIndex';
import ContactPage from '../components/contact/ContactPage';
import StrategyIndex from "../components/strategy/StrategyIndex"
import EngineeringIndex from '../components/engineering/EngineeringIndex';
import DesignIndex from '../components/design/DesignIndex';
import AiIndex from '../components/ai-data/AiIndex';
import ServiceDetail from '../components/services/ServiceDetail';
import ServicesIndex from '../components/services/ServicesIndex';
import SolutionsIndex from '../components/solutions/SolutionsIndex';
import MethodDetail from '../components/methods/MethodDetail';
import TechnologiesPage from '../components/technologies/TechnologiesPage';
import BlogIndex from '../components/blog/BlogIndex';
import BlogDetail from '../components/blog/BlogDetail';
import Portfolio from '../components/portfolio/PortfolioIndex';
import PortfolioDetail from '../components/portfolio/PortfolioDetail';
import InstituteAdminDemo from '../components/portfolio/InstituteAdminDemo';

const AppRoutes = () => {
  return (
    <Routes>
      <Route path="/" element={<HomeIndex />} />
      <Route path="/about" element={<AboutIndex />} />
      <Route path='/contact' element={<ContactPage />} />
      <Route path='/blog' element={<BlogIndex />} />
      <Route path='/portfolio' element={<Portfolio />} />
      <Route path='/portfolio/institute-crm-erp-admin-panel/demo' element={<InstituteAdminDemo />} />
      <Route path='/portfolio/:slug' element={<PortfolioDetail />} />
      <Route path='/blog/:slug' element={<BlogDetail />} />
      <Route path='/solutions' element={<SolutionsIndex />} />
      <Route path='/technologies' element={<TechnologiesPage />} />
      <Route path='/strategy' element={<StrategyIndex />} />
      <Route path='/engineering' element={<EngineeringIndex />} />
      <Route path='/design' element={<DesignIndex />} />
      <Route path='/ai-and-data' element={<AiIndex />} />
      <Route path='/career' element={<CareerIndex />} />
      <Route path='/careers' element={<CareerIndex />} />
      <Route path='/apply' element={<CareerTrackApplicationPage />} />

      <Route path="/services" element={<ServicesIndex />} />
      <Route path="/services/:serviceSlug" element={<ServiceDetail />} />
      <Route path="/methods/:methodSlug" element={<MethodDetail />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
};

export default AppRoutes;