/* Learning Center fallback renderer
   Stable owner rules:
   - This file owns the visible Learning Center for all tabs.
   - Static, Fatigue, Stress Pt, Pipe Stress, and Expansion use flat engineering key-point cards, not expandable helper cards.
   - Other tabs use ENRICHED_LEARNING when available, with a small fallback set below.
 */
const FALLBACK_LEARNING = {
  Static: {
    label: 'Static Mechanics — Engineering Basis',
    subtitle: 'Uniaxial σ–ε response; classify piping loads under ASME B31.3 before compliance checks.',
    helpers: [
      ['Formula Scope', 'uniaxial σ = F/A', 'σ = F/A addresses direct uniaxial stress only.', 'Piping evaluation also requires internal pressure wall sizing, bending (M/Z), B31J SIFs, support spans, and expansion stress range.', 'Visible yielding or necking does not represent a B31.3 code allowable check.', 'ASME B31.3 Process Piping (project edition) and Project Piping Specifications.']
    ]
  }
};

const KEY_POINT_SETS = {
  Static: {
    label: 'Static Mechanics — Engineering Basis',
    subtitle: 'Uniaxial σ–ε response; classify piping loads under ASME B31.3 before compliance checks.',
    route: 'code & mechanics',
    version: 'static-single-owner-v7',
    attrs: { 'data-crisp-static': 'true', 'data-static-owner': 'fallback-single-owner' },
    cards: [
      {
        cls: 'formula',
        title: 'Formula Scope',
        route: 'uniaxial σ = F/A',
        points: [
          'σ = F/A explains direct uniaxial stress only.',
          'Piping evaluation also requires pressure wall sizing, bending (M/Z), B31J SIFs, supports, nozzles, and displacement range.',
          'Visible yielding or necking does not represent an ASME B31.3 allowable check.'
        ]
      },
      {
        cls: 'concept',
        title: 'Mechanics',
        route: 'material behavior',
        points: [
          'Elastic strain recovers upon unloading; yield initiates permanent plastic strain.',
          'Ductile metals deform plastically and neck prior to rupture.',
          'Brittle fracture propagates rapidly from flaws with minimal plastic warning.'
        ]
      },
      {
        cls: 'piping',
        title: 'Piping Application',
        route: 'load path',
        points: [
          'Static piping loads include dead weight, fluid contents, internal pressure, steady nozzle loads, and restrained anchor forces.',
          'High-stress locations include elbows, tees, branch connections, reducers, welded attachments, supports, and nozzles.',
          'Evaluate pressure containment separately from sustained bending, occasional loads, and displacement stress range.'
        ]
      },
      {
        cls: 'b313',
        title: 'ASME B31.3 Basis',
        route: 'stress categories',
        points: [
          'Pressure containment → para. 304; sustained (SL) → para. 302.3.5; occasional (SOL) → para. 302.3.6.',
          'Thermal, settlement, and equipment terminal growth → para. 319 flexibility & displacement stress range (SE).',
          'Supports, materials, and allowables → para. 321, para. 323, and Appendix A per governing code edition.'
        ]
      },
      {
        cls: 'sources',
        title: 'Standards & Basis',
        route: 'governing codes',
        points: [
          'Governing criteria: ASME B31.3 Process Piping (project edition) and Project Piping Specifications.',
          'Component flexibility & SIFs: ASME B31J (or Appendix D where specified by project basis).',
          'Equipment nozzle limits: API 610, API 617, NEMA SM23, WRC-107/537, and vendor datasheets.'
        ]
      }
    ]
  },
  Fatigue: {
    label: 'Cyclic Fatigue — Engineering Basis',
    subtitle: 'S–N screening: identify cyclic driver, cycle count N, and local SCF/SIF prior to B31.3 or fatigue assessment.',
    route: 'code & mechanics',
    version: 'fatigue-single-owner-v2',
    attrs: { 'data-crisp-fatigue': 'true', 'data-fatigue-owner': 'fallback-single-owner' },
    cards: [
      {
        cls: 'formula',
        title: 'Scope',
        route: 'Δσ + N + SCF',
        points: [
          'Fatigue life is governed by alternating stress range Δσ and cycle count N, not peak static stress alone.',
          'The plotted S–N curve is a qualitative screening curve, not a project design fatigue curve.',
          'Active weld/notch SCF lowers the screening limit to reflect local stress concentration.'
        ]
      },
      {
        cls: 'concept',
        title: 'Mechanism',
        route: 'initiation → growth',
        points: [
          'Cracks initiate at stress raisers: weld toes, socket welds, notches, corrosion pits, or geometric discontinuities.',
          'Stable fatigue crack propagation occurs below yield stress under high cycle counts.',
          'Where planar flaws exist, evaluation shifts from S–N curves to NDE sizing, ΔK, and fracture toughness (KIC).'
        ]
      },
      {
        cls: 'piping',
        title: 'Piping Application',
        route: 'driver + hotspot',
        points: [
          'Cyclic drivers include thermal startup/shutdown cycles, pressure pulsation, flow-induced vibration, slugging, and PSV discharge.',
          'Critical locations include small-bore branch connections, socket welds, vents/drains, pipe shoes, trunnions, and weldolets.',
          'Nominal line stress can meet sustained limits while a local weld detail governs fatigue life.'
        ]
      },
      {
        cls: 'b313',
        title: 'ASME B31.3 Basis',
        route: 'stress categories',
        points: [
          'Thermal cycling → displacement stress range (SE) and stress-range reduction factor (f) under para. 302.3.5 / 319.',
          'High-cycle vibration, pulsation, and severe-cyclic service require dedicated fatigue/vibration evaluation beyond SE.',
          'Apply B31J (or project-specified App. D) SIFs for tees, branches, and welded attachments.'
        ]
      },
      {
        cls: 'sources',
        title: 'Standards & Basis',
        route: 'governing codes',
        points: [
          'Governing criteria: ASME B31.3 (severe-cyclic & cycle factors), ASME BPVC Sec. VIII Div. 2 fatigue curves, and project vibration specs.',
          'Component SIF basis: ASME B31J and validated stress model.',
          'Field vibration screening: Energy Institute Guidelines (AVIF/FIV), small-bore bracing standards, and vendor fatigue limits.'
        ]
      }
    ]
  },
  'Stress Pt': {
    label: 'Plane Stress (2D) — Engineering Basis',
    subtitle: 'Continuum mechanics basis: define Cartesian σ/τ components and principal invariants prior to cylindrical pipe coordinates.',
    route: 'code & mechanics',
    version: 'stress-point-single-owner-v3',
    attrs: { 'data-crisp-stress': 'true', 'data-stress-owner': 'fallback-single-owner' },
    cards: [
      {
        cls: 'formula',
        title: 'Scope',
        route: '2D Cauchy tensor',
        points: [
          'σx and σy act normal to Cartesian cut faces; τxy acts tangentially on the x-face in the y-direction.',
          'Principal stresses (σ1, σ2), τmax, and σv are normalized continuum invariants.',
          'Cartesian element values do not represent pipe hoop stress or B31.3 code acceptance.'
        ]
      },
      {
        cls: 'concept',
        title: 'Mechanics',
        route: 'stress transformation',
        points: [
          'Principal stresses occur on rotated planes (θp) where in-plane shear vanishes.',
          'τmax equals the Mohr-circle radius for the 2D stress state.',
          'Exaggerated element distortion illustrates normal stretch vs. shear skew, not calculated strain.'
        ]
      },
      {
        cls: 'piping',
        title: 'Piping Application',
        route: 'axis orientation',
        points: [
          'Pipe stress results require defining local centerline axes, cut plane, load case, and physical driver.',
          'Circumferential hoop (σθ), longitudinal (σL), bending (M/Z), and torsional shear (τt) are handled in Pipe Stress.',
          'Centerline beam stress reports rely on code stress categories and B31J fitting SIFs.'
        ]
      },
      {
        cls: 'b313',
        title: 'ASME B31.3 Basis',
        route: 'stress categories',
        points: [
          'Pressure wall design → para. 304; sustained & displacement categories → para. 302.3.5; occasional → para. 302.3.6.',
          'Flexibility & expansion range → para. 319; supports, materials & allowables → para. 321, 323, App. A.',
          'Verify governing code edition, project specification, and fitting SIF basis.'
        ]
      },
      {
        cls: 'sources',
        title: 'Standards & Basis',
        route: 'governing codes',
        points: [
          'Mechanics basis: Continuum Mechanics plane-stress transformation, Mohr circle, and principal invariants.',
          'Governing code: ASME B31.3 Process Piping (project edition) and Project Piping Specifications.',
          'Local discontinuity / FEA assessment: ASME B31J, WRC-107/537, or ASME BPVC Sec. VIII Div. 2.'
        ]
      }
    ]
  },
  'Pipe Stress': {
    label: 'Pipe Stress Components — Engineering Basis',
    subtitle: 'Cylindrical pipe coordinates: isolate σθ, σL, bending M/Z, and τt by physical driver before B31.3 code evaluation.',
    route: 'code & mechanics',
    version: 'pipe-stress-single-owner-v2',
    attrs: { 'data-crisp-pipe': 'true', 'data-pipe-owner': 'fallback-single-owner' },
    cards: [
      {
        cls: 'formula',
        title: 'Scope',
        route: 'cylindrical axes',
        points: [
          'σθ is circumferential hoop stress; σL is axial/longitudinal membrane or bending stress; τt is torsional shear.',
          'Wall sizing, M/Z section modulus, B31J SIFs, and corrosion allowance enter separate code checks.',
          'Assign load origin and B31.3 category before combining pipe stress components.'
        ]
      },
      {
        cls: 'concept',
        title: 'Mechanics',
        route: 'pipe-local axes',
        points: [
          'Pipe walls use cylindrical coordinates rather than Cartesian σx/σy notation.',
          'Internal pressure generates hoop tension (σθ) and closed-end longitudinal pressure tension.',
          'Weight, wind/seismic, and restrained thermal growth all induce longitudinal bending (σL) under distinct code categories.'
        ]
      },
      {
        cls: 'piping',
        title: 'Piping Application',
        route: 'driver + fitting',
        points: [
          'Hoop stress is governed by wall thickness, rating, and material allowable stress; support adjustments do not reduce σθ.',
          'Sustained bending depends on pipe/fluid/insulation weight, valve mass, and support span spacing.',
          'Elbows, tees, branch connections, trunnions, and nozzles require B31J SIFs and flexibility factors (k).'
        ]
      },
      {
        cls: 'b313',
        title: 'ASME B31.3 Basis',
        route: 'stress categories',
        points: [
          'Pressure design → para. 304; sustained (SL) → para. 302.3.5; occasional (SOL) → para. 302.3.6.',
          'Thermal & terminal displacement → para. 319 flexibility and displacement stress range (SE).',
          'Supports, materials, allowables & SIFs → para. 321, 323, Appendix A, and ASME B31J (or App. D).'
        ]
      },
      {
        cls: 'sources',
        title: 'Standards & Basis',
        route: 'governing codes',
        points: [
          'Governing basis: ASME B31.3, ASME B31J, Project Piping Specification, and validated stress model.',
          'Mechanics basis: thin-wall pressure vessel theory, beam bending, torsion, and elbow ovalization.',
          'Equipment interface allowables: API 610, API 617, NEMA SM23, WRC-107/537, and vendor criteria.'
        ]
      }
    ]
  },
  Expansion: {
    label: 'Pipe Thermal Expansion — Engineering Basis',
    subtitle: 'Isolate free thermal growth (ΔL), restraint reactions, Poisson pressure elongation, and elbow Bourdon effects.',
    route: 'code & mechanics',
    version: 'expansion-single-owner-v2',
    attrs: { 'data-crisp-expansion': 'true', 'data-expansion-owner': 'fallback-single-owner' },
    cards: [
      {
        cls: 'formula',
        title: 'Scope',
        route: 'displacement ≠ stress',
        points: [
          'Unrestrained thermal growth is pure axial displacement: ΔL = α·L·ΔT.',
          'Stress and reaction loads arise when anchors, line stops, tight guides, friction, or stiff nozzles resist ΔL.',
          'Ideal rigid-bar stress (EαΔT) is an upper-bound reference, not a piping flexibility code calculation.'
        ]
      },
      {
        cls: 'concept',
        title: 'Mechanics',
        route: 'restraint load',
        points: [
          'Thermal expansion is displacement-controlled and self-limiting across flexible piping layouts.',
          'While a fully fixed straight bar develops ST = EαΔT, real layouts relieve stress via elbow rotation and offset bending.',
          'Straight-pipe pressure strain εL,p = (SL − νSH)/E is distinct from curved-elbow Bourdon opening.'
        ]
      },
      {
        cls: 'piping',
        title: 'Piping Application',
        route: 'layout & clearances',
        points: [
          'Verify expansion loops, Z/L-offsets, anchor loads, guide travel, spring variability, nozzle loads, and rack clearances.',
          'Thermal growth, foundation settlement, and tank/vessel nozzle growth are displacement-controlled cases, distinct from sustained weight.',
          'Pressure wall sizing remains governed by para. 304 regardless of axial pressure elongation.'
        ]
      },
      {
        cls: 'b313',
        title: 'ASME B31.3 Basis',
        route: 'para. 319 flexibility',
        points: [
          'Thermal, settlement, and equipment terminal growth → para. 319 flexibility and para. 302.3.5 displacement stress range (SE).',
          'Pressure containment → para. 304; sustained (SL) → para. 302.3.5; occasional (SOL) → para. 302.3.6; supports → para. 321.',
          'Verify governing code edition, project specification, and rotating/static equipment nozzle limits.'
        ]
      },
      {
        cls: 'sources',
        title: 'Standards & Basis',
        route: 'governing codes',
        points: [
          'Governing basis: ASME B31.3 (para. 319, App. C thermal expansion coefficients), ASME B31J, and Project Piping Specifications.',
          'Mechanics basis: thermal strain, elastic axial restraint, and thin-wall Poisson axial strain.',
          'Nozzle/support evaluation: API 610, NEMA SM23, WRC-107/537, and spring hanger vendor data.'
        ]
      }
    ]
  }
};

