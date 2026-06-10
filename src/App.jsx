import { useEffect } from 'react';
import { Route, Routes, useLocation } from 'react-router-dom';
import Header from './components/Header.jsx';
import Footer from './components/Footer.jsx';
import Home from './pages/Home.jsx';
import Profile from './pages/Profile.jsx';
import Works from './pages/Works.jsx';
import ProjectDetail from './pages/ProjectDetail.jsx';
import Etc from './pages/Etc.jsx';
import Contact from './pages/Contact.jsx';
import NotFound from './pages/NotFound.jsx';

export default function App() {
  const location = useLocation();

  useEffect(() => {
    window.scrollTo({
      top: 0,
      left: 0,
      behavior: 'auto',
    });
  }, [location.pathname]);

  const preventContextMenu = (event) => {
    event.preventDefault();
  };

  return (
    <div className="app" onContextMenu={preventContextMenu}>
      <Header />

      <main className="main">
      <div
          className={`page-transition ${location.pathname === '/etc' ? 'fade-only' : ''}`}
          key={location.pathname}
        >
          <Routes location={location}>
            <Route path="/" element={<Home />} />
            <Route path="/profile" element={<Profile />} />
            <Route path="/works" element={<Works />} />
            <Route path="/works/:projectId" element={<ProjectDetail />} />
            <Route path="/etc" element={<Etc />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </div>
      </main>

      <Footer />
    </div>
  );
}