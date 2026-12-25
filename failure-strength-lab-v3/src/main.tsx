import React, { useMemo, useState } from 'react';
import { createRoot } from 'react-dom/client';
import './styles.css';
import { BourdonState, COLORS, CombinedStressState, ExpansionState, LabState, LoadsState } from './model/types';
import { staticStatus } from './model/staticFailureModel';
import { cycleLabel, fatigueStatus, logCycles } from './model/fatigueModel';
import { SideViewSvg } from './components/SideViewSvg';
import { LocalViewSvg } from './components/LocalViewSvg';
import { StressStrainCurve } from './components/StressStrainCurve';
import { SNCurve } from './components/SNCurve';
import { Interpretation } from './components/Interpretation';
import { StressComponentExplanation, StressComponentsSvg, StressEngineeringNote, StressTensorCard } from './components/StressComponentsSvg';
import { PipeStressNote, PipeStressReadout, PipeStressSectionSvg, PipeStressSideSvg } from './components/PipeStressSvg';
import { LoadsClassificationMap, LoadsMistakePanel, LoadsReadout, LoadsSideSvg } from './components/LoadsTab';
import { PipeExpansionEquations, PipeExpansionReadout, PipeExpansionSideSvg } from './components/PipeExpansionTab';
import { BourdonEffectSvg, BourdonMechanismPanel, BourdonPipingRelevance, BourdonReadout } from './components/BourdonEffectTab';
import { CombinedStressPipeSection, CombinedStressReadout, CombinedStressYieldSvg } from './components/CombinedStressTab';

const initialState: LabState = {
  mode: 'static',
  material: 'ductile',
  staticDemand: 'tension',
  staticLoad: 54,
  compareCurve: false,
  flawEnabled: false,
  fatigueStressRange: 48,
  fatigueCyclesSlider: 54,
  notchEnabled: true,
  stressView: 'combined',
  sigmaX: 55,
  sigmaY: 32,
  tauXY: 46,
  showSignConvention: true,
  showPairedShear: true,
  showTensor: true,
  pipeStressView: 'combined',
  pipeHoop: 48,
  pipeAxial: 32,
  pipeBending: 46,
  pipeTorsion: 38,
  loadsActiveLoad: 'weight',
  loadsSustainedLevel: 50,
  loadsThermalDelta: 40,
  loadsDuration: 'always',
  loadsRestraint: 'guided',
  expDeltaT: 50,
  expPressure: 40,
  expRestrained: true,
  expShowBourdon: false,
  bourdonPressure: 55,
  bourdonBendAngle: '90',
  bourdonEndCondition: 'guided',
  csH: 55,
  csL: 32,
  csLSign: 'tension',
  csTheory: 'vonmises',
  csAF: 0.90,
};

