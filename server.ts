import crypto from 'crypto';
import express, {NextFunction, Request, Response} from 'express';
import http from 'http';
import path from 'path';
import {fileURLToPath} from 'url';
import {publications as BASE_PUBLICATIONS} from './src/data/publications';
import {InstitutionalGrant, LabEvent, Person, Project, Publication} from './src/types/content';
import {isProjectActiveInYear} from './src/utils/dateSorting';
import {
  deduplicateYouTubeVideos,
  DEFAULT_FEATURED_VIDEO_ID,
  getCmsState,
  importSocialUrlManual,
  refreshPublicSources,
  saveCmsState,
  searchOrcidCandidatesStrict,
  startPeriodicSyncScheduler,
  syncAllSources,
  testSocialConnections,
  verifyOrcidIdLive,
} from './server/cmsStore';

import {createServer as createViteServer} from 'vite';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

interface TeamMemberRecord {
  id: string;
  slug: string;
  name: string;
  role: string;
  group:
    | 'Principal Investigator'
    | 'Faculty & Senior Researchers'
    | 'Graduate Researchers'
    | 'Undergraduate Researchers'
    | 'Open Positions';
  affiliation: string;
  researchInterests: string[];
  bio: string;
  education?: string[];
  awards?: string[];
  email?: string;
  orcid?: string;
  googleScholarUrl?: string;
  linkedinUrl?: string;
  imageUrl?: string;
  isOpenPosition?: boolean;
  verifiedRecordNote?: string;
}

