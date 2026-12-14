import {Announcement, LabEvent, NewsItem} from '../types/content';

export const labEvents: LabEvent[] = [
  {
    id: 'evt-thematic-kocabas-2026',
    title: 'CLARISURGE Thematic Courses: “Emergence of Collective Intelligence in Biological Systems” — Assoc. Prof. Dr. Aşkın Kocabaş',
    summary:
      'CLARISURGE Thematic Courses continues with a seminar by Assoc. Prof. Dr. Aşkın Kocabaş from Koç University, Istanbul, Türkiye, at İzmir Biomedicine and Genome Center (İBG).',
    description:
      'CLARISURGE Thematic Courses continues with a seminar by Assoc. Prof. Dr. Aşkın Kocabaş (Koç University, Istanbul, Türkiye) entitled “Emergence of Collective Intelligence in Biological Systems,” exploring active matter physics, complex systems theory, and experimental biology at Aziz Sancar Auditorium, İBG.',
    category: 'Lab Seminar',
    startDateTime: '2026-12-04T14:00:00+03:00',
    endDateTime: '2026-12-04T15:30:00+03:00',
    timezone: 'Europe/Istanbul',
    location: 'Aziz Sancar Auditorium, İzmir Biomedicine and Genome Center (İBG)',
    registrationUrl: 'https://www.linkedin.com/feed/update/urn:li:activity:7531734057051746304/',
    relatedProjectId: 'clarisurge',
    extractedBy: 'official-structured',
    status: 'scheduled',
    publishedAt: '2026-11-26T12:00:00Z',
    imageUrl:
      '/api/media-proxy?url=' +
      encodeURIComponent(
        'https://media.licdn.com/dms/image/v2/D4D22AQH7ZUhtikptLQ/feedshare-shrink_800/B4DaIW8SaSKkAg-/0/1795681233081?e=2147483647&v=beta&t=qzrFA48U2_Pef1bH7dp63OZWZBTvTdlk0jN7uv8we7A'
      ),
  },
  {
    id: 'evt-ebtt-2026',
    title: 'EBTT 2026 — 20th International Workshop on Electroporation-Based Technologies and Treatments',
    summary:
      'CLARISURGE team member Asst. Prof. Dr. Merve Türker-Burhan participated in EBTT 2026 on advances in electroporation and non-thermal ablation.',
    description:
      'The 20th International Scientific Workshop & Postgraduate Course on Electroporation-Based Technologies and Treatments held in Ljubljana, Slovenia (with online participation by Asst. Prof. Dr. Merve Türker-Burhan).',
    category: 'Workshop',
    startDateTime: '2026-11-09T09:00:00+01:00',
    endDateTime: '2026-11-14T18:00:00+01:00',
    timezone: 'Europe/Ljubljana',
    location: 'Ljubljana, Slovenia (Online Participation)',
    status: 'scheduled',
    publishedAt: '2026-11-15T10:00:00+03:00',
  },
  {
    id: 'evt-izphotech-2022',
    title: 'IZPHOTECH 2022 — Talks on Photonics Science & Technology',
    summary: 'Invited session on biomedical optics and swept-source OCT at İzmir Institute of Technology (İYTE).',
    description:
      'Academic conference session hosted by İYTE Optics and Photonics Society featuring Prof. Dr. Serhat Tozburun.',
    category: 'Symposium',
    startDateTime: '2022-05-14T10:00:00+03:00',
    endDateTime: '2022-05-14T17:00:00+03:00',
    timezone: 'Europe/Istanbul',
    location: 'İZTECH / Online Broadcast',
    status: 'scheduled',
    publishedAt: '2022-05-01T09:00:00+03:00',
  },
  {
    id: 'evt-ecbo-2023',
    title: 'European Conference on Biomedical Optics (ECBO 2023)',
    summary: 'Presentation on endoscopic strategies to confine laser-induced mucosal thermal injury.',
    description:
      'SPIE / Optica European Conference on Biomedical Optics presentation by Asst. Prof. Dr. Merve Türker-Burhan and Prof. Dr. Serhat Tozburun.',
    category: 'Conference',
    startDateTime: '2023-06-25T09:00:00+02:00',
    endDateTime: '2023-06-29T18:00:00+02:00',
    timezone: 'Europe/Berlin',
    location: 'Munich, Germany',
    status: 'scheduled',
    publishedAt: '2023-06-01T09:00:00+02:00',
  },
];