function escapeLearningText(value) {
  return String(value || '').replace(/[&<>'"]/g, ch => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    "'": '&#39;',
    '"': '&quot;'
  }[ch]));
}

function activeTabLabel() {
  const label = document.querySelector('.lesson-tabs .tab.active .tabLabel');
  return label ? label.textContent.trim() : 'Static';
}

function learningDataFor(label) {
  try {
    if (typeof ENRICHED_LEARNING !== 'undefined' && ENRICHED_LEARNING[label]) return ENRICHED_LEARNING[label];
  } catch (e) {}
  return FALLBACK_LEARNING[label];
}

function keyAttrStem(label) {
  return String(label || 'tab').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'tab';
}

function applyPanelChrome(layer, title, heading, subtitle, routeEl, data) {
  layer.hidden = false;
  title.textContent = data.label;
  heading.textContent = data.label;
  subtitle.textContent = data.subtitle;
  if (routeEl) routeEl.textContent = data.route || 'code & mechanics';
}

function clearCrispAttrs(layer) {
  layer.removeAttribute('data-crisp-static');
  layer.removeAttribute('data-static-owner');
  layer.removeAttribute('data-crisp-fatigue');
  layer.removeAttribute('data-fatigue-owner');
  layer.removeAttribute('data-crisp-stress');
  layer.removeAttribute('data-stress-owner');
  layer.removeAttribute('data-crisp-pipe');
  layer.removeAttribute('data-pipe-owner');
  layer.removeAttribute('data-crisp-expansion');
  layer.removeAttribute('data-expansion-owner');
}