const presentationOverride = `
  .forceArrow { display: none !important; }
  marker[id^="tickArrow"] path { display: none !important; }

  .appHeader {
    padding: 18px 22px !important;
    gap: 16px !important;
    grid-template-columns: minmax(0, 1fr) auto !important;
  }
  .brandRow {
    display: flex;
    align-items: center;
    gap: 14px;
    min-width: 0;
  }
  .appIcon {
    flex: 0 0 54px;
    width: 54px;
    height: 54px;
    border-radius: 18px;
    display: grid;
    place-items: center;
    color: var(--cyan);
    background: radial-gradient(circle at 34% 26%, rgba(82,240,223,.30), transparent 43%), linear-gradient(135deg, rgba(85,184,255,.20), rgba(184,132,255,.12));
    border: 1px solid rgba(82,240,223,.62);
    box-shadow: inset 0 0 30px rgba(82,240,223,.10), 0 10px 28px rgba(0,0,0,.28);
    font-size: 27px;
    font-weight: 950;
    letter-spacing: -.05em;
  }
  .eyebrow {
    margin-bottom: 4px;
    color: var(--cyan);
    font-size: 12px;
    font-weight: 950;
    letter-spacing: .13em;
    text-transform: uppercase;
  }
  .appHeader h1 {
    font-size: clamp(29px, 2.45vw, 40px) !important;
    letter-spacing: -.045em !important;
  }
  .appHeader .subtitle {
    margin-top: 8px !important;
    max-width: 1040px !important;
    font-size: 14px !important;
  }
  .statusStack {
    display: grid;
    justify-items: end;
    gap: 8px;
  }
  .modeMini {
    color: var(--muted);
    font-size: 12px;
    font-weight: 900;
    white-space: nowrap;
  }
  .lesson-tabs {
    display: grid !important;
    grid-template-columns: repeat(auto-fit, minmax(132px, 1fr));
    gap: 8px !important;
    padding: 12px 14px !important;
    overflow: visible !important;
  }
  .lesson-tabs .tab {
    display: flex;
    align-items: center;
    justify-content: flex-start;
    gap: 8px;
    min-width: 0;
    padding: 10px 11px !important;
    border-radius: 18px !important;
    font-size: 13px;
  }
  .tabIcon {
    flex: 0 0 25px;
    width: 25px;
    height: 25px;
    border-radius: 9px;
    display: grid;
    place-items: center;
    color: #dcfffb;
    border: 1px solid rgba(216,237,255,.20);
    background: rgba(255,255,255,.06);
    font-size: 12px;
    font-weight: 950;
    line-height: 1;
  }
  .tab.active .tabIcon {
    color: #06101d;
    background: var(--cyan);
    border-color: var(--cyan);
    box-shadow: 0 0 18px rgba(82,240,223,.34);
  }
  .tabLabel {
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  /* Stress-components labels: keep the generic 5A SVG as direct text only. */
  .stress-grid svg rect[fill="#071525"] { display: none !important; }
  .stress-grid svg rect[width="4"][rx="2"] { display: none !important; }
  .stress-grid svg text[fill="#eef7ff"] {
    fill: var(--text) !important;
    paint-order: normal !important;
    font-size: 12px !important;
    font-weight: 950 !important;
    filter: drop-shadow(0 1px 5px rgba(0,0,0,.92));
  }

  .analysis-grid {
    grid-template-columns: minmax(300px, 1.18fr) minmax(260px, .92fr) !important;
    grid-template-areas: "side curve" "local interp" !important;
    grid-auto-rows: minmax(300px, auto) !important;
  }
  .analysis-grid .panel:nth-child(1) { grid-area: side !important; grid-row: auto !important; grid-column: auto !important; min-height: 300px !important; }
  .analysis-grid .panel:nth-child(2) { grid-area: local !important; grid-row: auto !important; grid-column: auto !important; min-height: 300px !important; }
  .analysis-grid .panel:nth-child(3) { grid-area: curve !important; grid-row: auto !important; grid-column: auto !important; }
  .analysis-grid .panel:nth-child(4) { grid-area: interp !important; grid-row: auto !important; grid-column: auto !important; }
  .analysis-grid .panel:nth-child(1) .pb,
  .analysis-grid .panel:nth-child(2) .pb { min-height: 300px !important; display: flex; align-items: center; justify-content: center; }
  .analysis-grid .panel:nth-child(1) svg { min-height: 310px !important; }
  .analysis-grid .panel:nth-child(2) svg { max-height: 350px; }

  .pipe-grid {
    grid-template-columns: minmax(300px, 1fr) minmax(260px, 1fr) !important;
    grid-template-areas: "side section" "map note" !important;
    grid-auto-rows: minmax(315px, auto) !important;
  }
  .pipe-grid .panel:nth-child(1) { grid-area: side !important; grid-row: auto !important; grid-column: auto !important; min-height: 335px !important; }
  .pipe-grid .panel:nth-child(2) { grid-area: section !important; grid-row: auto !important; grid-column: auto !important; min-height: 335px !important; }
  .pipe-grid .panel:nth-child(3) { grid-area: map !important; grid-row: auto !important; grid-column: auto !important; }
  .pipe-grid .panel:nth-child(4) { grid-area: note !important; grid-row: auto !important; grid-column: auto !important; }
  .pipe-grid .panel:nth-child(1) .pb,
  .pipe-grid .panel:nth-child(2) .pb { min-height: 315px !important; display: flex; align-items: center; justify-content: center; }

  @media (max-width: 680px) {
    .appHeader { grid-template-columns: 1fr !important; }
    .statusStack { justify-items: start; }
    .brandRow { align-items: flex-start; }
    .appIcon { width: 46px; height: 46px; flex-basis: 46px; border-radius: 15px; }
    .lesson-tabs { grid-template-columns: repeat(auto-fit, minmax(100px, 1fr)); }
    .analysis-grid { grid-template-columns: 1fr !important; grid-template-areas: "side" "local" "curve" "interp" !important; }
    .pipe-grid { grid-template-columns: 1fr !important; grid-template-areas: "side" "section" "map" "note" !important; }
  }
`;

type Mode = LabState['mode'];

const modeTabs: Array<{ mode: Mode; icon: string; label: string; title: string }> = [
  { mode: 'static', icon: 'σ', label: 'Static', title: 'Static Loading · σ–ε Behavior' },
  { mode: 'fatigue', icon: 'N', label: 'Fatigue', title: 'Cyclic Fatigue · S–N Screening' },
  { mode: 'stress', icon: 'τ', label: 'Stress Pt', title: 'Plane Stress State (2D Element)' },
  { mode: 'pipe', icon: 'θ', label: 'Pipe Stress', title: 'Cylindrical Pipe Stress · σθ σL τt' },
  { mode: 'loads', icon: 'P/S', label: 'Loads', title: 'Load Classification · Force vs. Displacement' },
  { mode: 'expansion', icon: 'ΔL', label: 'Expansion', title: 'Thermal & Pressure Expansion · ΔL' },
  { mode: 'bourdon', icon: 'B', label: 'Bourdon', title: 'Bourdon Effect · Bend Straightening' },
  { mode: 'combined', icon: 'VM', label: 'Combined', title: 'Combined Stress · Von Mises / Tresca' },
  { mode: 'challenge', icon: '?', label: 'Summary', title: 'Stress Classification Matrix' },
];

function activeMode(mode: Mode) {
  return modeTabs.find(item => item.mode === mode) ?? modeTabs[0];
}

function modeTitle(mode: Mode) {
  if (mode === 'static') return 'Static Loading';
  if (mode === 'fatigue') return 'Fatigue Loading';
  if (mode === 'stress') return 'Plane Stress at a Point';
  if (mode === 'pipe') return 'Pipe Stress Components';
  if (mode === 'loads') return 'Load Classification';
  if (mode === 'expansion') return 'Pipe Thermal & Pressure Expansion';
  if (mode === 'bourdon') return 'Bourdon Effect';
  if (mode === 'combined') return 'Combined Stress (Von Mises / Tresca)';
  return 'Stress Classification Matrix';
}

