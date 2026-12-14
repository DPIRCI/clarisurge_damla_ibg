import React from 'react';
import {Link} from 'react-router-dom';
import {ExternalLink, Mail} from 'lucide-react';
import {TlabBrandMark} from './BrandAssets';
import {CordisEuIcon, IbgIcon, InstagramIcon, LinkedInIcon, OrcidIcon, YouTubeIcon} from './SocialIcons';
import {siteSettings} from '../../data/siteSettings';
import {useLanguage} from '../../context/LanguageContext';

export const SiteFooter: React.FC = () => {
  const {t} = useLanguage();

  return (
    <footer className="relative z-10 bg-gradient-to-b from-white/95 via-[#FAF9FE] to-[#F4F2FB] backdrop-blur-md border-t border-[#E3E6F0] mt-20">
      <div className="h-[1.5px] w-full hairline-spectrum opacity-75" aria-hidden="true" />
      <div className="max-w-[1360px] mx-auto px-4 sm:px-8 lg:px-12 py-12 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10">
          <div className="md:col-span-5 space-y-4">
            <TlabBrandMark variant="footer" />
            <p className="text-sm text-[#52607A] leading-relaxed max-w-md">
              {t(
                `Biophotonics and Optical Imaging Research Group led by ${siteSettings.piName} at ${siteSettings.institution} and ${siteSettings.secondaryInstitution}.`,
                `${siteSettings.institution} ve ${siteSettings.secondaryInstitution} bünyesinde ${siteSettings.piName} tarafından yönetilen Biyofotonik ve Optik Görüntüleme Araştırma Grubu.`
              )}
            </p>
            <div className="text-xs font-mono text-[#52607A] space-y-1">
              {t(
                siteSettings.addressLinesEnglish.join('\n'),
                siteSettings.addressLinesTurkish.join('\n')
              )
                .split('\n')
                .map((line) => (
                  <p key={line}>{line}</p>
                ))}
            </div>
            <a
              href={siteSettings.mapUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={t('Open the laboratory location in Google Maps', 'Laboratuvar konumunu Google Maps\'te aç')}
              className="group block max-w-[360px] overflow-hidden rounded-xl border border-[#DDE4EF] bg-white shadow-[0_14px_32px_-22px_rgba(8,15,61,0.55)] transition-transform duration-300 hover:-translate-y-0.5"
            >
              <div className="relative h-32 overflow-hidden">
                <iframe
                  title={t('Laboratory location on Google Maps', 'Google Maps üzerinde laboratuvar konumu')}
                  src={siteSettings.mapEmbedUrl}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="pointer-events-none h-full w-full border-0"
                />
              </div>
            </a>
            <div className="pt-2 flex flex-wrap items-center gap-2.5">
              <a
                href={siteSettings.instagramClariSurgeUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="CLARISURGE Instagram (@clarisurge)"
                title="Instagram (@clarisurge)"
                className="h-9 w-9 inline-flex items-center justify-center rounded-md bg-white/90 border border-[#E3E6F0] text-[#16234F] hover:border-[#6D4AE8]/50 hover:text-[#5B35D5] hover:shadow-[0_8px_18px_-8px_rgba(124,58,237,0.35)] transition-all"
              >
                <InstagramIcon className="h-4 w-4" />
              </a>
              <a
                href={siteSettings.linkedinClariSurgeUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="CLARISURGE ERC LinkedIn"
                title="LinkedIn (CLARISURGE ERC Project)"
                className="h-9 w-9 inline-flex items-center justify-center rounded-md bg-white/90 border border-[#E3E6F0] text-[#16234F] hover:border-[#6D4AE8]/50 hover:text-[#5B35D5] hover:shadow-[0_8px_18px_-8px_rgba(124,58,237,0.35)] transition-all"
              >
                <LinkedInIcon className="h-4 w-4" />
              </a>
              <a
                href="https://www.youtube.com/results?search_query=Tozburun+Lab"
                target="_blank"
                rel="noopener noreferrer"
                aria-label={t('Tozburun Lab on YouTube', 'YouTube’da Tozburun Lab')}
                title="YouTube (Tozburun Lab)"
                className="h-9 w-9 inline-flex items-center justify-center rounded-md bg-white/90 border border-[#E3E6F0] text-[#16234F] hover:border-[#6D4AE8]/50 hover:text-[#5B35D5] hover:shadow-[0_8px_18px_-8px_rgba(124,58,237,0.35)] transition-all"
              >
                <YouTubeIcon className="h-4 w-4" />
              </a>
              <a
                href={siteSettings.orcidUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${siteSettings.piName} ORCID`}
                title="ORCID (0000-0002-4397-4011)"
                className="h-9 w-9 inline-flex items-center justify-center rounded-md bg-white/90 border border-[#E3E6F0] text-[#16234F] hover:border-[#6D4AE8]/50 hover:text-[#5B35D5] hover:shadow-[0_8px_18px_-8px_rgba(124,58,237,0.35)] transition-all"
              >
                <OrcidIcon className="h-4 w-4" />
              </a>
              <a
                href={siteSettings.cordisClariSurgeUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={t('CORDIS EU Project 101171563', 'CORDIS AB Projesi 101171563')}
                title={t('CORDIS Horizon Europe Record (101171563)', 'CORDIS Ufuk Avrupa Kaydı (101171563)')}
                className="h-9 w-9 inline-flex items-center justify-center rounded-md bg-white/90 border border-[#E3E6F0] text-[#16234F] hover:border-[#6D4AE8]/50 hover:text-[#5B35D5] hover:shadow-[0_8px_18px_-8px_rgba(124,58,237,0.35)] transition-all"
              >
                <CordisEuIcon className="h-4 w-4" />
              </a>
              <a
                href={siteSettings.ibgProfileUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={t('İBG Institutional Profile', 'İBG Kurumsal Profili')}
                title={t('İBG Institutional Profile (Tozburun Lab)', 'İBG Kurumsal Profili (Tozburun Lab)')}
                className="h-9 w-9 inline-flex items-center justify-center rounded-md bg-white/90 border border-[#E3E6F0] text-[#16234F] hover:border-[#6D4AE8]/50 hover:text-[#5B35D5] hover:shadow-[0_8px_18px_-8px_rgba(124,58,237,0.35)] transition-all"
              >
                <IbgIcon className="h-4 w-4" />
              </a>
            </div>
          </div>

          <div className="md:col-span-3 space-y-3">
            <h2 className="text-xs font-mono uppercase tracking-wider text-[#52607A]">
              {t('Laboratory Navigation', 'Laboratuvar Menüsü')}
            </h2>
            <ul className="space-y-2 text-sm">
              <li>
                <Link to="/research" className="text-[#16234F] hover:text-[#0889A6] transition-colors">
                  {t('Research Programs', 'Araştırma Programları')}
                </Link>
              </li>
              <li>
                <Link to="/publications" className="text-[#16234F] hover:text-[#0889A6] transition-colors">
                  {t('Publications', 'Yayınlar')}
                </Link>
              </li>
              <li>
                <Link to="/people" className="text-[#16234F] hover:text-[#0889A6] transition-colors">
                  {t('Research Group & People', 'Araştırma Grubu ve Ekip')}
                </Link>
              </li>
              <li>
                <Link to="/projects/clarisurge" className="text-[#16234F] hover:text-[#0889A6] transition-colors">
                  {t('ERC CLARISURGE Project', 'ERC CLARISURGE Projesi')}
                </Link>
              </li>
              <li>
                <Link to="/news" className="text-[#16234F] hover:text-[#0889A6] transition-colors">
                  {t('News, Events & Videos', 'Haberler, Etkinlikler ve Videolar')}
                </Link>
              </li>
              <li>
                <Link to="/contact" className="text-[#16234F] hover:text-[#0889A6] transition-colors">
                  {t('Contact & Open Tracks', 'İletişim ve Başvurular')}
                </Link>
              </li>
            </ul>
          </div>

          <div className="md:col-span-4 space-y-3">
            <h2 className="text-xs font-mono uppercase tracking-wider text-[#52607A]">
              {t('Academic & Social Channels', 'Akademik ve Sosyal Kanallar')}
            </h2>
            <ul className="space-y-2.5 text-sm">
              <li>
                <a
                  href={`mailto:${siteSettings.emailPrimary}`}
                  className="inline-flex items-center gap-2 font-mono text-xs text-[#16234F] hover:text-[#0889A6] transition-colors"
                >
                  <Mail className="h-3.5 w-3.5 text-[#5B35D5] shrink-0" aria-hidden="true" />
                  <span>{siteSettings.emailPrimary}</span>
                </a>
              </li>
              <li>
                <a
                  href={siteSettings.orcidUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-[#16234F] hover:text-[#5B35D5] transition-colors"
                >
                  <OrcidIcon className="h-4 w-4 text-[#5B35D5] shrink-0" />
                  <span>ORCID (0000-0002-4397-4011)</span>
                  <ExternalLink className="h-3 w-3 opacity-60" aria-hidden="true" />
                </a>
              </li>
              <li>
                <a
                  href={siteSettings.googleScholarUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-[#16234F] hover:text-[#5B35D5] transition-colors"
                >
                  <ExternalLink className="h-4 w-4 text-[#5B35D5] shrink-0" aria-hidden="true" />
                  <span>{t('Google Scholar Profile', 'Google Scholar Profili')}</span>
                </a>
              </li>
              <li>
                <a
                  href={siteSettings.cordisClariSurgeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-[#16234F] hover:text-[#5B35D5] transition-colors"
                >
                  <CordisEuIcon className="h-4 w-4 text-[#5B35D5] shrink-0" />
                  <span>{t('CORDIS EU Project 101171563', 'CORDIS AB Projesi 101171563')}</span>
                  <ExternalLink className="h-3 w-3 opacity-60" aria-hidden="true" />
                </a>
              </li>
              <li>
                <a
                  href={siteSettings.linkedinClariSurgeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-[#16234F] hover:text-[#5B35D5] transition-colors"
                >
                  <LinkedInIcon className="h-4 w-4 text-[#5B35D5] shrink-0" />
                  <span>CLARISURGE ERC LinkedIn</span>
                  <ExternalLink className="h-3 w-3 opacity-60" aria-hidden="true" />
                </a>
              </li>
              <li>
                <a
                  href={siteSettings.instagramClariSurgeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-[#16234F] hover:text-[#5B35D5] transition-colors"
                >
                  <InstagramIcon className="h-4 w-4 text-[#5B35D5] shrink-0" />
                  <span>CLARISURGE Instagram (@clarisurge)</span>
                  <ExternalLink className="h-3 w-3 opacity-60" aria-hidden="true" />
                </a>
              </li>
              <li>
                <a
                  href={siteSettings.ibgProfileUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-[#16234F] hover:text-[#5B35D5] transition-colors"
                >
                  <IbgIcon className="h-4 w-4 text-[#5B35D5] shrink-0" />
                  <span>{t('İBG Institutional Profile', 'İBG Kurumsal Profili')}</span>
                  <ExternalLink className="h-3 w-3 opacity-60" aria-hidden="true" />
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-[#DDE4EF] flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs text-[#52607A]">
          <p>
            © {new Date().getFullYear()} Tozburun Lab (tozburunlab.com).{' '}
            {t('All rights reserved.', 'Tüm hakları saklıdır.')}
          </p>
          <p className="font-mono">
            {t(
              'İzmir Biomedicine and Genome Center (İBG) · Balçova, İzmir',
              'İzmir Biyotıp ve Genom Merkezi (İBG) · Balçova, İzmir'
            )}
          </p>
        </div>
        <p className="mt-3 text-right text-[10px] text-[#A8B1C2]">
          Designed and developed by Damla Pirci.
        </p>
      </div>
    </footer>
  );
};
