(function () {
  var headerCopy = 'Load classification, stress states, thermal expansion, Bourdon bend opening, combined yield criteria, and ASME B31.3 stress categories.';

  function applyHeaderCopy() {
    var subtitle = document.querySelector('.appHeader .subtitle');
    if (subtitle && subtitle.textContent !== headerCopy) subtitle.textContent = headerCopy;
  }

  window.addEventListener('DOMContentLoaded', function () {
    applyHeaderCopy();
    setTimeout(applyHeaderCopy, 120);
    setTimeout(applyHeaderCopy, 600);
  });
})();
