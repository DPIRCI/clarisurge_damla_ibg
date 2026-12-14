import React, {useState} from 'react';

type OpticalMode = 'oct' | 'holography' | 'endoscopy';

const MODE_DETAILS: Record<
  OpticalMode,
  {
    label: string;
    caption: string;
    wavelength: string;
    architecture: string;
    detector: string;
  }
> = {
  oct: {
    label: 'Swept-Source OCT',
    caption:
      'Conceptual Optical Schematic — Full Michelson Interferometer Beam Path (Source → Beam Splitter → Reference & Sample Arms → Detection)',
    wavelength: 'λ₀ = 1310 nm · Swept',
    architecture: '50:50 Beam Splitter + Reference Mirror + Objective Lens',
    detector: 'Balanced Photodetector (RF Demodulation)',
  },
  holography: {
    label: 'Digital Holography',
    caption:
      'Conceptual Optical Schematic — Complete Off-Axis Mach-Zehnder Wavefront Path & Hybrid FrFT Phase Reconstruction',
    wavelength: 'λ₀ = 532 / 633 nm · Coherent',
    architecture: 'Off-Axis Reference & Object Arms + Beam Combiner',
    detector: 'CMOS Sensor · Hybrid FrFT Filter',
  },
  endoscopy: {
    label: 'Endoscopic Cap',
    caption:
      'Conceptual Optical Schematic — Endoscopic Delivery Path, Vacuum-Assisted Mucosal Isolation (-ΔP) & Non-Thermal IRE Field',
    wavelength: 'Multi-Modal Optical Guidance',
    architecture: 'Mountable Endoscopic Cap + Negative Pressure + IRE Array',
    detector: 'Real-Time Optical Margin Feedback',
  },
};