const BASE_TEAM_MEMBERS: TeamMemberRecord[] = [
  {
    id: 'serhat-tozburun',
    slug: 'serhat-tozburun',
    name: 'Prof. Dr. Serhat Tozburun',
    role: 'Principal Investigator & CLARISURGE Project Leader',
    group: 'Principal Investigator',
    affiliation: 'İzmir Biomedicine and Genome Center (İBG) & Dokuz Eylül University',
    researchInterests: [
      'Biophotonics & Optical Coherence Tomography',
      'Endoscopic Medical Device Engineering',
      'Laser-Tissue Interactions & Non-Thermal Ablation',
      'Digital Holography & Computational Imaging',
    ],
    bio: 'Prof. Dr. Serhat Tozburun leads Tozburun Lab (Biophotonics and Optical Imaging Research Group) at İBG and serves as a faculty member at Dokuz Eylül University. He is the Principal Investigator of the Horizon Europe ERC Consolidator Grant project CLARISURGE (101171563) and co-founder of Healysense A.Ş. His prior postdoctoral research at Harvard Medical School / Wellman Center for Photomedicine pioneered stretched-pulse mode-locked OCT and circular interferometric ranging.',
    education: [
      'Postdoctoral Research Fellow — Harvard Medical School & Massachusetts General Hospital (Wellman Center for Photomedicine)',
      'Ph.D. in Optical Science and Engineering — University of North Carolina at Charlotte (2012)',
      'M.Sc. in Physics — Koç University (2007)',
      'B.Sc. in Physics — Middle East Technical University (METU, 2005)',
    ],
    awards: [
      'European Research Council (ERC) Consolidator Grant (2024 — CLARISURGE)',
      'TÜBA-GEBİP Outstanding Young Scientist Award',
      'Science Academy (Bilim Akademisi) BAGEP Young Scientist Award',
      'FABED Eser Tümen Outstanding Achievement Award',
      'Marie Skłodowska-Curie Actions (MSCA) Fellowship',
    ],
    email: 'serhat.tozburun@ibg.edu.tr',
    orcid: '0000-0002-4397-4011',
    googleScholarUrl: 'https://scholar.google.com/citations?hl=en&user=fenS-CMAAAAJ&view_op=list_works&sortby=pubdate',
    linkedinUrl: 'https://www.linkedin.com/posts/clarisurge-erc-europeanresearchcouncil-share-7506397337859239936-dumV',
    imageUrl:
      '/api/media-proxy?url=' +
      encodeURIComponent(
        'https://media.licdn.com/dms/image/v2/D4D22AQGYtgtaIj7ieQ/feedshare-shrink_800/B4DaCwUmsUHgAc-/0/1789664586865?e=2147483647&v=beta&t=EyZf1RGT-7DtbjvQ1u_3yrA7HBo2S6bvX-_oanVhMCU'
      ),
    verifiedRecordNote: 'Verified via CLARISURGE ERC Project LinkedIn & İBG / TÜBA records.',
  },
  {
    id: 'merve-turker-burhan',
    slug: 'merve-turker-burhan',
    name: 'Asst. Prof. Dr. Merve Türker-Burhan',
    role: 'Assistant Professor · Endoscopic Probe Design & Experimental Studies',
    group: 'Faculty & Senior Researchers',
    affiliation: 'Dokuz Eylül University & İzmir Biomedicine and Genome Center (İBG)',
    researchInterests: [
      'Endoscopic Probe Design & Precision Tissue Access',
      'In Vitro & In Vivo Experimental Validation',
      'Electroporation-Based Technologies & Non-Thermal Ablation',
    ],
    bio: 'Asst. Prof. Dr. Merve Türker-Burhan is a faculty researcher at Dokuz Eylül University and İBG contributing to the CLARISURGE ERC Project with expertise in endoscopic probe design as well as in vitro and in vivo experimental studies. Combining biomedical research with device-oriented experimental validation, she supports translating the “see-and-treat” concept into practical endoscopic technologies.',
    education: [
      'Integrated Ph.D. — Dokuz Eylül University (2017–2023)',
      'B.Sc. — İzmir Institute of Technology (İYTE, 2011–2016)',
    ],
    orcid: '0000-0001-7101-3835',
    linkedinUrl: 'https://www.linkedin.com/posts/clarisurge-erc-europeanresearchcouncil-share-7508942381761798144--Gsd',
    imageUrl:
      '/api/media-proxy?url=' +
      encodeURIComponent(
        'https://media.licdn.com/dms/image/v2/D4D22AQGEdlreharFTA/feedshare-shrink_800/B4DaDUfTt2HMAg-/0/1790271372618?e=2147483647&v=beta&t=lS9FrZHSPyNTKG8LjRrfB9lkdCNpzXIeTZtsPqv16WQ'
      ),
    verifiedRecordNote: 'Verified Assistant Professor via ORCID (0000-0001-7101-3835) & CLARISURGE Team Member LinkedIn post.',
  },
  {
    id: 'ender-ellidokuz',
    slug: 'ender-ellidokuz',
    name: 'Prof. Dr. Berat Ender Ellidokuz',
    role: 'Professor of Gastroenterology · CLARISURGE Clinical Collaborator',
    group: 'Faculty & Senior Researchers',
    affiliation: 'Dokuz Eylül University Faculty of Medicine · CLARISURGE Collaboration',
    researchInterests: [
      'Translational Gastroenterology',
      'Gastrointestinal Physiology & Clinical Endoscopy',
      'Clinical Translation of Precision Endoscopic Technologies',
    ],
    bio: 'Prof. Dr. Berat Ender Ellidokuz is a Professor of Gastroenterology collaborating with Tozburun Lab and the CLARISURGE ERC Project to connect fundamental biomedical research with clinical gastroenterology. As an invited speaker in the CLARISURGE Thematic Courses at İBG (“Translational Gastroenterology”), he contributes clinical perspectives on gastrointestinal physiology and the clinical translation of precision endoscopic technologies.',
    orcid: '0000-0001-5863-3298',
    linkedinUrl: 'https://www.linkedin.com/posts/clarisurge-erc-europeanresearchcouncil-share-7519723788351983616-svUJ',
    imageUrl:
      '/api/media-proxy?url=' +
      encodeURIComponent(
        'https://media.licdn.com/dms/image/v2/D4D22AQHtvvwe8AYxwg/feedshare-shrink_800/B4DaFts8MlGQAc-/0/1792841860164?e=2147483647&v=beta&t=STLG0FB-HN8y1Ns3NO7wH4n1uQzoaO4LOKlnQqeXoss'
      ),
    verifiedRecordNote: 'Verified via ORCID (0000-0001-5863-3298) & CLARISURGE ERC Project LinkedIn (“CLARISURGE Thematic Courses: Translational Gastroenterology” at İBG).',
  },
  {
    id: 'muge-topcu',
    slug: 'muge-topcu',
    name: 'Müge Topcu',
    role: 'Ph.D. Student · Digital Holographic Microscopy & Biophotonics',
    group: 'Graduate Researchers',
    affiliation: 'Tozburun Lab · İzmir Biomedicine and Genome Center (İBG) & Dokuz Eylül University',
    researchInterests: [
      'Digital Holographic Microscopy (DHM)',
      'Hybrid Fractional Fourier Transform Filtering',
      'Label-Free Quantitative Phase Imaging of Living Cells',
    ],
    bio: 'Müge Topcu is a Ph.D. Student at Tozburun Biophotonics and Optical Imaging Laboratory (İBG & Dokuz Eylül University), contributing to CLARISURGE through digital holographic microscopy, quantitative phase imaging, and computational reconstruction methods. Her research supports label-free visualization and analysis of tissue responses, including first authorship in Optics Letters (2025).',
    linkedinUrl: 'https://www.linkedin.com/posts/clarisurge-erc-project_clarisurge-erc-europeanresearchcouncil-activity-7510745659122192384-qZOq',
    imageUrl:
      '/api/media-proxy?url=' +
      encodeURIComponent(
        'https://media.licdn.com/dms/image/v2/D4D22AQGwYkrshndb2w/feedshare-shrink_800/B4DaDuHYM1JsAc-/0/1790701307254?e=2147483647&v=beta&t=PUV97MSRJ50M9uZSXHSO8Sq6Io0tSL1FjFPalYqRsvs'
      ),
    verifiedRecordNote: 'Verified Ph.D. Student via CLARISURGE LinkedIn Team Member post, İBG & Optics Letters (DOI: 10.1364/OL.575799).',
  },
  {
    id: 'ozge-sevin-keskin-gulmez',
    slug: 'ozge-sevin-keskin-gulmez',
    name: 'Özge Sevin Keskin Gülmez',
    role: 'Ph.D. Student · Electronics, 3D Printing & Prototype Design',
    group: 'Graduate Researchers',
    affiliation: 'Tozburun Lab · İzmir Biomedicine and Genome Center (İBG) & Dokuz Eylül University',
    researchInterests: [
      'Medical Device Electronics & System Assembly',
      '3D Printing & Endoscopic Cap Prototyping',
      'Experimental Setup Optimization',
    ],
    bio: 'Özge Sevin Keskin Gülmez is a Ph.D. Student and biomedical engineer contributing to CLARISURGE through electronics, 3D printing, and prototype engineering. Holding a B.Sc. in Biomedical Engineering (Near East University, 2015) and an M.Sc. in Biotechnology (İYTE, 2018), she supports medical device prototype development, system assembly, and experimental setup optimization.',
    education: [
      'M.Sc. in Biotechnology — İzmir Institute of Technology (İYTE, 2018)',
      'B.Sc. in Biomedical Engineering — Near East University (2015)',
    ],
    orcid: '0000-0002-5065-2264',
    linkedinUrl: 'https://www.linkedin.com/company/clarisurge-erc-project/',
    imageUrl:
      '/api/media-proxy?url=' +
      encodeURIComponent(
        'https://media.licdn.com/dms/image/v2/D4D22AQHQhiLHf7LqfQ/feedshare-shrink_800/B4DaFFriaLKIAc-/0/1792170403907?e=2147483647&v=beta&t=sE3WVFhbmXxDFCBdORAPu464MRQm5ywy1pWwC3LOcRo'
      ),
    verifiedRecordNote: 'Verified Ph.D. Student & M.Sc. holder via ORCID (0000-0002-5065-2264), İYTE & CLARISURGE LinkedIn.',
  },
  {
    id: 'giray-nuri-mavis',
    slug: 'giray-nuri-mavis',
    name: 'Giray Nuri Maviş',
    role: 'M.Sc. Student · Computational Imaging & AI',
    group: 'Graduate Researchers',
    affiliation: 'Tozburun Lab · İzmir Biomedicine and Genome Center (İBG) & Dokuz Eylül University',
    researchInterests: [
      'Artificial Neural Network Models for Biomedical Imaging',
      'Wavelet-Informed Deep Learning & Image Enhancement',
      'Intelligent Optical Imaging Integration',
    ],
    bio: 'Giray Nuri Maviş is an M.Sc. Student contributing to Tozburun Lab and CLARISURGE through artificial neural network models and computational image processing for biomedical optical imaging. His graduate research includes wavelet-informed pix2pix cGAN image enhancement for confocal microscopy (SPIE/ECBO 2025) and AI-integrated optical imaging workflows.',
    linkedinUrl: 'https://www.linkedin.com/company/clarisurge-erc-project/',
    imageUrl:
      '/api/media-proxy?url=' +
      encodeURIComponent(
        'https://media.licdn.com/dms/image/v2/D4D22AQEGL6d4mi9h7w/feedshare-shrink_800/B4DaHQ5WtIK0Ak-/0/1794506059060?e=2147483647&v=beta&t=_9NhhLM50t4bvHczM_oRu1-jFOejmh-uijJKlS7ef1k'
      ),
    verifiedRecordNote: 'Verified M.Sc. Student via İBG Tozburun Lab records, SPIE/Optica conference records & CLARISURGE LinkedIn.',
  },
  {
    id: 'melisa-sabuncu',
    slug: 'melisa-sabuncu',
    name: 'Melisa Sabuncu',
    role: 'M.Sc. Student · Computational Modeling & IRE Simulation',
    group: 'Graduate Researchers',
    affiliation: 'Tozburun Lab · İzmir Biomedicine and Genome Center (İBG) & Dokuz Eylül University',
    researchInterests: [
      'Computational Modeling of Irreversible Electroporation',
      'Electric Field Distribution & Tissue Response Simulation',
      'Non-Thermal Ablation Parameter Optimization',
    ],
    bio: 'Melisa Sabuncu is an M.Sc. Student contributing to CLARISURGE through computational modeling and numerical simulations of irreversible electroporation in biological tissues. A top graduate in Mathematics from İzmir Demokrasi University (2025–2026), her research analyzes electric field distributions and predicts tissue responses to optimize precise non-thermal ablation.',
    education: [
      'B.Sc. in Mathematics (Department Valedictorian) — İzmir Demokrasi University (2025–2026)',
    ],
    orcid: '0009-0004-9693-0807',
    linkedinUrl: 'https://www.linkedin.com/company/clarisurge-erc-project/',
    imageUrl:
      '/api/media-proxy?url=' +
      encodeURIComponent(
        'https://media.licdn.com/dms/image/v2/D4D22AQHA7ZErvgUH2A/feedshare-shrink_800/B4DaGsqO7qJIAg-/0/1793898115121?e=2147483647&v=beta&t=mLux5-aMrhPeOqBUIzXISYBs3Kg22PexKYQJWS30ZI4'
      ),
    verifiedRecordNote: 'Verified M.Sc. Student via ORCID API (0009-0004-9693-0807), CLARISURGE LinkedIn & İzmir Demokrasi University (2025–2026 Mathematics Top Graduate).',
  },
  {
    id: 'damla-pirci',
    slug: 'damla-pirci',
    name: 'Damla Pirci',
    role: 'Undergraduate Researcher · Biophotonics & Optical Imaging',
    group: 'Undergraduate Researchers',
    affiliation: 'Tozburun Lab · İzmir Biomedicine and Genome Center (İBG) & Dokuz Eylül University',
    researchInterests: [
      'Biomedical Optics & Experimental Setups',
      'Advanced Optical Imaging Techniques',
      'Quantitative Optical Imaging',
    ],
    bio: 'Damla Pirci joined Tozburun Biophotonics and Optical Imaging Laboratory (T-LAB) for her 2026 summer internship, gaining hands-on experience in biomedical optics and contributing to advanced optical imaging techniques while continuing active research collaboration with the group.',
    linkedinUrl: 'https://www.linkedin.com/feed/update/urn:li:activity:7529197744620466176/',
    verifiedRecordNote: 'Verified Undergraduate Researcher via CLARISURGE ERC Project LinkedIn announcement (Nov 2026).',
  },
  {
    id: 'cem-eren',
    slug: 'cem-eren',
    name: 'Cem Eren',
    role: 'Undergraduate Researcher · Biophotonics & Optical Imaging',
    group: 'Undergraduate Researchers',
    affiliation: 'Tozburun Lab · İzmir Biomedicine and Genome Center (İBG) & Dokuz Eylül University',
    researchInterests: [
      'Biomedical Optics & Experimental Setups',
      'Advanced Optical Imaging Techniques',
      'Quantitative Optical Imaging',
    ],
    bio: 'Cem Eren joined Tozburun Biophotonics and Optical Imaging Laboratory (T-LAB) for his 2026 summer internship, gaining hands-on experience in biomedical optics and contributing to advanced optical imaging techniques while continuing active research collaboration with the group.',
    linkedinUrl: 'https://www.linkedin.com/feed/update/urn:li:activity:7529197744620466176/',
    verifiedRecordNote: 'Verified Undergraduate Researcher via CLARISURGE ERC Project LinkedIn announcement (Nov 2026).',
  },
  {
    id: 'open-phd-clarisurge',
    slug: 'open-phd-positions',
    name: 'Prospective Graduate & Postdoctoral Researchers',
    role: 'Open Research Positions — ERC CLARISURGE & Core Biophotonics',
    group: 'Open Positions',
    affiliation: 'İzmir Biomedicine and Genome Center (İBG) & Dokuz Eylül University',
    researchInterests: [
      'Optical Engineering & Endoscopic Probe Design',
      'Irreversible Electroporation & Biomedical Devices',
      'Digital Holography & Deep Learning Image Reconstruction',
    ],
    bio: 'Tozburun Lab welcomes motivated MSc, PhD, and postdoctoral researchers from physics, biomedical engineering, electrical engineering, and computer science backgrounds to join ongoing projects including the ERC Consolidator Grant CLARISURGE.',
    email: 'tozburunlab@gmail.com',
    isOpenPosition: true,
  },
];

