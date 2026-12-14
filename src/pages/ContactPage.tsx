import React, {useState} from 'react';
import {ArrowDown, Check, Copy, ExternalLink, FileText, Mail, MapPin, Phone} from 'lucide-react';
import {CordisEuIcon, IbgIcon, InstagramIcon, LinkedInIcon, OrcidIcon, YouTubeIcon} from '../components/layout/SocialIcons';
import {ScrollReveal} from '../components/ui/PhotonicEffects';
import {siteSettings} from '../data/siteSettings';
import {useLanguage} from '../context/LanguageContext';

export const ContactPage: React.FC = () => {
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedAppEmail, setCopiedAppEmail] = useState(false);
  const {t} = useLanguage();
  const localizedAddressLines = t(
    siteSettings.addressLinesEnglish.join('\n'),
    siteSettings.addressLinesTurkish.join('\n')
  ).split('\n');

  const applicationEmail = siteSettings.emailApplication || 'tozburunlab@gmail.com';
  const applicationSubject = t(
    '[Application · Open Call] Track – Full Name',
    '[Başvuru · Açık Çağrı] Alan – Ad Soyad'
  );
  const applicationMailto = `mailto:${applicationEmail}?subject=${encodeURIComponent(applicationSubject)}`;

  const handleCopyAddress = async () => {
    try {
      await navigator.clipboard.writeText(siteSettings.emailPrimary);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      // Clipboard unavailable
    }
  };

  const handleCopyAppEmail = async () => {
    try {
      await navigator.clipboard.writeText(applicationEmail);
      setCopiedAppEmail(true);
      setTimeout(() => setCopiedAppEmail(false), 2000);
    } catch {
      // Clipboard unavailable
    }
  };

  return (
    <div className="max-w-[1360px] mx-auto px-4 sm:px-8 lg:px-12 py-12 lg:py-16 space-y-14">
      <header className="space-y-4 pb-2">
        <p className="font-mono text-xs uppercase tracking-[0.14em] text-[#5B35D5]">
          {t('Academic Inquiries & Laboratory Location', 'Akademik İletişim ve Laboratuvar Konumu')}
        </p>
        <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-gradient-brand pb-1">
          {t('Contact', 'İletişim')}
        </h1>
        <p className="text-base sm:text-lg text-[#4B556B] leading-relaxed max-w-3xl">
          {t(
            'Prospective graduate students, postdoctoral researchers, and international academic collaborators are welcome to reach out to Tozburun Lab at İzmir Biomedicine and Genome Center (İBG).',
            'Aday lisansüstü öğrenciler, doktora sonrası araştırmacılar ve uluslararası akademik iş birliği ortakları İzmir Biyotıp ve Genom Merkezi (İBG) bünyesindeki Tozburun Lab ile iletişime geçebilirler.'
          )}
        </p>
        <div className="divider-spectrum" aria-hidden="true" />
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Verified Laboratory Contact Details */}
        <ScrollReveal className="lg:col-span-7">
          <div className="surface-featured-light rounded-2xl p-6 sm:p-8 space-y-6">
            <h2 className="font-display text-xl font-bold text-[#080F3D]">
              {t('Laboratory Address & Institutional Affiliation', 'Laboratuvar Adresi ve Kurumsal Bağlılık')}
            </h2>

            <div className="space-y-4 text-sm">
              <div className="flex items-start gap-3">
                <MapPin className="h-4 w-4 text-[#5B35D5] shrink-0 mt-1" aria-hidden="true" />
                <div className="space-y-0.5 text-[#16234F]">
                  {localizedAddressLines.map((line) => (
                    <p key={line}>{line}</p>
                  ))}
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Mail className="h-4 w-4 text-[#C2410C] shrink-0 mt-1" aria-hidden="true" />
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <a
                      href={`mailto:${siteSettings.emailPrimary}`}
                      className="font-mono text-xs text-[#080F3D] hover:text-[#5B35D5] transition-colors"
                    >
                      {siteSettings.emailPrimary}
                    </a>
                    <button
                      type="button"
                      onClick={handleCopyAddress}
                      className="text-xs text-[#4B556B] hover:text-[#080F3D] inline-flex items-center gap-1 transition-colors"
                      aria-label={t('Copy primary email address', 'Birincil e-posta adresini kopyala')}
                    >
                      {copiedEmail ? (
                        <Check className="h-3.5 w-3.5 text-[#5B35D5]" />
                      ) : (
                        <Copy className="h-3.5 w-3.5" />
                      )}
                    </button>
                  </div>
                  <p>
                    <a
                      href={`mailto:${siteSettings.emailSecondary}`}
                      className="font-mono text-xs text-[#4B556B] hover:text-[#5B35D5] transition-colors"
                    >
                      {siteSettings.emailSecondary}
                    </a>
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <Phone className="h-4 w-4 text-[#5B35D5] shrink-0" aria-hidden="true" />
                <span className="font-mono text-xs text-[#16234F] tabular-nums">
                  {siteSettings.phone} ({t('İBG Main Switchboard', 'İBG Ana Santral')})
                </span>
              </div>
            </div>

            <div className="pt-5 border-t border-[#E3E6F0] space-y-3 text-xs font-mono">
              <p className="text-[#4B556B] uppercase tracking-wider">
                {t('Verified Academic & Social Channels', 'Doğrulanmış Akademik ve Sosyal Kanallar')}
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                <a
                  href={siteSettings.orcidUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-[#5B35D5] hover:text-[#080F3D] transition-colors"
                >
                  <OrcidIcon className="h-4 w-4 shrink-0" />
                  <span>ORCID: 0000-0002-4397-4011</span>
                  <ExternalLink className="h-3 w-3 opacity-60" aria-hidden="true" />
                </a>
                <a
                  href={siteSettings.cordisClariSurgeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-[#5B35D5] hover:text-[#080F3D] transition-colors"
                >
                  <CordisEuIcon className="h-4 w-4 shrink-0" />
                  <span>{t('CORDIS ERC Project 101171563', 'CORDIS ERC Projesi 101171563')}</span>
                  <ExternalLink className="h-3 w-3 opacity-60" aria-hidden="true" />
                </a>
                <a
                  href={siteSettings.linkedinClariSurgeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-[#5B35D5] hover:text-[#080F3D] transition-colors"
                >
                  <LinkedInIcon className="h-4 w-4 shrink-0" />
                  <span>CLARISURGE LinkedIn</span>
                  <ExternalLink className="h-3 w-3 opacity-60" aria-hidden="true" />
                </a>
                <a
                  href={siteSettings.instagramClariSurgeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-[#5B35D5] hover:text-[#080F3D] transition-colors"
                >
                  <InstagramIcon className="h-4 w-4 shrink-0" />
                  <span>CLARISURGE Instagram (@clarisurge)</span>
                  <ExternalLink className="h-3 w-3 opacity-60" aria-hidden="true" />
                </a>
                <a
                  href="https://www.youtube.com/results?search_query=Tozburun+Lab"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-[#5B35D5] hover:text-[#080F3D] transition-colors"
                >
                  <YouTubeIcon className="h-4 w-4 shrink-0" />
                  <span>{t('Tozburun Lab on YouTube', 'YouTube’da Tozburun Lab')}</span>
                  <ExternalLink className="h-3 w-3 opacity-60" aria-hidden="true" />
                </a>
                <a
                  href={siteSettings.ibgProfileUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-[#C2410C] hover:text-[#080F3D] transition-colors"
                >
                  <IbgIcon className="h-4 w-4 shrink-0" />
                  <span>{t('İBG Institutional Profile', 'İBG Kurumsal Profili')}</span>
                  <ExternalLink className="h-3 w-3 opacity-60" aria-hidden="true" />
                </a>
                <a
                  href={siteSettings.googleScholarUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-[#5B35D5] hover:text-[#080F3D] transition-colors"
                >
                  <ExternalLink className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>{t('Google Scholar Profile', 'Google Akademik Profili')}</span>
                </a>
              </div>
            </div>
          </div>
        </ScrollReveal>

        {/* Direct Collaboration & Quick Jump to Open Calls */}
        <ScrollReveal delay={75} className="lg:col-span-5 space-y-6">
          <div className="surface-glass rounded-2xl p-6 space-y-3">
            <h2 className="font-display text-lg font-bold text-[#080F3D]">
              {t('Direct Academic & Clinical Correspondence', 'Doğrudan Akademik ve Klinik İletişim')}
            </h2>
            <p className="text-sm text-[#4B556B] leading-relaxed">
              {t(
                'For research collaborations, clinical translation partnerships, or invited seminars, please contact Prof. Dr. Serhat Tozburun directly via institutional email.',
                'Araştırma iş birlikleri, klinik aktarım ortaklıkları veya davetli seminerler için Prof. Dr. Serhat Tozburun ile doğrudan kurumsal e-posta adresi üzerinden iletişime geçebilirsiniz.'
              )}
            </p>
            <div className="pt-1">
              <a
                href={`mailto:${siteSettings.emailPrimary}`}
                className="btn-primary-luxury inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium rounded-lg"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
                <span>{t(`Email ${siteSettings.emailPrimary}`, `E-posta: ${siteSettings.emailPrimary}`)}</span>
              </a>
            </div>
          </div>

          <div className="surface-glass rounded-2xl p-6 space-y-3">
            <h2 className="font-display text-lg font-bold text-[#080F3D]">
              {t('Open Calls & Student Applications', 'Açık Çağrılar ve Öğrenci Başvuruları')}
            </h2>
            <p className="text-sm text-[#4B556B] leading-relaxed">
              {t(
                'Prospective M.Sc., Ph.D., postdoctoral, and undergraduate researchers applying to CLARISURGE and Tozburun Lab should submit their core package to the dedicated laboratory application desk below.',
                'CLARISURGE ve Tozburun Lab bünyesine başvuracak yüksek lisans, doktora, doktora sonrası ve lisans araştırmacıları, aşağıda belirtilen belgeleri laboratuvar başvuru e-posta adresine iletmelidir.'
              )}
            </p>
            <div className="pt-1">
              <a
                href="#application-requirements"
                className="btn-secondary-luxury inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium rounded-lg"
              >
                <span>{t('View Application Requirements', 'Başvuru Gerekliliklerini İncele')}</span>
                <ArrowDown className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </ScrollReveal>
      </div>

      {/* Prospective Students & Open Tracks (Moved from People page) */}
      <section
        id="application-requirements"
        aria-labelledby="positions-heading"
        className="space-y-6 pt-4 scroll-mt-24"
      >
        <div className="surface-featured-light rounded-2xl p-6 sm:p-8 lg:p-10 space-y-8">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 pb-6 border-b border-[#DDE4EF]">
            <div className="space-y-2 max-w-2xl">
              <p className="font-mono text-xs uppercase tracking-wider text-[#5B35D5]">
                {t(
                  'Open Calls · Application Email & İBG Institutional Requirements',
                  'Açık Başvurular · Başvuru E-postası ve İBG Kurumsal Gereklilikleri'
                )}
              </p>
              <h2 id="positions-heading" className="font-display text-2xl sm:text-3xl font-bold text-[#080F3D]">
                {t('Prospective Students & Open Tracks', 'Aday Öğrenciler ve Açık Pozisyonlar')}
              </h2>
              <p className="text-sm sm:text-base text-[#4B556B] leading-relaxed">
                {t(
                  `Applications for M.Sc., Ph.D., Postdoctoral, and Undergraduate research tracks under CLARISURGE and Tozburun Lab are reviewed on a rolling basis. Submit your application package directly to ${applicationEmail}.`,
                  `CLARISURGE ve Tozburun Lab kapsamındaki yüksek lisans, doktora, doktora sonrası ve lisans araştırma alanlarına yönelik başvurular sürekli olarak değerlendirilmektedir. Başvuru dosyanızı doğrudan ${applicationEmail} adresine iletebilirsiniz.`
                )}
              </p>
              <p className="font-mono text-xs text-[#080F3D] pt-1">
                {t(
                  'Open Research Tracks: Optical Engineering & Endoscopic Probe Design · Irreversible Electroporation & Biomedical Devices · Digital Holography & Deep Learning Image Reconstruction',
                  'Açık Araştırma Alanları: Optik Mühendisliği ve Endoskopik Prob Tasarımı · Geri Dönüşümsüz Elektroporasyon ve Biyomedikal Cihazlar · Dijital Holografi ve Derin Öğrenme Tabanlı Görüntü Rekonstrüksiyonu'
                )}
              </p>
            </div>

            <div className="flex flex-col sm:items-end gap-3 shrink-0">
              <div className="surface-editorial rounded-xl px-4 py-3 space-y-1.5 border border-[#DDE4EF]">
                <p className="font-mono text-[11px] uppercase tracking-wider text-[#52607A]">
                  {t('Application Submission Email', 'Başvuru E-posta Adresi')}
                </p>
                <div className="flex items-center gap-2">
                  <a
                    href={applicationMailto}
                    className="font-mono text-sm font-semibold text-[#5B35D5] hover:text-[#080F3D]"
                  >
                    {applicationEmail}
                  </a>
                  <button
                    type="button"
                    onClick={handleCopyAppEmail}
                    className="text-xs text-[#4B556B] hover:text-[#080F3D] inline-flex items-center gap-1 transition-colors"
                    aria-label={t('Copy application email address', 'Başvuru e-posta adresini kopyala')}
                  >
                    {copiedAppEmail ? (
                      <Check className="h-3.5 w-3.5 text-[#5B35D5]" />
                    ) : (
                      <Copy className="h-3.5 w-3.5" />
                    )}
                  </button>
                </div>
                <p className="text-[11px] text-[#52607A]">
                  {t('Recommended subject:', 'Önerilen konu:')} {applicationSubject}
                </p>
              </div>
              <a
                href={applicationMailto}
                className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg bg-gradient-to-r from-[#5B35D5] to-[#EA580C] text-white text-sm font-semibold shadow-sm hover:opacity-95 transition-opacity whitespace-nowrap"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
                <span>{t('Apply Now', 'Şimdi Başvur')}</span>
              </a>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="surface-editorial rounded-xl p-6 space-y-4">
              <div className="flex items-center gap-2 text-[#080F3D]">
                <FileText className="h-4 w-4 text-[#5B35D5] shrink-0" aria-hidden="true" />
                <h3 className="font-display text-lg font-bold">
                  {t('Required Application Documents (Core Package)', 'Gerekli Başvuru Belgeleri (Temel Paket)')}
                </h3>
              </div>
              <ul className="space-y-2.5 text-sm text-[#16234F]">
                <li className="flex items-start gap-2.5">
                  <span className="font-mono text-[#5B35D5]">01</span>
                  <span>
                    <strong>{t('Curriculum Vitae (CV):', 'Özgeçmiş (CV):')}</strong>{' '}
                    {t(
                      'Academic education, research experience, publications, and technical/laboratory skills (PDF).',
                      'Akademik eğitim, araştırma deneyimi, yayınlar ve teknik/laboratuvar yetkinliklerini içeren PDF dosyası.'
                    )}
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="font-mono text-[#5B35D5]">02</span>
                  <span>
                    <strong>{t('Motivation Letter / Statement of Purpose:', 'Niyet Mektubu / Araştırma Amacı:')}</strong>{' '}
                    {t(
                      '1-page statement outlining preferred research track (Optical Engineering, IRE/Medical Devices, or Computational Holography/AI) and relevant background.',
                      'Tercih edilen araştırma alanını (Optik Mühendisliği, IRE/Tıbbi Cihazlar veya Hesaplamalı Holografi/Yapay Zekâ) ve ilgili deneyimleri özetleyen 1 sayfalık mektup.'
                    )}
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="font-mono text-[#5B35D5]">03</span>
                  <span>
                    <strong>{t('Official Academic Transcript(s):', 'Resmî Akademik Transkript(ler):')}</strong>{' '}
                    {t(
                      'Undergraduate and (if applicable) graduate transcripts showing GPA and completed coursework.',
                      'Not ortalamasını (GPA) ve tamamlanan dersleri gösteren lisans ve (varsa) lisansüstü transkriptler.'
                    )}
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="font-mono text-[#5B35D5]">04</span>
                  <span>
                    <strong>{t('Academic References:', 'Akademik Referanslar:')}</strong>{' '}
                    {t(
                      'Contact details for 2 academic or research referees (minimum 1 for undergraduate intern candidates).',
                      'En az 2 akademik veya araştırma referansının iletişim bilgileri (lisans stajyer adayları için en az 1 referans).'
                    )}
                  </span>
                </li>
              </ul>
            </div>

            <div className="surface-editorial rounded-xl p-6 space-y-4">
              <div className="flex items-center gap-2 text-[#080F3D]">
                <FileText className="h-4 w-4 text-[#C2410C] shrink-0" aria-hidden="true" />
                <h3 className="font-display text-lg font-bold">
                  {t('Track-Specific & İBG Institutional Requirements', 'Alanlara Özel ve İBG Kurumsal Gereklilikleri')}
                </h3>
              </div>
              <ul className="space-y-2.5 text-sm text-[#16234F]">
                <li className="flex items-start gap-2.5">
                  <span className="font-mono text-[#C2410C]">—</span>
                  <span>
                    <strong>{t('M.Sc. & Ph.D. Applicants:', 'Yüksek Lisans ve Doktora Adayları:')}</strong>{' '}
                    {t(
                      'Admission to an accredited graduate program (İBG International Ph.D. Program or Dokuz Eylül University Graduate School) along with valid national/international exam scores (ALES / GRE) and English proficiency (YÖKDİL / YDS / TOEFL) as required by institutional regulations.',
                      'Kurumsal yönetmelikler doğrultusunda geçerli ALES/GRE ve İngilizce dil yeterliliği (YÖKDİL/YDS/TOEFL) puanlarıyla birlikte akredite bir lisansüstü programa (İBG Uluslararası Doktora Programı veya Dokuz Eylül Üniversitesi Enstitüleri) kabul koşullarının sağlanması.'
                    )}
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="font-mono text-[#C2410C]">—</span>
                  <span>
                    <strong>{t('Postdoctoral Researchers:', 'Doktora Sonrası Araştırmacılar:')}</strong>{' '}
                    {t(
                      'Ph.D. degree certificate, peer-reviewed publication record, and verified ORCID profile identifier (ERC CLARISURGE or TÜBİTAK fellow onboarding).',
                      'Doktora diploması, hakemli yayın listesi ve doğrulanmış ORCID profil numarası (ERC CLARISURGE veya TÜBİTAK bursiyer süreçleri kapsamında).'
                    )}
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="font-mono text-[#C2410C]">—</span>
                  <span>
                    <strong>{t('Undergraduate Researchers & Interns:', 'Lisans Araştırmacıları ve Stajyerler:')}</strong>{' '}
                    {t(
                      'Active undergraduate enrollment certificate in Biomedical, Electrical/Electronics, Optical, Mechanical, Computer Engineering, Physics, or Mathematics.',
                      'Biyomedikal, Elektrik-Elektronik, Optik, Makine, Bilgisayar Mühendisliği, Fizik veya Matematik bölümlerinde aktif lisans öğrenciliği belgesi.'
                    )}
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="font-mono text-[#C2410C]">—</span>
                  <span>
                    <strong>{t('İBG Onboarding Compliance:', 'İBG Oryantasyon ve Güvenlik Uyumu:')}</strong>{' '}
                    {t(
                      'Accepted candidates complete İBG laboratory biosafety, laser safety training, and institutional Human Resources / Research Support Unit registration.',
                      'Kabul edilen adaylar İBG laboratuvar biyogüvenlik, lazer güvenliği eğitimlerini ve kurumsal İnsan Kaynakları / Araştırma Destek Birimi kayıtlarını tamamlar.'
                    )}
                  </span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Clickable laboratory location map */}
      <section aria-labelledby="lab-location-map" className="hidden">
        <div className="space-y-1">
          <p className="font-mono text-xs uppercase tracking-wider text-[#5B35D5]">
            {t('Find the laboratory', 'Laboratuvarı bulun')}
          </p>
          <h2 id="lab-location-map" className="font-display text-2xl sm:text-3xl font-bold text-[#080F3D]">
            {t('Laboratory Location', 'Laboratuvar Konumu')}
          </h2>
        </div>

        <a
          href={siteSettings.mapUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={t('Open the laboratory location in Google Maps', 'Laboratuvar konumunu Google Maps\'te aç')}
          className="group block overflow-hidden rounded-2xl border border-[#DDE4EF] bg-[#202632] shadow-[0_20px_50px_-28px_rgba(8,15,61,0.55)] transition-transform duration-300 hover:-translate-y-1"
        >
          <div className="relative h-72 sm:h-96 overflow-hidden bg-[#202632]">
            <svg aria-hidden="true" viewBox="0 0 1200 520" preserveAspectRatio="none" className="absolute inset-0 h-full w-full opacity-90">
              <rect width="1200" height="520" fill="#202632" />
              <path d="M-30 160 C180 115 260 210 450 146 S760 88 1235 170" stroke="#40516D" strokeWidth="48" fill="none" />
              <path d="M-30 160 C180 115 260 210 450 146 S760 88 1235 170" stroke="#273A58" strokeWidth="32" fill="none" />
              <path d="M120 540 C250 420 250 330 330 260 S470 140 560 -30" stroke="#40516D" strokeWidth="42" fill="none" />
              <path d="M120 540 C250 420 250 330 330 260 S470 140 560 -30" stroke="#273A58" strokeWidth="27" fill="none" />
              <path d="M760 560 C700 430 790 360 780 280 S880 140 920 -40" stroke="#40516D" strokeWidth="32" fill="none" />
              <path d="M760 560 C700 430 790 360 780 280 S880 140 920 -40" stroke="#273A58" strokeWidth="20" fill="none" />
              <path d="M0 410 H1180 M460 0 V520 M950 0 V520" stroke="#33445F" strokeWidth="5" strokeDasharray="18 12" fill="none" />
              <path d="M570 185 h230 v125 h-230z M830 250 h190 v110 h-190z M300 300 h180 v90 h-180z" fill="#2D3B5D" stroke="#526786" strokeWidth="3" />
              <path d="M610 205 h80 M720 205 h55 M860 275 h120 M335 330 h100" stroke="#7285A6" strokeWidth="4" opacity=".8" />
            </svg>
            <div className="absolute left-[48%] top-[39%] flex h-11 w-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-[#F45B45] text-lg font-semibold text-white shadow-[0_6px_16px_rgba(0,0,0,0.35)] ring-4 ring-white/20">A</div>
            <div className="absolute left-[42%] top-[61%] flex h-9 w-9 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-[#F45B45] text-sm font-semibold text-white shadow-[0_6px_16px_rgba(0,0,0,0.3)] ring-4 ring-white/20">B</div>
            <div className="absolute left-6 top-5 rounded-md bg-[#171C27]/85 px-3 py-2 text-sm font-medium text-white backdrop-blur-sm">
              İnciraltı, 35330 Balçova/İzmir
            </div>
            <div className="absolute right-5 top-5 rounded-full bg-white/90 px-3 py-2 text-xs font-semibold text-[#080F3D] shadow-sm transition-colors group-hover:bg-[#A294F5]">
              {t('Open in Google Maps', 'Google Maps\'te aç')} ↗
            </div>
            <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-[#111827]/90 to-transparent px-6 pb-5 pt-14 text-sm text-white/90">
              {t('İzmir Biomedicine and Genome Center · İBG', 'İzmir Biyotıp ve Genom Merkezi · İBG')}
            </div>
          </div>
          <div className="flex flex-col gap-3 bg-white/95 p-5 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h3 className="font-display text-lg font-bold text-[#080F3D]">
                {t('İzmir Biomedicine and Genome Center', 'İzmir Biyotıp ve Genom Merkezi')}
              </h3>
              <p className="mt-1 text-sm text-[#52607A]">{localizedAddressLines.slice(1).join(' · ')}</p>
            </div>
            <span className="inline-flex shrink-0 items-center gap-2 text-sm font-semibold text-[#5B35D5]">
              <MapPin className="h-4 w-4" aria-hidden="true" />
              {t('Get directions', 'Yol tarifi al')}
            </span>
          </div>
        </a>
      </section>
    </div>
  );
};
