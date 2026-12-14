import React, {useEffect} from 'react';
import {useLocation} from 'react-router-dom';
import {SiteHeader} from '../navigation/SiteHeader';
import {SiteFooter} from './SiteFooter';
import {PhotonicAuroraBackdrop} from '../ui/PhotonicEffects';

interface SiteLayoutProps {
  children: React.ReactNode;
}

export const SiteLayout: React.FC<SiteLayoutProps> = ({children}) => {
  const {pathname} = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return (
    <div className="relative min-h-screen flex flex-col site-canvas-bg text-[#080F3D] overflow-x-clip">
      <PhotonicAuroraBackdrop />
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:bg-white focus:text-[#080F3D] focus:px-4 focus:py-2 focus:border focus:border-[#6D4AE8] focus:rounded"
      >
        Skip to main content
      </a>
      <SiteHeader />
      <main id="main-content" className="relative z-10 flex-1">
        {children}
      </main>
      <SiteFooter />
    </div>
  );
};
