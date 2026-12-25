import { createPortal } from 'react-dom';
import { LabState, Status } from '../model/types';
import { cycleLabel, fatigueBoundaryPercent, fatigueDemandRatio, logCycles } from '../model/fatigueModel';
import { LearningCenterPanel } from './LearningCenterPanel';

type Item = { label: string; value: string };
type Step = { title: string; text: string };
type Readout = {
  headline: string;
  principle: string;
  items: Item[];
  steps: Step[];
  watch: string;
  caution: string;
};

export function Interpretation({ state, status }: { state: LabState; status: Status }) {
  const readout = state.mode === 'fatigue' ? fatigueReadout(state) : staticReadout(state);
  const showLearning = state.mode === 'static' || state.mode === 'fatigue';

  return <>
    {showLearning && typeof document !== 'undefined' && createPortal(<LearningCenterPanel state={state} />, document.body)}
    <div
      className="interp failure-readout"
      style={{
        gap: 10,
        maxHeight: 300,
        overflowY: 'auto',
        paddingRight: 6,
      }}
    >
      <span className="badge" style={{ color: status.color }}>{status.badge}</span>
      <h3 className="result-title">{readout.headline}</h3>
      <p className="copy">{readout.principle}</p>

      <div className="table">
        {readout.items.map(item => <div key={item.label}><span>{item.label}</span><b>{item.value}</b></div>)}
      </div>

      <div style={{ display: 'grid', gap: 8 }}>
        {readout.steps.map((step, index) => <div className="card" key={step.title} style={{ gridTemplateColumns: '32px 1fr', alignItems: 'start' }}>
          <b style={{ display: 'grid', placeItems: 'center', width: 26, height: 26, borderRadius: 999, border: '1px solid rgba(82,240,223,.35)', color: '#dcfffb' }}>{index + 1}</b>
          <span><b>{step.title}</b><br/><span className="copy">{step.text}</span></span>
        </div>)}
      </div>

      <div className="bucket" style={{ borderColor: 'rgba(82,240,223,.28)' }}><b>Physical behavior</b><span className="copy">{readout.watch}</span></div>
      <div className="bucket" style={{ borderColor: 'rgba(255,215,91,.28)' }}><b>Code & engineering scope</b><span className="copy">{readout.caution}</span></div>
    </div>
  </>;
}

function staticReadout(state: LabState): Readout {
  const ductile = state.material === 'ductile';
  const tension = state.staticDemand === 'tension';
  const load = state.staticLoad;
  const level = load < 45 ? 'Linear-elastic regime' : load < 72 ? 'Yield-transition regime' : load < 93 ? 'Plastic / damage regime' : 'Rupture regime';

  if (ductile && tension) {
    return {
      headline: load >= 93 ? 'Ductile rupture follows necking' : load >= 76 ? 'Localized necking follows plastic strain' : load >= 45 ? 'Ductile tension in plastic regime' : 'Ductile tension exhibits visible warning before rupture',
      principle: 'For ductile static tension, progression follows elastic elongation → yielding / strain hardening → necking → ductile rupture.',
      items: [
        { label: 'Load mode', value: 'Static axial tension' },
        { label: 'Material', value: 'Ductile metallic' },
        { label: 'Regime', value: level },
        { label: 'Failure mode', value: load >= 93 ? 'Rupture after necking' : load >= 76 ? 'Necking instability' : load >= 45 ? 'Plastic yielding' : 'Elastic elongation' },
      ],
      steps: [
        { title: 'Elastic response', text: 'Axial strain is proportional to stress (ε = σ/E) and recovers upon unloading.' },
        { title: 'Plastic deformation', text: 'Above Sy, permanent plastic strain distributes along the gauge length prior to necking.' },
        { title: 'Necking and rupture', text: 'At high demand, plastic strain localizes, cross-sectional area drops, and ductile separation follows.' },
      ],
      watch: 'Side elevation tracks uniform plastic elongation, localized necking, and final separation consistent with the σ–ε curve.',
      caution: 'Material behavior reference only; ASME B31.3 pressure design and sustained/displacement checks use tabulated allowable stresses.',
    };
  }

  if (ductile && !tension) {
    return {
      headline: load >= 72 ? 'Ductile compression governed by plastic instability' : 'Ductile compression governed by shortening and wall instability',
      principle: 'Under static axial compression, pipe-wall limit states involve shortening, radial barreling, ovalization, wrinkling, and local buckling.',
      items: [
        { label: 'Load mode', value: 'Static axial compression' },
        { label: 'Material', value: 'Ductile metallic' },
        { label: 'Regime', value: level },
        { label: 'Failure mode', value: load >= 72 ? 'Local buckling / collapse' : 'Yield / ovalization watch' },
      ],
      steps: [
        { title: 'Axial shortening', text: 'Pipe length contracts under compressive axial stress.' },
        { title: 'Plastic squash', text: 'After yield, the wall can barrel, wrinkle, or ovalize.' },
        { title: 'Local buckling', text: 'At high compressive demand, the governing limit state is local wall buckling or collapse rather than necking.' },
      ],
      watch: 'Axial shortening, barreling profile, wall wrinkling, and cross-sectional ovalization.',
      caution: 'Compressive buckling capacity depends on D/t ratio, slenderness, end restraints, and geometric imperfections; qualitative screen only.',
    };
  }

  if (!ductile && tension) {
    return {
      headline: load >= 72 ? 'Brittle tension governed by flaw-controlled fracture' : 'Brittle tension exhibits minimal plastic warning',
      principle: 'For low-ductility / brittle tension, failure initiates by crack propagation from a stress riser or flaw without significant yielding or necking.',
      items: [
        { label: 'Load mode', value: 'Static axial tension' },
        { label: 'Material', value: 'Brittle / low ductility' },
        { label: 'Regime', value: level },
        { label: 'Failure mode', value: state.flawEnabled || load >= 45 ? 'Flaw propagation / brittle fracture' : 'Elastic until critical flaw' },
      ],
      steps: [
        { title: 'Minimal plasticity', text: 'Macroscopic strain stays small as tensile stress increases.' },
        { title: 'Flaw sensitivity', text: 'A notch, weld defect, or crack concentrates local tensile stress (K_I).' },
        { title: 'Sudden fracture', text: 'Once stress intensity reaches fracture toughness (K_IC), rapid fracture occurs with little warning.' },
      ],
      watch: 'Through-wall crack propagation and sudden separation without a ductile yield band.',
      caution: 'Brittle fracture is governed by flaw size, triaxiality, toughness, and minimum design metal temperature (MDMT); not an S-N fatigue model.',
    };
  }

  return {
    headline: load >= 72 ? 'Brittle compression governed by crushing and splitting' : 'Brittle compression develops localized crushing and splitting',
    principle: 'Brittle materials in compression fail by local crushing, axial splitting, or diagonal shear planes rather than tensile crack opening or necking.',
    items: [
      { label: 'Load mode', value: 'Static axial compression' },
      { label: 'Material', value: 'Brittle / low ductility' },
      { label: 'Regime', value: level },
      { label: 'Failure mode', value: load >= 72 ? 'Crushing / diagonal split' : 'Compressive damage watch' },
    ],
    steps: [
      { title: 'Compressive loading', text: 'The section undergoes uniform compressive shortening.' },
      { title: 'Crushing initiation', text: 'Local crushing and micro-splitting develop prior to any plastic necking.' },
      { title: 'Shear / split fracture', text: 'At high compressive stress, diagonal shear planes and spalling dominate failure.' },
    ],
    watch: 'Crush zone, diagonal shear cracks, spalling, and compressed pipe-wall sector.',
    caution: 'Actual brittle compressive resistance depends on lateral confinement, D/t geometry, defects, and boundary supports.',
  };
}