function modeCopy(state: LabState) {
  if (state.mode === 'static') return 'Uniaxial tension/compression behavior, pipe-wall section response, and σ–ε material behavior.';
  if (state.mode === 'fatigue') return `Ductile metallic S–N screening: log10(N) = ${logCycles(state.fatigueCyclesSlider).toFixed(2)}, Δσ vs. cycle count at weld-toe stress raisers.`;
  if (state.mode === 'stress') return '2D Cartesian plane-stress components (σx, σy, τxy), principal stresses, and Mohr-circle parameters.';
  if (state.mode === 'pipe') return 'Cylindrical pipe-local components: hoop (σθ), longitudinal (σL), bending ovalization, and torsional shear (τt).';
  if (state.mode === 'loads') return 'Classify piping loads by physical driver (force- vs. displacement-controlled) and ASME B31.3 stress category.';
  if (state.mode === 'expansion') return 'Free vs. restrained thermal expansion (ΔL = αLΔT) and closed-end Poisson axial pressure strain.';
  if (state.mode === 'bourdon') return 'Pressure-induced bend straightening, free end displacement, and nozzle/support restraint reactions.';
  if (state.mode === 'combined') return 'Compare Von Mises and Tresca yield surfaces for biaxial hoop (σH) and longitudinal (σL) stress.';
  return 'Failure modes, coordinate bases, and ASME B31.3 stress categories.';
}

function modeChip(state: LabState) {
  if (state.mode === 'fatigue') return 'ductile metal · Δσ + N';
  if (state.mode === 'stress') return 'σx · σy · τxy';
  if (state.mode === 'pipe') return 'σθ · σL · M · τt';
  if (state.mode === 'loads') return 'driver · behavior · B31.3';
  if (state.mode === 'expansion') return 'ΔL = αLΔT';
  if (state.mode === 'bourdon') return 'pressure bend opening';
  if (state.mode === 'combined') return 'σH · σL · VM / Tresca';
  return 'σ = F/A · ε = σ/E';
}

