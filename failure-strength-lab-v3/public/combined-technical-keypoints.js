(function () {
  var VERSION = 'combined-technical-v2';
  var KEY_POINT_SET = {
    label: 'Combined Stress — Engineering Basis',
    subtitle: 'Biaxial yield-criterion screen; assign stress components to ASME B31.3 categories prior to code compliance.',
    route: 'code & mechanics',
    cards: [
      {
        cls: 'formula',
        title: 'Scope',
        route: 'yield ≠ B31.3 check',
        points: [
          'Von Mises and Tresca evaluate the same biaxial (σH, σL) point on a normalized S scale.',
          'The selected limit factor acts as a screening envelope, not an ASME B31.3 material allowable.',
          'Assign load-case categories before certifying combined or equivalent stress ratios.'
        ]
      },
      {
        cls: 'concept',
        title: 'Mechanics',
        route: 'biaxial interaction',
        points: [
          'Von Mises uses distortion-energy theory; Tresca uses maximum shear stress theory.',
          'Hoop tension plus axial compression raises principal shear (σH − σL), shrinking allowable margin.',
          'Switching yield criterion changes the failure locus shape, not the applied stress state.'
        ]
      },
      {
        cls: 'piping',
        title: 'Piping Application',
        route: 'component drivers',
        points: [
          'σH arises from internal pressure; σL aggregates closed-end pressure tension, weight bending, occasional loads, and thermal/settlement restraint.',
          'Elbows, tees, branch connections, trunnions, and nozzles require B31J SIFs, flexibility factors (k), or FEA linearization.',
          'Traceability requires keeping sustained, occasional, and expansion load cases independent.'
        ]
      },
      {
        cls: 'b313',
        title: 'ASME B31.3 Basis',
        route: 'stress categories',
        points: [
          'Pressure containment → para. 304; sustained (SL) → para. 302.3.5; occasional (SOL) → para. 302.3.6.',
          'Thermal, settlement, and equipment terminal displacement → para. 319 flexibility and SE range limits.',
          'Verify governing code edition, project piping specification, and nozzle allowables before final stress sign-off.'
        ]
      },
      {
        cls: 'sources',
        title: 'Standards & Basis',
        route: 'governing codes',
        points: [
          'Governing basis: ASME B31.3 Process Piping, ASME B31J, Project Piping Specification, and validated CAESAR II / AutoPIPE model.',
          'Theory basis: Von Mises (distortion energy), Tresca (max shear), and thin-wall cylinder mechanics.',
          'Local discontinuity checks: ASME BPVC Sec. VIII Div. 2 / WRC-107/537 / FEA where required by project scope.'
        ]
      }
    ]
  };

  function activeLabel() {
    var label = document.querySelector('.lesson-tabs .tab.active .tabLabel');
    return label && label.textContent ? label.textContent.trim() : '';
  }

  function escapeLearningText(value) {
    return String(value || '').replace(/[&<>'"]/g, function (ch) {
      return ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', "'": '&#39;', '"': '&quot;' })[ch];
    });
  }

  function setText(node, value) {
    if (node && node.textContent !== value) node.textContent = value;
  }

  function setPanelTitle(panel, title, tag) {
    if (!panel) return;
    var spans = panel.querySelectorAll('.ph > span');
    if (spans[0]) setText(spans[0], title);
    if (spans[1]) setText(spans[1], tag);
  }

  function renderKeypoints() {
    if (activeLabel() !== 'Combined') return;
    var layer = document.getElementById('fallback-learning-panel');
    var title = document.getElementById('fallback-learning-title');
    var heading = document.getElementById('fallback-learning-heading');
    var subtitle = document.getElementById('fallback-learning-subtitle');
    var grid = document.getElementById('fallback-learning-grid');
    if (!layer || !title || !heading || !subtitle || !grid) return;

    layer.hidden = false;
    layer.setAttribute('data-crisp-combined', 'true');
    layer.setAttribute('data-combined-owner', 'combined-technical-keypoints');
    title.textContent = KEY_POINT_SET.label;
    heading.textContent = KEY_POINT_SET.label;
    subtitle.textContent = KEY_POINT_SET.subtitle;
    var routeEl = layer.querySelector('.fallback-route');
    if (routeEl) routeEl.textContent = KEY_POINT_SET.route;
    var openLabel = layer.querySelector('.open-label');
    if (openLabel) openLabel.textContent = '▼ Expand engineering notes';
    var closeLabel = layer.querySelector('.close-label');
    if (closeLabel) closeLabel.textContent = '▲ Collapse notes';

    var fingerprint = VERSION + '|' + KEY_POINT_SET.cards.length;
    if (grid.getAttribute('data-combined-version') === fingerprint &&
      grid.querySelectorAll('.fallback-keycard').length === KEY_POINT_SET.cards.length &&
      !grid.querySelector('.fallback-helper')) {
      return;
    }

    grid.className = 'fallback-helper-grid fallback-keypoint-grid';
    grid.setAttribute('data-combined-version', fingerprint);
    grid.innerHTML = KEY_POINT_SET.cards.map(function (card) {
      return '<section class="fallback-keycard ' + escapeLearningText(card.cls) + '">' +
        '<div class="fallback-keycard-title"><b>' + escapeLearningText(card.title) + '</b><span>' + escapeLearningText(card.route) + '</span></div>' +
        '<ul>' + card.points.map(function (point) { return '<li>' + escapeLearningText(point) + '</li>'; }).join('') + '</ul>' +
        '</section>';
    }).join('');
  }

  function compactCombinedCopy() {
    if (activeLabel() !== 'Combined') return;
    document.body.setAttribute('data-fs-mode', 'combined');

    var titleCopy = document.querySelector('main .title-row p');
    setText(titleCopy, 'Compare Von Mises and Tresca yield surfaces for biaxial hoop (σH) and longitudinal (σL) stress.');

    var panels = document.querySelectorAll('main .analysis-grid .panel');
    setPanelTitle(panels[0], 'Panel 1 · yield surface', 'VM / Tresca');
    setPanelTitle(panels[1], 'Panel 2 · pipe cross-section', 'σH + σL combined');
    setPanelTitle(panels[2], 'Panel 3 · combined stress evaluation', 'yield screen');

    Array.prototype.forEach.call(document.querySelectorAll('aside .block .bt span:first-child'), function (node) {
      if (node.textContent === 'Allowable factor') setText(node, 'Screening limit (%S)');
      if (node.textContent === 'Failure theory') setText(node, 'Equivalent-stress theory');
    });

    var tech = document.querySelector('.tech .tech-text');
    var suffix = ' Yield-criterion screen only; assign B31.3 stress categories and verify project allowables.';
    if (tech && tech.textContent && tech.textContent.indexOf('Combined stress:') === 0 && tech.textContent.indexOf(suffix) === -1) {
      tech.textContent = tech.textContent + suffix;
    }
  }

  function render() {
    compactCombinedCopy();
    renderKeypoints();
  }

  var raf = 0;
  function schedule() {
    if (raf) cancelAnimationFrame(raf);
    raf = requestAnimationFrame(function () {
      raf = 0;
      render();
    });
  }

  window.addEventListener('DOMContentLoaded', function () {
    var attempts = 0;
    var timer = setInterval(function () {
      attempts += 1;
      render();
      if (activeLabel() === 'Combined' || attempts > 40) clearInterval(timer);
    }, 100);

    document.addEventListener('click', function (event) {
      if (event.target && event.target.closest && event.target.closest('.lesson-tabs, aside')) {
        schedule();
        setTimeout(schedule, 120);
      }
    }, true);

    var root = document.getElementById('root');
    if (root) new MutationObserver(schedule).observe(root, { childList: true, subtree: true, characterData: true });
  });
})();
