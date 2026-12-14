import {InstitutionalGrant, Project} from '../types/content';

export const projects: Project[] = [
  {
    id: 'clarisurge',
    slug: 'clarisurge',
    title: 'CLARISURGE',
    subtitle: 'Advancing Mountable Endoscopic Cap for Precision Oesophageal Mucosal Resurfacing with Non-Thermal Ablation',
    fundingLabel: 'ERC Consolidator Grant (ERC-2024-COG)',
    grantId: 'CORDIS ID 101171563',
    grantAmount: '€1,600,000',
    duration: '60 Months',
    startDate: '2025-05-01',
    endDate: '2030-04-30',
    startYear: 2025,
    endYear: 2030,
    updatedAt: '2026-11-19',
    projectStatus: 'Ongoing',
    source: 'CORDIS EU API (101171563)',
    hostInstitution: 'İzmir Biomedicine and Genome Center (İBG)',
    summary:
      'CLARISURGE develops a next-generation, mountable endoscopic cap platform targeting precancerous mucosal lesions in the esophagus and digestive tract by combining negative-pressure tissue separation, non-thermal irreversible electroporation, and real-time optical imaging.',
    motivation:
      'Early-stage gastrointestinal mucosal pathologies, such as Barrett’s esophagus and superficial dysplastic lesions, require precise removal of abnormal epithelial layers while strictly sparing deeper muscularis tissues to prevent perforation and stricture formation.',
    objectives: [
      'Design a mountable endoscopic cap utilizing controlled negative pressure to isolate superficial mucosal lesions from underlying healthy layers.',
      'Implement non-thermal irreversible electroporation (IRE) protocols to selectively ablate dysplastic mucosa without thermal coagulation injury.',
      'Integrate real-time optical imaging and computational image analysis for concurrent see-and-treat visualization across large mucosal regions in a single session.',
    ],
    methodology: [
      'Negative-pressure vacuum suction geometry modeled for reproducible mucosal fold capture inside standard endoscopic work channels.',
      'Pulsed electric field electrode arrays engineered into the transparent optical cap housing for non-thermal cell membrane permeabilization.',
      'Multi-modal optical diagnostics and AI-assisted tissue margin verification.',
    ],
    externalLinks: [
      {
        label: 'CORDIS EU Project Record (101171563)',
        url: 'https://cordis.europa.eu/project/id/101171563',
        kind: 'cordis',
      },
      {
        label: 'CLARISURGE LinkedIn',
        url: 'https://www.linkedin.com/company/clarisurge-erc-project/home/',
        kind: 'linkedin',
      },
      {
        label: 'CLARISURGE Instagram (@clarisurge)',
        url: 'https://www.instagram.com/clarisurge',
        kind: 'instagram',
      },
    ],
    milestones: [
      {
        phase: 'Phase I · Grant Initiation',
        title: 'ERC-2024-COG Award & Laboratory Infrastructure Expansion',
        description:
          'Horizon Europe Consolidator Grant (Project 101171563) awarded to advance non-thermal endoscopic mucosal resurfacing at İBG.',
        status: 'Completed',
      },
      {
        phase: 'Phase II · Hardware & Optical Prototyping',
        title: 'Mountable Endoscopic Cap & Non-Thermal Ablation Architecture',
        description:
          'Iterative CAD/optical fabrication of vacuum-assisted cap prototypes and preclinical mucosal parameter benchmarking.',
        status: 'Active',
      },
      {
        phase: 'Phase III · Integrated See-and-Treat Validation',
        title: 'Real-Time Optical Imaging & Ex-Vivo / Preclinical Evaluation',
        description:
          'Closed-loop integration of optical lesion mapping with pulsed irreversible electroporation protocols.',
        status: 'Planned',
      },
    ],
    relatedPublicationIds: ['pub-ecbo-2023', 'pub-spie-2023', 'pub-ami-2023'],
    featured: true,
    isClariSurge: true,
  },
  {
    id: 'hybrid-frft-holography',
    slug: 'hybrid-frft-holography',
    title: 'Hybrid FrFT Digital Holographic Microscopy',
    subtitle: 'Single-Workflow Space-Bandwidth Filtering and Numerical Reconstruction for Label-Free Cellular Imaging',
    fundingLabel: 'Tozburun Lab Core Optics Track',
    startDate: '2024-01-01',
    startYear: 2024,
    endYear: 2026,
    updatedAt: '2026-02-01',
    projectStatus: 'Ongoing',
    source: 'Tozburun Lab / SPIE & Optica Records',
    hostInstitution: 'İzmir Biomedicine and Genome Center (İBG)',
    summary:
      'An optical-computational framework utilizing hybrid fractional Fourier transforms (FrFT) to unify spectral filtering and diffraction propagation within a single digital holography pipeline.',
    motivation:
      'Conventional off-axis digital holographic microscopy separates spatial filtering and numerical refocusing into sequential steps that can restrict space-bandwidth utilization.',
    objectives: [
      'Compress filtering and Fresnel propagation into unified fractional Fourier transformations.',
      'Improve quantitative phase reconstruction fidelity for unstained biological cells and optical phantoms.',
    ],
    methodology: [
      'Off-axis Mach-Zehnder interferometric microscopy setup with coherent laser illumination.',
      'Hybrid discrete fractional Fourier transform spectral isolation and phase unwrapping.',
    ],
    externalLinks: [
      {
        label: 'Optics Letters Publication (DOI: 10.1364/OL.575799)',
        url: 'https://doi.org/10.1364/OL.575799',
        kind: 'web',
      },
    ],
    milestones: [
      {
        phase: 'Publication',
        title: 'Published in Optics Letters (2025) & SPIE Quantitative Phase Imaging (2026)',
        description: 'Peer-reviewed validation by Müge Topcu and Serhat Tozburun.',
        status: 'Completed',
      },
    ],
    relatedPublicationIds: ['pub-ol-2025'],
    featured: true,
  },
  {
    id: 'circular-ranging-oct',
    slug: 'circular-ranging-oct',
    title: 'Circular Interferometric Ranging & Stretched-Pulse OCT',
    subtitle: 'Multi-Megahertz Phase-Stable Swept-Source Optical Coherence Tomography Architectures',
    fundingLabel: 'Foundational Biophotonics Instrumentation',
    startDate: '2014-01-01',
    startYear: 2014,
    endYear: 2026,
    updatedAt: '2025-12-01',
    projectStatus: 'Ongoing',
    source: 'Tozburun Lab / USPTO & Peer-Reviewed Archive',
    hostInstitution: 'Tozburun Lab / Collaborative Research',
    summary:
      'High-speed swept-source laser designs and circular ranging interferometry enabling 19 MHz phase-stable Doppler and extended-depth optical coherence tomography.',
    motivation:
      'Capturing rapid microvascular dynamics and wide-field endoscopic tissue volumes requires overcoming traditional A-line acquisition bandwidth limits.',
    objectives: [
      'Achieve multi-megahertz phase-stable swept-wavelength lasing via dispersion-tuned cavities.',
      'Demonstrate circular interferometric ranging with high-extinction complex demodulation.',
    ],
    methodology: [
      'Stretched-pulse mode-locked (SPML) fiber laser sources with chromatic dispersion cavities.',
      'Digital spectral and RF phase-error compensation for complex-conjugate removal.',
    ],
    externalLinks: [
      {
        label: 'Nature Photonics (DOI: 10.1038/s41566-017-0088-x)',
        url: 'https://doi.org/10.1038/s41566-017-0088-x',
        kind: 'web',
      },
    ],
    milestones: [
      {
        phase: 'Benchmarks',
        title: '19 MHz Phase-Stable Doppler & Circular Ranging Validated',
        description: 'Published in Nature Photonics (2018), Biomedical Optics Express (2018), and USPTO 12,212,114 (2025).',
        status: 'Completed',
      },
    ],
    relatedPublicationIds: ['pub-natphot-2018', 'pub-boe-2018', 'pub-oe-2015', 'pub-oe-2014'],
    featured: true,
  },
];

