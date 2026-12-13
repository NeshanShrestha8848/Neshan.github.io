(() => {
  'use strict';
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

  /* Reveal on scroll */
  const io = 'IntersectionObserver' in window ? new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (!e.isIntersecting) return;
      e.target.classList.add('in');
      io.unobserve(e.target);
    });
  }, { rootMargin: '0px 0px -6% 0px', threshold: 0.05 }) : null;
  const watch = (el) => (io ? io.observe(el) : el.classList.add('in'));

  /* Stats with count-up */
  const stat = (s) => `<b><i data-count="${+s.value || 0}">${esc(s.value)}</i><em>${esc(s.suffix)}</em></b>`;
  $('#heroStats').innerHTML = EXPERIENCE.stats.map((s) => `<li>${stat(s)}<span>${esc(s.label)}</span></li>`).join('');
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const countUp = (el) => {
    const end = +el.dataset.count;
    if (reduce || !end) { el.textContent = end; return; }
    const t0 = performance.now(), dur = 1400;
    const tick = (t) => {
      const k = Math.min(1, (t - t0) / dur), e = 1 - Math.pow(1 - k, 3);
      el.textContent = Math.round(end * e);
      if (k < 1) requestAnimationFrame(tick);
    };
    el.textContent = 0; requestAnimationFrame(tick);
  };
  const counters = 'IntersectionObserver' in window ? new IntersectionObserver((entries) => entries.forEach((e) => {
    if (!e.isIntersecting) return;
    $$('[data-count]', e.target).forEach(countUp);
    counters.unobserve(e.target);
  }), { threshold: 0.4 }) : null;
  const watchCount = (el) => (counters ? counters.observe(el) : $$('[data-count]', el).forEach((n) => { n.textContent = n.dataset.count; }));
  watchCount($('#heroStats'));

  /* Work: derive filters and counts from project data, then shuffle once. */
  const projectImages = (work) => Array.isArray(work.images) && work.images.length
    ? work.images
    : [{ file: work.file, w: work.w, h: work.h }];
  const seenProjects = new Set();
  const projects = CLIENTS.flatMap((client, clientIndex) => client.works.map((work, workIndex) => {
    const identity = `${client.folder}/${work.file}`;
    if (seenProjects.has(identity)) return null;
    seenProjects.add(identity);
    return { client, work, clientIndex, workIndex, id: `${clientIndex}-${workIndex}` };
  }).filter(Boolean));
  const orderedProjects = projects.slice();
  for (let i = orderedProjects.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [orderedProjects[i], orderedProjects[j]] = [orderedProjects[j], orderedProjects[i]];
  }
  const tabs = $('#tabs');
  const tabCounts = new Map(CLIENTS.map((client) => [
    client.key,
    projects.filter((project) => project.client.key === client.key).length
  ]));
  tabs.innerHTML = `<button class="tab" type="button" data-key="" aria-pressed="true">All Projects<small>${projects.length}</small></button>` +
    CLIENTS.map((client) => `<button class="tab" type="button" data-key="${esc(client.key)}" aria-pressed="false">${esc(client.name)}<small>${tabCounts.get(client.key)}</small></button>`).join('');
  let selectedKey = '';
  const visibleProjects = () => !selectedKey
    ? orderedProjects
    : orderedProjects.filter((project) => project.client.key === selectedKey);
  const thumbOf = (client, image) => `images/work/${client.folder}/${image.file}-thumb.webp`;
  const fullOf = (client, image) => `images/work/${client.folder}/${image.file}-full.webp`;
  const renderWork = () => {
    const client = CLIENTS.find((entry) => entry.key === selectedKey);
    const shown = visibleProjects();
    const description = client ? client.text : 'Every client has its own folder and its own section. Tap any piece to see it full size.';
    const kind = client ? client.kind : 'Selected work';
    const title = client ? client.name : 'All Projects';
    $('#clients').innerHTML = `
      <section class="client">
        <div class="client-head rv">
          <div>
            <p class="kind">${esc(kind)}</p>
            <h3>${esc(title)}</h3>
            <p class="txt">${esc(description)}</p>
          </div>
          <span class="count" aria-live="polite">${shown.length} ${shown.length === 1 ? 'project' : 'projects'}</span>
        </div>
        <div class="gallery${shown.length === 1 ? ' solo' : shown.length <= 5 ? ' few' : ''}">
          ${shown.map((project, index) => {
            const { client: projectClient, work } = project;
            const image = projectImages(work)[0];
            const displayClient = work.client || projectClient.name;
            return `
            <figure class="item" data-project="${project.id}" style="--d:${(index % 4) * 60}ms">
              <button type="button" aria-label="View ${esc(displayClient)}: ${esc(work.title)}">
                <img src="${esc(thumbOf(projectClient, image))}" width="${image.w}" height="${image.h}" alt="${esc(displayClient)}: ${esc(work.title)}" ${index < 8 ? 'fetchpriority="high"' : 'loading="lazy"'} decoding="async">
                <span class="cap"><small>${esc(displayClient)}</small><strong>${esc(work.title)}</strong></span>
              </button>
            </figure>`;
          }).join('')}
        </div>
      </section>`;
    tabs.querySelectorAll('.tab').forEach((tab) => {
      const active = tab.dataset.key === selectedKey;
      tab.classList.toggle('on', active);
      tab.setAttribute('aria-pressed', String(active));
    });
    $$('.item, .client-head', $('#clients')).forEach(watch);
    $$('#clients img').forEach((image) => {
      if (image.complete) image.closest('.item').classList.add('ld');
    });
  };
  renderWork();
  tabs.addEventListener('click', (e) => {
    const tab = e.target.closest('.tab');
    if (!tab || selectedKey === tab.dataset.key) return;
    selectedKey = tab.dataset.key;
    renderWork();
    const tabLeft = tab.offsetLeft;
    tabs.scrollTo({ left: Math.max(0, tabLeft - (tabs.clientWidth - tab.clientWidth) / 2), behavior: 'smooth' });
  });
  /* Fade each thumbnail in as soon as it arrives (load does not bubble, so capture it) */
  const loaded = (im) => im.closest('.item') && im.closest('.item').classList.add('ld');
  $('#clients').addEventListener('load', (e) => { if (e.target.tagName === 'IMG') loaded(e.target); }, true);
  $('#clients').addEventListener('error', (e) => { if (e.target.tagName === 'IMG') loaded(e.target); }, true);

  /* Services */
  $('#serviceList').innerHTML = SERVICES.map((s, i) => `
    <article class="card rv" style="transition-delay:${i * 70}ms">
      <div class="ico"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${esc(s.icon)}"/></svg></div>
      <h3>${esc(s.title)}</h3>
      <p>${esc(s.text)}</p>
    </article>`).join('');

  /* Experience, learning, projects */
  $('#expRole').textContent = EXPERIENCE.role;
  $('#expMeta').textContent = `${EXPERIENCE.company}, ${EXPERIENCE.date}`;
  $('#expText').textContent = EXPERIENCE.summary;
  $('#expFacts').innerHTML = EXPERIENCE.stats.map((s) => `<li>${stat(s)}${esc(s.label)}</li>`).join('');
  watchCount($('#expFacts'));
  $('#expTools').innerHTML = EXPERIENCE.tools.map((t) => `<span>${esc(t)}</span>`).join('');
  $('#certs').innerHTML = CERTS.map((c, i) => `
    <button class="cert" type="button" data-i="${i}" aria-label="View certificate: ${esc(c.title)}">
      <img src="${esc(c.img)}" width="110" height="76" alt="" loading="lazy" decoding="async">
      <span><strong>${esc(c.title)}</strong><span>${esc(c.org)}, ${esc(c.date)}</span></span>
    </button>`).join('');
  $('#projList').innerHTML = PROJECTS.map((p, i) => `
    <article class="proj rv" style="--h:${+p.hue || 120};transition-delay:${i * 80}ms">
      <div class="cover" aria-hidden="true"><b>${esc(p.title.split(' ').map((w) => w[0]).join('').slice(0, 2))}</b></div>
      <div class="body">
        <h3>${esc(p.title)}</h3>
        <p>${esc(p.text)}</p>
        <div class="tags">${p.tech.map((t) => `<span>${esc(t)}</span>`).join('')}</div>
        <a href="${esc(p.github)}" target="_blank" rel="noopener">View code on GitHub</a>
      </div>
    </article>`).join('');
  /* About and skills */
  $('#aboutText').innerHTML = ABOUT.paragraphs.map((t) => `<p class="rv">${esc(t)}</p>`).join('');
  $('#aboutFacts').innerHTML = ABOUT.facts.map((f) => `<div><dt>${esc(f.label)}</dt><dd>${esc(f.value)}</dd></div>`).join('');
  $('#skillList').innerHTML = SKILLS.map((g, i) => `
    <article class="skill rv" style="transition-delay:${i * 90}ms">
      <h3>${esc(g.group)}</h3>
      <div class="chips">${g.items.map((t) => `<span>${esc(t)}</span>`).join('')}</div>
    </article>`).join('');
  $$('.about-text .rv').forEach((el, i) => { if (i % 2) el.classList.add('from-r'); });
  $('.about-card').classList.add('from-r');

  $$('.rv').forEach(watch);

  /* Lightbox: shows the small thumbnail instantly, swaps to the full design when ready */
  const lb = $('#lightbox'), img = $('#lbImg'), cap = $('#lbCap'), prev = $('#lbPrev'), next = $('#lbNext');
  let items = [], idx = 0, back = null, tok = 0;
  const warm = new Map();
  const preload = (src) => { if (!src || warm.has(src)) return warm.get(src); const im = new Image(); im.decoding = 'async'; im.src = src; warm.set(src, im); return im; };
  const render = () => {
    const it = items[idx], my = ++tok, hot = warm.get(it.src);
    const ready = hot && hot.complete && hot.naturalWidth;
    cap.innerHTML = `<small>${esc(it.company || it.client)}</small>${esc(it.title)}${it.description ? `<p>${esc(it.description)}</p>` : ''}${it.product ? `<em>Project: ${esc(it.product)}</em>` : ''}${it.kind ? `<em>${esc(it.kind)}</em>` : ''}${items.length > 1 ? `<span class="n">${idx + 1} / ${items.length}</span>` : ''}`;
    prev.hidden = next.hidden = items.length < 2;
    img.alt = it.alt;
    img.style.animation = 'none'; void img.offsetWidth; img.style.animation = '';
    if (ready) { lb.classList.remove('busy'); img.classList.remove('lo'); img.src = it.src; }
    else {
      lb.classList.add('busy');
      if (it.thumb) { img.classList.add('lo'); img.src = it.thumb; } else { img.removeAttribute('src'); }
      const full = preload(it.src);
      const done = (e) => {
        if (my !== tok) return;
        if (e && e.type === 'error') { img.classList.remove('lo'); lb.classList.remove('busy'); return; }
        img.src = it.src; img.classList.remove('lo'); lb.classList.remove('busy');
      };
      if (full.complete && full.naturalWidth) done();
      else { full.addEventListener('load', done, { once: true }); full.addEventListener('error', done, { once: true }); }
    }
    if (items.length > 1) { preload(items[(idx + 1) % items.length].src); preload(items[(idx - 1 + items.length) % items.length].src); }
  };
  const open = (list, i) => { items = list; idx = i; back = document.activeElement; lb.hidden = false; document.body.classList.add('locked'); render(); $('#lbClose').focus(); };
  const close = () => { tok++; lb.hidden = true; document.body.classList.remove('locked'); if (back) back.focus(); };
  const go = (d) => { idx = (idx + d + items.length) % items.length; render(); };
  /* Start downloading the full design the moment someone hovers, touches or focuses a thumbnail */
  const projectById = new Map(projects.map((project) => [project.id, project]));
  const warmUp = (e) => {
    const figure = e.target.closest && e.target.closest('.item');
    const project = figure && projectById.get(figure.dataset.project);
    if (project) preload(fullOf(project.client, projectImages(project.work)[0]));
  };
  ['mouseover', 'touchstart', 'focusin'].forEach((t) => $('#clients').addEventListener(t, warmUp, { passive: true }));
  $('#clients').addEventListener('click', (e) => {
    const figure = e.target.closest('.item');
    const project = figure && projectById.get(figure.dataset.project);
    if (!project) return;
    const frames = visibleProjects().flatMap((visibleProject) => projectImages(visibleProject.work).map((image) => ({
      src: fullOf(visibleProject.client, image),
      thumb: thumbOf(visibleProject.client, image),
      alt: `${visibleProject.work.client || visibleProject.client.name}: ${visibleProject.work.title}`,
      client: visibleProject.work.client || visibleProject.client.name,
      company: visibleProject.client.name,
      product: visibleProject.work.client,
      title: visibleProject.work.title,
      description: visibleProject.work.description || visibleProject.client.text,
      kind: visibleProject.client.kind,
      projectId: visibleProject.id
    })));
    const frameIndex = frames.findIndex((frame) => frame.projectId === project.id);
    open(frames, frameIndex);
  });
  $('#certs').addEventListener('click', (e) => {
    const b = e.target.closest('.cert');
    if (b) open(CERTS.map((c) => ({ src: c.img, alt: c.title, client: c.org, title: c.title })), +b.dataset.i);
  });
  $('#letterBtn').addEventListener('click', () => open([{ src: EXPERIENCE.letter, alt: 'Experience letter', client: EXPERIENCE.company, title: 'Experience letter' }], 0));
  $('#lbClose').addEventListener('click', close);
  prev.addEventListener('click', () => go(-1));
  next.addEventListener('click', () => go(1));
  lb.addEventListener('click', (e) => { if (e.target === lb || e.target.tagName === 'FIGURE') close(); });
  addEventListener('keydown', (e) => {
    if (lb.hidden) return;
    if (e.key === 'Escape') close();
    else if (e.key === 'ArrowLeft' && items.length > 1) go(-1);
    else if (e.key === 'ArrowRight' && items.length > 1) go(1);
    else if (e.key === 'Tab') {
      const f = $$('button:not([hidden])', lb), a = f[0], z = f[f.length - 1];
      if (e.shiftKey && document.activeElement === a) { e.preventDefault(); z.focus(); }
      else if (!e.shiftKey && document.activeElement === z) { e.preventDefault(); a.focus(); }
    }
  });
  let x0 = 0;
  lb.addEventListener('touchstart', (e) => { x0 = e.changedTouches[0].clientX; }, { passive: true });
  lb.addEventListener('touchend', (e) => { const d = e.changedTouches[0].clientX - x0; if (Math.abs(d) > 60 && items.length > 1) go(d < 0 ? 1 : -1); }, { passive: true });

  /* Nav, progress, back to top, active link */
  const nav = $('#nav'), bar = $('#progress'), toTop = $('#toTop');
  let ticking = false;
  const onScroll = () => {
    const y = scrollY, max = document.documentElement.scrollHeight - innerHeight;
    nav.classList.toggle('solid', y > 30);
    bar.style.transform = `scaleX(${max > 0 ? Math.min(1, y / max) : 0})`;
    toTop.classList.toggle('show', y > innerHeight * 0.8);
    ticking = false;
  };
  addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(onScroll); } }, { passive: true });
  onScroll();

  const links = $$('#menu a:not(.nav-cta)');
  if ('IntersectionObserver' in window) {
    const spy = new IntersectionObserver((entries) => entries.forEach((e) => {
      if (!e.isIntersecting) return;
      const id = e.target.id;
      links.forEach((a) => a.classList.toggle('act', a.getAttribute('href') === `#${id}`));
    }), { rootMargin: '-45% 0px -50% 0px' });
    $$('main section[id]').forEach((sec) => spy.observe(sec));
  }

  /* Mobile menu */
  const menuBtn = $('#menuBtn');
  const setMenu = (open) => {
    document.body.classList.toggle('menu-open', open);
    menuBtn.setAttribute('aria-expanded', String(open));
    menuBtn.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  };
  menuBtn.addEventListener('click', () => setMenu(!document.body.classList.contains('menu-open')));
  $$('#menu a').forEach((a) => a.addEventListener('click', () => setMenu(false)));
  addEventListener('keydown', (e) => { if (e.key === 'Escape') setMenu(false); });
  matchMedia('(min-width: 861px)').addEventListener('change', (m) => { if (m.matches) setMenu(false); });

  /* Hero photo tilt (mouse only) */
  const hp = $('#heroPhoto');
  if (hp && !reduce && matchMedia('(hover: hover) and (pointer: fine)').matches) {
    const hero = hp.closest('.hero');
    hero.addEventListener('mousemove', (e) => {
      const r = hero.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5;
      hp.style.transform = `perspective(900px) rotateY(${x * 7}deg) rotateX(${-y * 5}deg) translate3d(${x * 8}px, ${y * 8}px, 0)`;
    });
    hero.addEventListener('mouseleave', () => { hp.style.transform = ''; });
  }

  /* Cursor spotlight on cards (mouse only) */
  if (matchMedia('(hover: hover) and (pointer: fine)').matches) {
    document.addEventListener('pointermove', (e) => {
      const c = e.target.closest && e.target.closest('.card, .proj, .skill, .about-card, .cert, .job, .form');
      if (!c) return;
      const r = c.getBoundingClientRect();
      c.style.setProperty('--mx', `${e.clientX - r.left}px`);
      c.style.setProperty('--my', `${e.clientY - r.top}px`);
    }, { passive: true });
  }

  /* Contact form: opens the visitor's email app with the message filled in */
  const form = $('#contactForm'), note = $('#formNote');
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const d = new FormData(form), name = d.get('name').trim(), email = d.get('email').trim(), msg = d.get('message').trim();
    let ok = true;
    [['name', !name], ['email', !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)], ['message', !msg]].forEach(([k, bad]) => {
      const f = form.elements[k]; f.classList.toggle('invalid', bad); f.setAttribute('aria-invalid', String(bad)); if (bad) ok = false;
    });
    note.className = 'form-note';
    if (!ok) { note.textContent = 'Please fill in your name, a valid email and a message.'; note.classList.add('err'); return; }
    const body = `${msg}\n\nFrom: ${name} (${email})`;
    location.href = `mailto:${SOCIAL.email}?subject=${encodeURIComponent('Portfolio enquiry from ' + name)}&body=${encodeURIComponent(body)}`;
    note.textContent = 'Opening your email app. If nothing opens, write to ' + SOCIAL.email + '.';
    note.classList.add('ok');
  });
  form.addEventListener('input', (e) => e.target.classList.remove('invalid'));
})();
