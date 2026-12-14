import React, {createContext, useContext, useEffect, useState} from 'react';
import {
  Announcement,
  InstitutionalGrant,
  LabEvent,
  NewsItem,
  Person,
  Project,
  PublicationType,
  ResearchArea,
  YouTubeVideo,
} from '../types/content';

export type SiteLanguage = 'en' | 'tr';

interface LanguageContextValue {
  lang: SiteLanguage;
  setLang: (lang: SiteLanguage) => void;
  toggleLang: () => void;
  t: (en: string, tr: string) => string;
}

const LanguageContext = createContext<LanguageContextValue | undefined>(undefined);

const STORAGE_KEY = 'tlab_site_language';

export const LanguageProvider: React.FC<{children: React.ReactNode}> = ({children}) => {
  const [lang, setLangState] = useState<SiteLanguage>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved === 'tr' ? 'tr' : 'en';
    } catch {
      return 'en';
    }
  });

  useEffect(() => {
    document.documentElement.lang = lang;
    try {
      localStorage.setItem(STORAGE_KEY, lang);
    } catch {
      // Ignore storage failures
    }
  }, [lang]);

  const setLang = (next: SiteLanguage) => setLangState(next);
  const toggleLang = () => setLangState((prev) => (prev === 'en' ? 'tr' : 'en'));
  const t = (en: string, tr: string) => (lang === 'tr' ? tr : en);

  return (
    <LanguageContext.Provider value={{lang, setLang, toggleLang, t}}>
      {children}
    </LanguageContext.Provider>
  );
};

export function useLanguage(): LanguageContextValue {
  const ctx = useContext(LanguageContext);
  if (!ctx) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return ctx;
}

// ============================================================================
// Bilingual Academic Domain Dictionaries (EN <-> TR)
// ============================================================================

const RESEARCH_AREA_TR: Record<
  string,
  {
    title: string;
    shortTitle: string;
    summary: string;
    technicalOverview: string;
    opticalPrinciples: string[];
  }
