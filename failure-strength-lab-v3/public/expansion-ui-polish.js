(function () {
  function activeLabel() {
    var label = document.querySelector('.lesson-tabs .tab.active .tabLabel');
    return label && label.textContent ? label.textContent.trim() : '';
  }

  function text(node) {
    return node && node.textContent ? node.textContent.trim() : '';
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

  function setMode() {
    if (activeLabel() === 'Expansion') {
      document.body.setAttribute('data-fs-mode', 'expansion');
    }
  }

  function compactExpansionCopy() {
    if (activeLabel() !== 'Expansion') return;

    var titleCopy = document.querySelector('main .title-row p');
    setText(titleCopy, 'Free vs. restrained thermal expansion; evaluate displacement stress range (para. 319) separately from sustained gravity loads.');

    var panels = document.querySelectorAll('main .analysis-grid .panel');
    setPanelTitle(panels[0], 'Panel 1 · expansion response', 'ΔL / reaction');
    setPanelTitle(panels[1], 'Panel 2 · equations', 'ΔL / εL,p');
    setPanelTitle(panels[2], 'Panel 3 · engineering evaluation', 'ASME B31.3');

    Array.prototype.forEach.call(document.querySelectorAll('main .analysis-grid .panel:nth-child(1) svg text'), function (node) {
      var value = text(node);
      if (!value) return;

      if (value.indexOf('Straight-pipe axial pressure elongation') === 0 || value.indexOf('Elbow opening is evaluated') === 0) {
        node.setAttribute('data-expansion-low-priority', 'true');
      }
      if (value === 'pressure axial') {
        setText(node, 'pressure axial');
      }
      if (value === 'cold / installed position') {
        setText(node, 'cold position');
      }
      if (value.indexOf('free expansion: displacement') === 0) {
        setText(node, 'free growth: displacement first');
      }
      if (value.indexOf('Thermal growth is displacement-controlled') === 0) {
        setText(node, 'Displacement-controlled (B31.3 para. 319).');
      }
      if (value.indexOf('Unrestrained straight pipe') === 0) {
        setText(node, 'Unrestrained pipe — free expansion');
      }
      if (value.indexOf('Restrained straight pipe') === 0) {
        setText(node, 'Restrained pipe — anchor reaction');
      }
    });
  }

  function render() {
    setMode();
    compactExpansionCopy();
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
      if (document.querySelector('main .analysis-grid') || attempts > 40) clearInterval(timer);
    }, 100);

    document.addEventListener('click', function (event) {
      if (event.target && event.target.closest && event.target.closest('.lesson-tabs, aside')) schedule();
    }, true);

    var root = document.getElementById('root');
    if (root) {
      new MutationObserver(schedule).observe(root, { childList: true, subtree: true, characterData: true });
    }
  });
})();
