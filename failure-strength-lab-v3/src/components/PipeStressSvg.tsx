import { COLORS, LabState } from '../model/types';
import { SvgDefs } from './SvgDefs';

function pct(value: number) {
  return `${Math.round(value)}%`;
}

function activePressure(state: LabState) {
  return state.pipeStressView === 'pressure' || state.pipeStressView === 'combined';
}
function activeBending(state: LabState) {
  return state.pipeStressView === 'bending' || state.pipeStressView === 'combined';
}
function activeTorsion(state: LabState) {
  return state.pipeStressView === 'torsion' || state.pipeStressView === 'combined';
}

type LegendItem = { color: string; label: string; value: string };

function PipeLegend({ items, y = 266 }: { items: LegendItem[]; y?: number }) {
  const safeItems = items.slice(0, 4);
  const colWidth = safeItems.length >= 4 ? 88 : 112;
  const startX = 230 - ((safeItems.length - 1) * colWidth) / 2;

  return <g className="pipe-svg-legend">
    <rect x="38" y={y - 19} width="384" height="48" rx="13" fill="rgba(6,16,29,.70)" stroke="rgba(190,220,255,.14)" />
    {safeItems.map((item, index) => {
      const x = startX + index * colWidth;
      return <g key={`${item.label}-${index}`}>
        <circle cx={x - 32} cy={y - 2} r="4.6" fill={item.color} />
        <text x={x - 22} y={y + 1} fill={item.color} fontSize="10.5" fontWeight="950">{item.label}</text>
        <text x={x - 22} y={y + 17} fill="rgba(216,237,255,.88)" fontSize="10" fontWeight="850">{item.value}</text>
      </g>;
    })}
  </g>;
}

type PipeStressSummary = {
  badge: string;
  color: string;
  title: string;
  copy: string;
  route: string;
};

function pipeStressSummary(state: LabState): PipeStressSummary {
  const pressureOn = activePressure(state);
  const bendingOn = activeBending(state);
  const torsionOn = activeTorsion(state);
  const highHoop = pressureOn && state.pipeHoop >= 72;
  const highBending = bendingOn && state.pipeBending >= 67;
  const highTorsion = torsionOn && state.pipeTorsion >= 67;

  if (highHoop) return {
    badge: 'pressure design dominant',
    color: COLORS.yellow,
    title: 'Hoop pressure stress dominates',
    copy: 'High σθ is governed by internal pressure design: minimum required wall thickness, allowable stress at design temperature, corrosion allowance, and joint efficiency.',
    route: 'Evaluate pressure containment under ASME B31.3 para. 304 separately from sustained span bending, occasional loads, and displacement stress range.'
  };

  if (highBending) return {
    badge: 'bending / ovalisation dominant',
    color: COLORS.orange,
    title: 'Longitudinal bending dominates',
    copy: 'Bending induces σL tension on one extreme fiber and compression on the opposite side. Its load source determines whether it is classified as sustained, occasional, or displacement range.',
    route: 'Apply M/Z and component SIFs (B31J / App. D) after classifying the load case and fitting geometry.'
  };

  if (highTorsion) return {
    badge: 'torsional shear dominant',
    color: COLORS.purple,
    title: 'Torsional shear dominates',
    copy: 'τt is twisting shear about the pipe centerline caused by eccentric moments, skewed guides/stops, branch offsets, or equipment terminal rotations.',
    route: 'Combine torsional shear with longitudinal bending using the applicable code equation (e.g., B31.3 para. 319.4.4 / 302.3.5) per the project specification.'
  };

  return {
    badge: 'cylindrical coordinates',
    color: COLORS.cyan,
    title: pressureOn && bendingOn && torsionOn ? 'Combined pipe stress components active' : 'Cylindrical pipe stress components',
    copy: 'Separates circumferential hoop stress (σθ), longitudinal membrane/bending stress (σL), and torsional shear (τt) before combining them under code stress categories.',
    route: 'Establish pipe-local axes, load driver, B31.3 category, and fitting SIF before performing code compliance checks.'
  };
}

function pipeStressRouteRows(state: LabState) {
  const pressureOn = activePressure(state);
  const bendingOn = activeBending(state);
  const torsionOn = activeTorsion(state);
  const rows: Array<[string, string]> = [];

  if (pressureOn) {
    rows.push(['σθ hoop', `${pct(state.pipeHoop)} · internal pressure design (para. 304)`]);
    rows.push(['σL membrane', `${pct(state.pipeAxial)} · closed-end pressure / axial force`]);
  }
  if (bendingOn) rows.push(['M/Z bending', `${pct(state.pipeBending)} · extreme-fiber axial stress; category set by load source`]);
  if (torsionOn) rows.push(['τt torsion', `${pct(state.pipeTorsion)} · torsional shear stress; combined per B31.3`]);
  rows.push(['Active view', state.pipeStressView]);
  return rows;
}