> = {
  'oct-swept-source': {
    title: 'Optik Koherens Tomografi (OCT) ve Süpürmeli Kaynak Lazerler',
    shortTitle: 'Optik Koherens Tomografi',
    summary:
      'Kesitsel yüzey altı doku görüntüleme için yüksek hızlı dalga boyu süpürmeli lazer mimarileri, faz-kararlı Doppler görüntüleme ve dairesel interferometrik mesafe ölçümü.',
    technicalOverview:
      'Optik koherens tomografi (OCT) araştırmalarımız, biyolojik dokularda çok megahertz A-tarama hızlarına ve milimetre altı eksenel profillemeye ulaşmak için dispersiyon tabanlı dalga boyu süpürmeli kaynaklar, gerilmiş-darbe kip kilitli lazerler ve RF/spektral hata telafi algoritmaları geliştirmektedir.',
    opticalPrinciples: [
      'Dairesel interferometrik mesafe ölçümü ve karmaşık demodülasyon',
      '19 MHz düzeyinde gerilmiş-darbe kip kilitli lazer faz kararlılığı',
      'Dispersiyon mühendisliği ile tasarlanmış dalga boyu adımlı lazer kaviteleri',
    ],
  },
  'digital-holography': {
    title: 'Dijital Holografik ve Nicel Faz Mikroskopisi',
    shortTitle: 'Dijital Holografi',
    summary:
      'Hücresel görüntüleme ve doku termal sınır değerlendirmesi için etiketsiz geniş alan holografik rekonstrüksiyon ve kesirli Fourier alanı filtreleme.',
    technicalOverview:
      'Dijital sensör dizileri üzerinde optik girişim desenlerini kaydedip hibrit kesirli Fourier dönüşümü (FrFT) filtreleme uygulayarak grup, ikiz-görüntü artefaktlarını izole etmekte ve canlı hücreler ile işlem görmüş doku katmanlarının karmaşık optik dalga cephelerini boyasız olarak yeniden oluşturmaktadır.',
    opticalPrinciples: [
      'Hibrit kesirli Fourier dönüşümü uzaysal-frekans filtreleme',
      'Eksen dışı holografide uzay-bant genişliği çarpımı optimizasyonu',
      'Etiketsiz kırılma indisi ve faz kayması haritalama',
    ],
  },
  'endoscopic-biophotonics': {
    title: 'Endoskopik Biyofotonik ve Termal Olmayan Ablasyon',
    shortTitle: 'Endoskopik Biyofotonik',
    summary:
      'Vakum destekli mukozal ayrıştırma, geri dönüşümsüz elektroporasyon ve eş zamanlı optik rehberliği birleştiren takılabilir endoskopik başlık mimarileri.',
    technicalOverview:
      'Ufuk Avrupa ERC Consolidator Grant CLARISURGE projesi kapsamında yürütülen bu araştırma hattı, yüzeysel gastrointestinal lezyonları negatif basınçla izole eden ve optik izleme eşliğinde kontrollü termal olmayan geri dönüşümsüz elektroporasyon (IRE) uygulayan hassas takılabilir endoskopik başlıklar tasarlamaktadır.',
    opticalPrinciples: [
      'Gör-ve-tedavi et (see-and-treat) optik tanı + tedavi entegrasyonu',
      'Negatif basınçlı mukozal izolasyon geometrisi',
      'Lazer termal sınırlamaya karşı termal olmayan geri dönüşümsüz elektroporasyon',
    ],
  },
  'laser-tissue-nerve': {
    title: 'Lazer-Doku Etkileşimleri ve Optik Sinir Uyarımı',
    shortTitle: 'Optik Sinir Uyarımı',
    summary:
      'Kontrollü optik termal koagülasyon çalışmalarıyla birlikte çevresel ve otonom sinirlerin yüzey altı kızılötesi lazer modülasyonu.',
    technicalOverview:
      'Temassız optik uyarım ve sinir demetlerinin ameliyat içi tanımlanması için dalga boyu seçici yakın kızılötesi lazer ışınımını (1490–1505 nm) ve mukozal yenileme için sınırlı derinlikte termal modellemeyi araştırmaktayız.',
    opticalPrinciples: [
      'Su soğurma spektrumuna uyumlu kızılötesi uyarım (1490–1505 nm)',
      'Mekanik temas olmadan yüzey altı optik sinir uyarımı',
      'Derinliği sınırlandırılmış mukozal lazer termal profilleri',
    ],
  },
  'computational-imaging': {
    title: 'Hesaplamalı ve Yapay Zekâ Destekli Optik Görüntüleme',
    shortTitle: 'Hesaplamalı Görüntüleme',
    summary:
      'Sanal karanlık alan sentezi, konfokal çözünürlük iyileştirme ve gerçek zamanlı doku sınıflandırması için makine öğrenmesi ve üretken çekişmeli ağlar.',
    technicalOverview:
      'Ham fotonik sensör çıktıları ile klinik yorumlanabilirlik arasında köprü kurmak amacıyla laboratuvarımız, standart histopatolojiden karanlık alan kontrastını öngören ve konfokal görüntü kalitesini artıran koşullu üretken çekişmeli ağlar (cGAN) ve fizik temelli rekonstrüksiyon hatları geliştirmektedir.',
    opticalPrinciples: [
      'Görüntüden görüntüye optik kontrast dönüşümü için koşullu GAN',
      'Fizik temelli faz ve benek (speckle) gürültü giderme',
      'Gerçek zamanlı dinamik termal ve endoskopik kare analizi',
    ],
  },
};

export function localizeResearchArea(area: ResearchArea, lang: SiteLanguage): ResearchArea {
  if (lang !== 'tr') return area;
  const tr = RESEARCH_AREA_TR[area.id];
  return tr ? {...area, ...tr} : area;
}