export const ibgFundedProjects: InstitutionalGrant[] = [
  {
    id: 'eu-ongoing-clarisurge',
    funder: 'European Union — R&D (ERC Consolidator Grant)',
    shortFunder: 'European Union',
    title: 'Advancing Mountable Endoscopic Cap for Precision Oesophageal Mucosal Resurfacing with Non-Thermal Ablation',
    status: 'Ongoing',
    grantId: '101171563',
    startDate: '2025-05-01',
    endDate: '2030-04-30',
    startYear: 2025,
    endYear: 2030,
    updatedAt: '2026-11-19',
    source: 'CORDIS EU API / İBG Record',
  },
  {
    id: 'tubitak-fin-photothermal-cap',
    funder: 'The Scientific and Technological Research Council of Turkey (TÜBİTAK) — R&D',
    shortFunder: 'TÜBİTAK',
    title: 'An endoscopic cap that enables precise control of photothermal coagulation depth and positioning',
    status: 'Finished',
    source: 'İBG Record',
  },
  {
    id: 'tubitak-fin-subsampling-oct',
    funder: 'The Scientific and Technological Research Council of Turkey (TÜBİTAK) — R&D',
    shortFunder: 'TÜBİTAK',
    title:
      'Development of Optical-Domain Subsampling Based Optical Coherence Tomography Using a Wavelength Stepped Laser with Two Phase Modulators and Chromatic Dispersion',
    status: 'Finished',
    source: 'İBG Record',
  },
  {
    id: 'tubitak-fin-20mhz-laser',
    funder: 'The Scientific and Technological Research Council of Turkey (TÜBİTAK) — R&D',
    shortFunder: 'TÜBİTAK',
    title: 'All fiber optics, 20-MHz wavelength-swept laser for Optical Coherence Tomography',
    status: 'Finished',
    source: 'İBG Record',
  },
  {
    id: 'tubitak-fin-photothermal-apparatus',
    funder: 'The Scientific and Technological Research Council of Turkey (TÜBİTAK) — R&D',
    shortFunder: 'TÜBİTAK',
    title: 'Development of a New Generation Apparatus Providing Limited Photothermal Ablation',
    status: 'Finished',
    source: 'İBG Record',
  },
  {
    id: 'eu-fin-negative-pressure-capsule',
    funder: 'European Union — R&D',
    shortFunder: 'European Union',
    title: 'Well-Confined Mucosal Laser Ablation with a Negative Pressure Based Endoscopy Capsule',
    status: 'Finished',
    source: 'İBG Record',
  },
  {
    id: 'tubitak-fin-enable',
    funder: 'The Scientific and Technological Research Council of Turkey (TÜBİTAK) — R&D',
    shortFunder: 'TÜBİTAK',
    title: 'ENABLE: Endoscopic Mucosa Ablation Device for Barrett’s Esophagus Using Infrared Lasers',
    status: 'Finished',
    source: 'İBG Record',
  },
  {
    id: 'tubitak-fin-oct-nerve',
    funder: 'The Scientific and Technological Research Council of Turkey (TÜBİTAK) — R&D',
    shortFunder: 'TÜBİTAK',
    title: 'Development of Optical Coherence Tomography Guided Optical Nerve Stimulation System',
    status: 'Finished',
    source: 'İBG Record',
  },
  {
    id: 'tuseb-fin-nonthermal-cap',
    funder: 'Health Institutes of Turkey (TÜSEB) — R&D',
    shortFunder: 'TÜSEB',
    title: 'An endoscopic cap for non-thermal mucosal ablation with accurate ablation limits',
    status: 'Finished',
    source: 'İBG Record',
  },
];

