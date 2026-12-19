(() => {
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const fineHover = window.matchMedia('(hover: hover) and (pointer: fine)');

  /* ---------- Mobile menu ---------- */
  const menuBtn = document.getElementById('menuBtn');
  const navLinks = document.getElementById('navLinks');
  menuBtn.addEventListener('click', () => {
    const open = navLinks.classList.toggle('open');
    menuBtn.classList.toggle('open', open);
    menuBtn.setAttribute('aria-expanded', open);
  });
  navLinks.querySelectorAll('a').forEach((a) =>
    a.addEventListener('click', () => {
      navLinks.classList.remove('open');
      menuBtn.classList.remove('open');
      menuBtn.setAttribute('aria-expanded', false);
    })
  );

  /* ---------- Active nav link ---------- */
  const sections = ['work', 'about', 'experience', 'contact'].map((id) => document.getElementById(id));
  const navObserver = new IntersectionObserver(
    (entries) => entries.forEach((e) => {
      if (e.isIntersecting) {
        navLinks.querySelectorAll('a').forEach((a) => a.classList.toggle('active', a.getAttribute('href') === '#' + e.target.id));
      }
    }),
    { rootMargin: '-45% 0px -50% 0px' }
  );
  sections.forEach((s) => s && navObserver.observe(s));

  /* ---------- Live clocks ---------- */
  const clocks = document.querySelectorAll('[data-clock]');
  const tick = () => clocks.forEach((el) => {
    el.textContent = new Date().toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit', timeZone: el.dataset.clock });
  });
  tick();
  setInterval(tick, 20000);
  document.getElementById('year').textContent = new Date().getFullYear();

  /* ---------- Rotating headline word ---------- */
  const rotator = document.getElementById('rotator');
  const wordCount = rotator.children.length;
  let word = 0, rotTimer = null;
  const startRotator = () => {
    if (rotTimer || reduceMotion.matches) return;
    rotTimer = setInterval(() => {
      word = (word + 1) % wordCount;
      rotator.style.transform = `translateY(${-word * 1.1}em)`;
    }, 2400);
  };
  const stopRotator = () => { clearInterval(rotTimer); rotTimer = null; };
  reduceMotion.addEventListener('change', () => (reduceMotion.matches ? stopRotator() : startRotator()));
  startRotator();

  /* ---------- Hero spotlight + parallax ---------- */
  const hero = document.querySelector('.hero');
  const layers = hero.querySelectorAll('.par');
  hero.addEventListener('mousemove', (e) => {
    const r = hero.getBoundingClientRect();
    hero.style.setProperty('--mx', `${e.clientX - r.left}px`);
    hero.style.setProperty('--my', `${e.clientY - r.top}px`);
    if (reduceMotion.matches) return;
    const px = ((e.clientX - r.left) / r.width - 0.5) * 2;
    const py = ((e.clientY - r.top) / r.height - 0.5) * 2;
    layers.forEach((l) => {
      const d = +l.dataset.depth;
      l.style.transform = `translate(${px * d}px, ${py * d}px)`;
    });
  });

  /* ---------- Cursor glow inside service cards ---------- */
  document.querySelectorAll('.spot').forEach((el) =>
    el.addEventListener('mousemove', (e) => {
      const r = el.getBoundingClientRect();
      el.style.setProperty('--mx', `${e.clientX - r.left}px`);
      el.style.setProperty('--my', `${e.clientY - r.top}px`);
    })
  );

  /* ---------- 3D tilt on featured cards ---------- */
  document.querySelectorAll('.tilt').forEach((card) => {
    card.addEventListener('mousemove', (e) => {
      if (reduceMotion.matches || !fineHover.matches) return;
      const r = card.getBoundingClientRect();
      card.style.setProperty('--ry', `${((e.clientX - r.left) / r.width - 0.5) * 6}deg`);
      card.style.setProperty('--rx', `${-((e.clientY - r.top) / r.height - 0.5) * 6}deg`);
    });
    card.addEventListener('mouseleave', () => {
      card.style.setProperty('--rx', '0deg');
      card.style.setProperty('--ry', '0deg');
    });
  });

  /* ---------- Missing screenshot? keep the coloured background ---------- */
  document.querySelectorAll('.card-img img, .photo img').forEach((img) => {
    const hide = () => { img.style.display = 'none'; };
    if (img.complete && img.naturalWidth === 0) hide();
    else img.addEventListener('error', hide);
  });

  /* ---------- All projects: filter + live preview ---------- */
  const projects = [
    { name: 'Mobile Framing', tag: 'WordPress', cat: 'au', place: 'Australia', color: '#B4532A', url: 'https://mobileframing.com.au/', desc: 'Custom WordPress theme from Figma with a multi‑step Gravity Forms quote flow and file uploads.' },
    { name: 'Protek Shutters', tag: 'Custom theme', cat: 'au', place: 'Australia', color: '#1F5673', url: 'https://protekshutters.com.au/', desc: 'Hand‑coded theme built section by section, with reusable template parts and scoped BEM CSS.' },
    { name: 'Australian Window Covering', tag: 'WordPress', cat: 'au', place: 'Australia', color: '#4F6B2E', url: 'https://australianwindowcovering.com.au/', desc: 'Window furnishings showcase for blinds, shutters and curtains, with quote enquiries.' },
    { name: 'Ozroller', tag: 'WordPress', cat: 'au', place: 'Australia', color: '#5B3A7A', url: 'https://ozroller.com.au/', desc: 'Roller shutters and blinds site with product range pages and lead forms.' },
    { name: 'Lakx Fashion', tag: 'E‑commerce', cat: 'shop', place: 'India', color: '#8A3355', url: 'https://lakxfashion.com/', desc: 'Online fashion jewellery store with necklace sets, earrings and bracelets.' },
    { name: 'Humble Jo', tag: 'E‑commerce', cat: 'shop', place: 'India', color: '#9C6A1E', url: 'https://humblejo.com/', desc: 'Premium ice cream brand with rich, natural flavours.' },
    { name: 'Fitnativ', tag: 'E‑commerce', cat: 'shop', place: 'India', color: '#2E6B55', url: 'https://fitnativ.in/', desc: 'Wellness and nutrition brand for gut health and healthy living.' },
    { name: 'Nuvibe Fashion', tag: 'E‑commerce', cat: 'shop', place: 'India', color: '#6B2E4F', url: 'https://www.nuvibefashion.com/', desc: 'Trendy everyday clothing brand.' },
    { name: 'Reliable Network', tag: 'IT services', cat: 'biz', place: 'United Kingdom', color: '#23466B', url: 'https://reliablenetwork.co.uk/', desc: 'UK IT provider for networking, support and security.' },
    { name: 'Shroomsabha', tag: 'Event', cat: 'biz', place: 'Wayanad', color: '#5C4A2A', url: 'https://shroomsabha.com/', desc: 'Eco‑conscious festival celebrating fungi through workshops, foraging, art and music.' },
    { name: 'House of Tamariki', tag: 'Education', cat: 'biz', place: 'Bangalore', color: '#7A4A2E', url: 'https://houseoftamariki.com/', desc: 'Sensory‑based preschool inspired by Montessori and Reggio Emilia.' },
    { name: 'Hotel Lavish', tag: 'Hospitality', cat: 'biz', place: 'India', color: '#4A3A2A', url: 'https://hotellavish.com/', desc: 'Premium luxury stays and hospitality.' },
    { name: 'Esourceofs', tag: 'Industrial', cat: 'biz', place: 'Global', color: '#2E4A5C', url: 'https://esourceofs.com/', desc: 'Oilfield, marine and engineering equipment supplier.' },
    { name: 'Wagleads', tag: 'Marketing', cat: 'biz', place: 'India', color: '#3A2E6B', url: 'https://wagleads.com/', desc: 'Digital marketing platform for lead generation.' },
    { name: 'MagicWave Cloud', tag: 'Cloud', cat: 'biz', place: 'India', color: '#1E4F6B', url: 'https://www.magicwave.cloud/', desc: 'Custom cloud solutions and IT services.' },
    { name: 'Information Portal', tag: 'Web app', cat: 'biz', place: 'India', color: '#2A5C4A', url: 'https://app.leaperx.com/', desc: 'Schemes across banking, NGOs, welfare and agriculture in one portal.' },
    { name: 'Ready For Umrah', tag: 'Travel', cat: 'biz', place: 'India', color: '#2E5C3A', url: 'https://readyforumrah.com/', desc: 'Tailored Umrah packages with end‑to‑end travel support.' },
    { name: 'Standout Tech', tag: 'Consultancy', cat: 'biz', place: 'India', color: '#5C2E2E', url: 'https://standout-tech.com/', desc: 'Recruitment and IT consultancy.' },
    { name: 'Sereno Melides', tag: 'Automation', cat: 'biz', place: 'Portugal', color: '#2E3A5C', url: 'https://serenomelides.com/', desc: 'Business automation platform for process management.' }
  ];

  const listEl = document.getElementById('projectList');
  const countEl = document.getElementById('projectCount');
  const pv = {
    domain: document.getElementById('pvDomain'), art: document.getElementById('pvArt'), info: document.getElementById('pvInfo'),
    tag: document.getElementById('pvTag'), place: document.getElementById('pvPlace'), name: document.getElementById('pvName'),
    desc: document.getElementById('pvDesc'), link: document.getElementById('pvLink')
  };
  let filtered = projects, active = -1;

  const restartFade = (el) => { el.classList.remove('fade'); void el.offsetWidth; el.classList.add('fade'); };

  function showPreview(i) {
    if (i === active || !filtered[i]) return;
    active = i;
    const p = filtered[i];
    listEl.querySelectorAll('.row').forEach((r, j) => r.classList.toggle('active', j === i));
    pv.domain.textContent = p.url.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, '');
    pv.art.style.background = p.color;
    pv.tag.textContent = p.tag;
    pv.place.textContent = p.place;
    pv.name.textContent = p.name;
    pv.desc.textContent = p.desc;
    pv.link.href = p.url;
    restartFade(pv.art);
    restartFade(pv.info);
  }

  function renderList(filter) {
    filtered = projects.filter((p) => filter === 'all' || p.cat === filter);
    countEl.textContent = `(${filtered.length})`;
    listEl.innerHTML = '';
    filtered.forEach((p, i) => {
      const a = document.createElement('a');
      a.className = 'row';
      a.href = p.url;
      a.target = '_blank';
      a.rel = 'noopener';
      a.innerHTML = `<span class="n">${String(i + 1).padStart(2, '0')}</span><span class="name"></span><span class="tag"></span><span class="go" aria-hidden="true">↗</span>`;
      a.querySelector('.name').textContent = p.name;
      a.querySelector('.tag').textContent = p.tag;
      a.addEventListener('mouseenter', () => showPreview(i));
      a.addEventListener('focus', () => showPreview(i));
      listEl.appendChild(a);
    });
    active = -1;
    showPreview(0);
  }

  document.querySelectorAll('#filters .pill').forEach((btn) =>
    btn.addEventListener('click', () => {
      document.querySelectorAll('#filters .pill').forEach((b) => b.classList.toggle('on', b === btn));
      renderList(btn.dataset.filter);
    })
  );
  renderList('all');

  /* ---------- Experience tabs ---------- */
  const jobs = [
    { company: 'Freelance', dates: 'Dec 2025 — Now', role: 'Freelance Web Developer', place: 'Creatox Designs & independent clients · Remote', desc: 'I build custom WordPress themes hand‑coded from Figma for clients in Australia, India and the UK, including Mobile Framing, Protek Shutters & Blinds, Australian Window Covering and Ozroller. I own the whole process, from requirements and client calls to deployment.', tech: ['WordPress', 'PHP', 'JavaScript', 'React', 'Gravity Forms', 'Figma'] },
    { company: 'Nuventure Connect', dates: 'Jun 2025 — Dec 2025', role: 'Software Engineer', place: 'Nuventure Connect HQ · Kochi', desc: 'WordPress development, customisation and performance optimisation. After certifying in AI Automation with n8n, I built API integrations and AI‑driven workflows, working in agile teams with Git.', tech: ['WordPress', 'PHP', 'n8n', 'APIs', 'Git'] },
    { company: 'Cloud Echo Systems', dates: 'May 2023 — Jun 2025', role: 'Junior Software Developer', place: 'Mattanur, Kannur', desc: 'Two years turning Figma prototypes into responsive React and WordPress sites, automating infrastructure deployment on AWS and shipping with Git and Jira.', tech: ['React', 'WordPress', 'PHP', 'AWS', 'Jira'] },
    { company: 'iROID Technologies', dates: 'Nov 2022 — Apr 2023', role: 'Python Intern', place: 'Palarivattom, Ernakulam', desc: 'A six‑month internship building Django web apps, RESTful APIs and databases on real client projects.', tech: ['Python', 'Django', 'REST APIs', 'MySQL'] }
  ];
  const tabsEl = document.getElementById('expTabs');
  const panelEl = document.getElementById('expPanel');

  function showJob(i) {
    tabsEl.querySelectorAll('.exp-tab').forEach((t, j) => {
      t.setAttribute('aria-selected', j === i);
      t.tabIndex = j === i ? 0 : -1;
    });
    const j = jobs[i];
    panelEl.innerHTML = `<div class="fade"><div class="top"><h3></h3><span class="when"></span></div><div class="where"></div><p></p><div class="tech"></div></div>`;
    panelEl.querySelector('h3').textContent = j.role;
    panelEl.querySelector('.when').textContent = j.dates;
    panelEl.querySelector('.where').textContent = j.place;
    panelEl.querySelector('p').textContent = j.desc;
    const tech = panelEl.querySelector('.tech');
    j.tech.forEach((t) => { const s = document.createElement('span'); s.textContent = t; tech.appendChild(s); });
  }

  jobs.forEach((j, i) => {
    const b = document.createElement('button');
    b.className = 'exp-tab';
    b.setAttribute('role', 'tab');
    b.innerHTML = `<span><b></b><small></small></span><span class="dot"></span>`;
    b.querySelector('b').textContent = j.company;
    b.querySelector('small').textContent = j.dates;
    b.addEventListener('click', () => showJob(i));
    b.addEventListener('keydown', (e) => {
      if (e.key !== 'ArrowDown' && e.key !== 'ArrowUp') return;
      e.preventDefault();
      const next = (i + (e.key === 'ArrowDown' ? 1 : jobs.length - 1)) % jobs.length;
      showJob(next);
      tabsEl.children[next].focus();
    });
    tabsEl.appendChild(b);
  });
  showJob(0);

  /* ---------- Copy email ---------- */
  const copyBtn = document.getElementById('copyBtn');
  let copyTimer;
  copyBtn.addEventListener('click', async () => {
    try { await navigator.clipboard.writeText('anagha1720@gmail.com'); } catch (err) { /* clipboard blocked */ }
    copyBtn.textContent = 'Copied ✓';
    clearTimeout(copyTimer);
    copyTimer = setTimeout(() => { copyBtn.textContent = 'Copy email'; }, 1800);
  });

  /* ---------- Reveal sections on scroll ---------- */
  if (!reduceMotion.matches && 'IntersectionObserver' in window) {
    const targets = document.querySelectorAll('.section-head, .services, .featured, .projects, .bento, .exp, .edu, .contact-head, .socials');
    const io = new IntersectionObserver((entries) => entries.forEach((e) => {
      if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
    }), { threshold: 0.12 });
    targets.forEach((t) => { t.classList.add('reveal'); io.observe(t); });
  }
})();