const PROJECT_TR: Record<string, Partial<Project>> = {
  clarisurge: {
    subtitle: 'Termal Olmayan Ablasyon ile Hassas Özofagus Mukozal Yenileme için Takılabilir Endoskopik Başlık Geliştirilmesi',
    fundingLabel: 'ERC Consolidator Grant (ERC-2024-COG)',
    duration: '60 Ay',
    hostInstitution: 'İzmir Biyotıp ve Genom Merkezi (İBG)',
    summary:
      'CLARISURGE, negatif basınçlı doku ayrıştırma, termal olmayan geri dönüşümsüz elektroporasyon ve gerçek zamanlı optik görüntülemeyi bir araya getirerek yemek borusu ve sindirim sistemindeki kanser öncüsü mukozal lezyonları hedefleyen yeni nesil takılabilir bir endoskopik başlık platformu geliştirmektedir.',
    motivation:
      'Barrett özofagusu ve yüzeysel displastik lezyonlar gibi erken evre gastrointestinal mukozal patolojiler, perforasyon ve darlık oluşumunu önlemek için derin kas tabakasını korurken yalnızca anormal epitel katmanlarının hassas biçimde uzaklaştırılmasını gerektirir.',
    objectives: [
      'Yüzeysel mukozal lezyonları alttaki sağlıklı katmanlardan izole etmek için kontrollü negatif basınç kullanan takılabilir bir endoskopik başlık tasarlamak.',
      'Termal koagülasyon hasarı oluşturmadan displastik mukozayı seçici olarak ablate etmek üzere termal olmayan geri dönüşümsüz elektroporasyon (IRE) protokolleri uygulamak.',
      'Tek bir seansta geniş mukozal bölgelerde eş zamanlı gör-ve-tedavi et görüntüleme için gerçek zamanlı optik görüntüleme ve hesaplamalı görüntü analizini entegre etmek.',
    ],
    methodology: [
      'Standart endoskopik çalışma kanallarında tekrarlanabilir mukozal kıvrım yakalaması için modellenmiş negatif basınçlı vakum geometrisi.',
      'Termal olmayan hücre zarı geçirgenleştirmesi için şeffaf optik başlık gövdesine yerleştirilmiş darbeli elektrik alan elektrot dizileri.',
      'Çok kipli optik tanı ve yapay zekâ destekli doku sınırı doğrulaması.',
    ],
  },
  'hybrid-frft-holography': {
    subtitle: 'Etiketsiz Hücresel Görüntüleme için Tek İş Akışında Uzay-Bant Genişliği Filtreleme ve Sayısal Rekonstrüksiyon',
    fundingLabel: 'Tozburun Lab Temel Optik Araştırma Hattı',
    hostInstitution: 'İzmir Biyotıp ve Genom Merkezi (İBG)',
    summary:
      'Tek bir dijital holografi iş akışı içinde spektral filtreleme ve kırınım yayılımını birleştirmek için hibrit kesirli Fourier dönüşümlerinden (FrFT) yararlanan optik-hesaplamalı bir çerçeve.',
    motivation:
      'Geleneksel eksen dışı dijital holografik mikroskopi, uzaysal filtreleme ve sayısal yeniden odaklamayı ayrı adımlara bölerek uzay-bant genişliği kullanımını sınırlayabilmektedir.',
    objectives: [
      'Filtreleme ve Fresnel yayılımını birleşik kesirli Fourier dönüşümleri içinde bir araya getirmek.',
      'Boyasız biyolojik hücreler ve optik fantomlar için nicel faz rekonstrüksiyon doğruluğunu artırmak.',
    ],
    methodology: [
      'Koherent lazer aydınlatmalı eksen dışı Mach-Zehnder interferometrik mikroskopi düzeneği.',
      'Hibrit ayrık kesirli Fourier dönüşümü spektral ayrıştırma ve faz açma.',
    ],
  },
  'circular-ranging-oct': {
    subtitle: 'Çok Megahertz Faz-Kararlı Süpürmeli Kaynak Optik Koherens Tomografi Mimarileri',
    fundingLabel: 'Temel Biyofotonik Enstrümantasyonu',
    hostInstitution: 'Tozburun Lab / Ortak Araştırma',
    summary:
      '19 MHz faz-kararlı Doppler ve genişletilmiş derinlikli optik koherens tomografi sağlayan yüksek hızlı süpürmeli kaynak lazer tasarımları ve dairesel mesafe ölçüm interferometrisi.',
    motivation:
      'Hızlı mikrovasküler dinamikleri ve geniş alan endoskopik doku hacimlerini yakalamak, geleneksel A-tarama veri toplama bant genişliği sınırlarının aşılmasını gerektirir.',
    objectives: [
      'Dispersiyon ayarlı kaviteler aracılığıyla çok megahertz faz-kararlı dalga boyu süpürmeli lazer üretimi sağlamak.',
      'Yüksek sönümlemeli karmaşık demodülasyon ile dairesel interferometrik mesafe ölçümünü doğrulamak.',
    ],
    methodology: [
      'Kromatik dispersiyon kaviteli gerilmiş-darbe kip kilitli (SPML) fiber lazer kaynakları.',
      'Karmaşık eşlenik giderimi için dijital spektral ve RF faz hatası telafisi.',
    ],
  },
};