export function PipeStressSideSvg({ state }: { state: LabState }) {
  const pressureOn = activePressure(state);
  const bendingOn = activeBending(state);
  const torsionOn = activeTorsion(state);
  // Only apply component values when that component is active.
  const hoop = pressureOn ? state.pipeHoop : 0;
  const axial = pressureOn ? state.pipeAxial : 0;
  const bending = bendingOn ? state.pipeBending : 0;
  const torsion = torsionOn ? state.pipeTorsion : 0;

  const x1 = 68 - axial * 0.18;
  const x2 = 390 + axial * 0.18;
  const y = 156;
  // Cap sag so the bezier never folds back through the pipe body.
  const sag = Math.min(bending * 0.22, 22);
  const pipePath = bendingOn
    ? `M${x1} ${y} C${x1 + 80} ${y - sag}, ${x2 - 80} ${y + sag}, ${x2} ${y}`
    : `M${x1} ${y} H${x2}`;
  const refPath = 'M68 156 H390';
  const axialColor = axial >= 67 ? COLORS.orange : COLORS.blue;
  const bendColor = bending >= 67 ? COLORS.orange : COLORS.yellow;
  const torsionColor = torsion >= 67 ? COLORS.purple : COLORS.cyan;

  const legendItems: LegendItem[] = [];
  if (pressureOn) {
    legendItems.push({ color: COLORS.blue, label: 'σθ pressure', value: pct(hoop) });
    legendItems.push({ color: axialColor, label: 'σL axial', value: pct(axial) });
  }
  if (bendingOn) legendItems.push({ color: bendColor, label: 'M/Z bend', value: pct(bending) });
  if (torsionOn) legendItems.push({ color: torsionColor, label: 'τt torsion', value: pct(torsion) });

  return <svg className="pipe-svg pipe-side-svg" viewBox="0 0 460 340" role="img" aria-label="Pipe stress side view using pipe notation">
    <SvgDefs />
    <rect x="14" y="18" width="432" height="296" rx="28" fill="rgba(255,255,255,.023)" stroke="rgba(190,220,255,.10)" />
    <path d="M54 92H406 M54 220H406 M116 54V260 M230 54V260 M344 54V260" stroke="rgba(216,237,255,.07)" />
    <text x="230" y="42" textAnchor="middle" className="label" fill={COLORS.cyan}>Pipe stress components — side view</text>
    <text x="230" y="63" textAnchor="middle" className="muted">Pipe-local axes: σθ hoop, σL axial/bending, τt torsion</text>

    <path d={refPath} stroke="rgba(216,237,255,.24)" strokeWidth="44" strokeLinecap="round" strokeDasharray="9 11" />
    <path d={pipePath} stroke="#020813" strokeWidth="50" strokeLinecap="round" fill="none" opacity=".88" />
    <path d={pipePath} stroke="url(#pipeStroke)" strokeWidth="34" strokeLinecap="round" fill="none" />
    <path d={pipePath} stroke="#06101d" strokeWidth="13" strokeLinecap="round" fill="none" opacity=".76" strokeDasharray="18 12" />

    {pressureOn && <>
      <path d={`M${x1 + 12} 106 C${x1 + 78} ${86 - hoop * .06}, ${x2 - 78} ${86 - hoop * .06}, ${x2 - 12} 106`} stroke="rgba(85,184,255,.58)" strokeWidth="3" fill="none" strokeDasharray="8 7" />
      <path d={`M${x1 + 12} 206 C${x1 + 78} ${226 + hoop * .04}, ${x2 - 78} ${226 + hoop * .04}, ${x2 - 12} 206`} stroke="rgba(85,184,255,.36)" strokeWidth="3" fill="none" strokeDasharray="8 7" />
      <path d={`M${x1 + 12} 246 H${x2 - 12}`} stroke={axialColor} strokeWidth="2.8" strokeLinecap="round" markerStart="url(#arrowStart)" markerEnd="url(#arrow)" />
    </>}

    {bendingOn && <>
      <path d={pipePath} stroke={bendColor} strokeWidth="3.4" strokeLinecap="round" fill="none" strokeDasharray="10 9" />
      <path d={`M105 118 C170 ${100 - sag * .15}, 290 ${210 + sag * .12}, 356 202`} stroke={bendColor} strokeWidth="2" fill="none" strokeDasharray="5 7" opacity=".72" />
    </>}

    {torsionOn && <>
      <path d={`M${x1 + 28} 190 L${x1 + 80} 114 M${x1 + 92} 190 L${x1 + 144} 114 M${x2 - 144} 190 L${x2 - 92} 114 M${x2 - 80} 190 L${x2 - 28} 114`} stroke={torsionColor} strokeWidth="3.1" strokeLinecap="round" opacity=".9" />
      <path d={`M${x1 + 6} 77 C${x1 + 42} 58, ${x1 + 88} 58, ${x1 + 124} 77`} stroke={torsionColor} strokeWidth="2.8" fill="none" markerEnd="url(#arrow)" />
      <path d={`M${x2 - 6} 235 C${x2 - 42} 254, ${x2 - 88} 254, ${x2 - 124} 235`} stroke={torsionColor} strokeWidth="2.8" fill="none" markerEnd="url(#arrow)" />
    </>}

    <PipeLegend items={legendItems} y={272} />
  </svg>;
}