function fatigueReadout(state: LabState): Readout {
  const logN = logCycles(state.fatigueCyclesSlider);
  const boundary = fatigueBoundaryPercent(logN, state.notchEnabled);
  const ratio = fatigueDemandRatio(state);
  const verdict = ratio > 1 ? 'Exceeds SCF-adjusted limit' : ratio > 0.82 ? 'Near SCF-adjusted limit' : 'Within SCF-adjusted limit';

  return {
    headline: ratio > 1 ? 'Cyclic demand exceeds detail-adjusted S-N limit' : ratio > 0.82 ? 'Cyclic hotspot approaches detail-adjusted S-N limit' : 'Cyclic demand within detail-adjusted S-N limit',
    principle: 'Metallic fatigue is governed by alternating stress range Δσ, cycle count N, and local stress concentration (SIF/SCF). A weld toe, branch, or trunnion can govern even when nominal pipe stress is low.',
    items: [
      { label: 'Stress range', value: `Repeated Δσ = ${state.fatigueStressRange}%` },
      { label: 'Cycles', value: `${cycleLabel(state.fatigueCyclesSlider)} cycles` },
      { label: 'Screening limit', value: `${verdict} · ${boundary.toFixed(0)}%` },
      { label: 'Local detail', value: state.notchEnabled ? 'Weld/notch SCF active' : 'Smooth parent pipe' },
    ],
    steps: [
      { title: 'Identify the cyclic source', text: 'Thermal cycling (startup/shutdown), pressure pulsation, flow-induced vibration, slugging, relief loads, and support travel represent distinct fatigue mechanisms.' },
      { title: 'Locate stress raisers', text: 'Weld toes, small-bore branches, socket welds, shoes, clamps, trunnions, and corrosion pits amplify local Δσ.' },
      { title: 'Escalate active cracks or vibration', text: 'Where cracks or high-frequency vibration exist, transition from S-N screening to NDE inspection, ΔK fracture mechanics, or project vibration/fatigue criteria.' },
    ],
    watch: 'Side elevation highlights the cyclic attachment hotspot; wall section illustrates crack initiation, stable growth, beach marks, and final ligament fracture.',
    caution: 'Qualitative S-N screen only. ASME B31.3 evaluation requires licensed-edition stress range checks, severe-cyclic criteria, vibration limits, and project fatigue rules.',
  };
}