export function localizeProject(proj: Project, lang: SiteLanguage): Project {
  if (lang !== 'tr') return proj;
  const tr = PROJECT_TR[proj.id];
  if (!tr) return proj;
  return {
    ...proj,
    ...tr,
    milestones: proj.milestones.map((m) => ({
      ...m,
      status:
        m.status === 'Completed'
          ? ('Completed' as const)
          : m.status === 'Active'
            ? ('Active' as const)
            : ('Planned' as const),
    })),
  };
}

const GRANT_TITLE_TR: Record<string, {title: string; funder: string}> = {
  'eu-ongoing-clarisurge': {
    funder: 'Avrupa Birliği — Ar-Ge (ERC Consolidator Grant)',
    title: 'Termal Olmayan Ablasyon ile Hassas Özofagus Mukozal Yenileme için Takılabilir Endoskopik Başlık Geliştirilmesi',
  },
  'tubitak-fin-photothermal-cap': {
    funder: 'TÜBİTAK — Ar-Ge Projesi',
    title: 'Fototermal koagülasyon derinliğinin ve konumlandırmasının hassas kontrolünü sağlayan endoskopik başlık',
  },
  'tubitak-fin-subsampling-oct': {
    funder: 'TÜBİTAK — Ar-Ge Projesi',
    title: 'İki Faz Modülatörlü ve Kromatik Dispersiyonlu Dalga Boyu Adımlı Lazer Kullanan Optik Alanda Alt Örnekleme Tabanlı Optik Koherens Tomografi Geliştirilmesi',
  },
  'tubitak-fin-20mhz-laser': {
    funder: 'TÜBİTAK — Ar-Ge Projesi',
    title: 'Optik Koherens Tomografi için tümüyle fiber optik, 20 MHz dalga boyu süpürmeli lazer',
  },
  'tubitak-fin-photothermal-apparatus': {
    funder: 'TÜBİTAK — Ar-Ge Projesi',
    title: 'Sınırlı Fototermal Ablasyon Sağlayan Yeni Nesil Aparat Geliştirilmesi',
  },
  'eu-fin-negative-pressure-capsule': {
    funder: 'Avrupa Birliği — Ar-Ge',
    title: 'Negatif Basınç Tabanlı Endoskopi Kapsülü ile İyi Sınırlandırılmış Mukozal Lazer Ablasyonu',
  },
  'tubitak-fin-enable': {
    funder: 'TÜBİTAK — Ar-Ge Projesi',
    title: 'ENABLE: Kızılötesi Lazerler Kullanan Barrett Özofagusu için Endoskopik Mukoza Ablasyon Cihazı',
  },
  'tubitak-fin-oct-nerve': {
    funder: 'TÜBİTAK — Ar-Ge Projesi',
    title: 'Optik Koherens Tomografi Rehberliğinde Optik Sinir Uyarım Sistemi Geliştirilmesi',
  },
  'tuseb-fin-nonthermal-cap': {
    funder: 'Türkiye Sağlık Enstitüleri Başkanlığı (TÜSEB) — Ar-Ge',
    title: 'Doğru ablasyon sınırlarına sahip termal olmayan mukozal ablasyon için endoskopik başlık',
  },
};