function App() {
  const [state, setState] = useState<LabState>(initialState);
  const active = activeMode(state.mode);
  const status = useMemo(() => state.mode === 'fatigue'
    ? fatigueStatus(state)
    : state.mode === 'static'
      ? staticStatus(state)
      : state.mode === 'stress'
        ? { badge: '2D plane stress', color: COLORS.blue, title: 'Plane stress components', copy: 'Cartesian stress element prior to cylindrical pipe coordinates.' }
        : state.mode === 'pipe'
          ? { badge: 'Cylindrical coordinates', color: COLORS.cyan, title: 'Pipe stress components', copy: 'Pipe-local cylindrical notation (σθ, σL, τt).' }
          : state.mode === 'loads'
            ? { badge: 'Load classification', color: COLORS.orange, title: 'Load classification', copy: 'Force-controlled vs. displacement-controlled piping loads.' }
            : state.mode === 'expansion'
              ? { badge: 'Thermal expansion', color: COLORS.cyan, title: 'Thermal & pressure axial strain', copy: 'ΔL = α·L·ΔT — restrained or unrestrained.' }
              : state.mode === 'bourdon'
                ? { badge: 'Bourdon effect', color: COLORS.purple, title: 'Pressure bend straightening', copy: 'Internal pressure opens curved bends, producing displacement or restraint reaction.' }
                : state.mode === 'combined'
                  ? { badge: 'Combined stress', color: COLORS.yellow, title: 'Von Mises / Tresca', copy: 'σeq = [σL² − σL·σH + σH²]^½' }
                  : { badge: 'B31.3 Matrix', color: COLORS.cyan, title: 'Summary', copy: 'Stress categories and failure modes.' }, [state]);

  const update = (patch: Partial<LabState>) => setState(s => ({ ...s, ...patch }));
  const showNormalControls = state.stressView === 'normal' || state.stressView === 'combined';
  const showShearControls = state.stressView === 'shear' || state.stressView === 'combined';
  const showPipePressureControls = state.pipeStressView === 'pressure' || state.pipeStressView === 'combined';
  const showPipeBendingControls = state.pipeStressView === 'bending' || state.pipeStressView === 'combined';
  const showPipeTorsionControls = state.pipeStressView === 'torsion' || state.pipeStressView === 'combined';

  return <div className="app">
    <style>{presentationOverride}</style>
    <header className="appHeader">
      <div>
        <div className="brandRow">
          <div className="appIcon" aria-hidden="true">σ</div>
          <div>
            <div className="eyebrow">Piping Stress & Failure Mechanics</div>
            <h1>Failure & Strength Lab</h1>
          </div>
        </div>
        <p className="subtitle">Load classification, stress states, thermal expansion, Bourdon bend opening, combined yield criteria, and ASME B31.3 stress categories.</p>
      </div>
      <div className="statusStack">
        <div className="pill" style={{ color: status.color }}>{status.badge}</div>
        <div className="modeMini">{active.title}</div>
      </div>
    </header>

    <nav className="tabs lesson-tabs" aria-label="Analysis modules">
      {modeTabs.map(item => <button key={item.mode} title={item.title} className={`tab ${state.mode === item.mode ? 'active' : ''}`} onClick={() => update({ mode: item.mode })}>
        <span className="tabIcon">{item.icon}</span><span className="tabLabel">{item.label}</span>
      </button>)}
    </nav>

    <div className="content">
      <aside>
        {state.mode === 'static' && <>
          <ControlBlock title="Material behavior" tag="σ–ε"><Segment active={state.material} options={['ductile', 'brittle']} onPick={v => update({ material: v as any })}/></ControlBlock>
          <ControlBlock title="Axial load mode" tag="static"><Segment active={state.staticDemand} options={['tension', 'compression']} onPick={v => update({ staticDemand: v as any })}/></ControlBlock>
          <ControlBlock title="Applied stress level" tag={`${state.staticLoad}%`}><Range value={state.staticLoad} min={0} max={100} onChange={v => update({ staticLoad: v })} left="elastic" mid="near Sy" right="failure" /></ControlBlock>
          <ControlBlock title="Comparison"><label className="toggle"><input type="checkbox" checked={state.compareCurve} onChange={e => update({ compareCurve: e.target.checked })}/> Overlay alternate material curve</label></ControlBlock>
          {state.material === 'brittle' && state.staticDemand === 'tension' && <ControlBlock title="Surface defect"><label className="toggle"><input type="checkbox" checked={state.flawEnabled} onChange={e => update({ flawEnabled: e.target.checked })}/> Include notch / crack flaw</label></ControlBlock>}
          <ControlBlock title="Basis" tag="σ = F/A"><p className="copy">Uniaxial static tension and compression response only; excludes internal pressure, bending moments, and torsional shear.</p></ControlBlock>
        </>}
        {state.mode === 'fatigue' && <>
          <ControlBlock title="Material basis" tag="metallic"><p className="copy">S–N fatigue screening applies to ductile metallic piping. Brittle materials are evaluated by fracture mechanics rather than S–N curves.</p></ControlBlock>
          <ControlBlock title="Stress range Δσ" tag={`${state.fatigueStressRange}%`}><Range value={state.fatigueStressRange} min={10} max={95} onChange={v => update({ fatigueStressRange: v })} left="low" right="high" /></ControlBlock>
          <ControlBlock title="Cycles N" tag={cycleLabel(state.fatigueCyclesSlider)}><Range value={state.fatigueCyclesSlider} min={0} max={100} onChange={v => update({ fatigueCyclesSlider: v })} left="10²" mid="log scale" right="10⁷" /></ControlBlock>
          <ControlBlock title="Stress raiser"><label className="toggle"><input type="checkbox" checked={state.notchEnabled} onChange={e => update({ notchEnabled: e.target.checked })}/> Include weld toe / notch SCF</label></ControlBlock>
          <ControlBlock title="Fracture mechanics" tag="ΔK / KIC"><p className="copy">Low-ductility materials and existing planar flaws are governed by crack size, stress intensity range ΔK, environment, and fracture toughness KIC.</p></ControlBlock>
        </>}
        {state.mode === 'stress' && <>
          <ControlBlock title="Basis" tag="2D element"><p className="copy">Cartesian plane-stress state (σx, σy, τxy) prior to cylindrical pipe coordinates, Mohr circle, or yield criteria.</p></ControlBlock>
          <ControlBlock title="Component view" tag={state.stressView}><Segment active={state.stressView} options={['normal', 'shear', 'combined']} onPick={v => update({ stressView: v as any })}/></ControlBlock>
          {showNormalControls && <>
            <ControlBlock title="Normal stress σx" tag={`${state.sigmaX}%`}><Range value={state.sigmaX} min={0} max={100} onChange={v => update({ sigmaX: v })} left="low" mid="x-axis" right="high" /></ControlBlock>
            <ControlBlock title="Normal stress σy" tag={`${state.sigmaY}%`}><Range value={state.sigmaY} min={0} max={100} onChange={v => update({ sigmaY: v })} left="low" mid="y-axis" right="high" /></ControlBlock>
          </>}
          {showShearControls && <ControlBlock title="Shear stress τxy" tag={`${state.tauXY}%`}><Range value={state.tauXY} min={0} max={100} onChange={v => update({ tauXY: v })} left="low" mid="distortion" right="high" /></ControlBlock>}
          <ControlBlock title="Display options">
            <label className="toggle"><input type="checkbox" checked={state.showSignConvention} onChange={e => update({ showSignConvention: e.target.checked })}/> Show sign convention</label>
            {showShearControls && <label className="toggle"><input type="checkbox" checked={state.showPairedShear} onChange={e => update({ showPairedShear: e.target.checked })}/> Show paired shear τxy / τyx</label>}
            <label className="toggle"><input type="checkbox" checked={state.showTensor} onChange={e => update({ showTensor: e.target.checked })}/> Show tensor matrix</label>
          </ControlBlock>
        </>}
        {state.mode === 'pipe' && <>
          <ControlBlock title="Coordinate system" tag="cylindrical"><p className="copy">Cylindrical pipe-local notation (σθ, σL, τt), distinct from Cartesian plane stress (σx, σy, τxy).</p></ControlBlock>
          <ControlBlock title="Stress component" tag={state.pipeStressView}><Segment active={state.pipeStressView} options={['pressure', 'bending', 'torsion', 'combined']} onPick={v => update({ pipeStressView: v as any })}/></ControlBlock>
          {showPipePressureControls && <>
            <ControlBlock title="Hoop stress σθ" tag={`${state.pipeHoop}%`}><Range value={state.pipeHoop} min={0} max={100} onChange={v => update({ pipeHoop: v })} left="low" mid="pressure" right="burst limit" /></ControlBlock>
            <ControlBlock title="Axial membrane σL" tag={`${state.pipeAxial}%`}><Range value={state.pipeAxial} min={0} max={100} onChange={v => update({ pipeAxial: v })} left="low" mid="axial" right="high" /></ControlBlock>
          </>}
          {showPipeBendingControls && <ControlBlock title="Bending moment M" tag={`${state.pipeBending}%`}><Range value={state.pipeBending} min={0} max={100} onChange={v => update({ pipeBending: v })} left="straight" mid="ovalization" right="buckling" /></ControlBlock>}
          {showPipeTorsionControls && <ControlBlock title="Torsional shear τt" tag={`${state.pipeTorsion}%`}><Range value={state.pipeTorsion} min={0} max={100} onChange={v => update({ pipeTorsion: v })} left="low" mid="shear" right="high" /></ControlBlock>}
          <ControlBlock title="Notation" tag="pipe axes"><p className="copy">σθ = circumferential hoop stress; σL = axial/longitudinal stress; σr = radial through-wall stress; τt = torsional shear.</p></ControlBlock>
        </>}
        {state.mode === 'loads' && <>
          <ControlBlock title="Load driver" tag={state.loadsActiveLoad}>
            <Segment active={state.loadsActiveLoad} options={['weight','pressure','event','thermal','settlement']} onPick={v => update({ loadsActiveLoad: v as any })}/>
          </ControlBlock>
          {state.loadsActiveLoad === 'weight' && <ControlBlock title="Sustained weight" tag={`${state.loadsSustainedLevel}%`}><Range value={state.loadsSustainedLevel} min={0} max={100} onChange={v => update({ loadsSustainedLevel: v })} left="light" mid="operating" right="heavy" /></ControlBlock>}
          {state.loadsActiveLoad === 'pressure' && <ControlBlock title="Internal pressure" tag={`${state.loadsSustainedLevel}%`}><Range value={state.loadsSustainedLevel} min={0} max={100} onChange={v => update({ loadsSustainedLevel: v })} left="low" mid="design" right="high" /></ControlBlock>}
          {state.loadsActiveLoad === 'event' && <>
            <ControlBlock title="Occasional load level" tag={`${state.loadsSustainedLevel}%`}><Range value={state.loadsSustainedLevel} min={0} max={100} onChange={v => update({ loadsSustainedLevel: v })} left="low" mid="event" right="severe" /></ControlBlock>
            <ControlBlock title="Dynamic restraint" tag={state.loadsRestraint}><Segment active={state.loadsRestraint} options={['free','guided','restrained']} onPick={v => update({ loadsRestraint: v as any })}/><p className="copy">Occasional event boundary: unrestrained = free lateral span; guided = lateral guide gap/contact; arrested = rigid stop/strut.</p></ControlBlock>
          </>}
          {state.loadsActiveLoad === 'thermal' && <>
            <ControlBlock title="Temperature rise ΔT" tag={`${state.loadsThermalDelta * 2}°C`}><Range value={state.loadsThermalDelta} min={0} max={100} onChange={v => update({ loadsThermalDelta: v })} left="0°C" mid="100°C" right="200°C" /></ControlBlock>
            <ControlBlock title="Thermal restraint" tag={state.loadsRestraint}><Segment active={state.loadsRestraint} options={['free','guided','restrained']} onPick={v => update({ loadsRestraint: v as any })}/><p className="copy">Thermal boundary: unrestrained expands axially; guided permits axial travel; double-anchored develops axial restraint load.</p></ControlBlock>
          </>}
          {state.loadsActiveLoad === 'settlement' && <ControlBlock title="Support settlement" tag={`${state.loadsSustainedLevel}%`}><Range value={state.loadsSustainedLevel} min={0} max={100} onChange={v => update({ loadsSustainedLevel: v })} left="none" mid="moderate" right="severe" /></ControlBlock>}
          <ControlBlock title="Classification basis" tag="fixed"><p className="copy">Load duration is determined by the physical driver: weight/pressure are sustained, events are occasional, thermal is expansion range, and settlement is imposed displacement.</p></ControlBlock>
        </>}
        {state.mode === 'expansion' && <>
          <ControlBlock title="Boundary condition" tag={state.expRestrained ? 'restrained' : 'unrestrained'}><Segment active={state.expRestrained ? 'restrained' : 'unrestrained'} options={['restrained','unrestrained']} onPick={v => update({ expRestrained: v === 'restrained' })}/></ControlBlock>
          <ControlBlock title="Temperature rise ΔT" tag={`${state.expDeltaT * 2}°C`}><Range value={state.expDeltaT} min={0} max={100} onChange={v => update({ expDeltaT: v })} left="0°C" mid="100°C" right="200°C" /></ControlBlock>
          <ControlBlock title="Internal pressure" tag={`${state.expPressure}%`}><Range value={state.expPressure} min={0} max={100} onChange={v => update({ expPressure: v })} left="low" mid="moderate" right="high" /></ControlBlock>
          <ControlBlock title="Scope note" tag="axial"><p className="copy">Covers straight-pipe thermal growth (ΔL) and closed-end Poisson axial strain; pressure-induced bend straightening is isolated in the Bourdon module.</p></ControlBlock>
        </>}
        {state.mode === 'bourdon' && <>
          <ControlBlock title="Internal pressure" tag={`${state.bourdonPressure}%`}><Range value={state.bourdonPressure} min={0} max={100} onChange={v => update({ bourdonPressure: v })} left="low" mid="design" right="high" /></ControlBlock>
          <ControlBlock title="Bend angle" tag={`${state.bourdonBendAngle}°`}><Segment active={state.bourdonBendAngle} options={['45','90','180']} onPick={v => update({ bourdonBendAngle: v as any })}/></ControlBlock>
          <ControlBlock title="Opening response" tag="derived"><p className="copy">Bend opening is computed directly from internal pressure and bend angle (elbow flexibility factor k is not varied independently).</p></ControlBlock>
          <ControlBlock title="End condition" tag={state.bourdonEndCondition}><Segment active={state.bourdonEndCondition} options={['free','guided','restrained']} onPick={v => update({ bourdonEndCondition: v as any })}/><p className="copy">Free ends displace with minimal reaction; guided or anchored ends convert bend opening into support and nozzle reactions.</p></ControlBlock>
          <ControlBlock title="Scope" tag="qualitative"><p className="copy">Qualitative pressure-induced bend straightening screen; evaluate exact nozzle and support loads in a full flexibility model.</p></ControlBlock>
        </>}
        {state.mode === 'combined' && <>
          <ControlBlock title="Equivalent-stress theory" tag={state.csTheory === 'vonmises' ? 'Von Mises' : 'Tresca'}><Segment active={state.csTheory} options={['vonmises','tresca']} onPick={v => update({ csTheory: v as any })}/></ControlBlock>
          <ControlBlock title="Hoop stress σH" tag={`${state.csH}%S`}><Range value={state.csH} min={0} max={100} onChange={v => update({ csH: v })} left="0" mid="0.5S" right="S" /></ControlBlock>
          <ControlBlock title="Longitudinal stress σL" tag={`${state.csL}%S`}><Range value={state.csL} min={0} max={100} onChange={v => update({ csL: v })} left="0" mid="0.5S" right="S" /></ControlBlock>
          <ControlBlock title="σL sign" tag={state.csLSign}><Segment active={state.csLSign} options={['tension','compression']} onPick={v => update({ csLSign: v as any })}/></ControlBlock>
          <ControlBlock title="Screening limit (%S)" tag={`${(state.csAF*100).toFixed(0)}%S`}><Segment active={String(state.csAF)} options={['0.72','0.9']} onPick={v => update({ csAF: Number(v) })}/></ControlBlock>
        </>}
        {state.mode === 'challenge' && <>
          <ControlBlock title="Coordinate systems" tag="reference"><p className="copy">2D Cartesian (σx, σy, τxy) defines continuum stress at a point; cylindrical pipe axes (σθ, σL, σr, τt) align with pipe wall and centerline.</p></ControlBlock>
          <ControlBlock title="Load classification" tag="B31.3"><p className="copy">Force-controlled loads (pressure, weight, wind/seismic/PSV) are non-self-limiting; displacement-controlled loads (ΔT, settlement) are self-limiting.</p></ControlBlock>
          <ControlBlock title="Code clauses" tag="summary"><p className="copy">304: wall design · 302.3.5: sustained (SL) & displacement (SE) · 302.3.6: occasional (SOL) · 319: flexibility · 321: supports · B31J: SIFs.</p></ControlBlock>
        </>}
      </aside>

      <main>
        <section className="title-row">
          <div><h2>{modeTitle(state.mode)}</h2><p>{modeCopy(state)}</p></div>
          <div className="chip">{modeChip(state)}</div>
        </section>

        {(state.mode === 'static' || state.mode === 'fatigue') && <section className="grid analysis-grid">
          <Panel title="Side elevation" tag={state.mode === 'static' ? state.staticDemand : 'ductile metal fatigue'}><SideViewSvg state={state} status={status}/></Panel>
          <Panel title="Local wall section" tag={state.mode === 'fatigue' ? 'weld toe crack' : 'pipe wall section'}><LocalViewSvg state={state} status={status}/></Panel>
          <Panel title={state.mode === 'fatigue' ? 'S-N curve' : 'Stress–strain curve'} tag={state.mode === 'fatigue' ? 'ductile metal' : state.material}>{state.mode === 'fatigue' ? <SNCurve state={state} status={status}/> : <StressStrainCurve state={state} status={status}/>}</Panel>
          <Panel title="Engineering evaluation" tag="mechanism readout"><Interpretation state={state} status={status}/></Panel>
        </section>}

        {state.mode === 'stress' && <section className="grid stress-grid">
          <Panel title="Panel 1 · stress element" tag="2D Cartesian"><StressComponentsSvg state={state} status={status}/></Panel>
          <Panel title="Panel 2 · component basis" tag={state.stressView}><StressComponentExplanation state={state}/></Panel>
          <Panel title="Panel 3 · Cauchy tensor" tag={state.showTensor ? 'visible' : 'hidden'}><StressTensorCard state={state}/></Panel>
          <Panel title="Panel 4 · analysis scope" tag="continuum mechanics"><StressEngineeringNote state={state}/></Panel>
        </section>}

        {state.mode === 'pipe' && <section className="grid pipe-grid">
          <Panel title="Panel 1 · pipe elevation" tag={state.pipeStressView}><PipeStressSideSvg state={state}/></Panel>
          <Panel title="Panel 2 · pipe cross-section" tag="σθ / ovalization / burst"><PipeStressSectionSvg state={state}/></Panel>
          <Panel title="Panel 3 · stress classification" tag="cylindrical axes"><PipeStressReadout state={state}/></Panel>
          <Panel title="Panel 4 · code basis" tag="ASME B31.3"><PipeStressNote state={state}/></Panel>
        </section>}

        {state.mode === 'loads' && (() => {
          const ls: LoadsState = { activeLoad: state.loadsActiveLoad, intensity: state.loadsSustainedLevel, thermalDelta: state.loadsThermalDelta, duration: state.loadsDuration, restraint: state.loadsRestraint };
          return <section className="grid pipe-grid">
            <Panel title="Panel 1 · physical load action" tag={state.loadsActiveLoad}><LoadsSideSvg state={ls} /></Panel>
            <Panel title="Panel 2 · classification map" tag="force vs displacement"><LoadsClassificationMap state={ls} /></Panel>
            <Panel title="Panel 3 · B31.3 classification" tag="code category"><LoadsReadout state={ls} /></Panel>
            <Panel title="Panel 4 · code basis" tag="classify first"><LoadsMistakePanel state={ls} /></Panel>
          </section>;
        })()}

        {state.mode === 'expansion' && (() => {
          const es: ExpansionState = { deltaT: state.expDeltaT, pressure: state.expPressure, restrained: state.expRestrained, showBourdon: false };
          return <section className="grid analysis-grid"><Panel title="Thermal & pressure axial strain" tag={state.expRestrained ? 'restrained' : 'unrestrained'}><PipeExpansionSideSvg state={es} /></Panel><Panel title="Governing equations" tag="ΔL / εL,p"><PipeExpansionEquations state={es} /></Panel><Panel title="Engineering evaluation" tag="ASME B31.3"><PipeExpansionReadout state={es} /></Panel></section>;
        })()}

        {state.mode === 'bourdon' && (() => {
          const bs: BourdonState = { pressure: state.bourdonPressure, bendAngle: state.bourdonBendAngle, endCondition: state.bourdonEndCondition };
          return <section className="grid pipe-grid">
            <Panel title="Panel 1 · bend straightening" tag={`${state.bourdonBendAngle}° bend`}><BourdonEffectSvg state={bs} /></Panel>
            <Panel title="Panel 2 · mechanism" tag="pressure + curvature"><BourdonMechanismPanel state={bs} /></Panel>
            <Panel title="Panel 3 · piping application" tag="support / nozzle"><BourdonPipingRelevance state={bs} /></Panel>
            <Panel title="Panel 4 · code basis" tag="movement / reaction"><BourdonReadout state={bs} /></Panel>
          </section>;
        })()}

        {state.mode === 'combined' && (() => {
          const cs: CombinedStressState = { sH: state.csH, sL: state.csL, sLSign: state.csLSign, theory: state.csTheory, allowableFactor: state.csAF };
          return <section className="grid analysis-grid"><Panel title="Yield surface" tag={state.csTheory === 'vonmises' ? 'Von Mises' : 'Tresca'}><CombinedStressYieldSvg state={cs} /></Panel><Panel title="Pipe cross-section" tag="σH + σL combined"><CombinedStressPipeSection state={cs} /></Panel><Panel title="Combined stress evaluation" tag="yield screen"><CombinedStressReadout state={cs} /></Panel></section>;
        })()}

        {state.mode === 'challenge' && <section className="challenge">
          <div className="zone">
            <h3 className="result-title">Failure mechanisms & coordinate basis</h3>
            <p className="copy">Reference summary pairing governing failure modes with their physical drivers and coordinate systems.</p>
            <div className="card correct"><strong>Ductile tension</strong><span>Elastic stretch → plastic yielding → localized necking → rupture.</span></div>
            <div className="card correct"><strong>Brittle fracture</strong><span>Low plastic strain → stress concentration at flaw → unstable cleavage/fracture.</span></div>
            <div className="card correct"><strong>Metallic fatigue</strong><span>Cyclic Δσ × cycle count N initiating and propagating cracks at weld toes or branch notches.</span></div>
            <div className="card correct"><strong>Plane stress (2D Cartesian)</strong><span>σx and σy are normal stresses; τxy is in-plane shear on an oriented cut face.</span></div>
            <div className="card correct"><strong>Pipe stress (Cylindrical)</strong><span>σθ is hoop, σL is axial/longitudinal, σr is radial, and τt is torsional shear.</span></div>
            <div className="card wrong"><strong>Brittle S–N curve</strong><span>Do not model brittle materials on an S–N curve; govern via ΔK / KIC fracture mechanics.</span></div>
          </div>
          <div className="zone">
            <h3 className="result-title">ASME B31.3 stress categories</h3>
            <div className="bucket"><b>Static strength & pressure design (para. 304)</b><br/><span className="copy">Minimum required wall thickness, corrosion allowance, and material allowable stress (Sh).</span></div>
            <div className="bucket"><b>Sustained loads — SL (para. 302.3.5)</b><br/><span className="copy">Dead weight, fluid contents, insulation, and longitudinal pressure membrane stress.</span></div>
            <div className="bucket"><b>Occasional loads — SOL (para. 302.3.6)</b><br/><span className="copy">Short-duration wind, seismic, relief valve thrust, and hydraulic surge loads.</span></div>
            <div className="bucket"><b>Displacement & expansion range — SE (para. 319)</b><br/><span className="copy">Self-limiting thermal expansion, support settlement, and equipment terminal growth.</span></div>
            <div className="bucket"><b>Cyclic & vibration fatigue</b><br/><span className="copy">Alternating Δσ, cycle count N, component SIF (B31J), and severe-cyclic service criteria.</span></div>
            <p className="fb">Engineering sequence: establish coordinate axes → classify load driver → assign ASME B31.3 category → verify SIF and nozzle loads.</p>
          </div>
        </section>}
        <section className="tech"><div className="tech-label">Parameters</div><div className="tech-text">{state.mode === 'fatigue' ? `Metallic S–N screen: Δσ = ${state.fatigueStressRange}%, N ≈ ${cycleLabel(state.fatigueCyclesSlider)} cycles${state.notchEnabled ? ', weld/notch SCF active' : ''}. Brittle flaws follow fracture mechanics (ΔK / KIC).` : state.mode === 'stress' ? `Plane stress (2D): view=${state.stressView}, σx=${state.sigmaX}%, σy=${state.sigmaY}%, τxy=${state.tauXY}%. Cylindrical pipe stresses are evaluated in Pipe Stress.` : state.mode === 'pipe' ? `Cylindrical pipe stress: view=${state.pipeStressView}, σθ=${state.pipeHoop}%, σL=${state.pipeAxial}%, M=${state.pipeBending}%, τt=${state.pipeTorsion}%.` : state.mode === 'loads' ? `Load classification: driver=${state.loadsActiveLoad}, level=${state.loadsSustainedLevel}%, ΔT=${state.loadsThermalDelta * 2}°C, boundary=${state.loadsActiveLoad === 'thermal' ? `thermal restraint ${state.loadsRestraint}` : state.loadsActiveLoad === 'event' ? `event restraint ${state.loadsRestraint}` : 'fixed category'}.` : state.mode === 'expansion' ? `Expansion: ΔT=${state.expDeltaT * 2}°C, pressure=${state.expPressure}%, ${state.expRestrained ? 'restrained axial reaction' : 'free thermal growth'}.` : state.mode === 'bourdon' ? `Bourdon effect: pressure=${state.bourdonPressure}%, bend=${state.bourdonBendAngle}°, end=${state.bourdonEndCondition}. Bend opening derived from P and geometry.` : state.mode === 'combined' ? `Combined stress: σH=${state.csH}%S, σL=${state.csL}%S ${state.csLSign}, criterion=${state.csTheory === 'vonmises' ? 'Von Mises' : 'Tresca'}, limit=${(state.csAF*100).toFixed(0)}%S.` : state.mode === 'challenge' ? 'Stress classification matrix: establish coordinate axes → classify load driver → assign ASME B31.3 category → verify SIF and nozzle loads.' : 'Static uniaxial response: σ = F/A, ε = σ/E in linear-elastic range; Sy marks yield onset in ductile metals.'}</div></section>
      </main>
    </div>
  </div>;
}

