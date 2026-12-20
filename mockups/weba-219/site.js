// Round 3 site shell, shared by every round-3 page so the menus and footer can't drift.
// In production this markup is rendered server-side; injecting it here is a mockup convenience.
// Load before ds.js, which flattens the .topbar on scroll.
(() => {
  const source = document.body.dataset.source || 'site';
  const signup = `#signup?source=${source}`;

  const product = [
    ['Recognize', [
      ['fa-hands-clapping', 'Kudos and values', 'Public thanks, tagged to a value', 'feature-kudos.html'],
      ['fa-trophy', 'Values awards', 'Monthly peer nominations', '#'],
      ['fa-gift', 'Rewards', 'Optional points and a catalog', '#'],
      ['fa-envelope-open-text', 'Group cards', 'Everyone signs, one card', '#'],
    ]],
    ['Plan', [
      ['fa-umbrella-beach', 'Time off', 'Requests and approvals', '#'],
      ['fa-calendar-star', 'Public holidays', 'Per person, by country', '#'],
      ['fa-calendar', 'Events', 'RSVPs and gift funds', '#'],
    ]],
    ['Understand', [
      ['fa-heart-pulse', 'Team Pulse', 'One question a week', '#'],
      ['fa-chart-line', 'Insights', 'Trends for HR and leads', '#'],
      ['fa-user-group', 'Manager moments', 'Who to check on this week', '#'],
    ]],
    ['Connect', [
      ['fa-newspaper', 'Team wall', 'Posts, wins and polls', '#'],
      ['fa-hand-wave', 'Welcome week', 'Intro, buddy and check-ins', '#'],
      ['fa-mug-hot', 'Rituals and clubs', 'Friday wins, coffee pairing', '#'],
      ['fa-sitemap', 'People and org chart', 'Who does what', '#'],
    ]],
  ];
  const solutions = [
    ['fa-id-badge', 'For HR and people teams', 'Values, leave and a weekly signal', '#'],
    ['fa-users', 'For team leads', 'Who is out, who needs a word', '#'],
    ['fa-earth-europe', 'For remote and hybrid teams', 'The hallway moments, online', '#'],
    ['fa-seedling', 'For founders', 'Culture habits from day one', '#'],
  ];
  const compare = [
    ['fa-scale-balanced', 'TeamTango or Workvivo', 'For a team that isn\u2019t an enterprise', '#'],
    ['fa-scale-balanced', 'TeamTango or Slack alone', 'What chat doesn\u2019t keep', '#'],
    ['fa-scale-balanced', 'TeamTango or a spreadsheet', 'For time off and birthdays', '#'],
  ];
  const resources = [
    ['fa-arrow-pointer', 'Product tour', 'Every screen in two minutes', 'tour.html'],
    ['fa-calendar-star', 'Public holidays 2027', 'Free, 250+ countries', 'd2-team-wall.html#holidays'],
    ['fa-list-timeline', 'Changelog', 'What shipped this week', '#'],
    ['fa-book-open', 'Guides', 'Recognition ideas, PTO policy', '#'],
    ['fa-life-ring', 'Help centre', 'Set-up and admin', '#'],
  ];

  const item = ([icon, name, desc, href]) =>
    `<a class="it" href="${href}"><b><i class="fa-light ${icon}"></i>${name}</b><span>${desc}</span></a>`;
  const aside = (title, text, cta, href, img) =>
    `<div class="aside">${img ? `<div class="shot"><img src="${img}" alt=""></div>` : ''}<p><b>${title}</b><br>${text}</p><a class="btn btn-outline btn-sm" href="${href}">${cta}</a></div>`;

  const menus = {
    product: `<div class="menu card overlay cols-5" id="m-product" hidden>${product.map(([g, its]) => `<div><h4>${g}</h4>${its.map(item).join('')}</div>`).join('')}${aside('See it first', 'Click through every screen in two minutes, no signup.', 'Open the product tour', 'tour.html', 'img/hero-app.webp')}</div>`,
    solutions: `<div class="menu card overlay cols-3" id="m-solutions" hidden><div><h4>By role</h4>${solutions.slice(0, 2).map(item).join('')}</div><div><h4>By team</h4>${solutions.slice(2).map(item).join('')}</div>${aside('Not sure where to start?', 'Most teams begin with kudos and time off, then add the pulse.', 'Read the set-up guide', '#')}</div>`,
    compare: `<div class="menu card overlay cols-3" id="m-compare" hidden><div><h4>Alternatives</h4>${compare.slice(0, 2).map(item).join('')}</div><div><h4>Instead of</h4>${compare.slice(2).map(item).join('')}</div>${aside('Asked an assistant?', 'Each comparison opens with the question buyers type into ChatGPT, and the date we checked it.', 'All comparisons', '#')}</div>`,
    resources: `<div class="menu card overlay cols-3" id="m-resources" hidden><div><h4>Explore TeamTango</h4>${resources.slice(0, 3).map(item).join('')}</div><div><h4>Learn</h4>${resources.slice(3).map(item).join('')}</div>${aside('Free tool', 'Public holidays for 2027 in 250+ countries: the same data TeamTango uses for time off.', 'Look up a country', 'd2-team-wall.html#holidays')}</div>`,
  };

  const header = document.querySelector('[data-shell="header"]');
  if (header) {
    header.outerHTML = `
<div class="topbar-shell">
  <header class="topbar">
    <a class="brand" href="d2-team-wall.html"><img src="img/logo.png" alt=""><span>TeamTango</span></a>
    <nav class="topnav" aria-label="Main">
      <button aria-expanded="false" aria-controls="m-product">Product <i class="fa-light fa-chevron-down"></i></button>
      <button aria-expanded="false" aria-controls="m-solutions">Solutions <i class="fa-light fa-chevron-down"></i></button>
      <button aria-expanded="false" aria-controls="m-compare">Compare <i class="fa-light fa-chevron-down"></i></button>
      <button aria-expanded="false" aria-controls="m-resources">Resources <i class="fa-light fa-chevron-down"></i></button>
    </nav>
    <div class="spacer"></div>
    <a class="toollink" href="d2-team-wall.html#holidays"><i class="fa-light fa-calendar-star"></i>Public holidays 2027</a>
    <a class="btn btn-ghost btn-sm hide-m" href="#">Sign in</a>
    <a class="btn btn-primary btn-sm" href="${signup}">Join the waitlist</a>
    <button class="burger" aria-label="Open menu" aria-controls="mnav" aria-expanded="false"><i class="fa-light fa-bars"></i></button>
  </header>
  ${Object.values(menus).join('')}
</div>
<div class="mnav" id="mnav" hidden><div class="card overlay sheet">
  <div class="head"><a class="brand" href="d2-team-wall.html"><img src="img/logo.png" alt=""><span>TeamTango</span></a><button class="burger" aria-label="Close menu" data-close><i class="fa-light fa-xmark"></i></button></div>
  <details><summary>Product <i class="fa-light fa-chevron-down"></i></summary>${product.flatMap(([, its]) => its).map(([, n, , h]) => `<a href="${h}">${n}</a>`).join('')}</details>
  <details><summary>Solutions <i class="fa-light fa-chevron-down"></i></summary>${solutions.map(([, n, , h]) => `<a href="${h}">${n}</a>`).join('')}</details>
  <details><summary>Compare <i class="fa-light fa-chevron-down"></i></summary>${compare.map(([, n, , h]) => `<a href="${h}">${n}</a>`).join('')}</details>
  <details><summary>Resources <i class="fa-light fa-chevron-down"></i></summary>${resources.map(([, n, , h]) => `<a href="${h}">${n}</a>`).join('')}</details>
  <a class="btn btn-outline" href="#">Sign in</a>
  <a class="btn btn-primary" href="${signup}">Join the waitlist</a>
</div></div>`;
  }

  const footer = document.querySelector('[data-shell="footer"]');
  if (footer) {
    const col = (title, links) => `<div><h4>${title}</h4><ul>${links.map(([n, h]) => `<li><a href="${h}">${n}</a></li>`).join('')}</ul></div>`;
    footer.outerHTML = `
<footer class="footer"><div class="wrap">
  <div class="cols cols-6">
    <div><a class="brand" href="d2-team-wall.html"><img src="img/logo.png" alt=""><span>TeamTango</span></a><p style="margin-top:12px;max-width:260px">The team wall for kudos, time off, events and a weekly pulse.</p></div>
    ${product.map(([g, its]) => col(g, its.map(([, n, , h]) => [n, h]))).join('')}
    ${col('Learn', [['Product tour', 'tour.html'], ['Public holidays', 'd2-team-wall.html#holidays'], ['Guides', '#'], ['Changelog', '#'], ['Help centre', '#'], ['Compare', '#']])}
  </div>
  <div class="legal"><span>\u00a9 2026 TeamTango</span><span><a href="#">Privacy</a> &nbsp; <a href="#">Terms</a> &nbsp; <a href="#">Cookie settings</a> &nbsp; <a href="#">Sitemap</a> &nbsp; <a href="#">llms.txt</a></span></div>
</div></footer>`;
  }

  // Dropdowns: click to toggle, Escape or an outside click closes.
  const triggers = [...document.querySelectorAll('.topnav button[aria-controls]')];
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
      menu.style.left = `${Math.max(20, Math.min(r.left - shell.left - 12, shell.width - 780))}px`;
    }
  }));
  document.addEventListener('click', (e) => { if (!e.target.closest('.menu')) closeAll(); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') { closeAll(); mnav && (mnav.hidden = true); } });

  const mnav = document.getElementById('mnav');
  document.querySelectorAll('.burger').forEach((b) => b.addEventListener('click', () => {
    mnav.hidden = b.hasAttribute('data-close');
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

  // Free public-holidays lookup (a few countries inline; production reads the app's dataset).
  const hol = document.getElementById('holidays');
  if (hol) {
    const data = {
      ro: ['Jan 1 · New Year\u2019s Day', 'Jan 2 · Day after New Year', 'Jan 6 · Epiphany', 'Jan 7 · St John the Baptist', 'Jan 24 · Union Day'],
      gb: ['Jan 1 · New Year\u2019s Day', 'Mar 26 · Good Friday', 'Mar 29 · Easter Monday', 'May 3 · Early May bank holiday', 'May 31 · Spring bank holiday'],
      de: ['Jan 1 · New Year\u2019s Day', 'Mar 26 · Good Friday', 'Mar 29 · Easter Monday', 'May 1 · Labour Day', 'May 6 · Ascension Day'],
      us: ['Jan 1 · New Year\u2019s Day', 'Jan 18 · Martin Luther King Jr. Day', 'Feb 15 · Presidents\u2019 Day', 'May 31 · Memorial Day', 'Jun 18 · Juneteenth (observed)'],
    };
    const sel = hol.querySelector('select');
    const list = hol.querySelector('ol');
    const show = () => { list.innerHTML = data[sel.value].map((d) => { const [date, name] = d.split(' \u00b7 '); return `<li><b>${date}</b><span>${name}</span></li>`; }).join(''); };
    sel.addEventListener('change', show);
    show();
  }
})();
