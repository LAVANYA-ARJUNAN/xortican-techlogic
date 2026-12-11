import { BrowserRouter as Router, useLocation } from 'react-router-dom';
import { MotionConfig } from 'framer-motion';
import Navbar from './components/navbar/Navbar';
import Footer from './components/footer/Footer';
import AppRoutes from './routes/AppRoutes';
import ScrollToTop from './components/ScrollToTop';
import PageTitle from './components/PageTitle';
import { useScrollRevealObserver } from './hooks/useScrollRevealObserver';

const AppLayout = () => {
  const { pathname } = useLocation();
  const isDemoView = pathname.endsWith('/demo');

  useScrollRevealObserver(pathname);

  return (
    <div className="min-h-screen flex flex-col bg-[#0B0816] text-[#9CA3AF] selection:bg-[#A855F7]/30 selection:text-white">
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