export function localizeGrant(grant: InstitutionalGrant, lang: SiteLanguage): InstitutionalGrant {
  if (lang !== 'tr') return grant;
  const tr = GRANT_TITLE_TR[grant.id];
  return tr ? {...grant, title: tr.title, funder: tr.funder} : grant;
}

const PERSON_TR: Record<
  string,
  {
    role: string;
    affiliation?: string;
    bio: string;
    researchInterests?: string[];
  }
> = {
  'serhat-tozburun': {
    role: 'Baş Araştırmacı ve CLARISURGE Proje Yürütücüsü',
    affiliation: 'İzmir Biyotıp ve Genom Merkezi (İBG) ve Dokuz Eylül Üniversitesi',
    bio: 'Prof. Dr. Serhat Tozburun, İBG bünyesindeki Tozburun Lab (Biyofotonik ve Optik Görüntüleme Araştırma Grubu) lideridir ve Dokuz Eylül Üniversitesi’nde öğretim üyesi olarak görev yapmaktadır. Horizon Europe ERC Consolidator Grant CLARISURGE (101171563) projesinin Baş Araştırmacısı ve Healysense A.Ş.’nin kurucu ortağıdır. Harvard Medical School / Wellman Center for Photomedicine’deki doktora sonrası araştırmalarıyla gerilmiş-darbe kip kilitli OCT ve dairesel interferometrik mesafe ölçümüne öncülük etmiştir.',
    researchInterests: [
      'Biyofotonik ve Optik Koherens Tomografi',
      'Endoskopik Tıbbi Cihaz Mühendisliği',
      'Lazer-Doku Etkileşimleri ve Termal Olmayan Ablasyon',
      'Dijital Holografi ve Hesaplamalı Görüntüleme',
    ],
  },
  'merve-turker-burhan': {
    role: 'Dr. Öğr. Üyesi · Endoskopik Prob Tasarımı ve Deneysel Çalışmalar',
    affiliation: 'Dokuz Eylül Üniversitesi ve İzmir Biyotıp ve Genom Merkezi (İBG)',
    bio: 'Dr. Öğr. Üyesi Merve Türker-Burhan, Dokuz Eylül Üniversitesi ve İBG bünyesinde endoskopik prob tasarımı ile in vitro ve in vivo deneysel çalışmalar alanlarında CLARISURGE ERC Projesi’ne katkı sunmaktadır. Biyomedikal araştırmayı cihaz odaklı deneysel doğrulamayla birleştirerek “gör-ve-tedavi et” konseptinin pratik endoskopik teknolojilere dönüştürülmesini desteklemektedir.',
    researchInterests: [
      'Endoskopik Prob Tasarımı ve Hassas Doku Erişimi',
      'In Vitro ve In Vivo Deneysel Doğrulama',
      'Elektroporasyon Tabanlı Teknolojiler ve Termal Olmayan Ablasyon',
    ],
  },
  'ender-ellidokuz': {
    role: 'Gastroenteroloji Profesörü · CLARISURGE Klinik İş Birliği',
    affiliation: 'Dokuz Eylül Üniversitesi Tıp Fakültesi · CLARISURGE İş Birliği',
    bio: 'Prof. Dr. Berat Ender Ellidokuz, temel biyomedikal araştırmaları klinik gastroenteroloji ile buluşturmak amacıyla Tozburun Lab ve CLARISURGE ERC Projesi ile iş birliği yapan Gastroenteroloji Profesörüdür. İBG’deki CLARISURGE Tematik Dersleri (“Translational Gastroenterology”) kapsamında konuşmacı olarak gastrointestinal fizyoloji ve hassas endoskopik teknolojilerin klinik aktarımı konusunda katkı sunmaktadır.',
    researchInterests: [
      'Translasyonel Gastroenteroloji',
      'Gastrointestinal Fizyoloji ve Klinik Endoskopi',
      'Hassas Endoskopik Teknolojilerin Klinik Aktarımı',
    ],
  },
  'muge-topcu': {
    role: 'Doktora Öğrencisi · Dijital Holografik Mikroskopi ve Biyofotonik',
    affiliation: 'Tozburun Lab · İzmir Biyotıp ve Genom Merkezi (İBG) & Dokuz Eylül Üniversitesi',
    bio: 'Müge Topcu, Tozburun Biyofotonik ve Optik Görüntüleme Laboratuvarı’nda (İBG & Dokuz Eylül Üniversitesi) doktora öğrencisi olarak dijital holografik mikroskopi, nicel faz görüntüleme ve hesaplamalı rekonstrüksiyon yöntemleri üzerine CLARISURGE projesine katkı sağlamaktadır. Optics Letters (2025) ilk yazarlığı dâhil çalışmaları doku yanıtlarının etiketsiz görselleştirilmesini desteklemektedir.',
    researchInterests: [
      'Dijital Holografik Mikroskopi (DHM)',
      'Hibrit Kesirli Fourier Dönüşümü Filtreleme',
      'Canlı Hücrelerde Etiketsiz Nicel Faz Görüntüleme',
    ],
  },
  'ozge-sevin-keskin-gulmez': {
    role: 'Doktora Öğrencisi · Elektronik, 3B Baskı ve Prototip Tasarımı',
    affiliation: 'Tozburun Lab · İzmir Biyotıp ve Genom Merkezi (İBG) & Dokuz Eylül Üniversitesi',
    bio: 'Özge Sevin Keskin Gülmez, doktora öğrencisi ve biyomedikal mühendisi olarak elektronik, 3B baskı ve prototip mühendisliği alanlarında CLARISURGE’e katkı sağlamaktadır. Yakın Doğu Üniversitesi Biyomedikal Mühendisliği (2015) lisans ve İYTE Biyoteknoloji (2018) yüksek lisans dereceleriyle tıbbi cihaz prototipi geliştirme ve sistem montajı süreçlerini desteklemektedir.',
    researchInterests: [
      'Tıbbi Cihaz Elektroniği ve Sistem Montajı',
      '3B Baskı ve Endoskopik Başlık Prototipleme',
      'Deneysel Düzenek Optimizasyonu',
    ],
  },
  'giray-nuri-mavis': {
    role: 'Yüksek Lisans Öğrencisi · Hesaplamalı Görüntüleme ve Yapay Zekâ',
    affiliation: 'Tozburun Lab · İzmir Biyotıp ve Genom Merkezi (İBG) & Dokuz Eylül Üniversitesi',
    bio: 'Giray Nuri Maviş, Tozburun Lab ve CLARISURGE bünyesinde biyomedikal optik görüntüleme için yapay sinir ağı modelleri ve hesaplamalı görüntü işleme alanlarında yüksek lisans araştırmaları yürütmektedir. Çalışmaları konfokal mikroskopi için dalgacık bilgili pix2pix cGAN görüntü iyileştirme (SPIE/ECBO 2025) ve yapay zekâ entegre optik görüntüleme iş akışlarını kapsamaktadır.',
    researchInterests: [
      'Biyomedikal Görüntüleme için Yapay Sinir Ağı Modelleri',
      'Dalgacık Bilgili Derin Öğrenme ve Görüntü İyileştirme',
      'Akıllı Optik Görüntüleme Entegrasyonu',
    ],
  },
  'melisa-sabuncu': {
    role: 'Yüksek Lisans Öğrencisi · Hesaplamalı Modelleme ve IRE Simülasyonu',
    affiliation: 'Tozburun Lab · İzmir Biyotıp ve Genom Merkezi (İBG) & Dokuz Eylül Üniversitesi',
    bio: 'Melisa Sabuncu, biyolojik dokularda geri dönüşümsüz elektroporasyonun hesaplamalı modellenmesi ve sayısal simülasyonları üzerine yüksek lisans öğrencisi olarak CLARISURGE’e katkı vermektedir. İzmir Demokrasi Üniversitesi Matematik bölümü birincisi (2025–2026) olup, hassas termal olmayan ablasyon için elektrik alan dağılımlarını analiz etmektedir.',
    researchInterests: [
      'Geri Dönüşümsüz Elektroporasyonun Hesaplamalı Modellenmesi',
      'Elektrik Alan Dağılımı ve Doku Yanıtı Simülasyonu',
      'Termal Olmayan Ablasyon Parametre Optimizasyonu',
    ],
  },
  'damla-pirci': {
    role: 'Lisans Araştırmacısı · Biyofotonik ve Optik Görüntüleme',
    affiliation: 'Tozburun Lab · İzmir Biyotıp ve Genom Merkezi (İBG) & Dokuz Eylül Üniversitesi',
    bio: 'Damla Pirci, 2026 yaz stajı kapsamında Tozburun Biyofotonik ve Optik Görüntüleme Laboratuvarı’na (T-LAB) katılarak biyomedikal optik alanında uygulamalı deneyim kazanmış ve ileri optik görüntüleme araştırmalarında aktif iş birliğini sürdürmektedir.',
    researchInterests: [
      'Biyomedikal Optik ve Deneysel Düzenekler',
      'İleri Optik Görüntüleme Teknikleri',
      'Disiplinlerarası Biyofotonik Araştırmaları',
    ],
  },
  'cem-eren': {
    role: 'Lisans Araştırmacısı · Biyofotonik ve Optik Görüntüleme',
    affiliation: 'Tozburun Lab · İzmir Biyotıp ve Genom Merkezi (İBG) & Dokuz Eylül Üniversitesi',
    bio: 'Cem Eren, 2026 yaz stajı kapsamında Tozburun Biyofotonik ve Optik Görüntüleme Laboratuvarı’na (T-LAB) katılarak biyomedikal optik alanında uygulamalı deneyim kazanmış ve ileri optik görüntüleme araştırmalarında aktif iş birliğini sürdürmektedir.',
    researchInterests: [
      'Biyomedikal Optik ve Deneysel Düzenekler',
      'İleri Optik Görüntüleme Teknikleri',
      'Disiplinlerarası Biyofotonik Araştırmaları',
    ],
  },
};