function renderKeyPointSet(label, layer, title, heading, subtitle, grid) {
  const keyPointSet = KEY_POINT_SETS[label];
  if (!keyPointSet) return false;

  const routeEl = layer.querySelector('.fallback-route');
  applyPanelChrome(layer, title, heading, subtitle, routeEl, keyPointSet);

  clearCrispAttrs(layer);
  Object.entries(keyPointSet.attrs || {}).forEach(([name, value]) => layer.setAttribute(name, value));

  const openLabel = layer.querySelector('.open-label');
  if (openLabel) openLabel.textContent = '▼ Expand engineering notes';
  const closeLabel = layer.querySelector('.close-label');
  if (closeLabel) closeLabel.textContent = '▲ Collapse notes';

  const fingerprint = `${keyPointSet.version}|${keyPointSet.cards.length}`;
  const versionAttr = `data-${keyAttrStem(label)}-version`;
  const alreadyStable = grid.getAttribute(versionAttr) === fingerprint &&
    grid.querySelectorAll('.fallback-keycard').length === keyPointSet.cards.length &&
    !grid.querySelector('.fallback-helper');
  if (alreadyStable) return true;

  grid.className = 'fallback-helper-grid fallback-keypoint-grid';
  grid.removeAttribute('data-fallback-version');
  grid.removeAttribute('data-crisp-version');
  grid.removeAttribute('data-static-version');
  grid.removeAttribute('data-fatigue-version');
  grid.removeAttribute('data-stress-pt-version');
  grid.removeAttribute('data-pipe-stress-version');
  grid.removeAttribute('data-expansion-version');
  grid.setAttribute(versionAttr, fingerprint);
  grid.innerHTML = keyPointSet.cards.map(card => {
    return `<section class="fallback-keycard ${escapeLearningText(card.cls)}">
      <div class="fallback-keycard-title"><b>${escapeLearningText(card.title)}</b><span>${escapeLearningText(card.route)}</span></div>
      <ul>${card.points.map(point => `<li>${escapeLearningText(point)}</li>`).join('')}</ul>
    </section>`;
  }).join('');
  return true;
}