export const demoFutureEventTemplates: LabEvent[] = [
  {
    id: 'demo-evt-seminar',
    title: '[Demo Record] T-LAB Graduate Biophotonics Colloquium',
    summary: 'Demonstration entry illustrating chronological upcoming event sorting and timezone handling.',
    description:
      'This is a clearly labeled demonstration template showing how upcoming events appear above announcements and historical news when scheduled.',
    category: 'Lab Seminar',
    startDateTime: '2026-12-08T14:00:00+03:00',
    endDateTime: '2026-12-08T15:30:00+03:00',
    timezone: 'Europe/Istanbul',
    location: 'İBG Aziz Sancar Auditorium, Balçova, İzmir',
    status: 'scheduled',
    publishedAt: '2026-11-16T09:00:00+03:00',
    isDemoRecord: true,
  },
];

export const announcements: Announcement[] = [
  {
    id: 'ann-clarisurge-recruitment',
    title: 'Graduate & Postdoctoral Inquiries Open — ERC CLARISURGE',
    summary:
      'Prospective MSc, PhD, and postdoctoral researchers in optical engineering, biomedical instrumentation, and computational imaging are invited to contact Prof. Dr. Serhat Tozburun.',
    category: 'Recruitment',
    publishedAt: '2026-09-15T10:00:00+03:00',
    actionLabel: 'View Contact & Application Guidelines',
    actionRoute: '/contact#application-requirements',
    active: true,
  },
  {
    id: 'ann-cordis-portal',
    title: 'CLARISURGE Horizon Europe Record & LinkedIn Channels Live',
    summary:
      'Official EU project record (Grant 101171563, ERC-2024-COG) and CLARISURGE LinkedIn and Instagram updates are synchronized with our team directory.',
    category: 'Grant',
    publishedAt: '2025-03-01T10:00:00+03:00',
    actionLabel: 'Explore CLARISURGE',
    actionRoute: '/projects/clarisurge',
    active: true,
  },
];

