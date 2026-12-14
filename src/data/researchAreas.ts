import {ResearchArea} from '../types/content';

export const researchAreas: ResearchArea[] = [
  {
    id: 'oct-swept-source',
    slug: 'optical-coherence-tomography',
    index: '01',
    title: 'Optical Coherence Tomography & Swept-Source Lasers',
    shortTitle: 'Optical Coherence Tomography',
    summary:
      'High-speed swept-wavelength laser architectures, phase-stable Doppler imaging, and circular interferometric ranging for cross-sectional subsurface tissue visualization.',
    technicalOverview:
      'Our optical coherence tomography (OCT) research develops dispersion-based wavelength-swept sources, stretched-pulse mode-locked lasers, and RF/spectral error compensation algorithms to achieve multi-megahertz A-line rates and sub-millimeter axial profiling across biological tissues.',
    opticalPrinciples: [
      'Circular interferometric ranging and complex demodulation',
      'Stretched-pulse mode-locked laser phase stability at 19 MHz',
      'Dispersion-engineered wavelength-stepped laser cavities',
    ],
    keyMetrics: [
      {label: 'Line Rate Benchmark', value: '19.0', unit: 'MHz'},
      {label: 'Operating Band', value: '1310 / 1550', unit: 'nm'},
      {label: 'Interferometry', value: 'Phase-Stable', unit: 'Doppler'},
    ],
    schematicType: 'oct',
    relatedProjectIds: ['clarisurge', 'circular-ranging-oct'],
    relatedPublicationIds: ['pub-natphot-2018', 'pub-boe-2018', 'pub-oe-2015', 'pub-oe-2014'],
    usesAuthenticPhoto: true,
  },
  {
    id: 'digital-holography',
    slug: 'digital-holography',
    index: '02',
    title: 'Digital Holographic & Quantitative Phase Microscopy',
    shortTitle: 'Digital Holography',
    summary:
      'Label-free wide-field holographic reconstruction and fractional Fourier domain filtering for cellular imaging and tissue thermal boundary assessment.',
    technicalOverview:
      'By recording optical interference patterns on digital sensor arrays and applying hybrid fractional Fourier transform (FrFT) filtering, the group isolates twin-image artifacts and reconstructs complex optical wavefronts of living cells and treated tissue layers without exogenous staining.',
    opticalPrinciples: [
      'Hybrid fractional Fourier transform spatial-frequency filtering',
      'Space-bandwidth product optimization in off-axis holography',
      'Label-free refractive index and phase-shift mapping',
    ],
    keyMetrics: [
      {label: 'Contrast Mode', value: 'Label-Free', unit: 'Quantitative Phase'},
      {label: 'Transform Domain', value: 'FrFT', unit: 'Hybrid Filtering'},
      {label: 'Field Coverage', value: 'Wide-Field', unit: 'Complex Field'},
    ],
    schematicType: 'holography',
    relatedProjectIds: ['clarisurge'],
    relatedPublicationIds: ['pub-ol-2025'],
  },
  {
    id: 'endoscopic-biophotonics',
    slug: 'endoscopic-biophotonics',
    index: '03',
    title: 'Endoscopic Biophotonics & Non-Thermal Ablation',
    shortTitle: 'Endoscopic Biophotonics',
    summary:
      'Mountable endoscopic cap architectures combining vacuum-assisted mucosal separation, irreversible electroporation, and concurrent optical guidance.',
    technicalOverview:
      'Anchored by the Horizon Europe ERC Consolidator Grant CLARISURGE, this research track designs precision mountable endoscopic caps that isolate superficial gastrointestinal lesions via negative pressure and apply controlled non-thermal irreversible electroporation (IRE) paired with optical monitoring.',
    opticalPrinciples: [
      'See-and-treat optical diagnostic + therapeutic integration',
      'Negative-pressure mucosal isolation geometry',
      'Non-thermal irreversible electroporation vs. laser thermal confinement',
    ],
    keyMetrics: [
      {label: 'ERC Grant', value: '101171563', unit: 'Horizon Europe'},
      {label: 'Ablation Modality', value: 'Non-Thermal', unit: 'IRE'},
      {label: 'Clinical Target', value: 'Esophageal', unit: 'Mucosa'},
    ],
    schematicType: 'endoscopy',
    relatedProjectIds: ['clarisurge'],
    relatedPublicationIds: ['pub-ecbo-2023', 'pub-spie-2023'],
  },
  {
    id: 'laser-tissue-nerve',
    slug: 'laser-tissue-interactions',
    index: '04',
    title: 'Laser-Tissue Interactions & Optical Nerve Stimulation',
    shortTitle: 'Optical Nerve Stimulation',
    summary:
      'Subsurface infrared laser modulation of peripheral and autonomic nerves alongside controlled optical thermal coagulation studies.',
    technicalOverview:
      'We investigate wavelength-selective near-infrared laser irradiation (1490–1505 nm) for contact-free optical stimulation and intra-operative identification of nerve bundles, as well as finite-depth thermal modeling for mucosal resurfacing.',
    opticalPrinciples: [
      'Water-absorption-matched infrared excitation (1490–1505 nm)',
      'Subsurface optical nerve stimulation without mechanical contact',
      'Depth-limited mucosal laser thermal profiles',
    ],
    keyMetrics: [
      {label: 'Excitation λ', value: '1505', unit: 'nm'},
      {label: 'Target Model', value: 'Vagus & Cavernous', unit: 'Nerves'},
      {label: 'Control', value: 'Depth-Limited', unit: 'Thermal'},
    ],
    schematicType: 'nerve',
    relatedProjectIds: ['clarisurge'],
    relatedPublicationIds: ['pub-jbio-2022', 'pub-spie-2023'],
  },
  {
    id: 'computational-imaging',
    slug: 'computational-imaging',
    index: '05',
    title: 'Computational & AI-Driven Optical Imaging',
    shortTitle: 'Computational Imaging',
    summary:
      'Machine learning and generative adversarial networks for virtual dark-field synthesis, confocal resolution enhancement, and real-time tissue classification.',
    technicalOverview:
      'To bridge raw photonic sensor output and clinical interpretability, the lab develops conditional generative adversarial networks (cGANs) and physics-informed reconstruction pipelines that predict dark-field contrast from standard histopathology and enhance confocal image fidelity.',
    opticalPrinciples: [
      'Conditional GAN image-to-image optical contrast translation',
      'Physics-informed phase and speckle denoising',
      'Real-time dynamic thermal and endoscopic frame analysis',
    ],
    keyMetrics: [
      {label: 'Architecture', value: 'cGAN', unit: 'Virtual Staining'},
      {label: 'Modality', value: 'Dark-Field & Confocal', unit: 'Synthesis'},
      {label: 'Pipeline', value: 'Real-Time', unit: 'Inference'},
    ],
    schematicType: 'computational',
    relatedProjectIds: ['clarisurge'],
    relatedPublicationIds: ['pub-ami-2023', 'pub-ol-2025'],
  },
];

const researchAreaOrder = [
  'endoscopic-biophotonics',
  'oct-swept-source',
  'digital-holography',
  'laser-tissue-nerve',
  'computational-imaging',
];

researchAreas.sort((a, b) => researchAreaOrder.indexOf(a.id) - researchAreaOrder.indexOf(b.id));
researchAreas.forEach((area, index) => {
  area.index = String(index + 1).padStart(2, '0');
});