export const OpticalHeroDiagram: React.FC = () => {
  const [mode, setMode] = useState<OpticalMode>('oct');
  const active = MODE_DETAILS[mode];

  return (
    <figure className="surface-glass rounded-2xl overflow-hidden">
      <div className="px-4 py-3 border-b border-[#E3E6F0] flex flex-wrap items-center justify-between gap-3 bg-gradient-to-r from-[#FAF9FE]/90 via-white/85 to-[#FFF9F5]/90">
        <span className="font-mono text-xs text-[#5B35D5]">Optical Geometry Inspector</span>
        <div className="flex items-center gap-1 p-1 bg-white/90 border border-[#E3E6F0] rounded-lg">
          {(Object.keys(MODE_DETAILS) as OpticalMode[]).map((key) => {
            const isSelected = mode === key;
            return (
              <button
                key={key}
                type="button"
                onClick={() => setMode(key)}
                className={`px-2.5 py-1 text-xs font-medium rounded-md transition-all whitespace-nowrap shrink-0 ${
                  isSelected
                    ? 'bg-gradient-to-r from-[#080F3D] via-[#4A2EB6] to-[#6D4AE8] text-white shadow-sm'
                    : 'text-[#4B556B] hover:text-[#080F3D]'
                }`}
              >
                {MODE_DETAILS[key].label}
              </button>
            );
          })}
        </div>
      </div>

      <div className="relative optical-grid-bg px-3 py-4 sm:px-5 sm:py-5">
        <svg
          viewBox="0 0 840 330"
          className="w-full h-auto max-h-[340px]"
          role="img"
          aria-label={active.caption}
        >
          <defs>
            <pattern id="microTicks" width="40" height="40" patternUnits="userSpaceOnUse">
              <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#DDE4EF" strokeWidth="0.6" />
            </pattern>
            <marker id="arrowCyan" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
              <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="#0889A6" />
            </marker>
            <marker id="arrowViolet" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
              <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="#6D5BD0" />
            </marker>
            <marker id="arrowNavy" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
              <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="#080F3D" />
            </marker>
            <marker id="arrowCoral" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
              <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="#D45843" />
            </marker>
          </defs>

          <rect x="0" y="0" width="840" height="330" fill="url(#microTicks)" opacity="0.45" />

          {/* ==================== MODE 1: SWEPT-SOURCE OCT ==================== */}
          {mode === 'oct' && (
            <>
              {/* Optical axis reference line */}
              <line x1="28" y1="158" x2="612" y2="158" stroke="#CBD5E1" strokeWidth="0.75" strokeDasharray="4 4" />

              {/* 1. Light Source */}
              <rect x="24" y="132" width="96" height="52" rx="2" fill="#FFFFFF" stroke="#080F3D" strokeWidth="1.25" />
              <text x="72" y="154" textAnchor="middle" className="fill-[#080F3D] text-[10px] font-mono font-semibold">
                LIGHT SOURCE
              </text>
              <text x="72" y="169" textAnchor="middle" className="fill-[#52607A] text-[8.5px] font-mono">
                SPML SWEPT LASER
              </text>

              {/* Incident Diverging/Input Ray -> L1 */}
              <line
                x1="120"
                y1="158"
                x2="176"
                y2="158"
                stroke="#0889A6"
                strokeWidth="1.5"
                markerEnd="url(#arrowCyan)"
              />
              <line x1="120" y1="154" x2="180" y2="140" stroke="#18C8ED" strokeWidth="0.85" strokeDasharray="3 3" />
              <line x1="120" y1="162" x2="180" y2="176" stroke="#18C8ED" strokeWidth="0.85" strokeDasharray="3 3" />

              {/* 2. Collimation Lens L1 */}
              <ellipse
                cx="184"
                cy="158"
                rx="7"
                ry="34"
                fill="#18C8ED"
                fillOpacity="0.14"
                stroke="#0889A6"
                strokeWidth="1.25"
              />
              <text x="184" y="206" textAnchor="middle" className="fill-[#080F3D] text-[8.5px] font-mono font-medium">
                COLLIMATION
              </text>
              <text x="184" y="217" textAnchor="middle" className="fill-[#52607A] text-[8px] font-mono">
                LENS (L1)
              </text>

              {/* Collimated Beam + Wavefronts -> Beam Splitter */}
              <line
                x1="191"
                y1="158"
                x2="334"
                y2="158"
                stroke="#0889A6"
                strokeWidth="1.5"
                markerEnd="url(#arrowCyan)"
              />
              <line x1="191" y1="142" x2="338" y2="142" stroke="#18C8ED" strokeWidth="0.85" className="animate-beam-trace" />
              <line x1="191" y1="174" x2="338" y2="174" stroke="#18C8ED" strokeWidth="0.85" className="animate-beam-trace" />
              <text x="264" y="132" textAnchor="middle" className="fill-[#0889A6] text-[8px] font-mono">
                COLLIMATED BEAM
              </text>
              <g className="animate-wavefront">
                {[228, 246, 264, 282].map((cx) => (
                  <path
                    key={cx}
                    d={`M ${cx} 142 Q ${cx + 7} 158 ${cx} 174`}
                    fill="none"
                    stroke="#0889A6"
                    strokeWidth="0.8"
                    strokeOpacity="0.55"
                  />
                ))}
              </g>

              {/* 3. 50:50 Beam Splitter Cube */}
              <rect
                x="338"
                y="128"
                width="60"
                height="60"
                fill="#FFFFFF"
                fillOpacity="0.92"
                stroke="#080F3D"
                strokeWidth="1.35"
              />
              <line x1="338" y1="188" x2="398" y2="128" stroke="#080F3D" strokeWidth="1.15" />
              <text x="312" y="114" textAnchor="middle" className="fill-[#080F3D] text-[8.5px] font-mono font-semibold">
                50:50 BEAM SPLITTER
              </text>
              <text x="307" y="124" textAnchor="middle" className="fill-[#52607A] text-[7.5px] font-mono">
                (SPLITS &amp; RECOMBINES)
              </text>

              {/* 4. Reference Arm (Outgoing Up & Returning Down) */}
              <rect x="330" y="34" width="76" height="10" fill="#080F3D" />
              <text x="415" y="42" className="fill-[#080F3D] text-[8.5px] font-mono font-semibold">
                REFERENCE MIRROR
              </text>
              {/* Outgoing Up */}
              <line
                x1="364"
                y1="128"
                x2="364"
                y2="48"
                stroke="#6D5BD0"
                strokeWidth="1.25"
                markerEnd="url(#arrowViolet)"
              />
              {/* Reflected Down */}
              <line
                x1="374"
                y1="44"
                x2="374"
                y2="124"
                stroke="#6D5BD0"
                strokeWidth="1.2"
                strokeDasharray="4 3"
                markerEnd="url(#arrowViolet)"
              />
              <text x="424" y="84" className="fill-[#5B4BC4] text-[8px] font-mono">
                REFERENCE ARM
              </text>
              <text x="424" y="95" className="fill-[#52607A] text-[7.5px] font-mono">
                (OUTGOING &amp; REFLECTED)
              </text>

              {/* 5. Sample Arm (Outgoing Right -> Objective Lens -> Focusing Cone -> Tissue) */}
              <line
                x1="398"
                y1="154"
                x2="510"
                y2="154"
                stroke="#0889A6"
                strokeWidth="1.4"
                markerEnd="url(#arrowCyan)"
              />
              <text x="456" y="144" textAnchor="middle" className="fill-[#0889A6] text-[8px] font-mono">
                SAMPLE ARM
              </text>
              {/* Backscattered Return Beam */}
              <line
                x1="513"
                y1="164"
                x2="402"
                y2="164"
                stroke="#080F3D"
                strokeWidth="1.1"
                strokeDasharray="4 3"
                markerEnd="url(#arrowNavy)"
              />
              <text x="456" y="177" textAnchor="middle" className="fill-[#080F3D] text-[7.5px] font-mono">
                BACKSCATTERED SIGNAL
              </text>

              {/* Objective Lens (L2) */}
              <ellipse
                cx="520"
                cy="158"
                rx="6.5"
                ry="34"
                fill="#18C8ED"
                fillOpacity="0.14"
                stroke="#0889A6"
                strokeWidth="1.25"
              />
              <text x="520" y="206" textAnchor="middle" className="fill-[#080F3D] text-[8.5px] font-mono font-medium">
                OBJECTIVE
              </text>
              <text x="520" y="217" textAnchor="middle" className="fill-[#52607A] text-[8px] font-mono">
                LENS (L2)
              </text>

              {/* Focusing Cone */}
              <polygon
                points="526,128 622,158 526,188"
                fill="#18C8ED"
                fillOpacity="0.08"
                stroke="none"
              />
              <line x1="526" y1="128" x2="622" y2="158" stroke="#0889A6" strokeWidth="1" />
              <line x1="526" y1="188" x2="622" y2="158" stroke="#0889A6" strokeWidth="1" />
              <text x="576" y="121" textAnchor="middle" className="fill-[#0889A6] text-[8px] font-mono">
                FOCUSING CONE
              </text>
              <text x="576" y="131" textAnchor="middle" className="fill-[#52607A] text-[7.5px] font-mono">
                (FOCUSED BEAM)
              </text>

              {/* Biological Tissue Layers */}
              <rect x="622" y="102" width="44" height="112" fill="#F6F8FC" stroke="#080F3D" strokeWidth="1.25" />
              <line x1="636" y1="102" x2="636" y2="214" stroke="#94A3B8" strokeWidth="0.75" strokeDasharray="2 2" />
              <line x1="651" y1="102" x2="651" y2="214" stroke="#94A3B8" strokeWidth="0.75" strokeDasharray="2 2" />
              <circle cx="622" cy="158" r="2.5" fill="#0889A6" />
              <text x="644" y="92" textAnchor="middle" className="fill-[#080F3D] text-[8.5px] font-mono font-semibold">
                TISSUE LAYERS
              </text>
              <text x="644" y="228" textAnchor="middle" className="fill-[#52607A] text-[7.5px] font-mono">
                DEPTH PROFILE (z)
              </text>

              {/* 6. Recombined Detection Path -> Balanced Photodetector */}
              <line
                x1="368"
                y1="188"
                x2="368"
                y2="274"
                stroke="#080F3D"
                strokeWidth="1.3"
                markerEnd="url(#arrowNavy)"
              />
              <line
                x1="368"
                y1="274"
                x2="652"
                y2="274"
                stroke="#080F3D"
                strokeWidth="1.3"
                markerEnd="url(#arrowNavy)"
              />
              <text x="506" y="264" textAnchor="middle" className="fill-[#080F3D] text-[8px] font-mono font-medium">
                RECOMBINED INTERFERENCE BEAM (REFERENCE + SAMPLE)
              </text>

              {/* Balanced Photodetector & Interferogram Readout */}
              <rect x="656" y="246" width="154" height="58" rx="2" fill="#FFFFFF" stroke="#080F3D" strokeWidth="1.3" />
              <text x="733" y="264" textAnchor="middle" className="fill-[#080F3D] text-[9px] font-mono font-semibold">
                BALANCED PHOTODETECTOR
              </text>
              <text x="733" y="275" textAnchor="middle" className="fill-[#52607A] text-[7.5px] font-mono">
                INTERFEROGRAM → FFT A-SCAN
              </text>
              <path
                d="M 674 292 Q 684 282 694 292 T 714 292 T 734 292 T 754 292 T 774 292 T 794 292"
                fill="none"
                stroke="#0889A6"
                strokeWidth="1.2"
              />
            </>
          )}

          {/* ==================== MODE 2: DIGITAL HOLOGRAPHY ==================== */}
          {mode === 'holography' && (
            <>
              {/* Optical axis */}
              <line x1="24" y1="200" x2="574" y2="200" stroke="#CBD5E1" strokeWidth="0.75" strokeDasharray="4 4" />

              {/* 1. Coherent Laser Source */}
              <rect x="24" y="174" width="92" height="52" rx="2" fill="#FFFFFF" stroke="#080F3D" strokeWidth="1.25" />
              <text x="70" y="196" textAnchor="middle" className="fill-[#080F3D] text-[9.5px] font-mono font-semibold">
                COHERENT LASER
              </text>
              <text x="70" y="211" textAnchor="middle" className="fill-[#52607A] text-[8px] font-mono">
                532 / 633 nm
              </text>

              {/* Source -> Collimation Lens */}
              <line x1="116" y1="200" x2="156" y2="200" stroke="#0889A6" strokeWidth="1.4" markerEnd="url(#arrowCyan)" />
              <ellipse cx="164" cy="200" rx="6" ry="30" fill="#18C8ED" fillOpacity="0.14" stroke="#0889A6" strokeWidth="1.2" />
              <text x="164" y="244" textAnchor="middle" className="fill-[#080F3D] text-[8px] font-mono font-medium">
                COLLIMATOR (L1)
              </text>

              {/* Collimated Beam -> BS1 */}
              <line x1="170" y1="200" x2="226" y2="200" stroke="#0889A6" strokeWidth="1.4" markerEnd="url(#arrowCyan)" />

              {/* 2. First Beam Splitter (BS1) */}
              <rect x="230" y="176" width="48" height="48" fill="#FFFFFF" stroke="#080F3D" strokeWidth="1.25" />
              <line x1="230" y1="224" x2="278" y2="176" stroke="#080F3D" strokeWidth="1.1" />
              <text x="254" y="240" textAnchor="middle" className="fill-[#080F3D] text-[8.5px] font-mono font-semibold">
                BEAM SPLITTER (BS1)
              </text>

              {/* 3. Upper Off-Axis Reference Arm */}
              {/* Up to Mirror M1 */}
              <line x1="254" y1="176" x2="254" y2="74" stroke="#6D5BD0" strokeWidth="1.3" markerEnd="url(#arrowViolet)" />
              <line x1="239" y1="54" x2="269" y2="84" stroke="#080F3D" strokeWidth="2.2" />
              <text x="226" y="54" textAnchor="end" className="fill-[#080F3D] text-[8px] font-mono font-semibold">
                MIRROR (M1)
              </text>

              {/* Horizontal Reference Wave -> Mirror M2 */}
              <line x1="254" y1="69" x2="508" y2="69" stroke="#6D5BD0" strokeWidth="1.35" markerEnd="url(#arrowViolet)" />
              <text x="384" y="58" textAnchor="middle" className="fill-[#5B4BC4] text-[8.5px] font-mono font-medium">
                OFF-AXIS REFERENCE WAVE (PLANE WAVE)
              </text>
              <line x1="498" y1="54" x2="528" y2="84" stroke="#080F3D" strokeWidth="2.2" />
              <text x="536" y="60" className="fill-[#080F3D] text-[8px] font-mono font-semibold">
                MIRROR (M2)
              </text>

              {/* Angled Reference Wave onto Beam Combiner / CMOS Sensor */}
              <line
                x1="513"
                y1="69"
                x2="564"
                y2="176"
                stroke="#6D5BD0"
                strokeWidth="1.3"
                markerEnd="url(#arrowViolet)"
              />
              <text x="562" y="122" className="fill-[#5B4BC4] text-[7.5px] font-mono">
                TILT ANGLE θ
              </text>

              {/* 4. Lower Object Arm */}
              <line x1="278" y1="200" x2="344" y2="200" stroke="#0889A6" strokeWidth="1.4" markerEnd="url(#arrowCyan)" />
              <text x="311" y="190" textAnchor="middle" className="fill-[#0889A6] text-[8px] font-mono">
                OBJECT BEAM
              </text>

              {/* Label-Free Biological Specimen */}
              <ellipse cx="364" cy="200" rx="14" ry="28" fill="#18C8ED" fillOpacity="0.18" stroke="#0889A6" strokeWidth="1.25" />
              <text x="364" y="244" textAnchor="middle" className="fill-[#080F3D] text-[8.5px] font-mono font-semibold">
                SPECIMEN
              </text>
              <text x="364" y="255" textAnchor="middle" className="fill-[#52607A] text-[7.5px] font-mono">
                (PHASE SHIFT Δφ)
              </text>

              {/* Modulated Object Wave -> Imaging Lens L2 */}
              <line x1="378" y1="200" x2="432" y2="200" stroke="#0889A6" strokeWidth="1.4" markerEnd="url(#arrowCyan)" />
              <ellipse cx="440" cy="200" rx="6" ry="30" fill="#18C8ED" fillOpacity="0.14" stroke="#0889A6" strokeWidth="1.2" />
              <text x="440" y="244" textAnchor="middle" className="fill-[#080F3D] text-[8px] font-mono font-medium">
                IMAGING LENS (L2)
              </text>

              {/* Object Wave -> CMOS Sensor */}
              <line x1="446" y1="200" x2="554" y2="200" stroke="#0889A6" strokeWidth="1.4" markerEnd="url(#arrowCyan)" />
              <text x="500" y="190" textAnchor="middle" className="fill-[#0889A6] text-[8px] font-mono">
                OBJECT WAVE
              </text>

              {/* 5. CMOS Sensor & Interference Plane */}
              <rect x="558" y="152" width="52" height="96" fill="#FFFFFF" stroke="#080F3D" strokeWidth="1.3" />
              {[164, 173, 182, 191, 200, 209, 218, 227, 236].map((y, idx) => (
                <line
                  key={y}
                  x1="567"
                  y1={y}
                  x2="601"
                  y2={y - 4}
                  stroke={idx % 2 === 0 ? '#0889A6' : '#6D5BD0'}
                  strokeWidth="0.95"
                  strokeOpacity="0.78"
                />
              ))}
              <text x="584" y="264" textAnchor="middle" className="fill-[#080F3D] text-[8.5px] font-mono font-semibold">
                CMOS SENSOR
              </text>
              <text x="584" y="275" textAnchor="middle" className="fill-[#52607A] text-[7.5px] font-mono">
                DIGITAL HOLOGRAM
              </text>

              {/* 6. Computational FrFT Pipeline */}
              <line x1="610" y1="200" x2="650" y2="200" stroke="#080F3D" strokeWidth="1.3" markerEnd="url(#arrowNavy)" />
              <rect x="654" y="166" width="76" height="68" rx="2" fill="#F6F8FC" stroke="#080F3D" strokeWidth="1.25" />
              <text x="692" y="194" textAnchor="middle" className="fill-[#080F3D] text-[8.5px] font-mono font-semibold">
                HYBRID FrFT
              </text>
              <text x="692" y="207" textAnchor="middle" className="fill-[#52607A] text-[7.5px] font-mono">
                FILTER &amp; REFOCUS
              </text>

              <line x1="730" y1="200" x2="758" y2="200" stroke="#080F3D" strokeWidth="1.3" markerEnd="url(#arrowNavy)" />

              {/* Reconstructed Quantitative Phase Map */}
              <circle cx="792" cy="200" r="30" fill="#FFFFFF" stroke="#080F3D" strokeWidth="1.2" />
              <circle cx="792" cy="200" r="20" fill="none" stroke="#0889A6" strokeWidth="1" />
              <circle cx="792" cy="200" r="10" fill="#18C8ED" fillOpacity="0.16" stroke="#6D5BD0" strokeWidth="1" />
              <text x="792" y="246" textAnchor="middle" className="fill-[#080F3D] text-[8px] font-mono font-semibold">
                PHASE MAP Δφ(x,y)
              </text>
            </>
          )}

          {/* ==================== MODE 3: ENDOSCOPIC CAP (CLARISURGE) ==================== */}
          {mode === 'endoscopy' && (
            <>
              {/* 1. Control Console / Optical & Pulse Source */}
              <rect x="24" y="132" width="118" height="66" rx="2" fill="#FFFFFF" stroke="#080F3D" strokeWidth="1.25" />
              <text x="83" y="154" textAnchor="middle" className="fill-[#080F3D] text-[9px] font-mono font-semibold">
                OPTICAL &amp; IRE SOURCE
              </text>
              <text x="83" y="169" textAnchor="middle" className="fill-[#0889A6] text-[7.5px] font-mono">
                IMAGING LIGHT + VACUUM
              </text>
              <text x="83" y="182" textAnchor="middle" className="fill-[#D45843] text-[7.5px] font-mono">
                PULSED ELECTRIC FIELD
              </text>

              {/* 2. Endoscope Delivery Conduit */}
              <rect x="172" y="140" width="218" height="50" fill="#FFFFFF" stroke="#080F3D" strokeWidth="1.3" />
              <text x="281" y="128" textAnchor="middle" className="fill-[#080F3D] text-[8.5px] font-mono font-semibold">
                ENDOSCOPE WORKING CHANNEL
              </text>

              {/* Forward Optical Illumination Path */}
              <line x1="142" y1="152" x2="486" y2="152" stroke="#0889A6" strokeWidth="1.35" markerEnd="url(#arrowCyan)" />
              <text x="281" y="149" textAnchor="middle" className="fill-[#0889A6] text-[7px] font-mono">
                ILLUMINATION BEAM →
              </text>

              {/* Return Tissue Reflectance Imaging Path */}
              <line
                x1="488"
                y1="165"
                x2="146"
                y2="165"
                stroke="#080F3D"
                strokeWidth="1.15"
                strokeDasharray="4 3"
                markerEnd="url(#arrowNavy)"
              />
              <text x="281" y="162" textAnchor="middle" className="fill-[#080F3D] text-[7px] font-mono">
                ← REAL-TIME OPTICAL FEEDBACK
              </text>

              {/* Pulsed IRE Excitation Lead */}
              <line x1="142" y1="179" x2="496" y2="179" stroke="#D45843" strokeWidth="1.2" markerEnd="url(#arrowCoral)" />
              <text x="281" y="186" textAnchor="middle" className="fill-[#D45843] text-[7px] font-mono">
                IRE PULSED LEAD →
              </text>

              {/* 3. Mountable Transparent Endoscopic Cap */}
              <path
                d="M 390 116 L 516 116 L 538 134 L 538 196 L 516 214 L 390 214 Z"
                fill="#FFFFFF"
                fillOpacity="0.92"
                stroke="#080F3D"
                strokeWidth="1.35"
              />
              <text x="458" y="104" textAnchor="middle" className="fill-[#080F3D] text-[8.5px] font-mono font-semibold">
                MOUNTABLE ENDOSCOPIC CAP
              </text>

              {/* Negative Pressure Aspiration Arrows (-ΔP) */}
              <line x1="528" y1="138" x2="478" y2="138" stroke="#6D5BD0" strokeWidth="1.2" markerEnd="url(#arrowViolet)" />
              <line x1="528" y1="194" x2="478" y2="194" stroke="#6D5BD0" strokeWidth="1.2" markerEnd="url(#arrowViolet)" />
              <text x="444" y="205" textAnchor="middle" className="fill-[#5B4BC4] text-[8px] font-mono font-medium">
                NEGATIVE PRESSURE (-ΔP)
              </text>

              {/* Electrode Ring Markers */}
              <rect x="528" y="128" width="8" height="14" fill="#D45843" />
              <rect x="528" y="188" width="8" height="14" fill="#D45843" />

              {/* 4. Isolated Mucosal Fold & Non-Thermal IRE Zone */}
              <ellipse
                cx="552"
                cy="165"
                rx="22"
                ry="42"
                fill="#FF907C"
                fillOpacity="0.18"
                stroke="#D45843"
                strokeWidth="1.2"
              />
              <path d="M 578 62 Q 550 165 578 268" fill="none" stroke="#D45843" strokeWidth="1.8" />
              <path d="M 604 62 Q 590 165 604 268" fill="none" stroke="#080F3D" strokeWidth="1.25" strokeDasharray="4 3" />

              {/* Tissue Layer Callouts */}
              <line x1="558" y1="138" x2="626" y2="112" stroke="#D45843" strokeWidth="0.9" />
              <text x="632" y="110" className="fill-[#D45843] text-[8.5px] font-mono font-semibold">
                SUPERFICIAL MUCOSA (ASPIRATED)
              </text>
              <text x="632" y="122" className="fill-[#52607A] text-[7.5px] font-mono">
                TARGETED BY NON-THERMAL IRE
              </text>

              <line x1="572" y1="165" x2="626" y2="165" stroke="#0889A6" strokeWidth="0.9" />
              <text x="632" y="163" className="fill-[#0889A6] text-[8.5px] font-mono font-semibold">
                OPTICAL MARGIN SENSING
              </text>
              <text x="632" y="175" className="fill-[#52607A] text-[7.5px] font-mono">
                CONCURRENT SEE-AND-TREAT IMAGING
              </text>

              <line x1="598" y1="218" x2="626" y2="228" stroke="#080F3D" strokeWidth="0.9" />
              <text x="632" y="226" className="fill-[#080F3D] text-[8.5px] font-mono font-semibold">
                SPARED SUBMUCOSA &amp; MUSCULARIS
              </text>
              <text x="632" y="238" className="fill-[#52607A] text-[7.5px] font-mono">
                ISOLATED FROM THERMAL INJURY
              </text>
            </>
          )}
        </svg>
      </div>

      <figcaption className="px-4 py-3 border-t border-[#E3E6F0] bg-white/85 backdrop-blur-sm flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs">
        <span className="text-[#4B556B]">{active.caption}</span>
        <div className="flex flex-wrap items-center gap-3 font-mono text-[11px] text-[#16234F] tabular-nums">
          <span className="text-[#5B35D5]">{active.wavelength}</span>
          <span aria-hidden="true" className="text-[#E3E6F0]">|</span>
          <span>{active.detector}</span>
        </div>
      </figcaption>
    </figure>
  );
};