export function PipeStressSectionSvg({ state }: { state: LabState }) {
  const pressureOn = activePressure(state);
  const bendingOn = activeBending(state);
  const torsionOn = activeTorsion(state);

  // Gate on active flags so cross-section only reacts to the visible component.
  const hoop = pressureOn ? state.pipeHoop : 0;
  const bending = bendingOn ? state.pipeBending : 0;
  const torsion = torsionOn ? state.pipeTorsion : 0;

  const expansion = hoop * 0.14;
  const oval = bending * 0.22;
  const rx = 78 + expansion + oval;
  const ry = Math.max(44, 78 + expansion * 0.42 - oval * 0.68);
  const innerRx = Math.max(30, rx - 34);
  const innerRy = Math.max(20, ry - 28);
  const ruptureCue = pressureOn && hoop >= 72;
  const cx = 230;
  const cy = 160;
  const torsionColor = torsion >= 67 ? COLORS.purple : COLORS.cyan;

  const legendItems: LegendItem[] = [];
  if (pressureOn) legendItems.push({ color: COLORS.blue, label: 'σθ hoop', value: pct(hoop) });
  if (bendingOn) legendItems.push({ color: COLORS.orange, label: 'ovalise', value: pct(bending) });
  if (torsionOn) legendItems.push({ color: torsionColor, label: 'τt torsion', value: pct(torsion) });

  return <svg className="pipe-svg pipe-section-svg" viewBox="0 0 460 340" role="img" aria-label="Pipe stress cross-section with hoop, ovalisation, torsion and rupture cues">
    <SvgDefs />
    <rect x="14" y="18" width="432" height="296" rx="28" fill="rgba(255,255,255,.023)" stroke="rgba(190,220,255,.10)" />
    <path d="M55 84H405 M55 222H405 M115 50V268 M230 50V268 M345 50V268" stroke="rgba(216,237,255,.07)" />
    <text x="230" y="42" textAnchor="middle" className="label" fill={COLORS.cyan}>Pipe wall cross-section</text>
    <text x="230" y="61" textAnchor="middle" className="muted">Hoop, ovalisation, and torsion response</text>

    <ellipse cx={cx} cy={cy} rx={rx} ry={ry} fill="rgba(85,184,255,.14)" stroke="rgba(220,245,255,.88)" strokeWidth="4" />
    <ellipse cx={cx} cy={cy} rx={innerRx} ry={innerRy} fill="rgba(6,16,29,.88)" stroke="rgba(220,245,255,.42)" strokeWidth="2.2" />
    <ellipse cx={cx} cy={cy} rx="78" ry="78" fill="none" stroke="rgba(216,237,255,.18)" strokeDasharray="8 8" strokeWidth="2" />

    {pressureOn && <>
      <path d={`M${cx - rx - 20} ${cy} C${cx - rx - 8} ${cy - 22}, ${cx - rx - 8} ${cy + 22}, ${cx - rx - 20} ${cy}`} stroke={COLORS.blue} strokeWidth="2.6" fill="none" markerStart="url(#arrowStart)" markerEnd="url(#arrow)" />
      <path d={`M${cx + rx + 20} ${cy} C${cx + rx + 8} ${cy - 22}, ${cx + rx + 8} ${cy + 22}, ${cx + rx + 20} ${cy}`} stroke={COLORS.blue} strokeWidth="2.6" fill="none" markerStart="url(#arrowStart)" markerEnd="url(#arrow)" />
      <path d={`M${cx} ${cy - ry - 12} C${cx - 22} ${cy - ry - 3}, ${cx + 22} ${cy - ry - 3}, ${cx} ${cy - ry - 12}`} stroke={COLORS.blue} strokeWidth="2.6" fill="none" markerEnd="url(#arrow)" />
    </>}

    {bendingOn && <>
      <path d={`M${cx - rx + 10} ${cy - ry - 13} C${cx - rx * .45} ${cy - ry - 26}, ${cx + rx * .45} ${cy - ry - 26}, ${cx + rx - 10} ${cy - ry - 13}`} stroke={COLORS.orange} strokeWidth="3.2" fill="none" strokeLinecap="round" />
      <path d={`M${cx - rx + 10} ${cy + ry + 13} C${cx - rx * .45} ${cy + ry + 26}, ${cx + rx * .45} ${cy + ry + 26}, ${cx + rx - 10} ${cy + ry + 13}`} stroke={COLORS.orange} strokeWidth="3.2" fill="none" strokeLinecap="round" />
    </>}

    {torsionOn && <path d={`M${cx - rx + 16} ${cy + 20} L${cx - 20} ${cy - ry + 16} M${cx - 20} ${cy + ry - 16} L${cx + rx - 16} ${cy - 20}`} stroke={torsionColor} strokeWidth="3" strokeLinecap="round" opacity=".72" />}

    {ruptureCue && <>
      <path className="crack glow" d={`M${cx + rx - 3} ${cy - ry + 7} C${cx + rx + 16} ${cy - 31}, ${cx + rx - 9} ${cy + 26}, ${cx + rx + 9} ${cy + ry - 9}`} />
      <text x={cx + 2} y="91" textAnchor="middle" fill={COLORS.red} fontSize="11" fontWeight="900">high hoop stress: longitudinal split risk</text>
    </>}

    <PipeLegend items={legendItems} y={282} />
  </svg>;
}

