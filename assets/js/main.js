/* Swapnil Tulsankar – Portfolio interactions (no dependencies) */
(function () {
  'use strict';

  var root = document.documentElement;
  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };

  /* ---------------- data ---------------- */
  var PROJECTS = [
    {
      id: 'restructure', cat: 'od', tag: 'Org design', org: 'Pidilite',
      metric: '22 → 9', metricLabel: 'grades',
      title: 'Organisation re-structuring & work levels',
      summary: 'Compressed a 22-grade hierarchy into 9 to build a flatter, more effective organisation.',
      context: 'As Pidilite grew, its organisational hierarchy had become tall and slow. Leadership wanted a leaner structure without disrupting a large, established workforce.',
      approach: ['Practice lead for the benchmarking project, evaluating every job role against industry norms and best practice using a Position Evaluation Method.', 'Built simple, home-crafted formulas to challenge the legacy structure with data.', 'Ran the full change management programme to redefine Pidilite Work Levels across the organisation.', 'Process owner for the Position Hierarchy approach, mapping employee master data to the new structure.'],
      impact: ['22 grades compressed to 9.', 'Manpower planning norms set at organisation level through benchmarking.', 'Paired with wage rationalisation in a heavily analytical project.']
    },
    {
      id: 'abs', cat: 'od', tag: 'Org design', org: 'Radhakrishna Foodland',
      metric: 'Account', metricLabel: 'based structure',
      title: 'Account-Based Structure for a service business',
      summary: 'Redesigned the organisation around clients, a model drawn from service and hospitality.',
      context: 'A multi-unit food services business needed its structure to mirror what each client needed, while holding unit margins.',
      approach: ['Designed an Account-Based Structure aligned to client requirements.', 'Took accountability for unit and corporate manpower cost as levers of gross margin.', 'Chartered the Annual Operating Plan with a 4E framework.'],
      impact: ['Structure linked directly to client service and unit profitability.', 'Manpower cost managed as a margin driver, not an overhead.']
    },
    {
      id: 'covid', cat: 'talent', tag: 'Crisis leadership', org: 'Bisleri',
      metric: 'FY 20–21', metricLabel: 'COVID people strategy',
      title: 'People strategy through COVID',
      summary: 'Partnered the promoter, directors and CEO to keep people safe and the business running.',
      context: 'COVID hit within weeks of joining Bisleri as Head of HR, with a national sales and manufacturing workforce of 2,400+ on-roll employees.',
      approach: ['Chartered the people agenda in the annual business plan: manpower planning and talent deployment.', 'Designed customised COVID-19 insurance and HR policies covering on-roll and off-roll employees.', 'Re-aligned sales and field teams on a "Son of Soil" principle.', 'Ran virtual engagement: mindfulness sessions with an international coach, Art of Living, virtual recognition and celebrations.'],
      impact: ['A young management trainee programme helped maintain sales turnover and business continuity.', 'Performance variable pay moved from quarterly to annual payouts.']
    },
    {
      id: 'intern', cat: 'talent', tag: 'Talent', org: 'Bisleri',
      metric: '200+', metricLabel: 'interns deployed',
      title: '“Bisleri ki Internashala”',
      summary: 'A first in FMCG: interns placed by PIN-code mapping to support peak-season sales.',
      context: 'Peak season demand needed more feet on the street, with local market knowledge, at a time when hiring was hard.',
      approach: ['Mapped interns to markets by PIN code so they were local to the territory they served.', 'Built a sales internship module with the market development team.', 'Positioned the programme as a sourcing pipeline for future field talent.'],
      impact: ['200+ interns deployed across India.', 'Better reach and an edge in market during peak business seasons.']
    },
    {
      id: 'rise', cat: 'talent', tag: 'Leadership', org: 'Bisleri',
      metric: 'RISE', metricLabel: 'MDP & succession',
      title: 'Project RISE: leadership development',
      summary: 'A management development programme for succession planning and capability building.',
      context: 'Growth across categories needed a bench of ready leaders and sharper functional competencies.',
      approach: ['Designed Project RISE, an MDP tied to functional competencies.', 'Built IDPs on the 70-20-10 model.', 'Designed assessment and development centres with external training partners.', 'Led inclusion and diversity, deploying women in sales across GT, MT and customer care.'],
      impact: ['Succession pipeline for critical roles.', 'Capability development linked to business growth.']
    },
    {
      id: 'hipo', cat: 'talent', tag: 'Talent analytics', org: 'Pidilite',
      metric: '9-grid', metricLabel: 'talent mapping',
      title: 'Key talent identification & Hi-Po dashboard',
      summary: 'Identified, developed and tracked high-potentials with a monthly analytics dashboard.',
      context: 'Succession planning needed objective identification of key talent and visibility for the executive team.',
      approach: ['Assessed talent on Judgement, Drive and Influence competencies.', 'Mapped talent on a 9-grid for succession.', 'Used the LMS to run skill-gap analysis and map learning interventions for Hi-Pos.', 'Built a monthly dashboard of Hi-Po KPIs.'],
      impact: ['Actionable insight for succession and targeted development at executive level.', 'IDPs and assessment centres on Pidilite-specific competencies.']
    },
    {
      id: 'academy', cat: 'talent', tag: 'Learning', org: 'Pidilite',
      metric: 'TSI → RSM', metricLabel: 'sales academy',
      title: 'Virtual Sales Academy & SEEDS e-learning',
      summary: 'A developmental pathway for the sales force, from territory sales to regional management.',
      context: 'A large field sales team needed consistent capability building across levels and geographies.',
      approach: ['Owned the full L&D cycle from training needs analysis to evaluation.', 'Designed the Sales Academy and an e-learning curriculum from TSI to RSM.', 'Ran focus groups to build cadre-wise learning plans with B-school faculty.', 'Process owner for e-learning and m-learning.'],
      impact: ['Structured sales development pathway.', 'L&D strategy linked to line managers\' goals.']
    },
    {
      id: 'hrms', cat: 'digital', tag: 'HR digital', org: 'Reliance & Pidilite & Bisleri & Radhakrishna Foodland',
      metric: '5', metricLabel: 'HRMS roll-outs',
      title: 'HRMS evaluation & implementation',
      summary: 'Evaluated and deployed a fit-for-purpose HRMS in every role since 2006.',
      context: 'Each organisation needed systems that matched its scale and processes, on web and mobile.',
      approach: ['SAP HR at Reliance Energy (2006).', 'SAP SuccessFactors at Pidilite (2015): four strategic modules in eight months.', 'Formula HR, now Workline, at Pidilite (2016).', 'Darwinbox at Bisleri (2020).', 'Eazework at Radhakrishna Foodland (2023).', 'Designed end-to-end integration: data flows, process-to-application mapping and a common data object model.'],
      impact: ['HR moved to the front of business discussions.', 'Customised HRMS deployed to business specifications on web and mobile.']
    },
    {
      id: 'bot', cat: 'digital', tag: 'HR digital', org: 'Pidilite',
      metric: '2 FTE', metricLabel: 'monthly cost saved',
      title: 'AI HR chatbot',
      summary: 'Rolled out AI-based HR chatbots for employee queries across HR processes.',
      context: 'Routine employee queries consumed HR capacity that could go to higher-value work.',
      approach: ['Deployed an AI-based HR chatbot at organisation level.', 'Built HR SOPs and workflows as part of process implementation.', 'Employee champion for Facebook @ Work (Workplace).'],
      impact: ['Reduced cost by two FTEs a month.', 'Faster, always-on answers for employees.']
    },
    {
      id: 'wage', cat: 'reward', tag: 'Reward', org: 'Metro Brands',
      metric: '1,100+', metricLabel: 'stores',
      title: 'New Wage Code & sell-more-earn-more incentives',
      summary: 'Implemented the New Wage Code with an incentive plan for a large retail workforce.',
      context: 'A national retail footprint needed compliance with the new wage code and a pay model that rewards selling.',
      approach: ['Designed and implemented the New Wage Code structure.', 'Built an incentive plan around a simple promise: sell more to earn more.'],
      impact: ['Compliant, motivating pay design across 1,100+ stores, warehouses and corporate office.']
    },
    {
      id: 'pms', cat: 'reward', tag: 'Performance', org: 'Radhakrishna Foodland & Bisleri',
      metric: 'Pay for', metricLabel: 'performance',
      title: 'Performance management & sales incentives',
      summary: 'Built KRA/KPI-led performance systems and incentive schemes in two consecutive roles.',
      context: 'Leadership wanted rewards that tracked measurable contribution.',
      approach: ['Cascaded the 4E-based AOP into quantifiable KRAs and KPIs.', 'Designed quarterly incentive schemes for TSIs and TSOs with the market development team.', 'Designed compensation and sales incentive structures for a new frozen foods retail business.', 'Drove field-force recognition such as CEO Awards and Bisleri Star Performers.'],
      impact: ['A pay-for-performance culture established in two organisations.', 'Incentives aligned to go-to-market and growth strategy.']
    },
    {
      id: 'ir', cat: 'ir', tag: 'Industrial relations', org: 'Bisleri & Radhakrishna Foodland',
      metric: '3 + 1', metricLabel: 'settlements signed',
      title: 'Union negotiations & Voluntary Retirement Scheme',
      summary: 'Negotiated charters of demand and long-term settlements while keeping relations harmonious.',
      context: 'Unionised sales and factory workforces in Mumbai, Delhi NCR and Panvel.',
      approach: ['Negotiated three Charters of Demand at Bisleri: salesmen, workers and staff unions.', 'Signed three long-term agreements during the Bisleri stint.', 'At Radhakrishna Foodland, managed the Panvel factory union and signed a long-term settlement.', 'Negotiated and implemented a Voluntary Retirement Scheme through periodic dialogue.'],
      impact: ['Harmonious industrial relations across all units.', 'Liaison with government officials, licences and compliance for HO, regions and factories.']
    }
  ];

  var STEPS = [
    { title: 'Diagnose the structure', body: ['Pidilite was growing fast, and its hierarchy had grown with it to 22 levels.', 'The first job was to make the cost of that complexity visible: slower decisions, overlapping roles and blurred accountability.'], levels: 22, compressed: false },
    { title: 'Benchmark against the best', body: ['Every role was compared with industry benchmarking norms and best practice.', 'Manning norms and productivity studies gave an objective baseline rather than opinion.'], levels: 22, compressed: false, highlight: true },
    { title: 'Evaluate every position', body: ['Using a Position Evaluation Method, each job was assessed on its content and contribution.', 'Simple, home-crafted formulas challenged the old structure with data that leaders could test for themselves.'], levels: 16, compressed: false },
    { title: 'Redesign the work levels', body: ['The 22 grades were consolidated into 9 Pidilite Work Levels.', 'The Position Hierarchy approach then mapped every employee record to the new structure.'], levels: 9, compressed: true },
    { title: 'Embed and sustain', body: ['A full change management programme took the new levels across the organisation, with communication, manager enablement and alignment to HR systems.', 'The result was a flatter, more effective organisation that was ready to scale.'], levels: 9, compressed: true }
  ];

  /* Research & articles.
     Add one entry per article. Fields:
       type: 'Article' | 'Research paper' | 'Case study' | 'Talk'
       theme: 'ob' | 'decision' | 'org'  (matches the filter buttons in index.html)
       title, venue (where it was published), year, summary, url (link to read it)
       featured: true makes it a wide card (use for one standout piece)
     Example:
     { type: 'Article', theme: 'analytics', title: 'Manpower cost as an investment',
       venue: 'LinkedIn', year: '2025', summary: 'Why HR should measure ...',
       url: 'https://www.linkedin.com/pulse/...', featured: true }
     While this list is empty, the section shows a "coming soon" note. */
  var ARTICLES = [
    { type: 'Article', theme: 'ob', title: 'Concept of Contextualizing', venue: '', year: '', summary: '', url: '', featured: true },
    { type: 'Article', theme: 'decision', title: 'Mastering the Art of Decision Making in OB', venue: '', year: '', summary: '', url: '' },
    { type: 'Article', theme: 'decision', title: 'The Decision Making Process in Organizational Behavior', venue: '', year: '', summary: '', url: '' },
    { type: 'Article', theme: 'org', title: 'Organisation Structure', venue: '', year: '', summary: '', url: 'https://orgstructure.swapniltulsankar.com/' },
    { type: 'Article', theme: 'ob', title: 'Stress and Conflict in Organizational Behavior', venue: '', year: '', summary: '', url: '' },
    { type: 'Article', theme: 'ob', title: 'The Role of Communication in Organizational Behavior', venue: '', year: '', summary: '', url: '' }
  ];

  var ROLES = ['People Strategist', 'People Leader', 'Change Architect', 'Culture Builder', 'Chief People Officer', 'HR Transformation Leader', 'Strategic HR Consultant', 'Trusted Advisor to CEOs', 'Engineer turned HR Leader'];

  /* ---------------- theme ---------------- */
  var toggle = $('#themeToggle');
  function setTheme(t) {
    root.setAttribute('data-theme', t);
    try { localStorage.setItem('st-theme', t); } catch (e) {}
  }
  toggle.addEventListener('click', function () {
    var next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    var r = toggle.getBoundingClientRect();
    var cx = r.left + r.width / 2, cy = r.top + r.height / 2;
    var radius = Math.hypot(Math.max(cx, innerWidth - cx), Math.max(cy, innerHeight - cy));

    if (reduceMotion) { setTheme(next); return; }

    // Modern browsers: circular reveal of the new theme, growing from the toggle
    if (document.startViewTransition) {
      var vt = document.startViewTransition(function () { setTheme(next); });
      vt.ready.then(function () {
        root.animate(
          { clipPath: ['circle(0px at ' + cx + 'px ' + cy + 'px)', 'circle(' + radius + 'px at ' + cx + 'px ' + cy + 'px)'] },
          { duration: 750, easing: 'cubic-bezier(.65,0,.35,1)', pseudoElement: '::view-transition-new(root)' }
        );
      });
      return;
    }

    // Fallback: smooth colour cross-fade plus an expanding ring
    root.classList.add('theme-fade');
    var w = document.createElement('span');
    w.className = 'theme-wipe';
    w.style.cssText = 'width:' + radius * 2 + 'px;height:' + radius * 2 + 'px;left:' + (cx - radius) + 'px;top:' + (cy - radius) + 'px;background:' + (next === 'light' ? '#fbfaf7' : '#141213');
    document.body.appendChild(w);
    setTheme(next);
    setTimeout(function () { w.parentNode && w.parentNode.removeChild(w); root.classList.remove('theme-fade'); }, 800);
  });

  /* ---------------- nav ---------------- */
  var nav = $('#nav'), burger = $('#burger'), links = $('#navLinks'), bar = $('#progressBar');
  var lastY = 0;
  function onScroll() {
    var y = window.scrollY;
    nav.classList.toggle('is-scrolled', y > 20);
    nav.classList.toggle('is-hidden', y > 500 && y > lastY && !links.classList.contains('is-open'));
    lastY = y;
    var h = document.documentElement.scrollHeight - innerHeight;
    bar.style.width = (h > 0 ? (y / h) * 100 : 0) + '%';
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  burger.addEventListener('click', function () {
    var open = links.classList.toggle('is-open');
    burger.setAttribute('aria-expanded', open);
    burger.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  });
  $$('a', links).forEach(function (a) {
    a.addEventListener('click', function () {
      links.classList.remove('is-open');
      burger.setAttribute('aria-expanded', 'false');
    });
  });

  // active link highlight
  var navMap = {};
  $$('a[href^="#"]', links).forEach(function (a) { navMap[a.getAttribute('href').slice(1)] = a; });
  var secObs = new IntersectionObserver(function (entries) {
    entries.forEach(function (en) {
      if (en.isIntersecting && navMap[en.target.id]) {
        $$('a', links).forEach(function (a) { a.classList.remove('is-active'); });
        navMap[en.target.id].classList.add('is-active');
      }
    });
  }, { rootMargin: '-45% 0px -50% 0px' });
  $$('main section[id]').forEach(function (s) { secObs.observe(s); });

  /* ---------------- reveal + counters ---------------- */
  function countUp(el) {
    var target = +el.getAttribute('data-count');
    var pre = el.getAttribute('data-prefix') || '', suf = el.getAttribute('data-suffix') || '';
    if (reduceMotion) { el.textContent = pre + target.toLocaleString('en-IN') + suf; return; }
    var start = null, dur = 1600 + Math.min(target, 2000) * 0.2;
    function tick(t) {
      if (!start) start = t;
      var p = Math.min((t - start) / dur, 1);
      var eased = 1 - Math.pow(1 - p, 4);
      el.textContent = pre + Math.round(target * eased).toLocaleString('en-IN') + suf;
      if (p < 1) requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  }

  var revObs = new IntersectionObserver(function (entries) {
    entries.forEach(function (en) {
      if (!en.isIntersecting) return;
      var el = en.target;
      el.classList.add('is-in');
      $$('[data-count]', el).forEach(countUp);
      if (el.hasAttribute('data-count')) countUp(el);
      revObs.unobserve(el);
    });
  }, { threshold: 0.15, rootMargin: '0px 0px -40px 0px' });

  // stagger siblings
  $$('.reveal').forEach(function (el) {
    var sibs = $$(':scope > .reveal', el.parentElement);
    var i = sibs.indexOf(el);
    if (i > 0) el.style.setProperty('--d', Math.min(i * 0.08, 0.5) + 's');
    revObs.observe(el);
  });
  // float cards are not .reveal; count when portrait shows
  var heroObs = new IntersectionObserver(function (en) {
    if (en[0].isIntersecting) { $$('.stamp [data-count]').forEach(countUp); heroObs.disconnect(); }
  });
  heroObs.observe($('#portrait'));

  var fill = $('#hrmsFill');
  new IntersectionObserver(function (en, o) {
    if (en[0].isIntersecting) { fill.style.width = '100%'; o.disconnect(); }
  }, { threshold: 0.3 }).observe($('.hrms__track'));

  /* ---------------- typed roles ---------------- */
  var typed = $('#typed');
  if (!reduceMotion) {
    var ri = 0, ci = ROLES[0].length, deleting = false;
    (function loop() {
      var word = ROLES[ri], delay;
      if (!deleting && ci >= word.length) { deleting = true; delay = 2200; }
      else if (deleting && ci <= 0) { deleting = false; ri = (ri + 1) % ROLES.length; delay = 300; }
      else { ci += deleting ? -1 : 1; delay = deleting ? 40 : 85; }
      typed.textContent = ROLES[ri].slice(0, ci);
      setTimeout(loop, delay);
    })();
  }

  /* ---------------- ripple ---------------- */
  document.addEventListener('click', function (e) {
    var b = e.target.closest('.btn, .filter, .ccard, .pcard');
    if (!b || reduceMotion) return;
    var r = b.getBoundingClientRect(), s = Math.max(r.width, r.height);
    var rip = document.createElement('span');
    rip.className = 'ripple';
    rip.style.cssText = 'width:' + s + 'px;height:' + s + 'px;left:' + (e.clientX - r.left - s / 2) + 'px;top:' + (e.clientY - r.top - s / 2) + 'px';
    if (getComputedStyle(b).position === 'static') b.style.position = 'relative';
    b.appendChild(rip);
    setTimeout(function () { rip.remove(); }, 700);
  });

  /* ---------------- cover lines ---------------- */
  var clItems = $$('.coverlines li');
  function setCl(li, open) {
    li.classList.toggle('is-open', open);
    $('button', li).setAttribute('aria-expanded', open ? 'true' : 'false');
  }
  clItems.forEach(function (li, i) {
    setCl(li, i === 0);
    $('button', li).addEventListener('click', function () {
      var open = !li.classList.contains('is-open');
      clItems.forEach(function (o) { setCl(o, false); });
      setCl(li, open);
    });
  });

  /* ---------------- flip cards ---------------- */
  $$('.flip').forEach(function (f) {
    f.addEventListener('click', function () {
      f.setAttribute('aria-pressed', f.getAttribute('aria-pressed') === 'true' ? 'false' : 'true');
    });
  });

  /* ---------------- team video ---------------- */
  var vcard = $('#vcard'), video = $('#teamVideo'), vPlay = $('#vPlay'), vSound = $('#vSound'), vProg = $('#vProgress');
  var userPaused = reduceMotion;
  function syncPlay() {
    vcard.classList.toggle('is-paused', video.paused);
    vPlay.setAttribute('aria-label', video.paused ? 'Play video' : 'Pause video');
  }
  video.addEventListener('play', syncPlay);
  video.addEventListener('pause', syncPlay);
  video.addEventListener('timeupdate', function () { if (video.duration) vProg.style.width = (video.currentTime / video.duration * 100) + '%'; });
  vPlay.addEventListener('click', function () {
    if (video.paused) { userPaused = false; video.play().catch(function () {}); } else { userPaused = true; video.pause(); }
  });
  vSound.addEventListener('click', function () {
    video.muted = !video.muted;
    vcard.classList.toggle('has-sound', !video.muted);
    vSound.setAttribute('aria-label', video.muted ? 'Turn sound on' : 'Turn sound off');
    if (!video.muted && video.paused) { userPaused = false; video.play().catch(function () {}); }
  });
  // play muted while on screen, pause when scrolled away
  var vidObs = new IntersectionObserver(function (en) {
    if (en[0].isIntersecting) { if (!userPaused) video.play().catch(function () {}); }
    else if (!video.paused) video.pause();
  }, { threshold: 0.35 });
  vidObs.observe(vcard);
  syncPlay();

  /* ---------------- journey tabs ---------------- */
  var jtabs = $$('.jtab'), indicator = $('.jtab__indicator');
  function moveIndicator(t) {
    if (!indicator) return;
    indicator.style.top = t.offsetTop + 'px';
    indicator.style.height = t.offsetHeight + 'px';
  }
  function activateTab(t, focus) {
    jtabs.forEach(function (o) {
      var on = o === t;
      o.classList.toggle('is-active', on);
      o.setAttribute('aria-selected', on);
      o.tabIndex = on ? 0 : -1;
      var p = document.getElementById(o.getAttribute('aria-controls'));
      p.hidden = !on;
      p.classList.toggle('is-active', on);
    });
    moveIndicator(t);
    if (focus) t.focus();
    if (t.scrollIntoView && window.innerWidth <= 960) t.scrollIntoView({ block: 'nearest', inline: 'center', behavior: reduceMotion ? 'auto' : 'smooth' });
  }
  jtabs.forEach(function (t, i) {
    t.addEventListener('click', function () { activateTab(t); });
    t.addEventListener('keydown', function (e) {
      var k = e.key, n = null;
      if (k === 'ArrowDown' || k === 'ArrowRight') n = jtabs[(i + 1) % jtabs.length];
      if (k === 'ArrowUp' || k === 'ArrowLeft') n = jtabs[(i - 1 + jtabs.length) % jtabs.length];
      if (n) { e.preventDefault(); activateTab(n, true); }
    });
  });
  moveIndicator(jtabs[0]);
  window.addEventListener('resize', function () { moveIndicator($('.jtab.is-active')); });

  /* ---------------- projects ---------------- */
  var ORG_LOGOS = {
    'Pidilite': 'assets/img/logos/pidilite.png',
    'Metro Brands': 'assets/img/logos/metro-brands.png',
    'Radhakrishna Foodland': 'assets/img/logos/radhakrishna-foodland.png',
    'Bisleri': 'assets/img/logos/bisleri.png',
    'Reliance': 'assets/img/logos/reliance.png'
  };
  function orgBadge(org) {
    var names = String(org).split(' & ');
    var known = names.every(function (n) { return ORG_LOGOS[n]; });
    if (!known) return '<span class="pcard__org">' + esc(org) + '</span>';
    return '<span class="pcard__logos">' + names.map(function (n) {
      return '<span class="pcard__logo"><img src="' + ORG_LOGOS[n] + '" alt="' + esc(n) + ' logo" loading="lazy" /></span>';
    }).join('') + '</span>';
  }
  var grid = $('#projectGrid');
  var arrow = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>';
  function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  grid.innerHTML = PROJECTS.map(function (p) {
    return '<button type="button" class="pcard" data-cat="' + p.cat + '" data-id="' + p.id + '">' +
      '<span class="pcard__top"><span class="pcard__tag">' + esc(p.tag) + '</span>' + orgBadge(p.org) + '</span>' +
      '<span class="pcard__metric">' + esc(p.metric) + '</span><span class="pcard__metric-label">' + esc(p.metricLabel) + '</span>' +
      '<h3>' + esc(p.title) + '</h3><p>' + esc(p.summary) + '</p>' +
      '<span class="pcard__more">Read the case ' + arrow + '</span></button>';
  }).join('');

  $$('.pcard', grid).forEach(function (c) {
    c.classList.add('reveal');
    revObs.observe(c);
    c.addEventListener('click', function () { openModal(c.getAttribute('data-id'), c); });
  });

  $$('.filter').forEach(function (f) {
    f.addEventListener('click', function () {
      var cat = f.getAttribute('data-filter');
      $$('.filter').forEach(function (o) { o.classList.toggle('is-active', o === f); o.setAttribute('aria-pressed', o === f); });
      var n = 0;
      $$('.pcard', grid).forEach(function (c) {
        var show = cat === 'all' || c.getAttribute('data-cat') === cat;
        c.classList.toggle('is-hidden', !show);
        c.classList.remove('is-entering');
        if (show) {
          c.classList.add('is-in');
          void c.offsetWidth;
          c.style.setProperty('--d', (n++ * 0.06) + 's');
          c.classList.add('is-entering');
        }
      });
    });
  });

  /* ---------------- modal ---------------- */
  var modal = $('#modal'), modalContent = $('#modalContent'), lastFocus = null;
  function list(items) { return '<ul>' + items.map(function (i) { return '<li>' + esc(i) + '</li>'; }).join('') + '</ul>'; }
  function openModal(id, from) {
    var p = PROJECTS.filter(function (x) { return x.id === id; })[0];
    if (!p) return;
    lastFocus = from;
    modalContent.innerHTML =
      '<div class="modal__meta"><span>' + esc(p.tag) + '</span>' + esc(p.org) + '</div>' +
      '<h3 id="modalTitle">' + esc(p.title) + '</h3>' +
      '<div class="modal__block"><h4>Context</h4><p>' + esc(p.context) + '</p></div>' +
      '<div class="modal__block"><h4>Approach</h4>' + list(p.approach) + '</div>' +
      '<div class="modal__block"><h4>Impact</h4>' + list(p.impact) + '</div>';
    modal.hidden = false;
    document.body.style.overflow = 'hidden';
    $('.modal__panel', modal).scrollTop = 0;
    $('.modal__close', modal).focus();
  }
  function closeModal() {
    if (modal.hidden) return;
    modal.hidden = true;
    document.body.style.overflow = '';
    if (lastFocus) lastFocus.focus();
  }
  modal.addEventListener('click', function (e) { if (e.target.hasAttribute('data-close')) closeModal(); });
  document.addEventListener('keydown', function (e) {
    if (modal.hidden) return;
    if (e.key === 'Escape') closeModal();
    if (e.key === 'Tab') {
      var f = $$('button, a[href]', modal);
      if (!f.length) return;
      var first = f[0], last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  });

  /* ---------------- change stepper ---------------- */
  var steps = $$('.step'), stepText = $('#stepText'), levels = $('#levels'), stepFill = $('.stepper__fill');
  var prev = $('#stepPrev'), next = $('#stepNext'), cur = 0;
  levels.innerHTML = new Array(22).fill(0).map(function (_, i) { return '<i style="width:' + (100 - i * 2.6) + '%"></i>'; }).join('') +
    '<span class="levels__label"><span id="lvlNow">22 levels</span><span>Pidilite</span></span>';
  var bars = $$('i', levels);
  function renderStep(i) {
    cur = i;
    var s = STEPS[i];
    steps.forEach(function (b, j) {
      b.classList.toggle('is-active', j === i);
      b.classList.toggle('is-done', j < i);
      b.setAttribute('aria-selected', j === i);
      b.tabIndex = j === i ? 0 : -1;
    });
    stepFill.style.width = (i / (STEPS.length - 1)) * 80 + '%';
    stepText.innerHTML = '<div class="fadein"><h3>' + esc(s.title) + '</h3>' + s.body.map(function (p) { return '<p>' + esc(p) + '</p>'; }).join('') + '</div>';
    levels.classList.toggle('is-compressed', s.compressed);
    bars.forEach(function (b, j) {
      var visible = j < s.levels;
      b.style.height = visible ? (s.compressed ? '14px' : '7px') : '0px';
      b.style.opacity = visible ? '' : '0';
      b.style.marginTop = visible ? '' : '-4px';
      b.style.width = s.compressed ? (100 - j * 8) + '%' : (100 - j * 2.6) + '%';
      b.style.background = s.highlight && visible ? 'var(--accent)' : '';
      b.style.transitionDelay = (j * 0.02) + 's';
    });
    $('#lvlNow').textContent = s.levels + ' levels';
    prev.disabled = i === 0;
    next.textContent = i === STEPS.length - 1 ? 'Start over' : 'Next stage';
  }
  steps.forEach(function (b, i) {
    b.addEventListener('click', function () { renderStep(i); });
    b.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowRight') { e.preventDefault(); renderStep(Math.min(cur + 1, STEPS.length - 1)); steps[cur].focus(); }
      if (e.key === 'ArrowLeft') { e.preventDefault(); renderStep(Math.max(cur - 1, 0)); steps[cur].focus(); }
    });
  });
  prev.addEventListener('click', function () { if (cur > 0) renderStep(cur - 1); });
  next.addEventListener('click', function () { renderStep(cur === STEPS.length - 1 ? 0 : cur + 1); });
  renderStep(0);

  /* ---------------- accordion ---------------- */
  $$('.acc').forEach(function (a, i) {
    var head = $('.acc__head', a);
    if (i === 0) a.classList.add('is-open');
    head.addEventListener('click', function () {
      var open = !a.classList.contains('is-open');
      a.classList.toggle('is-open', open);
      head.setAttribute('aria-expanded', open);
    });
  });

  /* ---------------- research ---------------- */
  var rGrid = $('#researchGrid'), rEmpty = $('#researchEmpty');
  var themeNames = { ob: 'Organisational behaviour', decision: 'Decision making', org: 'Organisation design' };
  var linkIcon = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 17 17 7M8 7h9v9"/></svg>';
  function safeUrl(u) { return /^https?:\/\//i.test(u || '') ? u : ''; }
  if (!ARTICLES.length) {
    rEmpty.hidden = false;
    $('.themes').hidden = true;
  } else {
    rGrid.innerHTML = ARTICLES.map(function (a) {
      var url = safeUrl(a.url);
      return '<article class="rcard' + (a.featured ? ' rcard--featured' : '') + '" data-theme="' + esc(a.theme || '') + '">' +
        '<div class="rcard__meta"><span class="rcard__type">' + esc(a.type || 'Article') + '</span><span class="rcard__year">' + esc(a.year || '') + '</span></div>' +
        '<h3>' + esc(a.title) + '</h3>' + '<p' + (a.summary ? '' : ' class="rcard__pending"') + '>' + esc(a.summary || 'Summary coming soon.') + '</p>' +
        '<div class="rcard__venue"><span>' + esc(a.venue || themeNames[a.theme] || '') + '</span>' +
        (url ? '<a class="rcard__link" href="' + esc(url) + '" target="_blank" rel="noopener">Read ' + linkIcon + '</a>' : '<span class="rcard__soon">Link coming soon</span>') + '</div></article>';
    }).join('');
    $$('.rcard', rGrid).forEach(function (c) { c.classList.add('reveal'); revObs.observe(c); });
    $$('.theme-chip').forEach(function (chip) {
      var t = chip.getAttribute('data-theme-filter');
      if (t !== 'all' && !ARTICLES.some(function (a) { return a.theme === t; })) chip.hidden = true;
      chip.addEventListener('click', function () {
        $$('.theme-chip').forEach(function (o) { o.classList.toggle('is-active', o === chip); o.setAttribute('aria-pressed', o === chip); });
        var n = 0;
        $$('.rcard', rGrid).forEach(function (c) {
          var show = t === 'all' || c.getAttribute('data-theme') === t;
          c.classList.toggle('is-hidden', !show);
          c.classList.remove('is-entering');
          if (show) { c.classList.add('is-in'); void c.offsetWidth; c.style.setProperty('--d', (n++ * 0.06) + 's'); c.classList.add('is-entering'); }
        });
      });
    });
  }

  /* ---------------- connect ---------------- */
  var engageCards = $$('.engage__card'), topicLabel = $('#topicLabel'), topicBox = $('.cform__topic');
  function pickTopic(card, focus) {
    engageCards.forEach(function (c) {
      var on = c === card;
      c.classList.toggle('is-active', on);
      c.setAttribute('aria-checked', on);
      c.tabIndex = on ? 0 : -1;
    });
    topicLabel.textContent = card.getAttribute('data-topic');
    topicBox.classList.remove('bump'); void topicBox.offsetWidth; topicBox.classList.add('bump');
    if (focus) card.focus();
  }
  engageCards.forEach(function (c, i) {
    c.tabIndex = i === 0 ? 0 : -1;
    c.addEventListener('click', function () { pickTopic(c); });
    c.addEventListener('keydown', function (e) {
      var n = null;
      if (e.key === 'ArrowDown' || e.key === 'ArrowRight') n = engageCards[(i + 1) % engageCards.length];
      if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') n = engageCards[(i - 1 + engageCards.length) % engageCards.length];
      if (n) { e.preventDefault(); pickTopic(n, true); }
    });
  });

  var form = $('#connectForm'), formError = $('#formError');
  function val(id) { return $(id).value.trim(); }
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var checks = [
      ['#fName', function (v) { return v.length > 1; }],
      ['#fEmail', function (v) { return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v); }],
      ['#fPhone', function (v) { return v.replace(/[^\d]/g, '').length >= 8; }],
      ['#fLinkedIn', function (v) { return !v || /linkedin\.com\//i.test(v); }],
      ['#fMsg', function (v) { return v.length > 0; }]
    ];
    var bad = [];
    checks.forEach(function (c) {
      var el = $(c[0]), ok = c[1](el.value.trim());
      el.parentElement.classList.toggle('is-invalid', !ok);
      if (!ok) bad.push(el);
    });
    var consent = $('#fConsent');
    consent.parentElement.classList.toggle('is-invalid', !consent.checked);
    if (!consent.checked) bad.push(consent);
    if (bad.length) {
      formError.textContent = 'Please add your name, a valid email, a mobile number, your query and your consent. A LinkedIn link must be a linkedin.com address.';
      bad[0].focus();
      return;
    }
    formError.textContent = '';
    var topic = topicLabel.textContent;
    var radio = function (n) { return (form.querySelector('input[name="' + n + '"]:checked') || {}).value || ''; };
    var lines = [
      ['Topic', topic],
      ['Name', val('#fName')],
      ['Designation', val('#fDesig')],
      ['Organisation', val('#fOrg')],
      ['City / country', val('#fCity')],
      ['Email', val('#fEmail')],
      ['Mobile', val('#fPhone')],
      ['LinkedIn', val('#fLinkedIn')],
      ['Preferred format', radio('mode')],
      ['Best time', radio('when')],
      ['Found via', val('#fSource')]
    ].filter(function (l) { return l[1]; }).map(function (l) { return l[0] + ': ' + l[1]; });
    var body = 'Hello Swapnil,\n\n' + val('#fMsg') + '\n\n---\n' + lines.join('\n');
    var to = $('#copyEmail').getAttribute('data-email');
    location.href = 'mailto:' + to + '?subject=' + encodeURIComponent(topic + ' – ' + val('#fName') + (val('#fOrg') ? ', ' + val('#fOrg') : '')) + '&body=' + encodeURIComponent(body);
    showToast('Opening your email app…');
  });
  $$('input, textarea, select', form).forEach(function (el) {
    el.addEventListener('input', function () { el.parentElement.classList.remove('is-invalid'); });
    el.addEventListener('change', function () { el.parentElement.classList.remove('is-invalid'); });
  });

  /* HRMS toolkit: open the toolkit when a link is set, otherwise ask for it via Connect */
  /* ---------------- research tabs + toolkits ----------------
     To make a toolkit live, put its link in `url`. Until then a click
     shows the preview and leads to the Connect form. */
  var TOOLKITS = [
    { id: 'hrms', name: 'HRMS Evaluation Toolkit', what: 'HRMS evaluation', tag: 'Free resource', blurb: 'Module-by-module requirements, vendor scoring and commercials from five enterprise HRMS implementations.', img: 'assets/img/hrms-toolkit-preview.jpg', url: '' },
    { id: 'offer', name: 'OfferCraft', what: 'Offer letter generation engine', blurb: 'Turn candidate and salary details into a branded offer letter with the full CTC annexure, in one click.', img: 'assets/img/toolkits/offer.jpg', url: '' },
    { id: 'ctc', name: 'PayClear', what: 'CTC calculator', blurb: 'See exactly how CTC becomes take-home pay: PF, ESIC, gratuity and tax under both regimes.', img: 'assets/img/toolkits/ctc.jpg', url: '' },
    { id: 'time', name: 'TimeWise', what: 'Time management tool', blurb: 'Plan the week around what matters with a priority matrix, planner and focus-hour tracker.', img: 'assets/img/toolkits/time.jpg', url: '' },
    { id: 'ats', name: 'TalentTrack', what: 'Applicant tracking system', blurb: 'Follow every candidate from application to joining, with stages, scorecards and offer tracking.', img: 'assets/img/toolkits/ats.jpg', url: '' },
    { id: 'dms', name: 'Document Custody Portal', what: 'Document management system', blurb: 'Archive approvals, offer letters, term sheets and policies with validity alerts, an audit trail and one-click Word, Excel and PDF reports.', img: 'assets/img/toolkits/dms.jpg', url: 'https://document-custody-portal.netlify.app/' },
    { id: 'bot', name: 'PolicyPal', what: 'HR policy chatbot', blurb: 'Employees ask a policy question and get an instant, accurate answer, any time of day.', img: 'assets/img/toolkits/bot.jpg', url: '' },
    { id: 'jd', name: 'RoleScope', what: 'Job description and evaluation', blurb: 'Write clear job descriptions and evaluate roles into grades with a point-factor method.', img: 'assets/img/toolkits/jd.jpg', url: '' },
    { id: 'cv', name: 'CV Lens', what: 'CV analyser', blurb: 'Read a CV against the role: skills fit, gaps, highlights and a shortlist-ready summary.', img: 'assets/img/toolkits/cv.jpg', url: '' },
    { id: 'soon', name: 'Next in the lab', what: 'Coming soon', blurb: 'More tools are on the way. Tell me which HR problem you would like a toolkit for.', img: '', url: '', soon: true }
  ];
  var tkGrid = $('#toolkitGrid');
  if (tkGrid) {
    tkGrid.innerHTML = TOOLKITS.map(function (t, i) {
      var num = ('0' + (i + 1)).slice(-2);
      var inner = '<span class="tkcard__num">' + num + '</span>' +
        (t.tag ? '<span class="tkcard__tag">' + esc(t.tag) + '</span>' : '') +
        '<span class="tkcard__what">' + esc(t.what) + '</span>' +
        '<strong class="tkcard__name">' + esc(t.name) + '</strong>' +
        '<span class="tkcard__blurb">' + esc(t.blurb) + '</span>' +
        '<span class="tkcard__go">' + (t.soon ? 'Suggest a toolkit' : (t.url ? 'Open toolkit' : 'Preview')) + ' ' + arrow + '</span>';
      var cls = 'tkcard reveal' + (t.soon ? ' tkcard--soon' : '') + (t.id === 'hrms' ? ' tkcard--feature' : '');
      return t.url
        ? '<a class="' + cls + '" href="' + esc(t.url) + '" target="_blank" rel="noopener">' + inner + '</a>'
        : '<button type="button" class="' + cls + '" data-tk="' + t.id + '">' + inner + '</button>';
    }).join('');
  }

  var rtabs = $$('.rtab');
  function showRPanel(id) {
    rtabs.forEach(function (t) {
      var on = t.getAttribute('aria-controls') === id;
      t.classList.toggle('is-active', on); t.setAttribute('aria-selected', on); t.tabIndex = on ? 0 : -1;
    });
    $$('.rpanel').forEach(function (p) {
      var on = p.id === id; p.hidden = !on; p.classList.toggle('is-active', on);
      if (on) $$('.reveal', p).forEach(function (el) { el.classList.add('is-in'); });
    });
  }
  rtabs.forEach(function (t, i) {
    t.addEventListener('click', function () { showRPanel(t.getAttribute('aria-controls')); });
    t.addEventListener('keydown', function (e) {
      if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
      var n = rtabs[(i + (e.key === 'ArrowRight' ? 1 : rtabs.length - 1)) % rtabs.length];
      n.focus(); n.click();
    });
  });
  if (location.hash === '#toolkits') { showRPanel('rpanel-toolkits'); }

  var tkModal = $('#tkModal'), tkCurrent = null;
  function requestToolkit(t) {
    var card = $$('.engage__card').filter(function (c) { return c.getAttribute('data-topic') === 'HR transformation advisory'; })[0];
    if (card) pickTopic(card);
    var topic = t.soon ? 'Toolkit suggestion' : t.name + ' (' + t.what + ')';
    topicLabel.textContent = topic;
    var msg = $('#fMsg');
    if (!msg.value || /^Please share|^I would like a toolkit/.test(msg.value)) {
      msg.value = t.soon ? 'I would like a toolkit for: ' : 'Please share the ' + t.name + ' toolkit (' + t.what + ') with me.';
    }
    $('#connect').scrollIntoView({ behavior: 'smooth' });
    setTimeout(function () { var f = $('#fName'); if (f) f.focus({ preventScroll: true }); }, 700);
  }
  function openToolkit(t) {
    if (t.soon || !tkModal || !tkModal.showModal) { requestToolkit(t); return; }
    tkCurrent = t;
    $('#tkKicker').textContent = t.what;
    $('#tkTitle').textContent = t.name;
    $('#tkLede').textContent = t.blurb + ' Access is shared on request.';
    var img = $('#tkImg'); img.src = t.img; img.alt = 'Preview of ' + t.name + ', ' + t.what;
    $('#tkCta').textContent = 'Preview only. Click to request ' + t.name;
    tkModal.showModal();
  }
  if (tkGrid) tkGrid.addEventListener('click', function (e) {
    var btn = e.target.closest('button[data-tk]'); if (!btn) return;
    var t = TOOLKITS.filter(function (x) { return x.id === btn.getAttribute('data-tk'); })[0];
    if (t) openToolkit(t);
  });
  if (tkModal) {
    $('#tkClose').addEventListener('click', function () { tkModal.close(); });
    tkModal.addEventListener('click', function (e) { if (e.target === tkModal) tkModal.close(); });
    $('#tkThumb').addEventListener('click', function () { tkModal.close(); if (tkCurrent) requestToolkit(tkCurrent); });
  }

  /* ---------------- copy email ---------------- */
  var toast = $('#toast'), toastT;
  function showToast(msg) {
    toast.textContent = msg;
    toast.classList.add('is-on');
    clearTimeout(toastT);
    toastT = setTimeout(function () { toast.classList.remove('is-on'); }, 2400);
  }
  $('#copyEmail').addEventListener('click', function () {
    var email = this.getAttribute('data-email');
    var done = function () { showToast('Email copied: ' + email); };
    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(email).then(done, function () { location.href = 'mailto:' + email; });
    } else {
      location.href = 'mailto:' + email;
    }
  });

  $('#year').textContent = new Date().getFullYear();
})();
