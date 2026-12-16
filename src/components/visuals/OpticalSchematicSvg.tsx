import React from 'react';
import {useLanguage} from '../../context/LanguageContext';

interface OpticalSchematicSvgProps {
  type: 'oct' | 'holography' | 'endoscopy' | 'nerve' | 'computational';
  title: string;
}

interface ImageSourceCaptionProps {
  title: string;
  sourceUrl: string;
  mediaType?: 'Figure' | 'Video';
}

const ImageSourceCaption: React.FC<ImageSourceCaptionProps> = ({title, sourceUrl, mediaType = 'Figure'}) => {
  const {t} = useLanguage();

  return (
    <figcaption className="px-4 py-3 border-t border-[#E3E6F0] bg-white/85 space-y-1.5">
      <p className="text-[10px] font-mono leading-relaxed text-[#4B556B]">{title}</p>
      <p className="text-[10px] font-mono leading-relaxed text-[#64748B]">
        <span className="font-semibold text-[#4B556B]">{t('Source:', 'Kaynak:')} </span>
        Tozburun Lab. (n.d.). <em>{title}</em> [{mediaType}].{' '}
        <a
          href={sourceUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="underline decoration-[#A294F5] underline-offset-2 hover:text-[#5B35D5]"
        >
          {t('Open source', 'Kaynak sayfasını aç')}
        </a>
        .
      </p>
    </figcaption>
  );
};

export const OpticalSchematicSvg: React.FC<OpticalSchematicSvgProps> = ({type, title}) => {
  const {t} = useLanguage();

  if (type === 'endoscopy') {
    return (
      <figure className="surface-glass rounded-2xl overflow-hidden">
        <div className="optical-grid-bg p-5 flex items-center justify-center">
          <a
            href="https://scholar.google.com/citations?view_op=view_citation&hl=en&user=fenS-CMAAAAJ&sortby=pubdate&citation_for_view=fenS-CMAAAAJ:BqipwSGYUEgC"
            target="_blank"
            rel="noopener noreferrer"
            aria-label={t(
              'Open the related Google Scholar citation',
              'İlgili Google Scholar atıf sayfasını aç'
            )}
            className="block w-full cursor-pointer"
          >
            <img
              src="/assets/aistudio/endoscopic-biophotonics-ablation-figure.png"
              alt={t(
              'Endoscopic cap, thermal ablation profile, and gastrointestinal mucosal histology figure',
              'Endoskopik başlık, termal ablasyon profili ve gastrointestinal mukoza histolojisi görseli'
            )}
              className="w-full h-auto max-h-[420px] object-contain"
            />
          </a>
        </div>
        <ImageSourceCaption
          title={t('Endoscopic Biophotonics & Non-Thermal Ablation', 'Endoskopik Biyofotonik ve Termal Olmayan Ablasyon')}
          sourceUrl="https://scholar.google.com/citations?view_op=view_citation&hl=en&user=fenS-CMAAAAJ&sortby=pubdate&citation_for_view=fenS-CMAAAJ:BqipwSGYUEgC"
        />
      </figure>
    );
  }

  if (type === 'holography') {
    return (
      <figure className="surface-glass rounded-2xl overflow-hidden">
        <div className="optical-grid-bg p-5 flex items-center justify-center">
          <a
            href="https://opg.optica.org/ol/fulltext.cfm?uri=ol-50-24-7436"
            target="_blank"
            rel="noopener noreferrer"
            aria-label={t(
              'Open the related Optica Letters article',
              'İlgili Optica Letters makalesini aç'
            )}
            className="block w-full cursor-pointer"
          >
            <img
              src="/assets/aistudio/digital-holographic-phase-microscopy-figure.png"
              alt={t(
              'Digital holographic recording, FrFT filtering, and complex-field reconstruction figure',
              'Dijital holografik kayıt, FrFT filtreleme ve kompleks alan rekonstrüksiyonu görseli'
            )}
              className="w-full h-auto max-h-[420px] object-contain"
            />
          </a>
        </div>
        <ImageSourceCaption
          title={t('Digital Holographic & Quantitative Phase Microscopy', 'Dijital Holografik ve Kantitatif Faz Mikroskopisi')}
          sourceUrl="https://opg.optica.org/ol/fulltext.cfm?uri=ol-50-24-7436"
        />
      </figure>
    );
  }

  if (type === 'computational') {
    return (
      <figure className="surface-glass rounded-2xl overflow-hidden">
        <div className="optical-grid-bg p-5 flex items-center justify-center">
          <a
            href="https://scholar.google.com/citations?view_op=view_citation&hl=en&user=fenS-CMAAAAJ&sortby=pubdate&citation_for_view=fenS-CMAAAAJ:ldfaerwXgEUC"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Open the related Google Scholar citation"
            className="block w-full cursor-pointer"
          >
            <img
              src="/assets/aistudio/ai-driven-optical-imaging.jpg"
              alt={t(
              'AI-driven optical imaging workflow from sub-scanning to high-quality image generation',
              'Alt taramadan yüksek kaliteli görüntü üretimine yapay zekâ destekli optik görüntüleme iş akışı'
            )}
              className="w-full h-auto max-h-[420px] object-contain"
            />
          </a>
        </div>
        <ImageSourceCaption
          title={t('Computational & AI-Driven Optical Imaging', 'Hesaplamalı ve Yapay Zekâ Destekli Optik Görüntüleme')}
          sourceUrl="https://scholar.google.com/citations?view_op=view_citation&hl=en&user=fenS-CMAAAAJ&sortby=pubdate&citation_for_view=fenS-CMAAAJ:ldfaerwXgEUC"
        />
      </figure>
    );
  }

  if (type === 'oct') {
    return (
      <figure className="surface-glass rounded-2xl overflow-hidden">
        <div className="optical-grid-bg p-5 flex items-center justify-center">
          <a
            href="https://scholar.google.com/citations?view_op=view_citation&hl=en&user=fenS-CMAAAAJ&citation_for_view=fenS-CMAAAAJ:UebtZRa9Y70C"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Open the related Google Scholar citation"
            className="block w-full cursor-pointer"
          >
            <video
              src="/assets/aistudio/optical-coherence-tomography-swept-source-laser.mp4"
            className="w-full h-auto max-h-[420px] object-contain rounded-lg"
            controls
            autoPlay
            loop
            muted
            playsInline
            preload="metadata"
            aria-label={t(
              'Optical coherence tomography and swept-source laser visualization',
              'Optik koherens tomografisi ve süpürmeli kaynak lazer görselleştirmesi'
            )}
            />
          </a>
        </div>
        <ImageSourceCaption
          title={t('Optical Coherence Tomography & Swept-Source Lasers', 'Optik Koherens Tomografi ve Süpürmeli Kaynak Lazerler')}
          sourceUrl="https://scholar.google.com/citations?view_op=view_citation&hl=en&user=fenS-CMAAAAJ&citation_for_view=fenS-CMAAAJ:UebtZRa9Y70C"
          mediaType="Video"
        />
      </figure>
    );
  }

  if (type === 'nerve') {
    return (
      <figure className="surface-glass rounded-2xl overflow-hidden">
        <div className="optical-grid-bg p-5 flex items-center justify-center">
          <a
            href="https://www.youtube.com/watch?v=qpodyPDQSBs"
            target="_blank"
            rel="noopener noreferrer"
            aria-label={t(
              'Open the related YouTube video',
              'İlgili YouTube videosunu aç'
            )}
            className="block w-full cursor-pointer"
          >
            <video
              src="/assets/aistudio/laser-tissue-optical-nerve-stimulation.mp4"
              className="w-full h-auto max-h-[420px] object-contain rounded-lg"
              controls
              autoPlay
              loop
              muted
              playsInline
              preload="metadata"
              aria-label={t(
                'Laser-tissue interactions and optical nerve stimulation visualization',
                'Lazer-doku etkileşimleri ve optik sinir uyarımı görselleştirmesi'
              )}
            />
          </a>
        </div>
        <ImageSourceCaption
          title={t('Laser-Tissue Interactions & Optical Nerve Stimulation', 'Lazer-Doku Etkileşimleri ve Optik Sinir Uyarımı')}
          sourceUrl="https://www.youtube.com/watch?v=qpodyPDQSBs"
          mediaType="Video"
        />
      </figure>
    );
  }

  return (
    <figure className="surface-glass rounded-2xl overflow-hidden">
      <div className="optical-grid-bg p-5 flex items-center justify-center">
        <svg
          viewBox="0 0 380 185"
          className="w-full h-auto max-h-[180px]"
          role="img"
          aria-label={`${t('Conceptual diagram', 'Kavramsal şema')}: ${title}`}
        >
          <defs>
            <marker id="smArrowOrange" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
              <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="#EA580C" />
            </marker>
            <marker id="smArrowViolet" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
              <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="#6D4AE8" />
            </marker>
            <marker id="smArrowNavy" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
              <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="#080F3D" />
            </marker>
          </defs>

          {false && (
            <>
              <line x1="20" y1="92" x2="310" y2="92" stroke="#E3E6F0" strokeWidth="1" strokeDasharray="3 3" />
              <rect x="20" y="74" width="60" height="36" fill="#FFFFFF" stroke="#080F3D" strokeWidth="1.2" />
              <text x="50" y="95" textAnchor="middle" className="fill-[#080F3D] text-[8px] font-mono font-semibold">
                SPML LASER
              </text>
              <line x1="80" y1="92" x2="154" y2="92" stroke="#6D4AE8" strokeWidth="1.3" markerEnd="url(#smArrowViolet)" />
              <rect x="158" y="70" width="44" height="44" fill="#FFFFFF" stroke="#080F3D" strokeWidth="1.2" />
              <line x1="158" y1="114" x2="202" y2="70" stroke="#080F3D" strokeWidth="1" />
              <text x="148" y="64" textAnchor="end" className="fill-[#080F3D] text-[7.5px] font-mono">
                BS 50:50
              </text>
              <line x1="177" y1="70" x2="177" y2="28" stroke="#EA580C" strokeWidth="1.1" markerEnd="url(#smArrowOrange)" />
              <line x1="183" y1="24" x2="183" y2="66" stroke="#EA580C" strokeWidth="1" strokeDasharray="3 2" markerEnd="url(#smArrowOrange)" />
              <rect x="152" y="16" width="56" height="7" fill="#080F3D" />
              <text x="214" y="23" className="fill-[#4B556B] text-[7px] font-mono">
                REF. MIRROR
              </text>
              <line x1="202" y1="88" x2="298" y2="88" stroke="#6D4AE8" strokeWidth="1.3" markerEnd="url(#smArrowViolet)" />
              <line x1="302" y1="96" x2="206" y2="96" stroke="#080F3D" strokeWidth="1" strokeDasharray="3 2" markerEnd="url(#smArrowNavy)" />
              <rect x="304" y="56" width="38" height="72" fill="#FAF9FE" stroke="#080F3D" strokeWidth="1.1" />
              <line x1="316" y1="56" x2="316" y2="128" stroke="#94A3B8" strokeWidth="0.75" />
              <line x1="329" y1="56" x2="329" y2="128" stroke="#94A3B8" strokeWidth="0.75" />
              <text x="323" y="141" textAnchor="middle" className="fill-[#4B556B] text-[7px] font-mono">
                TISSUE
              </text>
              <line x1="180" y1="114" x2="180" y2="148" stroke="#080F3D" strokeWidth="1.1" markerEnd="url(#smArrowNavy)" />
              <rect x="138" y="152" width="84" height="20" fill="#FFFFFF" stroke="#080F3D" strokeWidth="1" />
              <text x="180" y="165" textAnchor="middle" className="fill-[#080F3D] text-[7.5px] font-mono">
                BPD INTERFEROGRAM
              </text>
            </>
          )}

          {false && (
            <>
              <circle cx="88" cy="92" r="34" fill="none" stroke="#6D4AE8" strokeWidth="1" />
              <circle cx="88" cy="92" r="22" fill="none" stroke="#EA580C" strokeWidth="0.9" strokeDasharray="3 2" />
              <circle cx="88" cy="92" r="10" fill="#A294F5" fillOpacity="0.2" stroke="#080F3D" strokeWidth="1" />
              <text x="88" y="142" textAnchor="middle" className="fill-[#4B556B] text-[7.5px] font-mono">
                OFF-AXIS HOLOGRAM
              </text>
              <line x1="122" y1="92" x2="196" y2="92" stroke="#080F3D" strokeWidth="1.2" markerEnd="url(#smArrowNavy)" />
              <rect x="200" y="50" width="64" height="84" fill="#FFFFFF" stroke="#080F3D" strokeWidth="1.2" />
              <text x="232" y="90" textAnchor="middle" className="fill-[#080F3D] text-[8.5px] font-mono font-semibold">
                FrFT(α)
              </text>
              <text x="232" y="103" textAnchor="middle" className="fill-[#4B556B] text-[7px] font-mono">
                FILTERING
              </text>
              <line x1="264" y1="92" x2="300" y2="92" stroke="#6D4AE8" strokeWidth="1.2" markerEnd="url(#smArrowViolet)" />
              <path d="M 304 56 L 342 56 L 342 128 L 304 128 Z" fill="#FAF9FE" stroke="#080F3D" strokeWidth="1.1" />
              <path d="M 309 108 Q 323 70 337 108" fill="none" stroke="#EA580C" strokeWidth="1.3" />
              <text x="323" y="142" textAnchor="middle" className="fill-[#4B556B] text-[7.5px] font-mono">
                PHASE Δφ(x,y)
              </text>
            </>
          )}

          {false && (
            <>
              <rect x="26" y="72" width="136" height="34" fill="#FFFFFF" stroke="#080F3D" strokeWidth="1.2" />
              <text x="94" y="64" textAnchor="middle" className="fill-[#4B556B] text-[7px] font-mono">
                ENDOSCOPE CHANNEL
              </text>
              <path d="M 162 54 L 236 54 L 250 68 L 250 110 L 236 124 L 162 124 Z" fill="#FFFFFF" stroke="#080F3D" strokeWidth="1.2" />
              <line x1="34" y1="84" x2="230" y2="84" stroke="#6D4AE8" strokeWidth="1.1" markerEnd="url(#smArrowViolet)" />
              <line x1="230" y1="96" x2="184" y2="96" stroke="#EA580C" strokeWidth="1.1" strokeDasharray="3 2" markerEnd="url(#smArrowOrange)" />
              <ellipse cx="262" cy="89" rx="16" ry="34" fill="#F97316" fillOpacity="0.16" stroke="#C2410C" strokeWidth="1.1" />
              <path d="M 282 36 Q 266 89 282 142" fill="none" stroke="#C2410C" strokeWidth="1.6" />
              <path d="M 302 36 Q 290 89 302 142" fill="none" stroke="#080F3D" strokeWidth="1" strokeDasharray="3 3" />
              <text x="206" y="156" textAnchor="middle" className="fill-[#080F3D] text-[7.5px] font-mono">
                MOUNTABLE CAP · VACUUM (-ΔP) + NON-THERMAL IRE
              </text>
            </>
          )}

          {false && (
            <>
              <rect x="24" y="78" width="70" height="24" fill="#FFFFFF" stroke="#080F3D" strokeWidth="1.1" />
              <text x="59" y="93" textAnchor="middle" className="fill-[#080F3D] text-[8px] font-mono font-semibold">
                1505 nm LASER
              </text>
              <line x1="94" y1="90" x2="210" y2="90" stroke="#EA580C" strokeWidth="1.4" markerEnd="url(#smArrowOrange)" />
              <text x="152" y="81" textAnchor="middle" className="fill-[#C2410C] text-[7px] font-mono">
                IR RADIATION
              </text>
              <path d="M 238 36 C 248 68 248 112 238 144" fill="none" stroke="#080F3D" strokeWidth="1.6" />
              <path d="M 250 36 C 260 68 260 112 250 144" fill="none" stroke="#080F3D" strokeWidth="1.6" />
              <circle cx="244" cy="90" r="16" fill="#F97316" fillOpacity="0.16" stroke="#C2410C" strokeWidth="1" />
              <text x="244" y="160" textAnchor="middle" className="fill-[#4B556B] text-[7px] font-mono">
                VAGUS NERVE BUNDLE
              </text>
              <line x1="264" y1="90" x2="290" y2="90" stroke="#6D4AE8" strokeWidth="1.1" markerEnd="url(#smArrowViolet)" />
              <path d="M 296 90 Q 310 58 320 90 T 348 90" fill="none" stroke="#6D4AE8" strokeWidth="1.3" />
              <text x="322" y="118" textAnchor="middle" className="fill-[#5B35D5] text-[7.5px] font-mono">
                CNAP RESPONSE
              </text>
            </>
          )}

          {type === 'computational' && (
            <>
              <rect x="26" y="48" width="74" height="82" fill="#FFFFFF" stroke="#080F3D" strokeWidth="1.1" />
              <circle cx="63" cy="89" r="18" fill="#A294F5" fillOpacity="0.22" stroke="#6D4AE8" strokeWidth="1" />
              <text x="63" y="148" textAnchor="middle" className="fill-[#4B556B] text-[7.5px] font-mono">
                H&amp;E HISTOLOGY INPUT
              </text>

              <line x1="100" y1="89" x2="140" y2="89" stroke="#080F3D" strokeWidth="1.1" markerEnd="url(#smArrowNavy)" />
              <polygon points="144,48 224,65 224,113 144,130" fill="#FAF9FE" stroke="#080F3D" strokeWidth="1.2" />
              <text x="184" y="88" textAnchor="middle" className="fill-[#080F3D] text-[8.5px] font-mono font-semibold">
                cGAN
              </text>
              <text x="184" y="100" textAnchor="middle" className="fill-[#4B556B] text-[7px] font-mono">
                TRANSLATION
              </text>
              <line x1="224" y1="89" x2="266" y2="89" stroke="#6D4AE8" strokeWidth="1.2" markerEnd="url(#smArrowViolet)" />

              <rect x="270" y="48" width="74" height="82" fill="#080F3D" stroke="#080F3D" strokeWidth="1.1" />
              <circle cx="307" cy="89" r="18" fill="none" stroke="#F97316" strokeWidth="1.2" />
              <circle cx="307" cy="89" r="9" fill="none" stroke="#A294F5" strokeWidth="0.9" strokeDasharray="2 2" />
              <text x="307" y="148" textAnchor="middle" className="fill-[#4B556B] text-[7.5px] font-mono">
                VIRTUAL DARK-FIELD
              </text>
            </>
          )}
        </svg>
      </div>
      <figcaption className="px-4 py-2.5 border-t border-[#E3E6F0] bg-white/85 text-[11px] font-mono text-[#4B556B]">
        {t('Conceptual Optical Schematic', 'Kavramsal Optik Şema')} · {title}
      </figcaption>
    </figure>
  );
};
