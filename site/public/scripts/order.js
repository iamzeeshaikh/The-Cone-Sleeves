/* Product-page order box: "Add to order" keeps the line in localStorage and
   opens /checkout. Without JavaScript the form submits as a GET to
   /checkout?add=<slug>&qty=<n>, which the checkout reads the same way. */
(function () {
  'use strict';

  function readCart(key) {
    try {
      var cart = JSON.parse(localStorage.getItem(key) || '[]');
      return Array.isArray(cart) ? cart : [];
    } catch (error) { return []; }
  }

  document.querySelectorAll('form[data-order-box]').forEach(function (form) {
    form.addEventListener('submit', function (event) {
      event.preventDefault();
      var key = form.getAttribute('data-cart-key') || 'site-cart';
      var slug = form.getAttribute('data-slug');
      var unit = Number(form.getAttribute('data-unit')) || 0;
      var select = form.querySelector('[data-order-qty]');
      var qty = parseInt(select && select.value, 10) || 100;
      var cart = readCart(key).filter(function (line) { return line && line.slug; });
      var line = cart.filter(function (item) { return item.slug === slug; })[0];
      if (line) line.qty = qty; else cart.push({ slug: slug, qty: qty });
      try { localStorage.setItem(key, JSON.stringify(cart)); } catch (error) { /* private mode: the URL carries the line */ }
      var button = form.querySelector('[data-order-add]');
      if (button) { button.setAttribute('aria-disabled', 'true'); button.textContent = 'Added, opening checkout…'; }
      if (window.gtag) {
        window.gtag('event', 'add_to_cart', {
          currency: form.getAttribute('data-currency') || 'USD',
          value: Math.round(qty * unit * 100) / 100,
          items: [{ item_id: slug, quantity: qty, price: unit }],
        });
      }
      window.location.href = form.getAttribute('action') + '?add=' + encodeURIComponent(slug) + '&qty=' + qty;
    });
  });
})();