export function localizePerson(person: Person, lang: SiteLanguage): Person {
  if (lang !== 'tr') return person;
  const tr = PERSON_TR[person.id];
  if (!tr) return person;
  return {
    ...person,
    role: tr.role,
    affiliation: tr.affiliation ?? person.affiliation,
    bio: tr.bio,
    researchInterests: tr.researchInterests ?? person.researchInterests,
  };
}

export function localizePubType(type: PublicationType | 'All', lang: SiteLanguage): string {
  if (lang !== 'tr') return type;
  const map: Record<PublicationType | 'All', string> = {
    All: 'Tümü',
    'Journal Article': 'Makale',
    'Conference Paper': 'Bildiri',
    Review: 'Derleme',
    Patent: 'Patent',
    'Thesis & Preprint': 'Tez ve Ön Baskı',
  };
  return map[type] ?? type;
}

export function localizeGroupName(group: Person['group'], lang: SiteLanguage): string {
  if (lang !== 'tr') return group;
  const map: Record<Person['group'], string> = {
    'Principal Investigator': 'Baş Araştırmacı',
    'Faculty & Senior Researchers': 'Öğretim Üyeleri ve Kıdemli Araştırmacılar',
    'Graduate Researchers': 'Lisansüstü Araştırmacılar',
    'Undergraduate Researchers': 'Lisans Araştırmacıları',
    'Open Positions': 'Açık Pozisyonlar',
  };
  return map[group] ?? group;
}

