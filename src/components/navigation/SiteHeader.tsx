import React, {useState, useEffect} from 'react';
import {NavLink, Link, useLocation} from 'react-router-dom';
import {ArrowLeft, Globe, Menu, X} from 'lucide-react';
import {TlabBrandMark} from '../layout/BrandAssets';
import {useLanguage} from '../../context/LanguageContext';

export const SiteHeader: React.FC = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const {lang, setLang, t} = useLanguage();

  const navItems = [
    {label: t('Home', 'Ana Sayfa'), to: '/'},
    {label: t('Research', 'Araştırma'), to: '/research'},
    {label: t('Publications', 'Yayınlar'), to: '/publications'},
    {label: t('People', 'Ekip'), to: '/people'},
    {label: t('Projects', 'Projeler'), to: '/projects'},
    {label: t('News', 'Haberler'), to: '/news'},
    {label: t('Contact', 'İletişim'), to: '/contact'},
  ];

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 18);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, {passive: true});
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const renderLanguageToggle = () => (
    <div
      id="lang-toggle"
      role="group"
      aria-label={t('Language selection', 'Dil seçimi')}
      className="inline-flex items-center rounded-md border border-[#DDE4EF] bg-white/85 p-0.5 text-[11px] font-mono shrink-0"
    >
      <Globe className="h-3.5 w-3.5 text-[#5B35D5] mx-1.5" aria-hidden="true" />
      <button
        type="button"
        onClick={() => setLang('en')}
        aria-pressed={lang === 'en'}
        className={`px-2 py-1 rounded transition-colors ${
          lang === 'en'
            ? 'bg-gradient-to-r from-[#080F3D] via-[#4A2EB6] to-[#6D4AE8] text-white font-semibold'
            : 'text-[#52607A] hover:text-[#080F3D]'
        }`}
      >
        EN
      </button>
      <button
        type="button"
        onClick={() => setLang('tr')}
        aria-pressed={lang === 'tr'}
        className={`px-2 py-1 rounded transition-colors ${
          lang === 'tr'
            ? 'bg-gradient-to-r from-[#080F3D] via-[#4A2EB6] to-[#6D4AE8] text-white font-semibold'
            : 'text-[#52607A] hover:text-[#080F3D]'
        }`}
      >
        TR
      </button>
    </div>
  );

  return (
    <header
      className={`sticky top-0 z-40 transition-all duration-300 ${
        scrolled
          ? 'bg-white/85 backdrop-blur-xl border-b border-[#6D4AE8]/15 shadow-[0_14px_38px_-18px_rgba(20,16,60,0.22)]'
          : 'bg-white/70 backdrop-blur-md border-b border-[#E3E6F0]/80'
      }`}
    >
      <div className="h-[2px] w-full hairline-spectrum" aria-hidden="true" />
      <div className="max-w-[1360px] mx-auto h-16 px-4 sm:px-8 lg:px-12 flex items-center justify-between gap-6">
        <div className="flex items-center gap-3 shrink-0">
          {location.pathname !== '/' && (
            <Link
              to="/"
              aria-label={t('Back to Home', 'Ana Sayfaya Dön')}
              title={t('Back to Home', 'Ana Sayfaya Dön')}
              className="inline-flex items-center justify-center h-9 w-9 rounded-md border border-[#DDE4EF] text-[#080F3D] hover:border-[#0889A6] hover:text-[#0889A6] transition-colors shrink-0"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            </Link>
          )}
          <Link
            to="/"
            className="focus-visible:outline-2 focus-visible:outline-[#0889A6] rounded-sm shrink-0"
            aria-label={t('Tozburun Lab Home', 'Tozburun Lab Ana Sayfa')}
          >
            <TlabBrandMark variant="header" />
          </Link>
        </div>

        <div className="hidden lg:flex items-center gap-6">
          <nav className="flex items-center gap-7" aria-label={t('Primary Navigation', 'Ana Menü')}>
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={({isActive}) =>
                  `relative py-2 text-[13.5px] font-medium tracking-wide whitespace-nowrap shrink-0 transition-colors duration-150 ${
                    isActive
                      ? 'text-[#080F3D]'
                      : 'text-[#52607A] hover:text-[#080F3D]'
                  }`
                }
              >
                {({isActive}) => (
                  <>
                    <span>{item.label}</span>
                    <span
                      aria-hidden="true"
                      className={`absolute left-0 right-0 bottom-0 h-[2px] bg-gradient-to-r from-[#5B35D5] via-[#A294F5] to-[#F97316] transition-transform duration-200 origin-left ${
                        isActive ? 'scale-x-100' : 'scale-x-0'
                      }`}
                    />
                  </>
                )}
              </NavLink>
            ))}
          </nav>

          {renderLanguageToggle()}
        </div>

        <div className="lg:hidden flex items-center gap-2.5">
          {renderLanguageToggle()}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex items-center justify-center h-11 w-11 rounded-md border border-[#DDE4EF] text-[#080F3D] hover:bg-[#F6F8FC] transition-colors"
            aria-expanded={mobileOpen}
            aria-controls="mobile-primary-navigation"
            aria-label={
              mobileOpen
                ? t('Close navigation menu', 'Gezinme menüsünü kapat')
                : t('Open navigation menu', 'Gezinme menüsünü aç')
            }
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <nav
          id="mobile-primary-navigation"
          aria-label={t('Mobile Primary Navigation', 'Mobil Ana Menü')}
          className="lg:hidden bg-white/95 backdrop-blur-xl border-b border-[#E3E6F0] shadow-md"
        >
          <div className="max-w-[1360px] mx-auto px-4 py-3 flex flex-col divide-y divide-[#E3E6F0]/70">
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={({isActive}) =>
                  `min-h-[44px] flex items-center justify-between px-2 py-2.5 text-sm font-medium transition-colors ${
                    isActive ? 'text-[#080F3D] font-semibold' : 'text-[#4B556B] hover:text-[#080F3D]'
                  }`
                }
              >
                {({isActive}) => (
                  <>
                    <span>{item.label}</span>
                    {isActive && (
                      <span className="font-mono text-xs text-[#5B35D5]">{t('Active', 'Etkin')}</span>
                    )}
                  </>
                )}
              </NavLink>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
};