function renderFallbackLearning() {
  const layer = document.getElementById('fallback-learning-panel');
  const title = document.getElementById('fallback-learning-title');
  const heading = document.getElementById('fallback-learning-heading');
  const subtitle = document.getElementById('fallback-learning-subtitle');
  const grid = document.getElementById('fallback-learning-grid');
  if (!layer || !title || !heading || !subtitle || !grid) return;

  if (document.querySelector('.learning-center-panel')) {
    layer.hidden = true;
    return;
  }

  const active = activeTabLabel();

  if (renderKeyPointSet(active, layer, title, heading, subtitle, grid)) return;

  const data = learningDataFor(active);
  if (!data) {
    layer.hidden = true;
    return;
  }

  const fingerprint = active + '|' + data.label + '|' + data.subtitle + '|' + data.helpers.length;
  if (grid.getAttribute('data-fallback-version') === fingerprint && grid.querySelector('.fallback-helper')) {
    layer.hidden = false;
    return;
  }

  applyPanelChrome(layer, title, heading, subtitle, layer.querySelector('.fallback-route'), {
    label: data.label,
    subtitle: data.subtitle,
    route: 'code & mechanics'
  });
  clearCrispAttrs(layer);
  grid.className = 'fallback-helper-grid';
  grid.removeAttribute('data-crisp-version');
  grid.removeAttribute('data-static-version');
  grid.removeAttribute('data-fatigue-version');
  grid.removeAttribute('data-stress-pt-version');
  grid.removeAttribute('data-pipe-stress-version');
  grid.removeAttribute('data-expansion-version');
  grid.setAttribute('data-fallback-version', fingerprint);
  grid.innerHTML = data.helpers.map((helper, index) => {
    const [hTitle, route, concept, piping, b313, sources] = helper.map(escapeLearningText);
    return `<details class="fallback-helper" ${index === 0 || hTitle.includes('B31.3') ? 'open' : ''}>
      <summary><span>${hTitle}</span><span class="fallback-helper-route"><span>${route}</span><span class="show-label">▼ Show</span><span class="hide-label">▲ Hide</span></span></summary>
      <div class="fallback-helper-body">
        <div class="fallback-cell"><b style="color:#52f0df">Mechanics</b><span>${concept}</span></div>
        <div class="fallback-cell"><b style="color:#55b8ff">Piping Application</b><span>${piping}</span></div>
        <div class="fallback-cell"><b style="color:#ffd75b">ASME B31.3 Basis</b><span>${b313}</span></div>
        ${sources ? `<div class="fallback-cell"><b style="color:#b884ff">Codes & Standards</b><span>${sources}</span></div>` : ''}
      </div>
    </details>`;
  }).join('');
}

let fallbackRenderScheduled = false;
function scheduleFallbackLearningRender() {
  if (fallbackRenderScheduled) return;
  fallbackRenderScheduled = true;
  requestAnimationFrame(() => {
    fallbackRenderScheduled = false;
    renderFallbackLearning();
  });
}

window.renderFallbackLearning = renderFallbackLearning;
window.scheduleFallbackLearningRender = scheduleFallbackLearningRender;

window.addEventListener('DOMContentLoaded', () => {
  scheduleFallbackLearningRender();
  document.addEventListener('click', event => {
    if (event.target.closest('.lesson-tabs .tab')) {
      scheduleFallbackLearningRender();
      setTimeout(scheduleFallbackLearningRender, 120);
    }
  });
  const root = document.getElementById('root');
  if (root) new MutationObserver(scheduleFallbackLearningRender).observe(root, { childList: true, subtree: true });
});