let cachedTeam: {timestamp: number; members: TeamMemberRecord[]; syncedFromLinkedIn: boolean} | null = null;
const TEAM_CACHE_TTL_MS = 30 * 60 * 1000;
const EXCLUDED_NORMALIZED_NAMES = new Set(['busesezerdilbaz']);

function foldTurkishAscii(input: string): string {
  return input
    .toLowerCase()
    .replace(/ç/g, 'c')
    .replace(/ğ/g, 'g')
    .replace(/[ıİ]/g, 'i')
    .replace(/ö/g, 'o')
    .replace(/ş/g, 's')
    .replace(/ü/g, 'u')
    .replace(/[^a-z0-9]/g, '');
}

function normalizeMemberName(name: string): string {
  return foldTurkishAscii(
    name
      .replace(/^(prof\.|assoc\. prof\.|asst\. prof\.|dr\.)\s*/gi, '')
      .replace(/^(prof\.|assoc\. prof\.|asst\. prof\.|dr\.)\s*/gi, '')
  );
}

function classifyDiscoveredMember(
  fullName: string,
  postText: string
): {
  role: string;
  group: 'Faculty & Senior Researchers' | 'Graduate Researchers' | 'Undergraduate Researchers';
} {
  const lower = `${fullName} ${postText}`.toLowerCase();
  if (/prof\.|dr\./i.test(fullName) || /postdoc|postdoctoral/i.test(lower)) {
    const role = /asst\.\s*prof/i.test(fullName)
      ? 'Assistant Professor & CLARISURGE Team Member'
      : /postdoc|postdoctoral/i.test(lower)
        ? 'Postdoctoral Researcher · CLARISURGE ERC Project'
        : 'Senior Researcher · CLARISURGE ERC Project';
    return {role, group: 'Faculty & Senior Researchers'};
  }
  if (/undergraduate|undergrad|b\.?sc\.?\s*(student|candidate)|bachelor'?s\s*student/i.test(lower)) {
    return {role: 'Undergraduate Researcher · CLARISURGE ERC Project', group: 'Undergraduate Researchers'};
  }
  if (/ph\.?d\.?\s*(student|candidate|researcher)/i.test(lower)) {
    return {role: 'Ph.D. Candidate · CLARISURGE ERC Project', group: 'Graduate Researchers'};
  }
  if (/m\.?sc\.?\s*(student|researcher)|master'?s\s*student/i.test(lower)) {
    return {role: 'M.Sc. Student · CLARISURGE ERC Project', group: 'Graduate Researchers'};
  }
  return {role: 'Graduate Researcher · CLARISURGE ERC Project', group: 'Graduate Researchers'};
}

