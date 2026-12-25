(function () {
  /* Compatibility shim for older cached pages that still load this file.
     It is the final guard for the Static Learning Center: one flat set of
     engineering key-point cards, no nested helper blocks and no repeated
     Concept/Piping/B31.3 sections. */
  window.STATIC_CRISP_LEARNING_ENABLED = true;

  var VERSION = 'static-single-owner-v5';
  var TITLE = 'Static Mechanics — Engineering Basis';
  var SUBTITLE = 'Uniaxial σ–ε response; classify piping loads under ASME B31.3 before compliance checks.';

  var CARDS = [
    {
      cls: 'formula',
      title: 'Formula Scope',
      route: 'uniaxial σ = F/A',
      points: [
        'σ = F/A represents direct uniaxial stress only.',
        'Piping evaluation also requires pressure wall sizing, bending (M/Z), B31J SIFs, support reactions, and expansion range.',
        'Visible yielding or necking does not represent a B31.3 code allowable check.'
      ]
    },
    {
      cls: 'concept',
      title: 'Mechanics',
      route: 'material behavior',
      points: [
        'Elastic strain recovers upon unloading; yield initiates permanent plastic strain.',
        'Ductile metals strain-harden and neck prior to rupture.',
        'Brittle materials fracture rapidly from flaws with minimal plastic warning.'
      ]
    },
    {
      cls: 'piping',
      title: 'Piping Application',
      route: 'load path',
      points: [
        'Static piping loads include dead weight, fluid contents, internal pressure, steady nozzle loads, and restrained thermal anchor forces.',
        'High-stress locations include elbows, tees, branch connections, reducers, trunnions, and equipment nozzles.',
        'Evaluate pressure containment separately from sustained bending, occasional loads, and displacement range.'
      ]
    },
    {
      cls: 'b313',
      title: 'ASME B31.3 Basis',
      route: 'stress categories',
      points: [
        'Pressure containment → para. 304; sustained loads (SL) → para. 302.3.5; occasional loads (SOL) → para. 302.3.6.',
        'Thermal, settlement, and equipment terminal growth → para. 319 flexibility & displacement stress range (SE).',
        'Supports, materials, and allowables → para. 321, para. 323, and Appendix A per governing code edition.'
      ]
    },
    {
      cls: 'sources',
      title: 'Standards & Basis',
      route: 'governing codes',
      points: [
        'Governing criteria: ASME B31.3 Process Piping (project edition) and Project Piping Specification.',
        'Component flexibility & SIFs: ASME B31J (or Appendix D where specified by project basis).',
        'Equipment nozzle limits: API 610, API 617, NEMA SM23, WRC-107/537, and vendor datasheets.'
      ]
    }
  ];

  function esc(value) {
    return String(value || '').replace(/[&<>'"]/g, function (ch) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', "'": '&#39;', '"': '&quot;' }[ch];
    });
  }

  function isStaticActive() {
    var label = document.querySelector('.lesson-tabs .tab.active .tabLabel');
    if (label && /static/i.test(label.textContent || '')) return true;
    if (document.body && document.body.getAttribute('data-fs-mode') === 'static') return true;
    var h2 = document.querySelector('h2');
    return Boolean(h2 && /Static Loading/i.test(h2.textContent || ''));
  }

  function patchDataSources() {
    var compact = {
      label: TITLE,
      subtitle: SUBTITLE,
      route: 'code & mechanics',
      helpers: [[
        'Formula Scope',
        'uniaxial σ = F/A',
        'σ = F/A addresses direct uniaxial stress only; piping checks also require pressure wall sizing, bending (M/Z), B31J SIFs, supports, and expansion range.',
        'Static piping loads include dead weight, contents, pressure, support reactions, steady nozzle loads, and anchor restraints.',
        'Pressure → para. 304; sustained (SL) → para. 302.3.5; occasional (SOL) → para. 302.3.6; displacement (SE) → para. 319; supports/materials → para. 321/323/App. A.',
        'ASME B31.3 Process Piping (governing project edition) and Project Piping Specifications.'
      ]]
    };
    try { if (typeof FALLBACK_LEARNING !== 'undefined') FALLBACK_LEARNING.Static = compact; } catch (e) {}
    try { if (typeof ENRICHED_LEARNING !== 'undefined') ENRICHED_LEARNING.Static = compact; } catch (e) {}
  }

  function html() {
    return CARDS.map(function (card) {
      return '<section class="fallback-keycard ' + esc(card.cls) + '">' +
        '<div class="fallback-keycard-title"><b>' + esc(card.title) + '</b><span>' + esc(card.route) + '</span></div>' +
        '<ul>' + card.points.map(function (point) { return '<li>' + esc(point) + '</li>'; }).join('') + '</ul>' +
      '</section>';
    }).join('');
  }

  var rendering = false;
  function renderStaticKeyPoints() {
    patchDataSources();
    if (!isStaticActive()) return;

    var panel = document.getElementById('fallback-learning-panel');
    var panelTitle = document.getElementById('fallback-learning-title');
    var heading = document.getElementById('fallback-learning-heading');
    var subtitle = document.getElementById('fallback-learning-subtitle');
    var grid = document.getElementById('fallback-learning-grid');
    if (!panel || !panelTitle || !heading || !subtitle || !grid) return;

    var hasOldHelperBlocks = Boolean(grid.querySelector('.fallback-helper'));
    var alreadyStable = grid.getAttribute('data-static-version') === VERSION &&
      grid.querySelectorAll('.fallback-keycard').length === CARDS.length &&
      !hasOldHelperBlocks;

    panel.hidden = false;
    panel.setAttribute('data-crisp-static', 'true');
    panel.setAttribute('data-static-owner', 'single-owner-compat');
    panelTitle.textContent = TITLE;
    heading.textContent = TITLE;
    subtitle.textContent = SUBTITLE;

    var route = panel.querySelector('.fallback-route');
    if (route) route.textContent = 'code & mechanics';
    var openLabel = panel.querySelector('.open-label');
    if (openLabel) openLabel.textContent = '▼ Expand engineering notes';
    var closeLabel = panel.querySelector('.close-label');
    if (closeLabel) closeLabel.textContent = '▲ Collapse notes';

    if (alreadyStable) return;

    rendering = true;
    grid.className = 'fallback-helper-grid fallback-keypoint-grid';
    grid.removeAttribute('data-fallback-version');
    grid.removeAttribute('data-crisp-version');
    grid.setAttribute('data-static-version', VERSION);
    grid.innerHTML = html();
    rendering = false;
  }

  var scheduled = false;
  function scheduleRender(delay) {
    if (delay) {
      setTimeout(scheduleRender, delay);
      return;
    }
    if (scheduled) return;
    scheduled = true;
    requestAnimationFrame(function () {
      scheduled = false;
      renderStaticKeyPoints();
    });
  }

  function install() {
    patchDataSources();
    renderStaticKeyPoints();
    scheduleRender(60);
    scheduleRender(200);
    scheduleRender(800);

    document.addEventListener('click', function (event) {
      if (event.target.closest('.lesson-tabs .tab')) {
        scheduleRender();
        scheduleRender(100);
        scheduleRender(300);
      }
    });

    var panel = document.getElementById('fallback-learning-panel');
    if (panel) {
      new MutationObserver(function () {
        if (!rendering) scheduleRender();
      }).observe(panel, { childList: true, subtree: true, characterData: true });
    }
  }

  if (document.readyState === 'loading') {
    window.addEventListener('DOMContentLoaded', install);
  } else {
    install();
  }
})();