export function localizeNewsCategory(category: NewsItem['category'], lang: SiteLanguage): string {
  if (lang !== 'tr') return category;
  const map: Record<NewsItem['category'], string> = {
    'Grant Milestone': 'Proje Dönüm Noktası',
    'Publication Update': 'Yayın Güncellemesi',
    'Lab News': 'Laboratuvar Haberi',
    'Media Coverage': 'Medya Yansıması',
  };
  return map[category] ?? category;
}

export function localizeEvent<T extends LabEvent>(ev: T, lang: SiteLanguage): T {
  if (lang !== 'tr') return ev;
  if (ev.id === 'evt-thematic-kocabas-2026') {
    return {
      ...ev,
      title: 'CLARISURGE Tematik Dersleri: “Biyolojik Sistemlerde Kolektif Zekânın Ortaya Çıkışı” — Doç. Dr. Aşkın Kocabaş',
      summary:
        'CLARISURGE Tematik Dersleri kapsamında Koç Üniversitesi’nden Doç. Dr. Aşkın Kocabaş, İBG Aziz Sancar Oditoryumu’nda seminer verecektir.',
      description:
        'CLARISURGE Tematik Dersleri, Koç Üniversitesi’nden Doç. Dr. Aşkın Kocabaş’ın İzmir Biyotıp ve Genom Merkezi’nde (İBG) vereceği “Emergence of Collective Intelligence in Biological Systems” başlıklı seminer ile devam ediyor.',
      location: 'Aziz Sancar Oditoryumu, İzmir Biyotıp ve Genom Merkezi (İBG)',
    };
  }
  return ev;
}

