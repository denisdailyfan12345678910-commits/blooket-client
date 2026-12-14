document.addEventListener('DOMContentLoaded', function () {
  var gate = document.getElementById('gate');
  var site = document.getElementById('site');
  if (gate) gate.hidden = true;
  if (site) {
    site.removeAttribute('inert');
    site.setAttribute('aria-hidden', 'false');
  }
  var script = document.createElement('script');
  script.src = 'app.js?v=5';
  document.body.appendChild(script);
});
