import { BrowserRouter as Router, useLocation } from 'react-router-dom';
import { MotionConfig } from 'framer-motion';
import Navbar from './components/navbar/Navbar';
import Footer from './components/footer/Footer';
import AppRoutes from './routes/AppRoutes';
import ScrollToTop from './components/ScrollToTop';
import PageTitle from './components/PageTitle';

const AppLayout = () => {
  const { pathname } = useLocation();
  const isDemoView = pathname.endsWith('/demo');

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#667085] selection:bg-[#E6F5FB] selection:text-[#202B45]">
      {!isDemoView && <Navbar />}
      <main className="flex-1">
        <AppRoutes />
      </main>
      {!isDemoView && <Footer />}
    </div>
  );
};

const App = () => {
  return (
    <MotionConfig reducedMotion="user">
      <Router>
        <PageTitle />
        <ScrollToTop />
        <AppLayout />
      </Router>
    </MotionConfig>
  );
};

export default App;