export function localizeAnnouncementCategory(category: Announcement['category'], lang: SiteLanguage): string {
  if (lang !== 'tr') return category;
  const map: Record<Announcement['category'], string> = {
    Recruitment: 'Alım İlanı',
    Grant: 'Hibe',
    Collaboration: 'İş Birliği',
    General: 'Genel',
  };
  return map[category] ?? category;
}

export function localizeAnnouncement(ann: Announcement, lang: SiteLanguage): Announcement {
  if (lang !== 'tr') return ann;
  if (ann.id === 'ann-clarisurge-recruitment') {
    return {
      ...ann,
      title: 'Lisansüstü ve Doktora Sonrası Başvurular Açık — ERC CLARISURGE',
      summary:
        'Optik mühendisliği, biyomedikal enstrümantasyon ve hesaplamalı görüntüleme alanlarındaki aday yüksek lisans, doktora ve doktora sonrası araştırmacılar başvurabilir.',
      actionLabel: 'Başvuru ve İletişim Bilgileri',
    };
  }
  if (ann.id === 'ann-cordis-portal') {
    return {
      ...ann,
      title: 'CLARISURGE Ufuk Avrupa Kaydı ve Sosyal Kanalları Yayında',
      summary:
        'Resmî AB proje kaydı (Hibe 101171563, ERC-2024-COG) ile CLARISURGE LinkedIn ve Instagram güncellemeleri ekip dizinimizle senkronize edilmektedir.',
      actionLabel: 'CLARISURGE’ü İncele',
    };
  }
  return ann;
}

export function localizeVideoCategory(cat: YouTubeVideo['category'] | 'All', lang: SiteLanguage): string {
  if (lang !== 'tr') return cat;
  const map: Record<YouTubeVideo['category'] | 'All', string> = {
    All: 'Tümü',
    'Academic Lecture': 'Akademik Ders',
    'Lab Research': 'Lab Araştırması',
    'Media & ERC': 'Medya ve ERC',
    'Technical Visualization': 'Teknik Görselleştirme',
  };
  return map[cat] ?? cat;
}