export function PipeStressReadout({ state }: { state: LabState }) {
  const summary = pipeStressSummary(state);
  const rows = pipeStressRouteRows(state);

  return <div className="interp stress-readout">
    <span className="badge" style={{ color: summary.color }}>{summary.badge}</span>
    <h3 className="result-title">Pipe stress classification</h3>
    <p className="copy">{summary.copy}</p>
    <div className="table">
      {rows.map(([label, value]) => <div key={label}><span>{label}</span><b>{value}</b></div>)}
    </div>
    <div className="bucket" style={{ borderColor: 'rgba(82,240,223,.28)' }}>
      <b>Coordinate system distinction</b>
      <span className="copy">Cylindrical pipe axes use σθ (hoop), σL (axial/longitudinal), σr (radial), and τt (torsional shear) rather than generic Cartesian σx/σy. Always establish local axes and load source before combining stresses.</span>
    </div>
    <div className="bucket" style={{ borderColor: 'rgba(255,215,91,.28)' }}>
      <b>Classification before equation</b>
      <span className="copy">{summary.route}</span>
    </div>
  </div>;
}

export function PipeStressNote({ state }: { state: LabState }) {
  const rupture = activePressure(state) && state.pipeHoop >= 72;
  const oval = activeBending(state) && state.pipeBending >= 38;
  return <div className="interp stress-readout">
    <span className="badge" style={{ color: COLORS.yellow }}>code basis</span>
    <h3 className="result-title">Pipe stress components & B31.3 scope</h3>
    <div className="card correct"><strong>Hoop stress σθ</strong><span className="copy">Circumferential membrane stress driven by internal pressure; governed by wall thickness, corrosion allowance, and material allowable stress rather than support spacing.</span></div>
    <div className="card correct"><strong>Longitudinal stress σL</strong><span className="copy">Combines pressure axial tension, direct axial force, and bending (M/Z); load origin determines sustained, occasional, or expansion classification.</span></div>
    <div className="card correct"><strong>Bending and ovalization</strong><span className="copy">Bending produces tensile/compressive longitudinal stress across the cross-section; elbow or thin-wall cross-sectional ovalization increases flexibility and local bending stresses.</span></div>
    <div className="card correct"><strong>Torsional shear τt</strong><span className="copy">Shear stress from twisting torque about the pipe centerline; distinct from hoop burst stress and axial membrane tension.</span></div>
    <div className="card correct"><strong>ASME B31.3 mapping</strong><span className="copy">Pressure design → para. 304; sustained → para. 302.3.5; occasional → para. 302.3.6; flexibility & displacement range → para. 319; supports & materials → para. 321 / 323 / App. A. Apply project specification and governing code edition.</span></div>
    <p className="fb">Active emphasis: {rupture ? 'high hoop pressure stress (longitudinal split mode).' : oval ? 'bending ovalization active.' : 'component stress state prior to code combination.'}</p>
  </div>;
}
