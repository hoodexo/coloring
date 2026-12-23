/* =====================================================================
   ADS CONFIGURATION — ✏️  هذا هو الملف الوحيد الذي تعدّله
   =====================================================================
   التحكمات الرئيسية:
     master: false        ← إيقاف كل الإعلانات في الموقع
     enabled: false       ← إيقاف إعلان واحد (slot)

   أنواع الإعلان (type):
     'placeholder'  ← صندوق رمادي متقطع (لتحديد المكان قبل وضع الإعلان)
     'image'        ← صورتك الخاصة + رابط (الأسهل والأكثر مرونة)
     'adsense'      ← Google AdSense
     'html'         ← أي كود إعلاني من أي شركة (script أو HTML)
     'off'          ← نفس enabled:false

   ═════════════════════════════════════════════════════════════════════
   أمثلة جاهزة:
   ─────────────────────────────────────────────────────────────────────
   1) صورة + رابط (الأسهل — تحكم كامل):
      type: 'image',
      image: {
        src: 'images/ads/banner1.jpg',
        href: 'https://your-offer.com/landing',
        alt: 'Special offer'
      }

   2) AdSense:
      type: 'adsense',
      adsense: {
        client: 'ca-pub-1234567890123456',
        slot: '9876543210',
        format: 'auto'
      }

   3) أي كود من أي شركة (Media.net, PropellerAds, Ezoic, ...):
      type: 'html',
      html: '<script src="https://..."></script><div id="ad"></div>'

   4) دوران بين عدة صور (كل 30 ثانية):
      type: 'image',
      images: [
        { src: 'images/ads/a.jpg', href: 'https://a.com', alt: 'A' },
        { src: 'images/ads/b.jpg', href: 'https://b.com', alt: 'B' }
      ],
      rotationInterval: 30000
   ═════════════════════════════════════════════════════════════════════ */

window.ADS_CONFIG = {

  /* ⭐ المفتاح الرئيسي */
  master: true,             // false = إيقاف كل الإعلانات في الموقع

  /* عرض الصناديق الرمادية عندما لا يوجد إعلان حقيقي */
  showPlaceholders: true,   // true = صندوق متقطع يظهر (مفيد للاختبار)

  /* إعدادات عامة لكل slot (اختياري) */
  style: {
    'top-banner':     { maxWidth: 970 },
    'bottom-banner':  { maxWidth: 970 },
    'group-in-grid':  { maxWidth: 336, minHeight: 280 },
    'studio-panel':   { maxWidth: 240, minHeight: 280, desktopOnly: true }
  },

  /* ═══════════════════════════════════════════════════════════════════
     SLOTS — أماكن الإعلانات
     ═══════════════════════════════════════════════════════════════════ */
  slots: {

    /* ═══ أعلى الصفحة — يظهر في الرئيسية وصفحة المجموعة وصفحة الرسمة ═══ */
    'top-banner': {
      enabled: true,
      type: 'placeholder',
      placeholder: { label: 'Advertisement', text: 'Top banner — 728×90 / 970×90' }

      /* 🟢 لتشغيل صورة خاصة بك:
      type: 'image',
      image: {
        src: 'images/ads/top-banner.jpg',
        href: 'https://your-offer.com',
        alt: 'Sponsored'
      }
      */

      /* 🟢 لتشغيل AdSense:
      type: 'adsense',
      adsense: {
        client: 'ca-pub-1234567890123456',
        slot: '1234567890',
        format: 'auto'
      }
      */

      /* 🟢 لتشغيل كود شركة أخرى:
      type: 'html',
      html: '<script src="https://cdn.example.com/ad.js"></script>'
      */
    },

    /* ═══ أسفل الصفحة — يظهر في الرئيسية وصفحة المجموعة وصفحة الرسمة ═══ */
    'bottom-banner': {
      enabled: true,
      type: 'placeholder',
      placeholder: { label: 'Advertisement', text: 'Bottom banner — 728×90 / 970×90' }

      /* 🟢 مثال صورة:
      type: 'image',
      image: {
        src: 'images/ads/bottom-banner.jpg',
        href: 'https://your-offer.com/bottom',
        alt: 'Sponsored offer'
      }
      */
    },

    /* ═══ داخل شبكة البطاقات (صفحة المجموعة فقط) — يظهر بعد كل 8 بطاقات ═══ */
    'group-in-grid': {
      enabled: true,
      type: 'placeholder',
      placeholder: { label: 'Advertisement', text: 'In-feed ad (336×280)' },
      every: { mobile: 4, tablet: 6, desktop: 8 }  // بعد كم بطاقة يظهر

      /* 🟢 صورة:
      type: 'image',
      image: {
        src: 'images/ads/in-grid.jpg',
        href: 'https://your-offer.com/feed',
        alt: 'Sponsored'
      }
      */
    },

    /* ═══ داخل لوحة الاستوديو (صفحة الرسمة، سطح المكتب فقط) ═══ */
    'studio-panel': {
      enabled: true,
      type: 'placeholder',
      placeholder: { label: 'Advertisement', text: 'Studio sidebar' }

      /* 🟢 صورة:
      type: 'image',
      image: {
        src: 'images/ads/sidebar.jpg',
        href: 'https://your-offer.com/side',
        alt: 'Sponsored'
      }
      */
    }
  }
};

