/* /order-confirmed/: shows the order number and payment method carried in the
   query string, then clears the cart. Config comes from a JSON block because
   the site's CSP does not allow inline script. */
(function () {
  'use strict';
  var cfg;
  try { cfg = JSON.parse(document.getElementById('order-confirmed-config').textContent); } catch (error) { return; }
  var params = new URLSearchParams(window.location.search);
  var ref = params.get('ref');
  var method = params.get('pay');
  if (ref && /^[A-Z0-9-]{6,32}$/.test(ref)) {
    var holder = document.querySelector('[data-ref]');
    holder.querySelector('[data-ref-value]').textContent = ref;
    holder.hidden = false;
  }
  if (method && cfg.pay[method]) document.querySelector('[data-pay]').textContent = cfg.pay[method];
  try { localStorage.removeItem(cfg.key); } catch (error) { /* ignore */ }
})();