function extractArticleMediaUrl(articleHtml: string): string | undefined {
  const rawMatches = [
    ...articleHtml.matchAll(/https:\/\/media\.licdn\.com\/dms\/image\/[^"'\s<>)]+/gi),
  ].map((m) => m[0].replace(/&amp;/g, '&'));
  const postImage = rawMatches.find(
    (u) => !u.includes('company-logo') && (u.includes('feedshare') || u.includes('videocover'))
  );
  return postImage ? `/api/media-proxy?url=${encodeURIComponent(postImage)}` : undefined;
}

async function fetchLiveLinkedInTeam(): Promise<{
  members: Person[];
  syncedFromLinkedIn: boolean;
}> {
  if (cachedTeam && Date.now() - cachedTeam.timestamp < TEAM_CACHE_TTL_MS) {
    return {members: cachedTeam.members, syncedFromLinkedIn: cachedTeam.syncedFromLinkedIn};
  }

  const state = await getCmsState();
  const members: Person[] = state.people.map((m) => ({...m}));
  const seenNormalized = new Set(members.map((m) => normalizeMemberName(m.name)));
  let syncedFromLinkedIn = false;

  try {
    const res = await fetch('https://www.linkedin.com/company/clarisurge-erc-project/', {
      signal: AbortSignal.timeout(5000),
      headers: {
        'User-Agent': 'Mozilla/5.0 (compatible; Googlebot/2.1; +http://www.google.com/bot.html)',
      },
    });

    if (res.ok) {
      syncedFromLinkedIn = true;
      const html = await res.text();
      const articles = [...html.matchAll(/<article[\s\S]*?<\/article>/gi)].map((m) => m[0]);

      for (const articleHtml of articles) {
        const articlePlain = articleHtml
          .replace(/<script[\s\S]*?<\/script>/gi, ' ')
          .replace(/<style[\s\S]*?<\/style>/gi, ' ')
          .replace(/<[^>]+>/g, '\n')
          .replace(/&amp;/g, '&')
          .replace(/&quot;/g, '"')
          .replace(/&#39;/g, "'")
          .replace(/[ \t]+/g, ' ')
          .replace(/\n{2,}/g, '\n');

        const postImage = extractArticleMediaUrl(articleHtml);

        // Refresh photo on existing Faculty/Graduate members when a dedicated team spotlight matches;
        // Undergraduate Researchers remain photo-free unless spotlighted individually.
        if (postImage) {
          const isTeamSpotlight = /CLARISURGE Team Member:/i.test(articlePlain);
          const normPlain = foldTurkishAscii(articlePlain);
          for (const existing of members) {
            if (
              existing.isOpenPosition ||
              existing.group === 'Principal Investigator' ||
              existing.group === 'Undergraduate Researchers'
            ) {
              continue;
            }
            const normMember = normalizeMemberName(existing.name);
            if (normMember && normPlain.includes(normMember) && (isTeamSpotlight || !existing.imageUrl)) {
              existing.imageUrl = postImage;
            }
          }
        }

        // Extract any newly announced undergraduate interns from cohort posts (without photos)
        const undergradCohortMatch = articlePlain.match(
          /Welcome to Tozburun Biophotonics Laboratory,\s*([A-ZÇĞİÖŞÜ][^\n!]+?)!/i
        );
        if (undergradCohortMatch) {
          const rawNames = undergradCohortMatch[1]
            .split(/\s+and\s+|,\s*/i)
            .map((n) => n.trim())
            .filter((n) => n.length >= 4 && n.length <= 50);
          for (const uName of rawNames) {
            const norm = normalizeMemberName(uName);
            if (!norm || EXCLUDED_NORMALIZED_NAMES.has(norm) || seenNormalized.has(norm)) continue;
            seenNormalized.add(norm);
            const slug = uName.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
            const actMatch = articleHtml.match(/urn:li:activity:(\d{15,25})/);
            const postUrl = actMatch
              ? `https://www.linkedin.com/feed/update/urn:li:activity:${actMatch[1]}/`
              : 'https://www.linkedin.com/company/clarisurge-erc-project/';
            const uRecord: TeamMemberRecord = {
              id: `li-ug-${slug}`,
              slug,
              name: uName,
              role: 'Undergraduate Researcher · CLARISURGE ERC Project',
              group: 'Undergraduate Researchers',
              affiliation: 'Tozburun Lab · İzmir Biomedicine and Genome Center (İBG) & Dokuz Eylül University',
              researchInterests: ['Quantitative Optical Imaging', 'Biophotonics & Medical Devices'],
              bio: `${uName} joined Tozburun Lab as an undergraduate research intern.`,
              linkedinUrl: postUrl,
              verifiedRecordNote: 'Synchronized live from CLARISURGE ERC Project LinkedIn internship announcement.',
            };
            const openPosIdx = members.findIndex((m) => m.isOpenPosition);
            if (openPosIdx >= 0) members.splice(openPosIdx, 0, uRecord);
            else members.push(uRecord);
          }
        }

        // Match newly announced team members from "CLARISURGE Team Member: <Name>" posts
        const memberMatch = articlePlain.match(/CLARISURGE Team Member:\s*([^\n#]{3,70})\n([^\n#]{20,500})/i);
        if (!memberMatch) continue;

        const rawName = memberMatch[1].trim();
        const rawBio = memberMatch[2].trim();
        const norm = normalizeMemberName(rawName);
        if (!norm || EXCLUDED_NORMALIZED_NAMES.has(norm) || seenNormalized.has(norm)) continue;

        seenNormalized.add(norm);
        const {role, group} = classifyDiscoveredMember(rawName, rawBio);
        const slug = rawName
          .toLowerCase()
          .replace(/[^a-z0-9]+/g, '-')
          .replace(/(^-|-$)/g, '');

        const newRecord: TeamMemberRecord = {
          id: `li-${slug}`,
          slug,
          name: rawName,
          role,
          group,
          affiliation: 'Tozburun Lab · İzmir Biomedicine and Genome Center (İBG) & Dokuz Eylül University',
          researchInterests: ['CLARISURGE ERC Research', 'Biophotonics & Medical Devices'],
          bio: rawBio,
          linkedinUrl: 'https://www.linkedin.com/company/clarisurge-erc-project/',
          imageUrl: group === 'Undergraduate Researchers' ? undefined : postImage,
          verifiedRecordNote: 'Synchronized live from CLARISURGE ERC Project LinkedIn post.',
        };

        const openPosIdx = members.findIndex((m) => m.isOpenPosition);
        if (openPosIdx >= 0) {
          members.splice(openPosIdx, 0, newRecord);
        } else {
          members.push(newRecord);
        }
      }
    }
  } catch {
    // Graceful fallback to verified BASE_TEAM_MEMBERS
  }

  cachedTeam = {timestamp: Date.now(), members, syncedFromLinkedIn};
  return {members, syncedFromLinkedIn};
}

// News, events, announcements, projects, and people sync are managed via ./server/cmsStore.ts

let cachedPubs: {timestamp: number; items: Publication[]; syncedFromScholar: boolean} | null = null;
const PUBS_CACHE_TTL_MS = 60 * 60 * 1000;
const SCHOLAR_LIST_URL =
  'https://scholar.google.com/citations?hl=en&user=fenS-CMAAAAJ&view_op=list_works&sortby=pubdate&cstart=0&pagesize=100';

function decodeHtmlEntities(input: string): string {
  return input
    .replace(/&amp;/g, '&')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&nbsp;/g, ' ')
    .replace(/\u00a0/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function classifyLiveScholarArea(text: string): string {
  const t = text.toLowerCase();
  if (t.includes('hologra') || t.includes('fractional fourier') || t.includes('quantitative phase')) {
    return 'digital-holography';
  }
  if (
    t.includes('cgan') ||
    t.includes('generative adversarial') ||
    t.includes('deep neural') ||
    t.includes('edsr') ||
    t.includes('pix2pix') ||
    t.includes('classifier')
  ) {
    return 'computational-imaging';
  }
  if (t.includes('endo-cap') || t.includes('endoscop') || t.includes('esophag') || t.includes('mucosa')) {
    return 'endoscopic-biophotonics';
  }
  if (t.includes('nerve') || t.includes('stimulation') || t.includes('photothermal')) {
    return 'laser-tissue-nerve';
  }
  return 'oct-swept-source';
}

async function fetchLiveGoogleScholarPublications(): Promise<{
  items: Publication[];
  syncedFromScholar: boolean;
}> {
  if (cachedPubs && Date.now() - cachedPubs.timestamp < PUBS_CACHE_TTL_MS) {
    return {items: cachedPubs.items, syncedFromScholar: cachedPubs.syncedFromScholar};
  }

  const items: Publication[] = BASE_PUBLICATIONS.map((p) => ({...p}));
  const byTitle = new Map<string, Publication>();
  for (const item of items) {
    byTitle.set(foldTurkishAscii(item.title), item);
  }

  let syncedFromScholar = false;

  try {
    const res = await fetch(SCHOLAR_LIST_URL, {
      signal: AbortSignal.timeout(6000),
      headers: {
        'User-Agent': 'Mozilla/5.0 (compatible; TozburunLabWeb/1.0)',
      },
    });
    if (res.ok) {
      const html = await res.text();
      const rows = [...html.matchAll(/<tr class="gsc_a_tr">([\s\S]*?)<\/tr>/g)];
      if (rows.length > 0) {
        syncedFromScholar = true;
      }

      for (const rowMatch of rows) {
        const row = rowMatch[1];
        const titleMatch = row.match(/<a href="([^"]+)" class="gsc_a_at">([\s\S]*?)<\/a>/);
        if (!titleMatch) continue;
        const href = decodeHtmlEntities(titleMatch[1]);
        const title = decodeHtmlEntities(titleMatch[2].replace(/<[^>]+>/g, ''));
        const gsUrl = href.startsWith('http') ? href : `https://scholar.google.com${href}`;

        const grayMatches = [...row.matchAll(/<div class="gs_gray">([\s\S]*?)<\/div>/g)].map((m) =>
          decodeHtmlEntities(m[1].replace(/<[^>]+>/g, ''))
        );
        const authors = grayMatches[0] ?? 'Serhat Tozburun';
        const rawVenue = grayMatches[1] ?? '';

        const citesMatch = row.match(/class="gsc_a_ac gs_ibl"[^>]*>(\d+)<\/a>/);
        const citations = citesMatch ? Number(citesMatch[1]) : 0;

        const yearMatch = row.match(/class="gsc_a_h gsc_a_hc gs_ibl"[^>]*>(\d{4})<\/span>/);
        const year = yearMatch ? Number(yearMatch[1]) : 0;

        const normTitle = foldTurkishAscii(title);
        const existing = byTitle.get(normTitle);
        if (existing) {
          existing.citations = citations;
          if (!existing.scholarUrl) existing.scholarUrl = gsUrl;
          continue;
        }

        const isPatent = /patent/i.test(rawVenue);
        const type: Publication['type'] = isPatent
          ? 'Patent'
          : /arxiv|university|preprint/i.test(rawVenue) || year === 0
            ? 'Thesis & Preprint'
            : /spie|conference|ecbo|cleo|meeting|proc\./i.test(rawVenue)
              ? 'Conference Paper'
              : 'Journal Article';

        const venue = rawVenue.replace(new RegExp(`,?\\s*${year}$`), '').trim() || 'Google Scholar Record';
        const slug = title.toLowerCase().replace(/[^a-z0-9]+/g, '-').slice(0, 36);
        const created: Publication = {
          id: `gs-live-${year || 'nd'}-${slug}`,
          title,
          authors,
          venue,
          year,
          type,
          doi: '',
          url: gsUrl,
          scholarUrl: gsUrl,
          citations,
          researchAreaId: classifyLiveScholarArea(`${title} ${venue}`),
        };
        items.push(created);
        byTitle.set(normTitle, created);
      }
    }
  } catch {
    // Graceful fallback to BASE_PUBLICATIONS
  }

  items.sort((a, b) => {
    if (b.year !== a.year) return b.year - a.year;
    return (b.citations ?? 0) - (a.citations ?? 0);
  });

  cachedPubs = {timestamp: Date.now(), items, syncedFromScholar};
  return {items, syncedFromScholar};
}

function isAllowedMediaUrl(rawUrl: string): boolean {
  try {
    const parsed = new URL(rawUrl);
    if (parsed.protocol !== 'https:') return false;
    const host = parsed.hostname.toLowerCase();
    if (host === 'media.licdn.com') return true;
    if (host === 'healysense.ai' && parsed.pathname.startsWith('/images/')) return true;
    if (host === 'ibg.edu.tr' && parsed.pathname.startsWith('/yuklemeler/')) return true;
    if (host === 'cdninstagram.com' || host.endsWith('.cdninstagram.com')) return true;
    if (/^scontent[a-z0-9-]*\.(cdninstagram\.com|fbcdn\.net)$/i.test(host)) return true;
    return false;
  } catch {
    return false;
  }
}
const cachedMedia = new Map<string, {buffer: Buffer; contentType: string; timestamp: number}>();
const MEDIA_CACHE_TTL_MS = 60 * 60 * 1000;

const ADMIN_SESSION_TTL_MS = 2 * 60 * 60 * 1000;
const EPHEMERAL_SIGNING_KEY = crypto.randomBytes(32);
const adminLoginAttempts = new Map<string, {count: number; resetAt: number}>();

function signAdminSessionToken(expiresAtMs: number): string {
  const payload = Buffer.from(JSON.stringify({exp: expiresAtMs, role: 'admin'})).toString('base64url');
  const sig = crypto.createHmac('sha256', EPHEMERAL_SIGNING_KEY).update(payload).digest('base64url');
  return `${payload}.${sig}`;
}

function verifyAdminSessionToken(token: string): boolean {
  const parts = token.split('.');
  if (parts.length !== 2) return false;
  const [payload, sig] = parts;
  const expectedSig = crypto.createHmac('sha256', EPHEMERAL_SIGNING_KEY).update(payload).digest('base64url');
  const a = Buffer.from(sig);
  const b = Buffer.from(expectedSig);
  if (a.length !== b.length || !crypto.timingSafeEqual(a, b)) return false;
  try {
    const parsed = JSON.parse(Buffer.from(payload, 'base64url').toString('utf8')) as {exp?: number; role?: string};
    return parsed.role === 'admin' && typeof parsed.exp === 'number' && Date.now() < parsed.exp;
  } catch {
    return false;
  }
}

function requireAdminAuth(req: Request, res: Response, next: NextFunction) {
  const configuredToken = process.env.ADMIN_ACCESS_TOKEN;
  if (!configuredToken) {
    res.status(503).json({
      error: 'Admin access is disabled until ADMIN_ACCESS_TOKEN is configured in server environment variables.',
    });
    return;
  }

  const authHeader = req.headers.authorization || '';
  const match = authHeader.match(/^Bearer\s+(.+)$/i);
  const supplied = match?.[1]?.trim() || '';
  if (!supplied) {
    res.status(401).json({error: 'Missing Bearer authorization token.'});
    return;
  }

  if (verifyAdminSessionToken(supplied)) {
    next();
    return;
  }

  const a = Buffer.from(supplied);
  const b = Buffer.from(configuredToken);
  if (a.length !== b.length || !crypto.timingSafeEqual(a, b)) {
    res.status(401).json({error: 'Invalid or expired admin authorization token.'});
    return;
  }

  next();
}

async function startServer() {
  const app = express();
  const httpServer = http.createServer(app);
  const PORT = Number(process.env.PORT) || 3000;

  app.disable('x-powered-by');
  app.use((_req, res, next) => {
    res.setHeader('X-Content-Type-Options', 'nosniff');
    res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
    res.setHeader('Permissions-Policy', 'camera=(), microphone=(), geolocation=()');
    next();
  });
  app.use(express.json({limit: '256kb'}));

  app.get('/api/health', (_req, res) => {
    res.json({status: 'ok', service: 'tozburunlab-website'});
  });

  app.get('/api/media-proxy', async (req, res) => {
    const targetUrl = typeof req.query.url === 'string' ? req.query.url : '';
    if (!isAllowedMediaUrl(targetUrl)) {
      res.status(400).json({error: 'Unsupported media URL'});
      return;
    }

    const cached = cachedMedia.get(targetUrl);
    if (cached && Date.now() - cached.timestamp < MEDIA_CACHE_TTL_MS) {
      res.setHeader('Content-Type', cached.contentType);
      res.setHeader('Cache-Control', 'public, max-age=3600');
      res.send(cached.buffer);
      return;
    }

    try {
      const upstream = await fetch(targetUrl, {
        signal: AbortSignal.timeout(8000),
        headers: {
          'User-Agent': 'Mozilla/5.0 (compatible; TozburunLabBot/1.0)',
        },
      });
      if (!upstream.ok) {
        res.status(upstream.status).end();
        return;
      }
      const contentType = upstream.headers.get('content-type') || 'image/jpeg';
      if (!contentType.startsWith('image/')) {
        res.status(415).end();
        return;
      }
      const buffer = Buffer.from(await upstream.arrayBuffer());
      if (cachedMedia.size > 40) {
        const oldestKey = cachedMedia.keys().next().value;
        if (oldestKey) cachedMedia.delete(oldestKey);
      }
      cachedMedia.set(targetUrl, {buffer, contentType, timestamp: Date.now()});
      res.setHeader('Content-Type', contentType);
      res.setHeader('Cache-Control', 'public, max-age=3600');
      res.send(buffer);
    } catch {
      res.status(502).end();
    }
  });

  app.get('/api/team', async (_req, res) => {
    const result = await fetchLiveLinkedInTeam();
    res.json({
      source: 'clarisurge-cms-orcid-sync',
      linkedinUrl: 'https://www.linkedin.com/company/clarisurge-erc-project/',
      syncedLive: result.syncedFromLinkedIn,
      count: result.members.length,
      members: result.members,
    });
  });

  app.get('/api/news', async (_req, res) => {
    const state = await getCmsState();
    const publicEvents = state.events.filter((e) => e.status === 'scheduled');
    const liStatus = state.syncStatuses.find((s) => s.source === 'linkedin-api');
    const igStatus = state.syncStatuses.find((s) => s.source === 'instagram-api');
    res.json({
      source: 'clarisurge-cms-sync',
      linkedinUrl: 'https://www.linkedin.com/company/clarisurge-erc-project/',
      syncedLive: liStatus?.state === 'connected' || igStatus?.state === 'connected',
      lastFullSyncAt: state.lastFullSyncAt,
      count: state.newsItems.length,
      items: state.newsItems,
      events: publicEvents,
      announcements: state.announcements.filter((a) => a.active),
      syncStatuses: state.syncStatuses,
      instagramConfig: state.instagramConfig,
    });
  });

  app.get('/api/projects', async (req, res) => {
    const state = await getCmsState();
    const yearParam = typeof req.query.year === 'string' ? Number(req.query.year) : null;
    const statusParam = typeof req.query.status === 'string' ? req.query.status : null;

    let projects = [...state.projects];
    let ibgGrants = [...state.ibgGrants];

    if (yearParam && Number.isFinite(yearParam)) {
      projects = projects.filter((p) =>
        isProjectActiveInYear(
          {
            startDate: p.startDate,
            endDate: p.endDate,
            startYear: p.startYear,
            endYear: p.endYear,
            status: p.projectStatus,
          },
          yearParam
        )
      );
      ibgGrants = ibgGrants.filter((g) =>
        isProjectActiveInYear(
          {
            startDate: g.startDate,
            endDate: g.endDate,
            startYear: g.startYear,
            endYear: g.endYear,
            status: g.status,
          },
          yearParam
        )
      );
    }

    if (statusParam === 'Ongoing' || statusParam === 'Finished') {
      projects = projects.filter((p) => (p.projectStatus ?? 'Ongoing') === statusParam);
      ibgGrants = ibgGrants.filter((g) => g.status === statusParam);
    }

    const cordisStatus = state.syncStatuses.find((s) => s.source === 'cordis-api');
    res.json({
      source: 'cordis-ibg-cms-sync',
      yearFilter: yearParam,
      cordisStatus,
      projects,
      ibgGrants,
    });
  });

  app.get('/api/status', async (_req, res) => {
    const state = await getCmsState();
    res.json({
      lastFullSyncAt: state.lastFullSyncAt,
      adminConfigured: Boolean(process.env.ADMIN_ACCESS_TOKEN),
      instagramConfig: {
        handle: state.instagramConfig.handle,
        accountUrl: state.instagramConfig.accountUrl,
        connected: state.instagramConfig.connected,
      },
      syncStatuses: state.syncStatuses,
    });
  });

  app.get('/api/publications', async (_req, res) => {
    const result = await fetchLiveGoogleScholarPublications();
    const state = await getCmsState();
    const gsStatus = state.syncStatuses.find((s) => s.source === 'google-scholar');
    if (gsStatus) {
      gsStatus.itemCount = result.items.length;
      gsStatus.lastAttemptAt = new Date().toISOString();
      if (result.syncedFromScholar) gsStatus.lastSuccessAt = new Date().toISOString();
    }
    res.json({
      source: 'google-scholar-orcid-sync',
      scholarUrl: SCHOLAR_LIST_URL,
      syncedLive: result.syncedFromScholar,
      count: result.items.length,
      items: result.items,
    });
  });

  app.get('/api/youtube', async (_req, res) => {
    const state = await getCmsState();
    const featuredVideoId = state.featuredVideoId || DEFAULT_FEATURED_VIDEO_ID;
    const videos = deduplicateYouTubeVideos(state.youtubeVideos, featuredVideoId);
    const featuredVideo = videos.find((v) => v.id === featuredVideoId) ?? videos[0] ?? null;
    res.json({
      source: 'youtube-verified-metadata',
      featuredVideoId,
      featuredVideo,
      count: videos.length,
      videos,
    });
  });

  // Rate-limited public repository refresh endpoint (public verified sources + honest social status check)
  app.post('/api/refresh-public', async (_req, res) => {
    cachedTeam = null;
    cachedPubs = null;
    const {state, rateLimited, retryAfterSeconds, refreshedSources} = await refreshPublicSources();
    const publicEvents = state.events.filter((e) => e.status === 'scheduled');
    const featuredVideoId = state.featuredVideoId || DEFAULT_FEATURED_VIDEO_ID;
    const videos = deduplicateYouTubeVideos(state.youtubeVideos, featuredVideoId);
    const liStatus = state.syncStatuses.find((s) => s.source === 'linkedin-api');
    const igStatus = state.syncStatuses.find((s) => s.source === 'instagram-api');
    res.json({
      ok: true,
      rateLimited,
      retryAfterSeconds,
      refreshedSources,
      lastFullSyncAt: state.lastFullSyncAt,
      syncedLive: liStatus?.state === 'connected' || igStatus?.state === 'connected',
      items: state.newsItems,
      events: publicEvents,
      announcements: state.announcements.filter((a) => a.active),
      syncStatuses: state.syncStatuses,
      featuredVideoId,
      videos,
      instagramConfig: state.instagramConfig,
    });
  });

  // Protected Administration Endpoints
  app.post('/api/admin/session', (req, res) => {
    const configuredToken = process.env.ADMIN_ACCESS_TOKEN;
    if (!configuredToken) {
      res.status(503).json({
        error: 'Admin access is disabled until ADMIN_ACCESS_TOKEN is configured in server environment variables.',
      });
      return;
    }

    const clientIp = req.ip || 'unknown';
    const now = Date.now();
    const record = adminLoginAttempts.get(clientIp);
    if (record && now < record.resetAt && record.count >= 5) {
      res.status(429).json({error: 'Too many failed authentication attempts. Wait 5 minutes before retrying.'});
      return;
    }

    const supplied = typeof req.body?.token === 'string' ? req.body.token.trim() : '';
    const a = Buffer.from(supplied);
    const b = Buffer.from(configuredToken);
    if (!supplied || a.length !== b.length || !crypto.timingSafeEqual(a, b)) {
      const nextCount = record && now < record.resetAt ? record.count + 1 : 1;
      adminLoginAttempts.set(clientIp, {count: nextCount, resetAt: now + 5 * 60 * 1000});
      res.status(401).json({error: 'Invalid administrator access token.'});
      return;
    }

    adminLoginAttempts.delete(clientIp);
    const expiresAt = now + ADMIN_SESSION_TTL_MS;
    res.json({
      ok: true,
      sessionToken: signAdminSessionToken(expiresAt),
      expiresAt: new Date(expiresAt).toISOString(),
    });
  });

  app.get('/api/admin/overview', requireAdminAuth, async (_req, res) => {
    const state = await getCmsState();
    res.json({
      lastFullSyncAt: state.lastFullSyncAt,
      featuredVideoId: state.featuredVideoId || DEFAULT_FEATURED_VIDEO_ID,
      youtubeVideos: state.youtubeVideos,
      syncStatuses: state.syncStatuses,
      instagramConfig: state.instagramConfig,
      newsItems: state.newsItems,
      events: state.events,
      people: state.people,
      projects: state.projects,
      ibgGrants: state.ibgGrants,
    });
  });

  app.post('/api/admin/sync', requireAdminAuth, async (_req, res) => {
    cachedTeam = null;
    cachedPubs = null;
    const state = await syncAllSources();
    res.json({
      ok: true,
      lastFullSyncAt: state.lastFullSyncAt,
      syncStatuses: state.syncStatuses,
      newsCount: state.newsItems.length,
      eventsCount: state.events.length,
    });
  });

  app.post('/api/admin/test-connections', requireAdminAuth, async (_req, res) => {
    const state = await getCmsState();
    const result = await testSocialConnections(state);
    res.json({
      ok: true,
      ...result,
      syncStatuses: state.syncStatuses,
      instagramConfig: state.instagramConfig,
    });
  });

  app.post('/api/admin/featured-video', requireAdminAuth, async (req, res) => {
    const videoId = typeof req.body?.videoId === 'string' ? req.body.videoId.trim() : '';
    const state = await getCmsState();
    const match = state.youtubeVideos.find((v) => v.id === videoId);
    if (!match) {
      res.status(404).json({error: 'Selected YouTube video ID not found in repository.'});
      return;
    }
    state.featuredVideoId = videoId;
    state.youtubeVideos = deduplicateYouTubeVideos(state.youtubeVideos, videoId);
    await saveCmsState(state);
    res.json({
      ok: true,
      featuredVideoId: state.featuredVideoId,
      featuredVideo: state.youtubeVideos.find((v) => v.id === videoId),
    });
  });

  app.post('/api/admin/import-url', requireAdminAuth, async (req, res) => {
    try {
      const state = await getCmsState();
      const imported = await importSocialUrlManual(state, {
        url: String(req.body?.url || ''),
        title: typeof req.body?.title === 'string' ? req.body.title : undefined,
        summary: typeof req.body?.summary === 'string' ? req.body.summary : undefined,
        category: req.body?.category,
        publishedAt: typeof req.body?.publishedAt === 'string' ? req.body.publishedAt : undefined,
        imageUrl: typeof req.body?.imageUrl === 'string' ? req.body.imageUrl : undefined,
      });
      res.json({ok: true, item: imported});
    } catch (err) {
      res.status(400).json({error: err instanceof Error ? err.message : 'Unable to import URL.'});
    }
  });

  app.post('/api/admin/instagram-config', requireAdminAuth, async (req, res) => {
    const state = await getCmsState();
    const handle = typeof req.body?.handle === 'string' ? req.body.handle.trim() : state.instagramConfig.handle;
    const accountUrl =
      typeof req.body?.accountUrl === 'string' ? req.body.accountUrl.trim() : state.instagramConfig.accountUrl;
    const igUserId = typeof req.body?.igUserId === 'string' ? req.body.igUserId.trim() : state.instagramConfig.igUserId;

    state.instagramConfig = {
      handle: handle.startsWith('@') ? handle : `@${handle}`,
      accountUrl,
      igUserId: igUserId || undefined,
      connected: Boolean(process.env.INSTAGRAM_ACCESS_TOKEN && (igUserId || process.env.INSTAGRAM_USER_ID)),
    };
    await saveCmsState(state);
    res.json({ok: true, instagramConfig: state.instagramConfig});
  });

  app.post('/api/admin/events', requireAdminAuth, async (req, res) => {
    const state = await getCmsState();
    const body = req.body as Partial<LabEvent> & {id?: string};
    if (!body.title || typeof body.title !== 'string') {
      res.status(400).json({error: 'Event title is required.'});
      return;
    }

    const startDateTime = body.startDateTime || null;
    const endDateTime = body.endDateTime || startDateTime;
    const requestedStatus = body.status || (startDateTime ? 'scheduled' : 'needs_review');

    if (requestedStatus === 'scheduled' && !startDateTime) {
      res.status(400).json({error: 'Cannot schedule an event publicly without a verified startDateTime.'});
      return;
    }

    const existingIdx = body.id ? state.events.findIndex((e) => e.id === body.id) : -1;
    const record: LabEvent = {
      id: body.id || `evt-admin-${Date.now()}`,
      title: body.title.trim(),
      summary: (body.summary || body.title).trim(),
      description: (body.description || body.summary || body.title).trim(),
      category: body.category || 'Lab Seminar',
      startDateTime,
      endDateTime,
      timezone: body.timezone || 'Europe/Istanbul',
      location: (body.location || 'İBG, Balçova, İzmir').trim(),
      organizer: body.organizer || 'Tozburun Lab / CLARISURGE',
      registrationUrl: body.registrationUrl,
      sourcePostUrl: body.sourcePostUrl,
      relatedProjectId: body.relatedProjectId,
      extractedBy: 'admin-verified',
      status: requestedStatus,
      publishedAt: body.publishedAt || new Date().toISOString(),
    };

    if (existingIdx >= 0) {
      state.events[existingIdx] = record;
    } else {
      state.events.unshift(record);
    }

    await saveCmsState(state);
    res.json({ok: true, event: record});
  });

  app.post('/api/admin/orcid-search', requireAdminAuth, async (req, res) => {
    const name = typeof req.body?.name === 'string' ? req.body.name.trim() : '';
    if (!name) {
      res.status(400).json({error: 'Researcher name is required.'});
      return;
    }
    try {
      const candidates = await searchOrcidCandidatesStrict(name);
      res.json({ok: true, candidates});
    } catch (err) {
      res.status(502).json({error: err instanceof Error ? err.message : 'ORCID lookup failed.'});
    }
  });

  app.post('/api/admin/people/:id/orcid', requireAdminAuth, async (req, res) => {
    const state = await getCmsState();
    const person = state.people.find((p) => p.id === req.params.id);
    if (!person) {
      res.status(404).json({error: 'Team member not found.'});
      return;
    }

    const orcid = typeof req.body?.orcid === 'string' ? req.body.orcid.trim() : '';
    const action = req.body?.action === 'clear' ? 'clear' : 'verify';

    if (action === 'clear' || !orcid) {
      person.orcid = undefined;
      person.orcidStatus = 'unlinked';
      await saveCmsState(state);
      cachedTeam = null;
      res.json({ok: true, person});
      return;
    }

    try {
      const verification = await verifyOrcidIdLive(orcid, person.name);
      if (!verification.valid) {
        res.status(400).json({error: verification.reason});
        return;
      }
      person.orcid = orcid;
      person.orcidStatus = 'verified';
      person.orcidCandidate = undefined;
      person.verifiedRecordNote = `Verified via ORCID Public API v3.0 (${verification.creditName || person.name}).`;
      await saveCmsState(state);
      cachedTeam = null;
      res.json({ok: true, person, verification});
    } catch (err) {
      res.status(502).json({error: err instanceof Error ? err.message : 'ORCID verification error.'});
    }
  });

  app.post('/api/admin/projects', requireAdminAuth, async (req, res) => {
    const state = await getCmsState();
    const kind = req.body?.kind === 'grant' ? 'grant' : 'project';

    if (kind === 'grant') {
      const g = req.body as Partial<InstitutionalGrant>;
      if (!g.title || !g.funder) {
        res.status(400).json({error: 'Grant title and funder are required.'});
        return;
      }
      const record: InstitutionalGrant = {
        id: g.id || `grant-${Date.now()}`,
        funder: g.funder.trim(),
        shortFunder: g.shortFunder || 'TÜBİTAK',
        title: g.title.trim(),
        status: g.status || 'Ongoing',
        startDate: g.startDate,
        endDate: g.endDate,
        startYear: g.startYear ? Number(g.startYear) : undefined,
        endYear: g.endYear ? Number(g.endYear) : undefined,
        updatedAt: new Date().toISOString().slice(0, 10),
        source: g.source || 'Admin Verified Entry',
        grantId: g.grantId,
      };
      const idx = state.ibgGrants.findIndex((item) => item.id === record.id);
      if (idx >= 0) state.ibgGrants[idx] = record;
      else state.ibgGrants.unshift(record);
      await saveCmsState(state);
      res.json({ok: true, grant: record});
      return;
    }

    const p = req.body as Partial<Project>;
    if (!p.title || !p.summary) {
      res.status(400).json({error: 'Project title and summary are required.'});
      return;
    }
    const slug = (p.slug || p.title).toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
    const record: Project = {
      id: p.id || slug,
      slug,
      title: p.title.trim(),
      subtitle: (p.subtitle || p.fundingLabel || 'Tozburun Lab Research Project').trim(),
      fundingLabel: (p.fundingLabel || 'Tozburun Lab Research Grant').trim(),
      grantId: p.grantId,
      grantAmount: p.grantAmount,
      duration: p.duration,
      startDate: p.startDate,
      endDate: p.endDate,
      startYear: p.startYear ? Number(p.startYear) : p.startDate ? Number(p.startDate.slice(0, 4)) : undefined,
      endYear: p.endYear ? Number(p.endYear) : p.endDate ? Number(p.endDate.slice(0, 4)) : undefined,
      updatedAt: new Date().toISOString().slice(0, 10),
      projectStatus: p.projectStatus || 'Ongoing',
      source: p.source || 'Admin Verified Entry',
      hostInstitution: p.hostInstitution || 'İzmir Biomedicine and Genome Center (İBG)',
      summary: p.summary.trim(),
      motivation: p.motivation || p.summary.trim(),
      objectives: Array.isArray(p.objectives) && p.objectives.length > 0 ? p.objectives : [p.summary.trim()],
      methodology: Array.isArray(p.methodology) && p.methodology.length > 0 ? p.methodology : ['Biophotonics experimental validation'],
      externalLinks: Array.isArray(p.externalLinks) ? p.externalLinks : [],
      milestones: Array.isArray(p.milestones) ? p.milestones : [],
      relatedPublicationIds: Array.isArray(p.relatedPublicationIds) ? p.relatedPublicationIds : [],
      featured: Boolean(p.featured),
    };
    const idx = state.projects.findIndex((item) => item.id === record.id);
    if (idx >= 0) state.projects[idx] = record;
    else state.projects.push(record);
    await saveCmsState(state);
    res.json({ok: true, project: record});
  });

  startPeriodicSyncScheduler();

  if (process.env.NODE_ENV !== 'production') {
    const hmrDisabled = process.env.DISABLE_HMR === 'true';
    const vite = await createViteServer({
      server: {
        middlewareMode: true,
        hmr: hmrDisabled ? false : {server: httpServer},
      },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(__dirname, 'dist');
    app.use(express.static(distPath));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  httpServer.listen(PORT, '0.0.0.0', () => {
    console.log(`Tozburun Lab server listening on http://localhost:${PORT}`);
  });
}

startServer();