/* =====================================================================
   ADS ENGINE — ⚠️  لا تعدّل تحت هذا السطر
   ===================================================================== */
(function () {
  'use strict';

  /* ─── Inject self-contained CSS (works even if ui.css missing styles) ─── */
  var css = document.createElement('style');
  css.textContent = [
    '.ad-slot{position:relative;margin:24px auto;padding:4px 0;display:flex;flex-direction:column;',
    '  align-items:center;justify-content:center;min-height:90px;width:100%;max-width:100%;box-sizing:border-box}',
    '.ad-slot__label{display:block;font-size:10px;text-transform:uppercase;letter-spacing:.08em;',
    '  color:#94a3b8;font-weight:700;margin-bottom:6px}',
    '.ad-slot__inner{width:100%;display:flex;justify-content:center}',
    '.ad-slot__ph-box{width:100%;max-width:970px;display:flex;align-items:center;justify-content:center;',
    '  border:2px dashed #cbd5e1;border-radius:12px;background:#f1f5f9;color:#64748b;',
    '  font-size:12px;font-weight:600;text-align:center;padding:16px;min-height:90px;box-sizing:border-box}',
    '.ad-slot--image img{display:block;width:100%;height:auto;border-radius:12px}',
    '.ad-in-grid{grid-column:1/-1;margin:6px auto;min-height:0}',
    '@media (max-width:860px){.ad-slot{margin:16px auto;min-height:70px}.ad-slot__ph-box{min-height:70px;font-size:11px;padding:12px}}'
  ].join('');
  document.head.appendChild(css);

  var CFG = window.ADS_CONFIG || { master: false, slots: {} };

  if (!CFG.master) {
    /* master off → remove every marker so page stays clean */
    var rm = function () {
      var ms = document.querySelectorAll('[data-ad-slot]');
      for (var i = 0; i < ms.length; i++) ms[i].remove();
    };
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', rm);
    else rm();
    return;
  }

  var adsenseLoaded = false;
  function loadAdsense(client) {
    if (adsenseLoaded || !client || client.indexOf('0000') !== -1) return;
    adsenseLoaded = true;
    var s = document.createElement('script');
    s.async = true;
    s.src = 'https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=' + encodeURIComponent(client);
    s.crossOrigin = 'anonymous';
    document.head.appendChild(s);
  }

  function execScripts(container) {
    var scripts = container.querySelectorAll('script');
    for (var i = 0; i < scripts.length; i++) {
      var old = scripts[i];
      var s = document.createElement('script');
      for (var j = 0; j < old.attributes.length; j++) {
        s.setAttribute(old.attributes[j].name, old.attributes[j].value);
      }
      s.text = old.textContent;
      old.parentNode.replaceChild(s, old);
    }
  }

  function buildImage(inner, image, styleCfg) {
    if (!image || !image.src) return false;
    var a = document.createElement('a');
    a.href = image.href || '#';
    a.target = image.target || '_blank';
    a.rel = 'noopener sponsored nofollow';
    a.style.display = 'block';
    a.style.textDecoration = 'none';
    if (styleCfg.maxWidth) a.style.maxWidth = styleCfg.maxWidth + 'px';
    a.style.margin = '0 auto';

    var img = document.createElement('img');
    img.src = image.src;
    img.alt = image.alt || 'Advertisement';
    img.loading = 'lazy';
    img.decoding = 'async';
    img.style.display = 'block';
    img.style.width = '100%';
    img.style.height = 'auto';
    img.style.borderRadius = '12px';
    img.onerror = function () {
      a.style.display = 'none';
      showPlaceholder(inner, { text: 'Image not found: ' + image.src }, styleCfg);
    };
    a.appendChild(img);
    inner.appendChild(a);
    return true;
  }

  function buildRotatingImages(inner, images, interval, styleCfg) {
    if (!images || !images.length) return false;
    var current = 0;

    function show(idx) {
      inner.innerHTML = '';
      buildImage(inner, images[idx], styleCfg);
    }
    show(0);

    if (images.length > 1) {
      var ms = interval || 30000;
      setInterval(function () {
        current = (current + 1) % images.length;
        show(current);
      }, ms);
    }
    return true;
  }

  function buildAdsense(inner, cfg, slotId, styleCfg) {
    if (!cfg || !cfg.client) return false;
    loadAdsense(cfg.client);
    var ins = document.createElement('ins');
    ins.className = 'adsbygoogle';
    ins.style.display = 'block';
    ins.style.width = '100%';
    if (styleCfg.maxWidth) ins.style.maxWidth = styleCfg.maxWidth + 'px';
    ins.style.margin = '0 auto';
    if (styleCfg.minHeight) ins.style.minHeight = styleCfg.minHeight + 'px';
    ins.setAttribute('data-ad-client', cfg.client);
    ins.setAttribute('data-ad-slot', cfg.slot || slotId);
    ins.setAttribute('data-ad-format', cfg.format || 'auto');
    ins.setAttribute('data-full-width-responsive', 'true');
    inner.appendChild(ins);
    setTimeout(function () {
      try { (window.adsbygoogle = window.adsbygoogle || []).push({}); }
      catch (_) {}
    }, 0);
    return true;
  }

  function buildHtml(inner, cfg) {
    if (!cfg || !cfg.html) return false;
    var wrap = document.createElement('div');
    wrap.innerHTML = cfg.html;
    execScripts(wrap);
    inner.appendChild(wrap);
    return true;
  }

  function showPlaceholder(inner, placeholderCfg, styleCfg) {
    if (!CFG.showPlaceholders) return;
    var box = document.createElement('div');
    box.className = 'ad-slot__ph-box';
    box.textContent = (placeholderCfg && placeholderCfg.text) || 'Advertisement';
    if (styleCfg && styleCfg.minHeight) box.style.minHeight = styleCfg.minHeight + 'px';
    inner.appendChild(box);
  }

  function buildSlot(slotId) {
    var slot = CFG.slots && CFG.slots[slotId];
    if (!slot || slot.enabled === false) return null;

    var type = slot.type || 'placeholder';
    if (type === 'off') return null;

    var styleCfg = (CFG.style && CFG.style[slotId]) || {};

    var wrap = document.createElement('div');
    wrap.className = 'ad-slot ad-slot--' + type;
    wrap.setAttribute('data-ad-slot', slotId);
    wrap.setAttribute('role', 'complementary');
    wrap.setAttribute('aria-label', 'Advertisement');
    if (slotId === 'group-in-grid') wrap.classList.add('ad-in-grid');

    var lbl = document.createElement('span');
    lbl.className = 'ad-slot__label';
    lbl.textContent = (slot.placeholder && slot.placeholder.label) || 'Advertisement';
    wrap.appendChild(lbl);

    var inner = document.createElement('div');
    inner.className = 'ad-slot__inner';
    wrap.appendChild(inner);

    var ok = false;
    if (type === 'image') {
      if (Array.isArray(slot.images)) {
        ok = buildRotatingImages(inner, slot.images, slot.rotationInterval, styleCfg);
      } else {
        ok = buildImage(inner, slot.image, styleCfg);
      }
    } else if (type === 'adsense') {
      ok = buildAdsense(inner, slot.adsense, slotId, styleCfg);
    } else if (type === 'html') {
      ok = buildHtml(inner, slot);
    } else if (type === 'placeholder') {
      showPlaceholder(inner, slot.placeholder, styleCfg);
      ok = true;
    }

    if (!ok) {
      showPlaceholder(inner, slot.placeholder || { text: 'Advertisement' }, styleCfg);
    }

    if (styleCfg.maxWidth) wrap.style.maxWidth = styleCfg.maxWidth + 'px';
    return wrap;
  }

  function mountAll() {
    var markers = document.querySelectorAll('[data-ad-slot]');
    for (var i = 0; i < markers.length; i++) {
      var marker = markers[i];
      var slotId = marker.getAttribute('data-ad-slot');
      var slotCfg = CFG.slots && CFG.slots[slotId];
      if (!slotCfg || slotCfg.enabled === false) { marker.remove(); continue; }
      var styleCfg = (CFG.style && CFG.style[slotId]) || {};
      if (styleCfg.desktopOnly && window.matchMedia('(max-width: 860px)').matches) {
        marker.remove(); continue;
      }
      var wrap = buildSlot(slotId);
      if (wrap) marker.replaceWith(wrap);
      else marker.remove();
    }
  }

  function insertInGrid(gridEl, slotId) {
    if (!gridEl) return;
    var slot = CFG.slots && CFG.slots[slotId];
    if (!slot || slot.enabled === false) return;

    var every = slot.every || { mobile: 4, tablet: 6, desktop: 8 };
    var w = window.innerWidth;
    var n = (typeof every === 'number') ? every
      : (w < 640 ? (every.mobile || 4)
        : w < 1024 ? (every.tablet || 6)
        : (every.desktop || 8));

    var cards = [];
    for (var i = 0; i < gridEl.children.length; i++) {
      var c = gridEl.children[i];
      if (!c.classList.contains('ad-in-grid')) cards.push(c);
    }

    for (var k = n - 1; k < cards.length - 1; k += n) {
      var anchor = cards[k];
      var wrap = buildSlot(slotId);
      if (!wrap) continue;
      anchor.parentNode.insertBefore(wrap, anchor.nextSibling);
    }
  }

  window.AdsManager = {
    config: CFG,
    mountAll: mountAll,
    insertInGrid: insertInGrid,
    buildSlot: buildSlot
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', mountAll);
  } else {
    mountAll();
  }
})();
