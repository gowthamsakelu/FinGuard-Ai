import { useState, useEffect } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import Sidebar from './Layout/Sidebar';
import Navbar from './Layout/Navbar';
import Landing from './Pages/Landing';
import InputForm from './Pages/InputForm';
import Dashboard from './Pages/Dashboard';
import RiskAnalytics from './Pages/RiskAnalytics';
import Goals from './Pages/Goals';

function App() {
  const [theme, setTheme] = useState<'light' | 'dark'>('light');
  const location = useLocation();

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme(prev => (prev === 'light' ? 'dark' : 'light'));
  };

  const isLandingPage = location.pathname === '/';

  if (isLandingPage) {
    return (
      <div className="app-container">
        <div className="main-content" style={{ margin: 0 }}>
          <Navbar theme={theme} toggleTheme={toggleTheme} isLanding />
          <Routes>
            <Route path="/" element={<Landing />} />
          </Routes>
        </div>
      </div>
    );
  }

  return (
    <div className="app-container" style={{ backgroundImage: 'var(--mesh-bg)', backgroundAttachment: 'fixed' }}>
      <Sidebar />
      <div className="main-content" style={{ marginLeft: '250px' }}>
        <Navbar theme={theme} toggleTheme={toggleTheme} />
        <motion.div
          className="page-container"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
        >
          <Routes>
            <Route path="/input" element={<InputForm />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/risk" element={<RiskAnalytics />} />
            <Route path="/goals" element={<Goals />} />
          </Routes>
        </motion.div>
      </div>
    </div>
  );
}

export default App;
