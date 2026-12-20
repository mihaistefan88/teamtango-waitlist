// Marketing site behaviour. The header, menus and footer are static HTML in each page;
// this only wires them up, plus the waitlist forms and the small interactive blocks.
(() => {
  // The header card flattens after 8px of scroll, as the app's header does.
  const bar = document.querySelector('.topbar');
  if (bar) {
    const onScroll = () => bar.classList.toggle('flat', window.scrollY > 8);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  // Dropdowns: click to toggle, Escape or an outside click closes.
  const triggers = [...document.querySelectorAll('.topnav button[aria-controls]')];
  const mnav = document.getElementById('mnav');
  const closeAll = (except) => triggers.forEach((t) => {
    if (t === except) return;
    t.setAttribute('aria-expanded', 'false');
    document.getElementById(t.getAttribute('aria-controls')).hidden = true;
  });
  triggers.forEach((t) => t.addEventListener('click', (e) => {
    e.stopPropagation();
    const menu = document.getElementById(t.getAttribute('aria-controls'));
    const open = menu.hidden;
    closeAll(t);
    menu.hidden = !open;
    t.setAttribute('aria-expanded', String(open));
    if (open && menu.classList.contains('cols-3')) {
      const r = t.getBoundingClientRect();
      const shell = t.closest('.topbar-shell').getBoundingClientRect();
      menu.style.left = `${Math.max(20, Math.min(r.left - shell.left - 12, shell.width - menu.offsetWidth - 20))}px`;
    }
  }));
  document.addEventListener('click', (e) => { if (!e.target.closest('.menu')) closeAll(); });
  document.addEventListener('keydown', (e) => {
    if (e.key !== 'Escape') return;
    closeAll();
    if (mnav) mnav.hidden = true;
  });
  document.querySelectorAll('.menu a, .mnav a').forEach((a) => a.addEventListener('click', () => {
    closeAll();
    if (mnav) mnav.hidden = true;
  }));
  document.querySelectorAll('.burger').forEach((b) => b.addEventListener('click', () => {
    if (mnav) mnav.hidden = b.hasAttribute('data-close');
  }));

  // Sticky job tabs follow the scroll position.
  const jobnav = document.querySelector('.jobnav');
  if (jobnav) {
    const tabs = [...jobnav.querySelectorAll('.tab')];
    const groups = tabs.map((t) => document.getElementById(t.dataset.target));
    const setOn = (i) => tabs.forEach((t, j) => {
      const on = i === j;
      t.setAttribute('aria-selected', String(on));
      const icon = t.querySelector('i');
      icon.classList.toggle('fa-light', !on); icon.classList.toggle('fa-duotone', on); icon.classList.toggle('fa-solid', on);
    });
    tabs.forEach((t, i) => t.addEventListener('click', () => groups[i].scrollIntoView({ behavior: 'smooth' })));
    const spy = () => {
      let cur = 0;
      groups.forEach((g, i) => { if (g.getBoundingClientRect().top < window.innerHeight * 0.45) cur = i; });
      setOn(cur);
    };
    window.addEventListener('scroll', spy, { passive: true });
    spy();
  }

  // Paged carousel.
  document.querySelectorAll('.carousel').forEach((c) => {
    const track = c.querySelector('.track');
    const prev = c.querySelector('[data-prev]');
    const next = c.querySelector('[data-next]');
    const label = c.querySelector('.pager span');
    let page = 0;
    const perPage = () => (window.innerWidth <= 900 ? 1 : 3);
    const render = () => {
      const pages = Math.ceil(track.children.length / perPage());
      page = Math.min(page, pages - 1);
      const card = track.children[page * perPage()];
      track.style.transform = `translateX(${-(card.offsetLeft - track.firstElementChild.offsetLeft)}px)`;
      label.textContent = `${page + 1} / ${pages}`;
      prev.disabled = page === 0;
      next.disabled = page === pages - 1;
    };
    prev.addEventListener('click', () => { page -= 1; render(); });
    next.addEventListener('click', () => { page += 1; render(); });
    window.addEventListener('resize', render);
    render();
  });

  // [data-tabs] groups switch [data-panel] siblings the way the app's TabNavigation does.
  document.querySelectorAll('[data-tabs]').forEach((group) => {
    const scope = document.getElementById(group.dataset.tabs);
    group.querySelectorAll('.tab').forEach((tab) => {
      tab.addEventListener('click', () => {
        group.querySelectorAll('.tab').forEach((t) => {
          const on = t === tab;
          t.setAttribute('aria-selected', String(on));
          const icon = t.querySelector('i');
          if (icon) { icon.classList.toggle('fa-light', !on); icon.classList.toggle('fa-duotone', on); icon.classList.toggle('fa-solid', on); }
        });
        scope.querySelectorAll('[data-panel]').forEach((p) => { p.hidden = p.dataset.panel !== tab.dataset.for; });
      });
    });
  });

  // Free public-holidays lookup. The list ships in the page; this only switches country.
  const hol = document.getElementById('holidays');
  if (hol) {
    const sel = hol.querySelector('select');
    const show = () => hol.querySelectorAll('[data-country]').forEach((ol) => { ol.hidden = ol.dataset.country !== sel.value; });
    sel.addEventListener('change', show);
    show();
  }

  // Waitlist forms. Each form names the page section it sits in (data-source), so the
  // server records which page and which spot converted.
  document.querySelectorAll('form.waitlist').forEach((form) => {
    const input = form.querySelector('input[type="email"]');
    const button = form.querySelector('button');
    const msg = form.querySelector('.msg');
    const say = (text, cls) => { msg.textContent = text; msg.className = `msg ${cls || ''}`; };
    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      const email = input.value.trim();
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        say('Please enter a valid email address.', 'err');
        input.focus();
        return;
      }
      button.disabled = true;
      say('');
      try {
        const res = await fetch('/api/waitlist', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            email,
            website: form.querySelector('.hp input').value,
            source: `${document.body.dataset.source || 'site'}-${form.dataset.source || 'form'}`,
          }),
        });
        const data = await res.json().catch(() => ({}));
        if (res.ok) {
          form.classList.add('done');
          say(data.alreadyExists
            ? "You're already on the list. We'll email you when your workspace is ready."
            : "You're on the list. We'll email you when your workspace is ready.", 'ok');
          if (window.umami) window.umami.track('waitlist-signup', { source: form.dataset.source });
        } else {
          say(data.error || 'Something went wrong. Please try again.', 'err');
        }
      } catch {
        say('Could not reach the server. Please try again.', 'err');
      } finally {
        button.disabled = false;
      }
    });
  });
})();
