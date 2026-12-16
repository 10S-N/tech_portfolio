/* Renders content.js into index.html and adds the small interactions. */
(function () {
  const P = window.PORTFOLIO;
  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];

  if (!P) return;

  /* ---------- text ---------- */
  document.title = `${P.name} — ${P.role}`;
  const desc = $('meta[name="description"]');
  if (desc) desc.content = `${P.name}. ${P.hook}`;
  const metaSet = (sel, value) => {
    const el = $(sel);
    if (el) el.setAttribute('content', value);
  };
  metaSet('meta[property="og:title"]', document.title);
  metaSet('meta[property="og:description"]', P.hook);
  metaSet('meta[name="twitter:title"]', document.title);
  metaSet('meta[name="twitter:description"]', P.hook);

  $$('[data-field="name"]').forEach((el) => (el.textContent = P.name));
  set('[data-field="role"]', P.role);
  set('[data-field="hook"]', P.hook);
  set('[data-field="status"]', P.status);
  set('[data-field="intro"]', P.intro);

  function set(sel, text) {
    const el = $(sel);
    if (el) el.textContent = text || '';
  }

  /* ---------- links ---------- */
  const email = P.links.email || '';
  const pairs = [
    ['resume', P.links.resume],
    ['github', P.links.github],
    ['linkedin', P.links.linkedin],
    ['email', email ? `mailto:${email}` : ''],
  ];
  ['data-link', 'data-dive'].forEach((attr) => {
    pairs.forEach(([key, url]) => {
      $$(`[${attr}="${key}"]`).forEach((el) => {
        if (url) el.href = url;
        else el.hidden = true;
      });
    });
  });

  if (email) {
    const mail = $('#email-link');
    mail.href = `mailto:${email}`;
    mail.textContent = email;
  }

  /* ---------- copy email ---------- */
  async function copyEmail(button) {
    const label = $('.btn-label', button) || button;
    const old = label.textContent;
    try {
      await navigator.clipboard.writeText(email);
    } catch {
      const box = document.createElement('textarea');
      box.value = email;
      box.setAttribute('readonly', '');
      box.style.position = 'fixed';
      box.style.top = '-1000px';
      document.body.appendChild(box);
      box.select();
      document.execCommand('copy');
      box.remove();
    }
    label.textContent = 'Copied';
    button.classList.add('is-copied');
    setTimeout(() => {
      label.textContent = old;
      button.classList.remove('is-copied');
    }, 1600);
  }

  $$('#copy-email, #copy-email-2').forEach((btn) =>
    btn.addEventListener('click', () => copyEmail(btn))
  );

  /* ---------- projects ---------- */
  const grid = $('#projects');
  const esc = (s = '') =>
    String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

  function chipsFor(p) {
    return [
      p.status ? `<span class="chip inprogress">${esc(p.status)}</span>` : '',
      p.sample ? `<span class="chip sample">sample text</span>` : '',
      `<span class="chip">${esc(p.kind)}</span>`,
    ].join('');
  }

  function caseBlocks(p) {
    return [
      ['Problem', p.problem],
      ['My role & stack', p.role],
      ['Key decisions', p.decisions],
      ['Outcome & learnings', p.outcome],
    ]
      .filter(([, text]) => text)
      .map(
        ([label, text]) =>
          `<div class="case-block"><h4>${label}</h4><p>${esc(text)}</p></div>`
      )
      .join('');
  }

  function stackHtml(p) {
    return `<ul class="stack">${p.stack
      .map((s) => `<li>${esc(s)}</li>`)
      .join('')}</ul>`;
  }

  function linkButtons(p) {
    const demo = p.demo
      ? `<a class="btn btn-primary" href="${esc(p.demo)}" target="_blank" rel="noreferrer">Live Demo</a>`
      : '';
    const code = p.code
      ? `<a class="btn" href="${esc(p.code)}" target="_blank" rel="noreferrer">GitHub</a>`
      : '';
    return demo + code;
  }

  function archHtml(p) {
    if (!p.arch || !p.arch.length) return '';
    const nodes = p.arch
      .map(
        (n, idx) => `
        <div class="arch-node">
          <span class="arch-num">${String(idx + 1).padStart(2, '0')}</span>
          <strong>${esc(n.title)}</strong>
          ${n.detail ? `<p>${esc(n.detail)}</p>` : ''}
          ${
            n.tags && n.tags.length
              ? `<div class="arch-tags">${n.tags.map((t) => `<span>${esc(t)}</span>`).join('')}</div>`
              : ''
          }
        </div>`
      )
      .join('<span class="arch-arrow" aria-hidden="true"><span>→</span></span>');
    return `
      <figure class="arch">
        <figcaption>Architecture · how it fits together</figcaption>
        <div class="arch-flow">${nodes}</div>
      </figure>`;
  }

  // one colour per project: card bar, hover glow, popup labels
  const TINTS = ['#d6421a', '#5b3ee0', '#0a8069', '#1f66d1'];

  P.projects.forEach((p, i) => {
    const chips = chipsFor(p);
    const tint = TINTS[i % TINTS.length];

    const quickLinks = [
      p.demo
        ? `<a class="card-link demo" href="${esc(p.demo)}" target="_blank" rel="noreferrer">Live Demo</a>`
        : '',
      p.code
        ? `<a class="card-link" href="${esc(p.code)}" target="_blank" rel="noreferrer">GitHub</a>`
        : '',
    ].join('');

    const card = document.createElement('article');
    card.className = 'card';
    card.style.setProperty('--tint', tint);
    card.innerHTML = `
      <div class="card-main">
        <div class="card-top">
          <span class="idx">${String(i + 1).padStart(2, '0')}</span>
          <span>${chips}</span>
        </div>
        <h3>${esc(p.name)}</h3>
        <p class="summary">${esc(p.summary)}</p>
        ${stackHtml(p)}
        ${quickLinks ? `<div class="card-links">${quickLinks}</div>` : ''}
      </div>
      <button class="card-open" type="button" data-open="${i}" aria-haspopup="dialog">
        <span>View case study</span>
        <span class="arrow" aria-hidden="true">→</span>
      </button>`;
    grid.appendChild(card);
  });

  /* ---------- step 04: case study popup ---------- */
  const modal = $('#case-modal');
  const modalBody = $('#modal-body');

  function projectNav(i) {
    const n = P.projects.length;
    if (n < 2) return '';
    const prev = i > 0 ? P.projects[i - 1] : null;
    const next = i < n - 1 ? P.projects[i + 1] : null;
    return `
      <nav class="modal-pager" aria-label="More case studies">
        ${
          prev
            ? `<button class="pager-btn prev" type="button" data-step="${i - 1}"><span class="pager-dir">← Previous</span><strong>${esc(prev.name)}</strong></button>`
            : ''
        }
        ${
          next
            ? `<button class="pager-btn next" type="button" data-step="${i + 1}"><span class="pager-dir">Next →</span><strong>${esc(next.name)}</strong></button>`
            : ''
        }
      </nav>`;
  }

  function openCase(i, dir) {
    const p = P.projects[i];
    if (!p || !modal || !modalBody) return;
    const wasOpen = modal.open;
    modal.dataset.index = String(i);
    modal.style.setProperty('--tint', TINTS[i % TINTS.length]);
    const links = linkButtons(p);
    modalBody.innerHTML = `
      <div class="modal-head">
        <div class="card-top">
          <span class="idx">${String(i + 1).padStart(2, '0')} / ${String(P.projects.length).padStart(2, '0')}</span>
          <span>${chipsFor(p)}</span>
        </div>
        <h3 id="modal-title">${esc(p.name)}</h3>
        <p class="summary">${esc(p.summary)}</p>
        ${stackHtml(p)}
      </div>
      ${archHtml(p)}
      <div class="case">${caseBlocks(p)}</div>
      ${
        links
          ? `<div class="modal-actions">${links}</div>`
          : `<p class="modal-note">No public demo or repo for this project yet.</p>`
      }
      ${projectNav(i)}`;
    if (!wasOpen) {
      if (typeof modal.showModal === 'function') modal.showModal();
      else modal.setAttribute('open', '');
    }
    modal.scrollTop = 0;
    if (wasOpen && dir) {
      // start each case study at the top; keep keyboard focus in the popup
      const closeBtn = $('.modal-close', modal);
      if (closeBtn) closeBtn.focus({ preventScroll: true });
      modal.scrollTop = 0;
    }
  }

  function closeCase() {
    if (!modal || !modal.open) return;
    if (typeof modal.close === 'function') modal.close();
    else modal.removeAttribute('open');
  }

  if (modal) {
    grid.addEventListener('click', (ev) => {
      const btn = ev.target.closest('[data-open]');
      if (btn) openCase(Number(btn.dataset.open));
    });
    modal.addEventListener('click', (ev) => {
      if (ev.target === modal) closeCase();
    });
    if (modalBody) {
      modalBody.addEventListener('click', (ev) => {
        const btn = ev.target.closest('[data-step]');
        if (!btn) return;
        const target = Number(btn.dataset.step);
        const dir = target > Number(modal.dataset.index || 0) ? 1 : -1;
        openCase(target, dir);
      });
    }
    modal.addEventListener('keydown', (ev) => {
      if (ev.key !== 'ArrowRight' && ev.key !== 'ArrowLeft') return;
      if (ev.altKey || ev.ctrlKey || ev.metaKey) return;
      const cur = Number(modal.dataset.index || 0);
      const dir = ev.key === 'ArrowRight' ? 1 : -1;
      const target = cur + dir;
      if (target < 0 || target >= P.projects.length) return;
      ev.preventDefault();
      openCase(target, dir);
    });
    const closeBtn = $('.modal-close', modal);
    if (closeBtn) closeBtn.addEventListener('click', closeCase);
  }

  /* ---------- laptop pages ---------- */
  const clamp01 = (v) => Math.min(1, Math.max(0, v));
  const ease = (t) =>
    t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
  const lerp = (a, b, t) => a + (b - a) * t;

  const portal = $('#portal');
  const portalInner = $('.portal-inner');
  const portalPages = $$('.portal-page');
  const portalTabs = $$('.portal-tab');
  const portalExit = $('.portal-exit');
  const portalScroller = $('.portal-pages');
  const dive = $('.dive');
  const stage = $('.dive-stage');
  const avatar = $('.avatar');
  const screenBox = $('.avatar .screen');
  const haloUI = $('.halo-ui');
  const heroDeco = $('.hero-deco');
  const workSection = $('#work');
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const diveMQ = window.matchMedia(
    '(min-width: 901px) and (prefers-reduced-motion: no-preference)'
  );
  const ZOOM = 0.5; // part of the dive scroll used for the zoom; the rest holds the screen
  const navLinks = $$('.nav-links a[data-nav]');

  let activePage = 'home';

  function markNav() {
    let current = '';
    let workInView = false;
    if (workSection) {
      const r = workSection.getBoundingClientRect();
      workInView = r.top <= window.innerHeight * 0.45 && r.bottom > window.innerHeight * 0.45;
    }
    if (document.body.classList.contains('laptop-open')) {
      if (activePage === 'about') current = 'about';
      else if (activePage === 'contact') current = 'contact';
    } else if (workInView) {
      current = 'work';
    } else if (document.body.classList.contains('dive-on') && dive) {
      const range = dive.offsetHeight - window.innerHeight;
      const p = range > 0 ? clamp01(-dive.getBoundingClientRect().top / range) : 0;
      if (p > 0.55) {
        if (activePage === 'about') current = 'about';
        else if (activePage === 'contact') current = 'contact';
      }
    }
    navLinks.forEach((a) => {
      const on = a.dataset.nav === current;
      a.classList.toggle('is-active', on);
      if (on) a.setAttribute('aria-current', 'location');
      else a.removeAttribute('aria-current');
    });
  }

  function showPage(name) {
    const known = portalPages.some((pg) => pg.dataset.page === name);
    activePage = known ? name : 'home';
    portalPages.forEach((pg) => {
      const on = pg.dataset.page === activePage;
      pg.classList.toggle('is-active', on);
      pg.hidden = !on;
    });
    portalTabs.forEach((tab) => {
      const on = tab.dataset.page === activePage;
      tab.classList.toggle('is-active', on);
      if (on) tab.setAttribute('aria-current', 'page');
      else tab.removeAttribute('aria-current');
    });
    if (portalScroller) portalScroller.scrollTop = 0;
    markNav();
  }

  function openLaptop(name) {
    showPage(name || 'home');
    if (document.body.classList.contains('dive-on') && dive) {
      const range = dive.offsetHeight - window.innerHeight;
      window.scrollTo({
        top: dive.offsetTop + range,
        behavior: reduce ? 'auto' : 'smooth',
      });
    } else if (portal) {
      portal.removeAttribute('style');
      portalInner.removeAttribute('style');
      document.body.classList.add('laptop-open');
      portal.inert = false;
      markNav();
    }
  }

  function closeLaptop() {
    if (document.body.classList.contains('dive-on')) {
      window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' });
    } else if (portal) {
      document.body.classList.remove('laptop-open');
      portal.inert = true;
      showPage('home');
      markNav();
    }
  }

  if (portal && portalTabs.length) {
    portalTabs.forEach((tab) => {
      tab.addEventListener('click', () => showPage(tab.dataset.page));
    });
    if (portalExit) portalExit.addEventListener('click', closeLaptop);

    $$('[data-page-link]').forEach((link) => {
      link.addEventListener('click', (ev) => {
        ev.preventDefault();
        openLaptop(link.dataset.pageLink);
      });
    });

    const portalNext = $('.portal-next');
    if (portalNext) {
      portalNext.addEventListener('click', (ev) => {
        if (document.body.classList.contains('dive-on')) return;
        ev.preventDefault();
        document.body.classList.remove('laptop-open');
        portal.inert = true;
        showPage('home');
        if (workSection) workSection.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth' });
      });
    }
  }

  let navQueued = false;
  function queueNav() {
    if (navQueued) return;
    navQueued = true;
    requestAnimationFrame(() => {
      navQueued = false;
      markNav();
    });
  }
  window.addEventListener('scroll', queueNav, { passive: true });
  window.addEventListener('resize', queueNav);
  window.addEventListener('hashchange', queueNav);

  /* ---------- about + skills ---------- */
  const about = $('#about-body');
  P.about.forEach((text, i) => {
    const p = document.createElement('p');
    if (i === 0) p.className = 'about-lead';
    // content.js may use small spans, so key words can pop with their own fonts
    p.innerHTML = text;
    about.appendChild(p);
  });

  const skills = $('#skills');
  const dl = document.createElement('dl');
  dl.className = 'skills';
  dl.id = 'skills';
  dl.setAttribute('aria-label', 'Technical skills');
  P.skills.forEach((group) => {
    const row = document.createElement('div');
    row.className = 'skill-row';
    row.innerHTML = `<dt>${esc(group.label)}</dt><dd>${group.items
      .map((s) => `<span>${esc(s)}</span>`)
      .join('')}</dd>`;
    dl.appendChild(row);
  });
  skills.replaceWith(dl);

  showPage('home');

  /* ---------- scroll dive: zoom into the laptop screen ---------- */
  const geo = { ready: false };
  let wasDeep = false;

  function measure() {
    if (!dive || !portal || !diveMQ.matches) {
      geo.ready = false;
      return;
    }
    const prev = avatar.style.transform;
    avatar.classList.add('is-measuring');
    avatar.style.transform = 'none';
    const r = screenBox.getBoundingClientRect();
    const s = stage.getBoundingClientRect();
    avatar.style.transform = prev;
    avatar.classList.remove('is-measuring');

    geo.sx = r.left - s.left;
    geo.sy = r.top - s.top;
    geo.sw = r.width;
    geo.sh = r.height;
    geo.vw = window.innerWidth;
    geo.vh = window.innerHeight;
    geo.ready = true;
    update();
  }

  function update() {
    if (!geo.ready) return;
    const range = dive.offsetHeight - window.innerHeight;
    const p = clamp01(-dive.getBoundingClientRect().top / range);
    const e = ease(clamp01(p / ZOOM));

    // Only the laptop screen grows: the avatar stays still while the screen
    // rectangle expands until it fills the viewport.
    avatar.classList.toggle('is-zooming', p > 0.004);

    const copyOut = clamp01(p / 0.28);
    if (haloUI) {
      haloUI.style.opacity = 1 - copyOut;
      haloUI.style.transform = `scale(${1 + 0.06 * copyOut})`;
      haloUI.inert = copyOut > 0.2;
    }
    if (heroDeco) heroDeco.style.opacity = 1 - copyOut;

    // Portal: grows from the laptop screen rectangle to the full viewport.
    portal.style.left = `${lerp(geo.sx, 0, e)}px`;
    portal.style.top = `${lerp(geo.sy, 0, e)}px`;
    portal.style.width = `${lerp(geo.sw, geo.vw, e)}px`;
    portal.style.height = `${lerp(geo.sh, geo.vh, e)}px`;
    portal.style.backgroundColor = `rgba(20, 17, 38, ${clamp01(p / 0.12)})`;

    const c = ease(clamp01((p - 0.42) / 0.26));
    portalInner.style.opacity = c;
    portalInner.style.transform = `translateY(${(1 - c) * 14}px)`;
    portal.style.pointerEvents = c > 0.5 ? 'auto' : 'none';
    portal.inert = c <= 0.5;

    if (p > 0.25) wasDeep = true;
    if (p < 0.002 && wasDeep) {
      wasDeep = false;
      showPage('home');
    }
  }

  function resetDive() {
    geo.ready = false;
    wasDeep = false;
    avatar.classList.remove('is-zooming', 'is-measuring');
    avatar.style.transform = '';
    if (haloUI) {
      haloUI.style.opacity = '';
      haloUI.style.transform = '';
      haloUI.inert = false;
    }
    if (heroDeco) heroDeco.style.opacity = '';
    if (!document.body.classList.contains('laptop-open')) {
      portal.removeAttribute('style');
      portalInner.removeAttribute('style');
      portal.inert = true;
    }
  }

  if (dive && portal && stage) {
    const syncMode = () => {
      const on = diveMQ.matches;
      document.body.classList.toggle('dive-on', on);
      if (on) {
        document.body.classList.remove('laptop-open');
        measure();
      } else {
        resetDive();
        if (document.body.classList.contains('laptop-open')) portal.inert = false;
      }
      markNav();
    };
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', measure);
    window.addEventListener('load', measure);
    if (diveMQ.addEventListener) diveMQ.addEventListener('change', syncMode);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(measure);
    syncMode();
  }

  // the "Zoom in" cue on the laptop scrolls straight to the zoomed screen
  const zoomCue = $('.zoom-cue');
  if (zoomCue && dive) {
    zoomCue.addEventListener('click', () => {
      if (!document.body.classList.contains('dive-on')) return;
      const range = dive.offsetHeight - window.innerHeight;
      window.scrollTo({ top: dive.offsetTop + range, behavior: 'smooth' });
    });
  }

  /* ---------- avatar: idle blink and 3D pointer movement ---------- */
  const face3d = $('.avatar-3d');
  const lids = $('.lids');
  const canHover = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

  // stop the dot that moves around the hero halo when motion is reduced
  const runner = $('.halo-runner');
  if (reduce && runner) {
    const motion = $('animateMotion', runner);
    if (motion) motion.remove();
    runner.setAttribute('cx', '134');
    runner.setAttribute('cy', '117');
  }

  if (face3d && !reduce) {
    const clearBlink = () => face3d.classList.remove('is-blinking');
    if (lids) lids.addEventListener('animationend', clearBlink);
    const blink = () => {
      if (!face3d || face3d.classList.contains('is-blinking')) return;
      if (avatar && avatar.classList.contains('is-zooming')) return;
      face3d.classList.add('is-blinking');
      setTimeout(clearBlink, 900);
    };
    const blinkLoop = () => {
      const wait = 2100 + Math.random() * 3300;
      setTimeout(() => {
        if (!document.hidden) {
          blink();
          if (Math.random() < 0.3) setTimeout(blink, 250);
        }
        blinkLoop();
      }, wait);
    };
    blinkLoop();
  }

  const tiltWrap = $('.avatar-tilt');
  const tiltShadow = $('.avatar-shadow');
  if (tiltWrap && avatar && !reduce && canHover) {
    let tx = 0; // target turn, -1..1 from the cursor
    let ty = 0;
    let cx = 0; // smoothed turn
    let cy = 0;
    let raf = 0;
    const paint = () => {
      raf = 0;
      if (avatar.classList.contains('is-zooming')) return;
      cx += (tx - cx) * 0.14;
      cy += (ty - cy) * 0.14;
      const dx = Math.abs(tx - cx);
      const dy = Math.abs(ty - cy);
      tiltWrap.style.transform =
        `rotateY(${(cx * 18).toFixed(2)}deg) rotateX(${(-cy * 11).toFixed(2)}deg) ` +
        `rotateZ(${(cx * -2.4).toFixed(2)}deg) ` +
        `translate3d(${(cx * 9).toFixed(2)}px, ${(cy * 4).toFixed(2)}px, 0) ` +
        `scale(${(1.015 + Math.abs(cx) * 0.008).toFixed(3)})`;
      if (tiltShadow) {
        tiltShadow.style.transform =
          `translate(${(-cx * 16).toFixed(2)}px, ${(4 - cy * 4).toFixed(2)}px) ` +
          `scale(${(1 + Math.abs(cx) * 0.08).toFixed(3)})`;
      }
      if (dx > 0.001 || dy > 0.001) raf = requestAnimationFrame(paint);
    };
    const kick = () => {
      if (!raf && !avatar.classList.contains('is-zooming')) raf = requestAnimationFrame(paint);
    };
    window.addEventListener(
      'pointermove',
      (ev) => {
        if (avatar.classList.contains('is-zooming')) return;
        tx = Math.max(-1, Math.min(1, (ev.clientX / window.innerWidth - 0.5) * 2));
        ty = Math.max(-1, Math.min(1, (ev.clientY / window.innerHeight - 0.5) * 2));
        kick();
      },
      { passive: true }
    );
    document.addEventListener('pointerleave', () => {
      tx = 0;
      ty = 0;
      kick();
    });
  }
})();