export const newsItems: NewsItem[] = [
  {
    id: 'li-7531734057051746304',
    title:
      'CLARISURGE Thematic Courses continues with a seminar by Assoc. Prof. Dr. Aşkın Kocabaş from Koç University, Istanbul, Türkiye, at İzmir Biomedicine and Genome Center (İBG)',
    summary:
      'The seminar, entitled “Emergence of Collective Intelligence in Biological Systems,” explores how collective behaviors emerge across biological systems through active matter physics and complex systems theory (Friday, December 4, 14:00 · Aziz Sancar Auditorium, İBG).',
    category: 'Lab News',
    publishedAt: '2026-11-26T12:00:00.000Z',
    externalUrl: 'https://www.linkedin.com/feed/update/urn:li:activity:7531734057051746304/',
    sourceUrl: 'https://www.linkedin.com/feed/update/urn:li:activity:7531734057051746304/',
    sourceLabel: 'CLARISURGE ERC Project',
    sourcePlatform: 'linkedin',
    sourcePostId: '7531734057051746304',
    authorName: 'CLARISURGE ERC Project',
    mediaType: 'image',
    relatedProjectId: 'clarisurge',
    syncStatus: 'public-snapshot',
    imageUrl:
      '/api/media-proxy?url=' +
      encodeURIComponent(
        'https://media.licdn.com/dms/image/v2/D4D22AQH7ZUhtikptLQ/feedshare-shrink_800/B4DaIW8SaSKkAg-/0/1795681233081?e=2147483647&v=beta&t=qzrFA48U2_Pef1bH7dp63OZWZBTvTdlk0jN7uv8we7A'
      ),
  },
  {
    id: 'li-7529197744620466176',
    title: 'CLARISURGE Internship: Meet Our 2026 Undergraduate Interns!',
    summary:
      'Damla Pirci and Cem Eren joined Tozburun Biophotonics and Optical Imaging Laboratory (T-LAB) for their summer internships, gaining hands-on experience in biomedical optics and continuing active collaboration on ongoing optical imaging research.',
    category: 'Lab News',
    publishedAt: '2026-11-19T15:03:48.047Z',
    externalUrl: 'https://www.linkedin.com/feed/update/urn:li:activity:7529197744620466176/',
    sourceUrl: 'https://www.linkedin.com/feed/update/urn:li:activity:7529197744620466176/',
    sourceLabel: 'CLARISURGE ERC Project',
    sourcePlatform: 'linkedin',
    sourcePostId: '7529197744620466176',
    authorName: 'CLARISURGE ERC Project',
    mediaType: 'image',
    relatedProjectId: 'clarisurge',
    syncStatus: 'public-snapshot',
    imageUrl:
      '/api/media-proxy?url=' +
      encodeURIComponent(
        'https://media.licdn.com/dms/image/v2/D4D22AQF0T2y10B09lw/feedshare-shrink_800/B4DaH0EmscJcAo-/0/1795096210474?e=2147483647&v=beta&t=nhaWFk6cbjSk28pgIzBzu1yHwOMev1PQbafik6HAcg0'
      ),
  },
  {
    id: 'li-7527734981859831808',
    title: 'CLARISURGE Represented at EBTT 2026 Electroporation Workshop',
    summary:
      'Asst. Prof. Dr. Merve Türker-Burhan participated online in the 20th International Scientific Workshop & Postgraduate Course on Electroporation-Based Technologies and Treatments (EBTT 2026) in Ljubljana, Slovenia.',
    category: 'Lab News',
    publishedAt: '2026-11-15T14:11:18.228Z',
    externalUrl: 'https://www.linkedin.com/feed/update/urn:li:activity:7527734981859831808/',
    sourceUrl: 'https://www.linkedin.com/feed/update/urn:li:activity:7527734981859831808/',
    sourceLabel: 'CLARISURGE ERC Project',
    sourcePlatform: 'linkedin',
    sourcePostId: '7527734981859831808',
    authorName: 'CLARISURGE ERC Project',
    mediaType: 'image',
    relatedProjectId: 'clarisurge',
    syncStatus: 'public-snapshot',
    imageUrl:
      '/api/media-proxy?url=' +
      encodeURIComponent(
        'https://media.licdn.com/dms/image/v2/D4D22AQFb4f6U49SkEw/feedshare-shrink_800/B4DaHfjE3MGQAg-/0/1794751877172?e=2147483647&v=beta&t=2dIBspyuu1YV4KXKgKGAEs8qTlDh8jOEquyfK3Ww9N4'
      ),
  },
  {
    id: 'li-7526703947151990784',
    title: 'CLARISURGE Team Member Spotlight: Giray Nuri Maviş',
    summary:
      'Graduate researcher Giray Nuri Maviş contributes artificial neural network models and computational image enhancement techniques to strengthen CLARISURGE’s AI-assisted optical imaging framework.',
    category: 'Lab News',
    publishedAt: '2026-11-12T17:54:20.398Z',
    externalUrl: 'https://www.linkedin.com/feed/update/urn:li:activity:7526703947151990784/',
    sourceUrl: 'https://www.linkedin.com/feed/update/urn:li:activity:7526703947151990784/',
    sourceLabel: 'CLARISURGE ERC Project',
    sourcePlatform: 'linkedin',
    sourcePostId: '7526703947151990784',
    authorName: 'CLARISURGE ERC Project',
    mediaType: 'image',
    relatedProjectId: 'clarisurge',
    syncStatus: 'public-snapshot',
    imageUrl:
      '/api/media-proxy?url=' +
      encodeURIComponent(
        'https://media.licdn.com/dms/image/v2/D4D22AQEGL6d4mi9h7w/feedshare-shrink_800/B4DaHQ5WtIK0Ak-/0/1794506059060?e=2147483647&v=beta&t=_9NhhLM50t4bvHczM_oRu1-jFOejmh-uijJKlS7ef1k'
      ),
  },
  {
    id: 'li-7524154046274822144',
    title: 'CLARISURGE Team Member Spotlight: Melisa Sabuncu',
    summary:
      'Graduate student Melisa Sabuncu advances computational modeling and numerical simulations of electric field distributions for irreversible electroporation in biological tissues.',
    category: 'Lab News',
    publishedAt: '2026-11-05T17:01:56.654Z',
    externalUrl: 'https://www.linkedin.com/feed/update/urn:li:activity:7524154046274822144/',
    sourceUrl: 'https://www.linkedin.com/feed/update/urn:li:activity:7524154046274822144/',
    sourceLabel: 'CLARISURGE ERC Project',
    sourcePlatform: 'linkedin',
    sourcePostId: '7524154046274822144',
    authorName: 'CLARISURGE ERC Project',
    mediaType: 'image',
    relatedProjectId: 'clarisurge',
    syncStatus: 'public-snapshot',
    imageUrl:
      '/api/media-proxy?url=' +
      encodeURIComponent(
        'https://media.licdn.com/dms/image/v2/D4D22AQHA7ZErvgUH2A/feedshare-shrink_800/B4DaGsqO7qJIAg-/0/1793898115121?e=2147483647&v=beta&t=mLux5-aMrhPeOqBUIzXISYBs3Kg22PexKYQJWS30ZI4'
      ),
  },
  {
    id: 'li-7522212415686520833',
    title: 'Invited Talk at EBAT 2026: "See-and-Treat: Advancing Imaging and Therapeutics in Gastroenterology"',
    summary:
      'Prof. Dr. Serhat Tozburun presented CLARISURGE’s integrated real-time optical imaging and non-thermal ablation vision at the 8th Eurasia Biochemical Approaches & Technologies Congress in Antalya.',
    category: 'Lab News',
    publishedAt: '2026-10-31T08:26:35.848Z',
    externalUrl: 'https://www.linkedin.com/feed/update/urn:li:activity:7522212415686520833/',
    sourceUrl: 'https://www.linkedin.com/feed/update/urn:li:activity:7522212415686520833/',
    sourceLabel: 'CLARISURGE ERC Project',
    sourcePlatform: 'linkedin',
    sourcePostId: '7522212415686520833',
    authorName: 'CLARISURGE ERC Project',
    mediaType: 'image',
    relatedProjectId: 'clarisurge',
    syncStatus: 'public-snapshot',
    imageUrl:
      '/api/media-proxy?url=' +
      encodeURIComponent(
        'https://media.licdn.com/dms/image/v2/D4D22AQFzIP1pQMmYpA/feedshare-shrink_800/B4DaGREVKXGUAc-/0/1793435194459?e=2147483647&v=beta&t=YJrl89dceE7SdymN9BCrECkC4N-Per_hd3JmWUp6KpM'
      ),
  },
  {
    id: 'li-7521617855646380032',
    title: 'CLARISURGE in the Lab: From CT Scan to 3D-Printed Anatomical Model',
    summary:
      'Combining medical image segmentation, 3D reconstruction, and resin-based 3D printing, the team fabricates anatomically relevant models for endoscopic prototyping and experimental setups.',
    category: 'Lab News',
    publishedAt: '2026-10-29T17:04:01.688Z',
    externalUrl: 'https://www.linkedin.com/feed/update/urn:li:activity:7521617855646380032/',
    sourceUrl: 'https://www.linkedin.com/feed/update/urn:li:activity:7521617855646380032/',
    sourceLabel: 'CLARISURGE ERC Project',
    sourcePlatform: 'linkedin',
    sourcePostId: '7521617855646380032',
    authorName: 'CLARISURGE ERC Project',
    mediaType: 'video',
    relatedProjectId: 'clarisurge',
    syncStatus: 'public-snapshot',
    imageUrl:
      '/api/media-proxy?url=' +
      encodeURIComponent(
        'https://media.licdn.com/dms/image/v2/D4D05AQHvM0Fr9JgUJA/videocover-high/B4DaGInj7iJcBM-/0/1793293435751?e=2147483647&v=beta&t=fpZXR5D6JJTTyzZRWFhdkrFxAEFiLQDsVsdQNScMmG0'
      ),
  },
  {
    id: 'li-7519723789333573634',
    title: 'CLARISURGE Thematic Courses Hosted Prof. Dr. Ender Ellidokuz at İBG',
    summary:
      'Organized by Prof. Dr. Serhat Tozburun and the CLARISURGE team, the seminar on "Translational Gastroenterology" explored clinical translation of biomedical and endoscopic research.',
    category: 'Lab News',
    publishedAt: '2026-10-24T11:37:41.089Z',
    externalUrl: 'https://www.linkedin.com/feed/update/urn:li:activity:7519723789333573634/',
    sourceUrl: 'https://www.linkedin.com/feed/update/urn:li:activity:7519723789333573634/',
    sourceLabel: 'CLARISURGE ERC Project',
    sourcePlatform: 'linkedin',
    sourcePostId: '7519723789333573634',
    authorName: 'CLARISURGE ERC Project',
    mediaType: 'image',
    relatedProjectId: 'clarisurge',
    syncStatus: 'public-snapshot',
    imageUrl:
      '/api/media-proxy?url=' +
      encodeURIComponent(
        'https://media.licdn.com/dms/image/v2/D4D22AQHtvvwe8AYxwg/feedshare-shrink_800/B4DaFts8MlGQAc-/0/1792841860164?e=2147483647&v=beta&t=STLG0FB-HN8y1Ns3NO7wH4n1uQzoaO4LOKlnQqeXoss'
      ),
  },
  {
    id: 'li-7518298708732628992',
    title: 'CLARISURGE & T-LAB Featured at IZPHOTECH 2026 at İZTECH',
    summary:
      'Prof. Dr. Serhat Tozburun introduced CLARISURGE’s endoscopic see-and-treat architecture at IZPHOTECH 2026, where the T-LAB team also met with Humboldt Professor Ömer İlday.',
    category: 'Lab News',
    publishedAt: '2026-10-20T13:14:55.397Z',
    externalUrl: 'https://www.linkedin.com/feed/update/urn:li:activity:7518298708732628992/',
    sourceUrl: 'https://www.linkedin.com/feed/update/urn:li:activity:7518298708732628992/',
    sourceLabel: 'CLARISURGE ERC Project',
    sourcePlatform: 'linkedin',
    sourcePostId: '7518298708732628992',
    authorName: 'CLARISURGE ERC Project',
    mediaType: 'image',
    relatedProjectId: 'clarisurge',
    syncStatus: 'public-snapshot',
    imageUrl:
      '/api/media-proxy?url=' +
      encodeURIComponent(
        'https://media.licdn.com/dms/image/v2/D4D22AQGerETjy0xbFA/feedshare-shrink_800/B4DaFZc1e9JoAc-/0/1792502094248?e=2147483647&v=beta&t=EgvxcWwbSCpXDpT6l42XPIat4jCxy-5pZvbURqCV_kU'
      ),
  },
  {
    id: 'li-7516907499971817472',
    title: 'CLARISURGE Team Member Spotlight: Özge Sevin Keskin Gülmez',
    summary:
      'Ph.D. researcher Özge Sevin Keskin Gülmez supports prototype development, medical electronics, 3D printing, and system assembly across CLARISURGE’s endoscopic engineering workflow.',
    category: 'Lab News',
    publishedAt: '2026-10-16T17:06:45.381Z',
    externalUrl: 'https://www.linkedin.com/feed/update/urn:li:activity:7516907499971817472/',
    sourceUrl: 'https://www.linkedin.com/feed/update/urn:li:activity:7516907499971817472/',
    sourceLabel: 'CLARISURGE ERC Project',
    sourcePlatform: 'linkedin',
    sourcePostId: '7516907499971817472',
    authorName: 'CLARISURGE ERC Project',
    mediaType: 'image',
    relatedProjectId: 'clarisurge',
    syncStatus: 'public-snapshot',
    imageUrl:
      '/api/media-proxy?url=' +
      encodeURIComponent(
        'https://media.licdn.com/dms/image/v2/D4D22AQHQhiLHf7LqfQ/feedshare-shrink_800/B4DaFFriaLKIAc-/0/1792170403907?e=2147483647&v=beta&t=sE3WVFhbmXxDFCBdORAPu464MRQm5ywy1pWwC3LOcRo'
      ),
  },
  {
    id: 'li-7513658265465958400',
    title: 'CLARISURGE Represented at TEKNOFEST Güneydoğu',
    summary:
      'Prof. Dr. Serhat Tozburun introduced CLARISURGE’s biomedical optical imaging and endoscopic innovation vision at TEKNOFEST Güneydoğu alongside Dokuz Eylül University leadership.',
    category: 'Lab News',
    publishedAt: '2026-10-07T17:55:27.507Z',
    externalUrl: 'https://www.linkedin.com/feed/update/urn:li:activity:7513658265465958400/',
    sourceUrl: 'https://www.linkedin.com/feed/update/urn:li:activity:7513658265465958400/',
    sourceLabel: 'CLARISURGE ERC Project',
    sourcePlatform: 'linkedin',
    sourcePostId: '7513658265465958400',
    authorName: 'CLARISURGE ERC Project',
    mediaType: 'image',
    relatedProjectId: 'clarisurge',
    syncStatus: 'public-snapshot',
    imageUrl:
      '/api/media-proxy?url=' +
      encodeURIComponent(
        'https://media.licdn.com/dms/image/v2/D4D22AQHHf-ObB5C4Gg/feedshare-shrink_800/B4DaEXgYC3JMAc-/0/1791395726029?e=2147483647&v=beta&t=sLT0Oxbcou7I9YbTrji5_zOQW0dRRMOSpOOdN2e5TnA'
      ),
  },
  {
    id: 'news-ol-2025',
    title: 'Hybrid Fractional Fourier Transform Digital Holography Published in Optics Letters',
    summary:
      'Muge Topcu and Serhat Tozburun demonstrate unified filtering and imaging within a single digital holography workflow (DOI: 10.1364/OL.575799).',
    category: 'Publication Update',
    publishedAt: '2025-10-15T09:00:00+03:00',
    externalUrl: 'https://doi.org/10.1364/OL.575799',
    sourceUrl: 'https://doi.org/10.1364/OL.575799',
    internalRoute: '/publications',
    sourceLabel: 'Optica / Optics Letters',
    sourcePlatform: 'external',
    sourcePostId: '10.1364/OL.575799',
    relatedProjectId: 'hybrid-frft-holography',
    mediaType: 'none',
    syncStatus: 'verified-api',
  },
  {
    id: 'news-erc-clarisurge',
    title: 'ERC Consolidator Grant (€1.6M) Awarded for CLARISURGE Endoscopic Resurfacing',
    summary:
      'Horizon Europe funds Project 101171563 at İBG under PE7 (Systems and Communication Engineering) to advance non-thermal endoscopic mucosal ablation.',
    category: 'Grant Milestone',
    publishedAt: '2024-12-03T12:00:00+03:00',
    externalUrl: 'https://cordis.europa.eu/project/id/101171563',
    sourceUrl: 'https://cordis.europa.eu/project/id/101171563',
    internalRoute: '/projects/clarisurge',
    sourceLabel: 'European Commission / CORDIS & İBG',
    sourcePlatform: 'external',
    sourcePostId: 'cordis-101171563',
    relatedProjectId: 'clarisurge',
    mediaType: 'none',
    syncStatus: 'verified-api',
  },
  {
    id: 'news-deu-lab101',
    title: 'DEÜ Lab 101 Profiles Tozburun Laboratory at İBG',
    summary:
      'DEU WebTV documentary highlights optical bench instrumentation, clinical endoscopy prototypes, and graduate training in biophotonics.',
    category: 'Media Coverage',
    publishedAt: '2024-03-20T05:44:48-07:00',
    externalUrl: 'https://www.youtube.com/watch?v=T36ZO0jUJDg',
    sourceUrl: 'https://www.youtube.com/watch?v=T36ZO0jUJDg',
    sourceLabel: 'DEU WebTV',
    sourcePlatform: 'external',
    sourcePostId: 'yt-T36ZO0jUJDg',
    mediaType: 'video',
    syncStatus: 'editorial',
  },
];
