import { useCallback, useMemo, useState } from 'react';
import Header from './components/Header';
import Footer from './components/Footer';
import AiCopilotDrawer from './components/AiCopilotDrawer';
import PortfolioPage from './pages/PortfolioPage';
import useActiveSection from './hooks/useActiveSection';
import usePortfolioData from './hooks/usePortfolioData';
import { NAV_LINKS } from './data/portfolioData';

export default function App() {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const { portfolio } = usePortfolioData();

  const sectionIds = useMemo(() => NAV_LINKS.map((link) => link.id), []);
  const activeSection = useActiveSection(sectionIds, 'overview');

  const openDrawer = useCallback(() => setDrawerOpen(true), []);
  const closeDrawer = useCallback(() => setDrawerOpen(false), []);

  return (
    <div className="min-h-screen flex flex-col bg-light-surface text-light-on-surface">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-[60] focus:px-4 focus:py-2 focus:rounded focus:bg-light-primary focus:text-light-on-primary focus:font-label focus:text-label-md"
      >
        Skip to main content
      </a>

      <Header profile={portfolio.profile} activeSection={activeSection} onOpenAi={openDrawer} />

      <PortfolioPage portfolio={portfolio} onOpenAi={openDrawer} />

      <Footer profile={portfolio.profile} />

      <AiCopilotDrawer isOpen={drawerOpen} onOpen={openDrawer} onClose={closeDrawer} />
    </div>
  );
}
