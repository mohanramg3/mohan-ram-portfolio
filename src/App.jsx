import { useEffect } from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import Home from './pages/Home';
import ProjectDetails from './pages/ProjectDetails';
import NotFound from './pages/NotFound';
import Footer from './components/Footer';
import LoadingScreen from './components/LoadingScreen';
import { projects } from './data/projects';
import { siteUrl } from './data/navigation';
import { scrollToTop } from './utils/scroll';

function ScrollAndMeta() {
  const { pathname } = useLocation();

  useEffect(() => {
    if (pathname !== '/') scrollToTop();
    if (pathname === '/') {
      document.title = 'Mohan Ram G. — Software Developer';
    } else if (pathname.startsWith('/projects/')) {
      const p = projects.find((x) => x.id === pathname.split('/projects/')[1]);
      document.title = p ? `${p.title} — Mohan Ram G.` : 'Project — Mohan Ram G.';
    }
    // keep canonical in sync for project pages
    const canonical = document.querySelector('link[rel="canonical"]');
    if (canonical) canonical.href = `${siteUrl}${pathname === '/' ? '' : pathname}`;
  }, [pathname]);

  return null;
}

function ProjectDetailsWrapper() {
  return (
    <>
      <ProjectDetails />
      <Footer />
    </>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <ScrollAndMeta />
      <LoadingScreen />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/projects" element={<NotFound />} />
        <Route path="/projects/:id" element={<ProjectDetailsWrapper />} />
        <Route path="/404" element={<NotFound />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  );
}
