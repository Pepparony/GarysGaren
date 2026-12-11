/*
  Gray's Garden — front-end behaviour for the design prototype.

  Nothing here talks to a server. The bag lives in localStorage, and checkout
  deliberately has NO validation: pressing Pay (or any express button) always
  goes to the success screen, even with every field empty. Card fields are
  never read or stored.
*/
(function () {
  'use strict';

  var GG = window.GG || {};
  var products = GG.products || [];

  var CART_KEY = 'gg-cart';
  var ORDER_KEY = 'gg-order';

  var TAX_RATE = 0.085;      // $188 subtotal -> $16 tax, as in the design
  var INSTALL_FEE = 49;
  var EXPRESS_FEE = 14;

  // Shown at checkout when the bag is empty, so the page always matches the design.
  var SAMPLE_CART = ['fiddle-leaf-fig', 'snake-plant'];

  var DATES = {
    standard: { packed: 'Mon, Dec 14', door: 'Thu, Dec 17' },
    express: { packed: 'Sat, Dec 12', door: 'Mon, Dec 14' }
  };

  var CHECK_ICON =
    '<svg width="14" height="14" viewBox="0 0 24 24" aria-hidden="true">' +
    '<path d="M5 12.500l4.500 4.500L19 7.500" fill="none" stroke="currentColor" stroke-width="2.600" stroke-linecap="round" stroke-linejoin="round"/></svg>';

  var ARROW_ICON =
    '<svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true">' +
    '<path d="M5 12h14M13 6l6 6-6 6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>';

  /* ---------- storage (falls back to memory if the browser blocks it) ---------- */

  var memory = {};

  function load(storeName, key) {
    try {
      var raw = window[storeName].getItem(key);
      return raw ? JSON.parse(raw) : null;
    } catch (err) {
      return memory[key] || null;
    }
  }

  function save(storeName, key, value) {
    memory[key] = value;
    try {
      window[storeName].setItem(key, JSON.stringify(value));
    } catch (err) {
      /* keep the in-memory copy */
    }
  }

  /* ---------- helpers ---------- */

  function byId(id) {
    for (var i = 0; i < products.length; i++) {
      if (products[i].id === id) return products[i];
    }
    return null;
  }

  function money(amount) {
    return '$' + amount;
  }

  function each(selector, fn, root) {
    Array.prototype.forEach.call((root || document).querySelectorAll(selector), fn);
  }

  function setText(selector, text) {
    each(selector, function (el) {
      el.textContent = text;
    });
  }

  /* ---------- bag ---------- */

  function readCart() {
    var ids = load('localStorage', CART_KEY);
    if (!Array.isArray(ids)) return [];
    return ids.filter(function (id) {
      return !!byId(id);
    });
  }

  function writeCart(ids) {
    save('localStorage', CART_KEY, ids);
    updateBag();
  }

  function addToCart(id) {
    var ids = readCart();
    if (ids.indexOf(id) === -1) ids.push(id);
    writeCart(ids);
  }

  function updateBag() {
    var count = readCart().length;
    each('.bag-count', function (el) {
      el.textContent = count;
      el.hidden = count === 0;
    });
    each('.icon-btn.bag', function (el) {
      el.setAttribute('aria-label', count ? 'Bag, ' + count + (count === 1 ? ' plant' : ' plants') : 'Bag');
    });
  }

  /* ---------- product cards ---------- */

  function cardHTML(p) {
    var added = readCart().indexOf(p.id) !== -1;
    return (
      '<article class="card" data-id="' + p.id + '">' +
        '<div class="card-media">' +
          '<img src="' + p.image + '" alt="' + p.name + '" loading="lazy">' +
          '<button type="button" class="card-add' + (added ? ' in-cart' : '') + '" aria-pressed="' + added + '">' +
            '<span class="when-out">Add to cart</span>' +
            '<span class="when-in">View cart' + ARROW_ICON + '</span>' +
          '</button>' +
        '</div>' +
        '<div class="card-row">' +
          '<h3 class="card-name">' + p.name + '</h3>' +
          '<span class="card-price">' + money(p.price) + '</span>' +
        '</div>' +
        '<p class="card-meta">' +
          '<span class="d-only">' + p.meta + '</span>' +
          '<span class="m-only">' + p.metaShort + '</span>' +
        '</p>' +
      '</article>'
    );
  }

  function syncCards() {
    var ids = readCart();
    each('.card', function (card) {
      var added = ids.indexOf(card.getAttribute('data-id')) !== -1;
      var btn = card.querySelector('.card-add');
      if (!btn) return;
      btn.classList.toggle('in-cart', added);
      btn.setAttribute('aria-pressed', String(added));
    });
  }

  function initCards() {
    document.addEventListener('click', function (event) {
      var addBtn = event.target.closest('.card-add');
      var card = event.target.closest('.card');

      if (addBtn && card) {
        // Once a piece is in the bag, the same button takes you to it.
        if (addBtn.classList.contains('in-cart')) {
          window.location.href = 'checkout.html';
          return;
        }
        addToCart(card.getAttribute('data-id'));
        addBtn.classList.add('in-cart');
        addBtn.setAttribute('aria-pressed', 'true');
        return;
      }

      // Touch screens: tap a photo to reveal its Add to cart button.
      if (window.matchMedia && window.matchMedia('(hover: none)').matches) {
        var tappedMedia = card && event.target.closest('.card-media');
        each('.card.is-active', function (other) {
          if (other !== card) other.classList.remove('is-active');
        });
        if (tappedMedia) card.classList.toggle('is-active');
      }
    });
  }

  /* ---------- shared header ---------- */

  function initHeader() {
    var header = document.querySelector('.site-header');
    var menuBtn = document.querySelector('.menu-btn');

    if (header && menuBtn) {
      menuBtn.addEventListener('click', function () {
        var open = header.classList.toggle('is-open');
        menuBtn.setAttribute('aria-expanded', String(open));
      });
      each('.site-nav a', function (link) {
        link.addEventListener('click', function () {
          header.classList.remove('is-open');
          menuBtn.setAttribute('aria-expanded', 'false');
        });
      });
    }

    // Links to pages that don't exist yet (Plant care, About, footer links) stay put.
    document.addEventListener('click', function (event) {
      var link = event.target.closest('a[href="#"]');
      if (link) event.preventDefault();
    });
  }

  /* ---------- landing ---------- */

  function initHome() {
    var grid = document.getElementById('collection-grid');
    if (grid) grid.innerHTML = products.slice(0, 6).map(cardHTML).join('');
    initFeatured();
  }

  // Signature pieces: large slides, scroll/swipe sideways, arrows + progress bar.
  function slideHTML(p, i) {
    var added = readCart().indexOf(p.id) !== -1;
    var num = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII'][i] || String(i + 1);
    return (
      '<article class="card slide" data-id="' + p.id + '" aria-roledescription="slide" aria-label="' + p.name + '">' +
        '<div class="card-media">' +
          '<img src="' + p.image + '" alt="' + p.name + '"' + (i > 1 ? ' loading="lazy"' : '') + '>' +
          '<button type="button" class="card-add' + (added ? ' in-cart' : '') + '" aria-pressed="' + added + '">' +
            '<span class="when-out">Add to cart</span>' +
            '<span class="when-in">View cart' + ARROW_ICON + '</span>' +
          '</button>' +
        '</div>' +
        '<div class="slide-label">' +
          '<h3 class="slide-name"><span class="slide-num">' + num + '</span>' + p.name + '</h3>' +
          '<span class="slide-price">' + money(p.price) + '</span>' +
        '</div>' +
        '<p class="slide-meta">' + p.variant + '</p>' +
      '</article>'
    );
  }

  function initFeatured() {
    var track = document.getElementById('featured-track');
    if (!track) return;

    var featured = (GG.featured || []).map(byId).filter(Boolean);
    if (!featured.length) featured = products.slice(0, 5);
    track.innerHTML = featured.map(slideHTML).join('');

    var thumb = document.getElementById('featured-thumb');
    var count = document.getElementById('featured-count');
    var prev = document.getElementById('featured-prev');
    var next = document.getElementById('featured-next');
    var total = featured.length;

    function pad(n) {
      return n < 10 ? '0' + n : String(n);
    }

    function step() {
      var first = track.querySelector('.slide');
      if (!first) return track.clientWidth;
      var gap = parseFloat(getComputedStyle(track).columnGap) || 0;
      return first.getBoundingClientRect().width + gap;
    }

    function update() {
      var max = track.scrollWidth - track.clientWidth;
      var frac = track.scrollWidth ? track.clientWidth / track.scrollWidth : 1;
      var pos = max > 0 ? track.scrollLeft / max : 0;
      if (thumb) {
        thumb.style.width = (frac * 100) + '%';
        thumb.style.transform = 'translateX(' + (pos * (1 / frac - 1) * 100) + '%)';
      }
      var index = pos > 0.985 ? total : Math.min(total, Math.round(track.scrollLeft / step()) + 1);
      if (count) count.textContent = pad(index) + ' / ' + pad(total);
      if (prev) prev.disabled = track.scrollLeft <= 2;
      if (next) next.disabled = track.scrollLeft >= max - 2;
    }

    if (prev) prev.addEventListener('click', function () { track.scrollBy({ left: -step() }); });
    if (next) next.addEventListener('click', function () { track.scrollBy({ left: step() }); });

    track.addEventListener('keydown', function (event) {
      if (event.key === 'ArrowRight') { event.preventDefault(); track.scrollBy({ left: step() }); }
      if (event.key === 'ArrowLeft') { event.preventDefault(); track.scrollBy({ left: -step() }); }
    });

    track.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    each('img', function (img) {
      if (!img.complete) img.addEventListener('load', update);
    }, track);
    update();
  }

  /* ---------- catalog: every piece, no filters, no sorting ---------- */

  function initCatalog() {
    var grid = document.getElementById('catalog-grid');
    if (grid) grid.innerHTML = products.map(cardHTML).join('');
  }

  /* ---------- checkout ---------- */

  function initCheckout() {
    var form = document.getElementById('checkout-form');
    var placard = document.querySelector('.placard');
    if (!form) return;

    var ids = readCart();
    if (!ids.length) ids = SAMPLE_CART.slice();
    var items = ids.map(byId);

    var state = { step: 1, shipping: 'standard', install: false };
    var steps = form.querySelectorAll('.step');
    var LAST_STEP = steps.length;

    // The artwork itself, shown whole before any form
    var art = document.getElementById('co-art-pieces');
    if (art) {
      art.setAttribute('data-count', String(Math.min(items.length, 3)));
      art.innerHTML = items.map(function (p) {
        return (
          '<figure class="art-piece">' +
            '<img src="' + p.image + '" alt="' + p.name + '">' +
            '<figcaption>' +
              '<span class="art-piece-name">' + p.name + '</span>' +
              '<span class="art-piece-meta">' + p.variant + '</span>' +
              '<span class="art-piece-price">' + money(p.price) + '</span>' +
            '</figcaption>' +
          '</figure>'
        );
      }).join('');
    }

    // The order, by name, beside the form
    var list = document.getElementById('line-items');
    if (list) {
      list.innerHTML = items.map(function (p) {
        return (
          '<li class="piece">' +
            '<span class="piece-info">' +
              '<span class="piece-name">' + p.name + '</span>' +
              '<span class="piece-meta">' + p.variant + '</span>' +
            '</span>' +
            '<span class="piece-price">' + money(p.price) + '</span>' +
          '</li>'
        );
      }).join('');
    }

    // Name the pieces instead of counting them
    var names = items.map(function (p) { return p.name; });
    var title = names.length === 1 ? names[0]
      : names.length === 2 ? names[0] + ' & ' + names[1]
      : names[0] + ' & ' + (names.length - 1) + ' more';
    setText('[data-piece-names]', title);
    setText('[data-install-title]', items.length === 1 ? 'Have us place it' : 'Have us place them');

    function totals() {
      var subtotal = items.reduce(function (sum, p) { return sum + p.price; }, 0);
      var shipping = state.shipping === 'express' ? EXPRESS_FEE : 0;
      var install = state.install ? INSTALL_FEE : 0;
      var tax = Math.round(subtotal * TAX_RATE);
      return { subtotal: subtotal, shipping: shipping, tax: tax, total: subtotal + shipping + install + tax };
    }

    function renderTotals() {
      var t = totals();
      setText('[data-subtotal]', money(t.subtotal));
      setText('[data-tax]', money(t.tax));
      setText('[data-total]', money(t.total));
      each('[data-shipping]', function (el) {
        el.textContent = t.shipping ? money(t.shipping) : 'Free';
        el.classList.toggle('free', !t.shipping);
      });
      each('[data-install-row]', function (el) {
        el.hidden = !state.install;
      });
    }

    // One step on screen at a time. No checks: every step can always move on.
    function showStep(n, focus) {
      state.step = Math.max(1, Math.min(LAST_STEP, n));
      each('.step', function (section) {
        section.classList.toggle('is-active', Number(section.getAttribute('data-step')) === state.step);
      });
      each('.co-steps button', function (btn) {
        var target = Number(btn.getAttribute('data-goto'));
        btn.classList.toggle('is-current', target === state.step);
        btn.classList.toggle('is-done', target < state.step);
        if (target === state.step) btn.setAttribute('aria-current', 'step');
        else btn.removeAttribute('aria-current');
      });
      if (focus) {
        var details = document.getElementById('details');
        if (details) window.scrollTo(0, details.getBoundingClientRect().top + window.pageYOffset);
        var title = form.querySelector('.step.is-active .step-title');
        if (title) {
          title.setAttribute('tabindex', '-1');
          title.focus({ preventScroll: true });
        }
      }
    }

    each('[data-next]', function (btn) {
      btn.addEventListener('click', function () { showStep(state.step + 1, true); });
    });
    each('[data-back]', function (btn) {
      btn.addEventListener('click', function () { showStep(state.step - 1, true); });
    });
    each('.co-steps button', function (btn) {
      btn.addEventListener('click', function () { showStep(Number(btn.getAttribute('data-goto')), true); });
    });

    // Enter in a field moves to the next step instead of submitting early
    form.addEventListener('keydown', function (event) {
      if (event.key !== 'Enter' || event.target.tagName !== 'INPUT') return;
      if (state.step < LAST_STEP) {
        event.preventDefault();
        showStep(state.step + 1, true);
      }
    });

    // Arrival options
    each('.option input', function (input) {
      input.addEventListener('change', function () {
        state.shipping = input.value;
        each('.option', function (option) {
          option.classList.toggle('is-selected', option.contains(input));
        });
        renderTotals();
      });
    });

    // "Have us place them" switch
    each('[data-install]', function (toggle) {
      toggle.addEventListener('click', function () {
        state.install = !state.install;
        each('[data-install]', function (el) {
          el.setAttribute('aria-checked', String(state.install));
        });
        renderTotals();
      });
    });

    // Mobile: tap the bar to open the order
    var bar = document.querySelector('.placard-bar');
    if (bar && placard) {
      bar.addEventListener('click', function () {
        var open = placard.classList.toggle('is-open');
        bar.setAttribute('aria-expanded', String(open));
      });
    }

    // No validation on purpose: Pay and every express button go straight to success.
    function placeOrder() {
      var email = form.elements.email ? form.elements.email.value.trim() : '';
      save('sessionStorage', ORDER_KEY, {
        items: ids,
        email: email,
        shipping: state.shipping,
        install: state.install
      });
      writeCart([]);
      window.location.href = 'success.html';
    }

    form.addEventListener('submit', function (event) {
      event.preventDefault();
      placeOrder();
    });

    each('[data-express]', function (btn) {
      btn.addEventListener('click', placeOrder);
    });

    showStep(1, false);
    renderTotals();
  }

  /* ---------- success ---------- */

  function initSuccess() {
    var order = load('sessionStorage', ORDER_KEY) || {};
    var orderItems = (Array.isArray(order.items) ? order.items : []).map(byId).filter(Boolean);
    // Care tips are for the headline plant of the order (the priciest one).
    var plant = orderItems.slice().sort(function (a, b) { return b.price - a.price; })[0] || byId('fiddle-leaf-fig');
    var dates = DATES[order.shipping] || DATES.standard;

    setText('#receipt-to', order.email || 'your email');
    setText('#packed-date', dates.packed);
    setText('#door-date', dates.door);

    if (plant) {
      setText('#care-title', 'Your ' + plant.name + ' likes');
      setText('#care-light', plant.care.light);
      setText('#care-water', plant.care.water);
    }

    var placeBtn = document.getElementById('place-btn');
    if (placeBtn) {
      var markBooked = function (label) {
        placeBtn.innerHTML = CHECK_ICON + '<span>' + label + '</span>';
        placeBtn.classList.add('is-done');
        placeBtn.style.gap = '8px';
        placeBtn.disabled = true;
      };
      if (order.install) {
        markBooked('Placement booked');
      } else {
        placeBtn.addEventListener('click', function () {
          markBooked('Placement added');
        });
      }
    }
  }

  /* ---------- boot ---------- */

  function init() {
    var page = document.body.getAttribute('data-page');

    initHeader();
    initCards();

    if (page === 'home') initHome();
    if (page === 'catalog') initCatalog();
    if (page === 'checkout') initCheckout();
    if (page === 'success') initSuccess();

    updateBag();

    // Coming back with the browser's Back button: refresh anything that shows bag state.
    window.addEventListener('pageshow', function (event) {
      if (!event.persisted) return;
      if (page === 'checkout') {
        window.location.reload();
        return;
      }
      updateBag();
      syncCards();
    });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
