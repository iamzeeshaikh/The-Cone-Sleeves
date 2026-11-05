/* Checkout: order lines from localStorage (plus ?add=&qty= from the order box),
   live totals, cash-on-delivery rule by country, and a POST to the order API.
   The server re-prices every line; the totals here are a preview only.
   Configuration comes from window.SITE_CHECKOUT, set by the checkout page. */
(function () {
  'use strict';
  var C = window.SITE_CHECKOUT;
  if (!C) { try { C = JSON.parse(document.getElementById('site-checkout-config').textContent); } catch (error) { C = null; } }
  var form = document.getElementById('checkout-form');
  if (!form || !C) return;
  var KEY = C.key || 'site-cart';
  var LOADED = Date.now();

  var linesEl = form.querySelector('[data-lines]');
  var grandEl = form.querySelector('[data-grand]');
  var countEl = form.querySelector('[data-order-count]');
  var statusEl = form.querySelector('[data-status]');
  var button = form.querySelector('[data-place]');
  var unit = Number(C.unit) || 0;
  var pack = Number(C.pack) || 100;
  var max = Number(C.max) || pack * 50;
  var sym = C.symbol || '$';
  var words = C.units || 'units';
  var path = C.path || '/{slug}';
  var checkoutPath = C.checkout || '/checkout';
  var api = C.api || '/api/order';
  var confirm = C.confirmed || '/order-confirmed';

  var money = function (n) { return sym + n.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 }); };
  var esc = function (s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
  var snap = function (n) {
    n = Math.round(Number(n));
    if (!isFinite(n) || n <= 0) return 0;
    return Math.min(max, Math.max(pack, Math.round(n / pack) * pack));
  };
  var urlFor = function (slug) { return path.replace('{slug}', encodeURIComponent(slug)); };

  var cart = [];
  try { cart = JSON.parse(localStorage.getItem(KEY) || '[]'); } catch (error) { cart = []; }
  if (!Array.isArray(cart)) cart = [];
  var params = new URLSearchParams(window.location.search);
  var add = params.get('add');
  if (add && C.catalog[add]) {
    var qty = snap(params.get('qty')) || pack;
    var hit = cart.filter(function (line) { return line && line.slug === add; })[0];
    if (hit) hit.qty = qty; else cart.push({ slug: add, qty: qty });
    try { history.replaceState(null, '', checkoutPath); } catch (error) { /* ignore */ }
  }
  cart = cart
    .filter(function (line) { return line && C.catalog[line.slug]; })
    .map(function (line) { return { slug: line.slug, qty: snap(line.qty) || pack }; });
  var save = function () { try { localStorage.setItem(KEY, JSON.stringify(cart)); } catch (error) { /* ignore */ } };
  save();

  function options(selected) {
    var html = '';
    for (var n = pack; n <= max; n += pack) {
      html += '<option value="' + n + '"' + (n === selected ? ' selected' : '') + '>' + n.toLocaleString('en-US') + ' ' + words + '</option>';
    }
    return html;
  }

  function render() {
    if (!cart.length) {
      linesEl.innerHTML = '<tr><td colspan="2" class="olines__empty">Your order is empty. <a href="' + esc(C.browse || '/') + '">Choose a product</a> to add it here.</td></tr>';
      grandEl.textContent = money(0);
      if (countEl) countEl.textContent = '0 ' + words;
      button.disabled = true;
      return;
    }
    var total = 0, units = 0;
    linesEl.innerHTML = cart.map(function (line, i) {
      var name = C.catalog[line.slug];
      var sum = Math.round(line.qty * unit * 100) / 100;
      total += sum; units += line.qty;
      return '<tr><td>' +
        '<a href="' + urlFor(line.slug) + '">' + esc(name) + '</a>' +
        '<span class="olines__unit">' + money(unit) + ' per ' + esc(C.unit_word || 'unit') + '</span>' +
        '<span class="olines__ctl"><select data-i="' + i + '" aria-label="Quantity for ' + esc(name) + '">' + options(line.qty) + '</select>' +
        '<button type="button" class="olines__rm" data-rm="' + i + '" aria-label="Remove ' + esc(name) + '">Remove</button></span>' +
        '</td><td class="r">' + money(sum) + '</td></tr>';
    }).join('');
    grandEl.textContent = money(total);
    if (countEl) countEl.textContent = units.toLocaleString('en-US') + ' ' + words;
    button.disabled = false;
  }

  linesEl.addEventListener('change', function (event) {
    var i = event.target.getAttribute('data-i');
    if (i === null) return;
    cart[+i].qty = snap(event.target.value) || pack;
    save(); render();
  });
  linesEl.addEventListener('click', function (event) {
    var target = event.target.closest('[data-rm]');
    if (!target) return;
    cart.splice(+target.getAttribute('data-rm'), 1);
    save(); render();
  });
  render();

  /* Cash on delivery only where it is offered. */
  var countryEl = form.querySelector('#co-country');
  var codIn = form.querySelector('input[name="payment"][value="cod"]');
  function codRule() {
    if (!countryEl || !codIn) return;
    var ok = (C.cod || []).indexOf(countryEl.value) >= 0;
    var box = codIn.closest('label');
    codIn.disabled = !ok;
    if (box) { if (ok) box.removeAttribute('data-off'); else box.setAttribute('data-off', ''); }
    if (!ok && codIn.checked) {
      var paypal = form.querySelector('input[name="payment"][value="paypal"]');
      if (paypal) paypal.checked = true;
    }
  }
  if (countryEl) { countryEl.addEventListener('change', codRule); codRule(); }

  form.addEventListener('input', function (event) {
    if (event.target.getAttribute && event.target.getAttribute('aria-invalid') === 'true') {
      event.target.setAttribute('aria-invalid', 'false');
      var err = event.target.closest('.form-group') && event.target.closest('.form-group').querySelector('.field__error');
      if (err) { err.hidden = true; err.textContent = ''; }
    }
  });

  function showStatus(state, text) {
    if (!statusEl) return;
    if (!state) { statusEl.removeAttribute('data-state'); statusEl.textContent = ''; statusEl.hidden = true; return; }
    statusEl.setAttribute('data-state', state);
    statusEl.textContent = text;
    statusEl.hidden = false;
  }

  function labelFor(field) {
    var label = field.id ? form.querySelector('label[for="' + field.id + '"]') : null;
    return label ? label.textContent.replace('*', '').trim() : 'This field';
  }

  form.addEventListener('submit', function (event) {
    event.preventDefault();
    showStatus(null);
    if (!cart.length) { showStatus('error', 'Your order is empty. Choose a product first.'); return; }

    var bad = [];
    Array.prototype.forEach.call(form.querySelectorAll('[required]'), function (field) {
      var value = String(field.value || '').trim();
      var ok = value && (field.type !== 'email' || /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value));
      var wrap = field.closest('.form-group');
      var err = wrap && wrap.querySelector('.field__error');
      if (!ok) {
        field.setAttribute('aria-invalid', 'true');
        if (err) {
          err.textContent = field.type === 'email' && value ? 'Enter an email address in the format name@example.com.' : 'Enter your ' + labelFor(field).toLowerCase() + '.';
          err.hidden = false;
        }
        bad.push(field);
      } else {
        field.setAttribute('aria-invalid', 'false');
        if (err) { err.hidden = true; err.textContent = ''; }
      }
    });
    if (bad.length) { showStatus('error', 'Please fill in the highlighted fields.'); bad[0].focus(); return; }

    var fileField = form.querySelector('input[name="artwork"]');
    var file = fileField && fileField.files && fileField.files[0];
    if (file && file.size > 12 * 1024 * 1024) { showStatus('error', 'The artwork file is over 12 MB. Place the order without it and email the file to ' + (C.email || 'us') + '.'); return; }

    var data = new FormData(form);
    data.set('items', JSON.stringify(cart));
    data.set('submitted_at', String(LOADED));
    data.set('source_url', window.location.href);
    var total = cart.reduce(function (sum, line) { return sum + line.qty * unit; }, 0);

    button.disabled = true;
    button.setAttribute('aria-disabled', 'true');
    button.dataset.label = button.textContent;
    button.textContent = 'Placing your order…';
    showStatus('sending', 'Placing your order…');
    if (window.gtag) window.gtag('event', 'begin_checkout', { currency: C.currency || 'USD', value: Math.round(total * 100) / 100 });

    fetch(api, { method: 'POST', body: data, headers: { Accept: 'application/json' } })
      .then(function (response) {
        return response.json().catch(function () { return { ok: false, error: 'We could not place the order just now' }; });
      })
      .then(function (result) {
        if (!result || !result.ok) throw new Error((result && result.error) || 'We could not place the order just now');
        if (window.gtag) window.gtag('event', 'purchase', { transaction_id: result.ref, currency: C.currency || 'USD', value: result.total });
        try { localStorage.removeItem(KEY); } catch (error) { /* ignore */ }
        window.location.assign(confirm + '?ref=' + encodeURIComponent(result.ref) + '&pay=' + encodeURIComponent(result.payment));
      })
      .catch(function (error) {
        showStatus('error', (error.message || 'We could not place the order just now') + '. Please try again, or call ' + (C.phone || 'us') + '.');
        button.disabled = false;
        button.removeAttribute('aria-disabled');
        button.textContent = button.dataset.label || 'Place order';
      });
  });
})();