function ControlBlock({ title, tag, children }: { title: string; tag?: string; children: React.ReactNode }) { return <div className="block"><div className="bt"><span>{title}</span><span>{tag}</span></div>{children}</div>; }
function Segment({ active, options, onPick }: { active: string; options: string[]; onPick: (v: string) => void }) {
  const columns = options.length >= 5 ? 3 : options.length;
  const labelFor = (o: string) => o === 'windSeismic' ? 'Wind/seismic' : o === 'vonmises' ? 'Von Mises' : o[0].toUpperCase() + o.slice(1);
  return <div className="seg" style={{ gridTemplateColumns: `repeat(${columns}, minmax(0, 1fr))` }}>{options.map(o => <button key={o} className={active === o ? 'active' : ''} onClick={() => onPick(o)}>{labelFor(o)}</button>)}</div>;
}
function Range({ value, min, max, onChange, left, mid, right }: { value: number; min: number; max: number; onChange: (v:number)=>void; left: string; mid?: string; right: string }) { return <div className="range"><div className="row"><input type="range" min={min} max={max} value={value} onChange={e => onChange(Number(e.target.value))}/></div><div className="labels"><span>{left}</span>{mid && <span>{mid}</span>}<span>{right}</span></div></div>; }
function Panel({ title, tag, children }: { title: string; tag: string; children: React.ReactNode }) { return <article className="panel"><div className="ph"><span>{title}</span><span>{tag}</span></div><div className="pb">{children}</div></article>; }

class ErrorBoundary extends React.Component<{ children: React.ReactNode }, { error: Error | null }> {
  constructor(props: { children: React.ReactNode }) {
    super(props);
    this.state = { error: null };
  }
  static getDerivedStateFromError(error: Error) { return { error }; }
  render() {
    if (this.state.error) {
      return <div style={{ padding: 32, color: '#ff4b64', fontFamily: 'ui-monospace, monospace', fontSize: 14 }}>
        <b>App failed to render</b>
        <pre style={{ marginTop: 12, whiteSpace: 'pre-wrap', color: '#a9bdd5' }}>{this.state.error.message}</pre>
      </div>;
    }
    return this.props.children;
  }
}

createRoot(document.getElementById('root')!).render(
  <ErrorBoundary><App /></ErrorBoundary>
);
