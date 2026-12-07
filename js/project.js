/* project.html — 케이스스터디 상세 렌더링 (?id=프로젝트ID) */

function renderBlock(b) {
  switch (b.type) {
    case 'text':
      return `<div class="blk${b.label || b.topic ? ' blk-topic' : ''}">${b.label ? `<span class="blk-label">${b.label}</span>` : ''}${b.title ? `<h3>${b.title}</h3>` : ''}${b.body ? `<p class="blk-text">${b.body}</p>` : ''}</div>`;

    case 'list':
      return `<div class="blk">${b.title ? `<h3>${b.title}</h3>` : ''}<ul class="blk-list">${b.items.map((i) => `<li>${i}</li>`).join('')}</ul></div>`;

    case 'steps':
      return `<div class="blk">${b.title ? `<h3>${b.title}</h3>` : ''}<ol class="blk-steps">${b.items.map((i) => `<li><span>${i}</span></li>`).join('')}</ol></div>`;

    case 'stats':
      return `<div class="blk blk-stats">${b.items.map((s) => `<div class="stat"><div class="v">${s.value}</div><div class="l">${s.label}</div></div>`).join('')}</div>`;

    case 'cards':
      return `<div class="blk blk-cards${b.layout ? ` is-${b.layout}` : ''}${b.cols ? ` is-cols${b.cols}` : ''}${b.group ? ' is-grouped' : ''}"${b.imgWidth ? ` style="--card-img-w:${b.imgWidth}"` : ''}>${b.group ? `<p class="group-title">${b.group}</p>` : ''}${b.items.map((c) => `
        <div class="c${c.badge ? ' has-badge' : ''}">
          ${c.badge ? `<span class="c-badge">${c.badge.img ? `<img src="${c.badge.img}" alt="" loading="lazy">` : ''}<em>${c.badge.text}</em></span>` : ''}
          ${c.img ? `<img class="c-img" src="${c.img}" alt="${String(c.title).replace(/<[^>]+>/g, ' ')}" loading="lazy"${b.ratio || c.pos || b.fit ? ` style="${b.ratio ? `aspect-ratio:${c.ratio || b.ratio};max-height:none;` : ''}${c.pos ? `object-position:${c.pos};` : ''}${b.fit ? `object-fit:${b.fit};` : ''}${b.bg ? `background:${b.bg};` : ''}"` : ''}>` : ''}
          <div class="c-text">
            <b>${c.title}</b>
            ${c.body ? `<span>${c.body}</span>` : ''}
            ${c.points ? `<ul class="c-points">${c.points.map((pt) => Array.isArray(pt) ? `<li><strong>${pt[0]}</strong>${pt[1]}</li>` : `<li class="dot">${pt}</li>`).join('')}</ul>` : ''}
            ${c.link ? `<a class="bridge-go is-small" href="${c.link.href}">${c.link.label} ${ICON.arrow}</a>` : ''}
          </div>
        </div>`).join('')}</div>`;

    case 'bridge':
      // 연구 → 서비스 '틈' 연결 박스 (링크를 누르면 ② 서비스 틈 탭의 해당 구역으로 이동)
      return `<div class="blk blk-bridge">
        ${b.label ? `<span class="bridge-label">${b.label}</span>` : ''}
        ${b.title ? `<h3>${b.title}</h3>` : ''}
        ${b.body ? `<p>${b.body}</p>` : ''}
        ${b.link ? `<a class="bridge-go" href="${b.link.href}"${b.link.slide ? ` data-slide="${b.link.slide}"` : ''}>${b.link.label} ${ICON.arrow}</a>` : ''}
      </div>`;

    case 'compare':
      return `<div class="blk blk-compare"><table>
        <thead><tr>${b.head.map((h) => `<th scope="col">${h}</th>`).join('')}</tr></thead>
        <tbody>${b.rows.map((r) => `<tr><th scope="row">${r[0]}</th>${r.slice(1).map((c, i) => `<td data-label="${b.head[i + 1] || ''}">${c}</td>`).join('')}</tr>`).join('')}</tbody>
      </table></div>`;

    case 'figure':
      return `<figure class="blk blk-figure">
        <div class="frame"${b.width ? ` style="--fig-w:${b.width}"` : ''}><img src="${b.src}" alt="${b.caption || ''}" loading="lazy"></div>
        ${b.caption ? `<figcaption>${b.caption}</figcaption>` : ''}
      </figure>`;

    case 'tabs':
      return `<div class="blk blk-tabs">
        ${b.title ? `<h3>${b.title}</h3>` : ''}
        <div class="tab-list" role="tablist">${b.items.map((t, i) => `<button type="button" role="tab" class="tab-btn" aria-selected="${i === 0}">${t.label}</button>`).join('')}</div>
        ${b.items.map((t, i) => `<div class="tab-panel" role="tabpanel"${i === 0 ? '' : ' hidden'}>${t.blocks.map(renderBlock).join('')}</div>`).join('')}
      </div>`;

    case 'details':
      return `<details class="blk blk-details"><summary>${b.summary}</summary><div class="details-body">${b.blocks.map(renderBlock).join('')}</div></details>`;

    case 'carousel':
      // 옆으로 넘기며 보는 화면 슬라이드 (스와이프·드래그·화살표)
      return `<div class="blk blk-carousel"${b.bg ? ` style="--car-bg:${b.bg}"` : ''}>
        ${b.title ? `<h3>${b.title}</h3>` : ''}
        <div class="car-frame">
          <div class="car-track" tabindex="0" aria-label="${b.title || '화면 슬라이드'}">${b.items.map((it, i) => `
            <figure class="car-slide">
              <img src="${it.img}" alt="${it.label}" loading="lazy" draggable="false">
              <figcaption><span>${String(i + 1).padStart(2, '0')}</span>${it.label}</figcaption>
            </figure>`).join('')}
          </div>
        </div>
        <div class="car-ctrl">
          <button type="button" class="car-btn" data-dir="-1" aria-label="이전 화면">${ICON.back}</button>
          <span class="car-count"><b>1</b> / ${b.items.length}</span>
          <button type="button" class="car-btn" data-dir="1" aria-label="다음 화면">${ICON.arrow}</button>
        </div>
      </div>`;

    case 'todo':
      return `<div class="blk">${todoBlock(b.text)}</div>`;

    default:
      return '';
  }
}

function metaList(items) {
  if (!items || !items.length) return withTodo('');
  return `<ul>${items.map((i) => `<li>${withTodo(i)}</li>`).join('')}</ul>`;
}

function renderCase(p) {
  // 이전/다음은 같은 묶음(프로젝트끼리, 논문끼리) 안에서만, 처음·끝에서는 넘어가지 않음
  const isPaper = (x) => x.group === 'Research Paper';
  const siblings = PROJECTS.filter((x) => isPaper(x) === isPaper(p));
  const idx = siblings.indexOf(p);
  const prev = siblings[idx - 1];
  const next = siblings[idx + 1];
  const unit = isPaper(p) ? '연구' : '프로젝트';

  document.title = `${p.title} · 안수진`;

  // 링크는 link(하나) 또는 links(여러 개) 모두 지원
  const links = p.links || (p.link ? [p.link] : []);

  const coverMock = p.cover && `
    <div class="cs-cover cs-cover-mock card-mock reveal" style="background:${p.cover.bg || 'var(--blue-soft)'}">
      <div class="device browser"><div class="browser-bar"><i></i><i></i><i></i></div><div class="screen"><img src="${p.cover.src}" alt="${p.title} 화면"></div></div>
    </div>
    ${p.cover.caption ? `<p class="cs-cover-caption reveal">${p.cover.caption}</p>` : ''}`;
  const cover = coverMock
    || (p.thumb ? `<div class="cs-cover cs-cover-img${String(p.group).startsWith('신한') ? ' is-inset' : ''} reveal" style="${p.coverBg ? `--cover-bg:${p.coverBg}` : `--cover-src:url('${new URL(p.thumb, document.baseURI).href}')`}"><img src="${p.thumb}" alt="${p.title} 대표 이미지"></div>` : '');

  // 데이터에 없는 섹션은 건너뛰고, 번호는 보이는 순서대로 다시 매김
  // parts가 있으면(틈) 큰 탭으로 나눠 한 부분씩 보여주고, 번호도 부분마다 01부터
  const parts = p.parts || [{ key: 'all', sections: SECTION_ORDER.map((s) => s.key) }];
  const orderOf = (keys) => SECTION_ORDER
    .filter((s) => keys.includes(s.key) && p.sections[s.key])
    .map((s, i) => ({ ...s, ...(p.sectionLabels || {})[s.key], no: String(i + 1).padStart(2, '0') }));
  const partOrders = parts.map((pt) => ({ ...pt, order: orderOf(pt.sections) }));
  const hasParts = partOrders.length > 1;
  // 어디서 들어왔는지: Research 목록에서 오면 ?from=research
  const fromResearch = new URLSearchParams(location.search).get('from') === 'research';
  const firstPart = hasParts
    ? (fromResearch ? 'paper' : p.defaultPart) || partOrders[0].key
    : 'all';
  const hideAttr = (i) => (hasParts && partOrders[i].key !== firstPart ? ' hidden' : '');

  const sectionHtml = (s) => `
    <section class="cs-section" id="${s.key}">
      <div class="cs-section-head reveal">
        <span class="no">${s.no}</span><h2>${s.label}</h2><span class="en">${s.en}</span>
      </div>
      ${p.sections[s.key].map(renderBlock).join('')}
    </section>`;
  const sections = partOrders.map((pt, i) => `<div class="cs-part" data-part="${pt.key}"${hideAttr(i)}>${pt.order.map(sectionHtml).join('')}</div>`).join('');
  const tocHtml = partOrders.map((pt, i) => `<ol data-part="${pt.key}"${hideAttr(i)}>${pt.order.map((s) => `<li><a href="#${s.key}"><span>${s.no}</span>${s.label}</a></li>`).join('')}</ol>`).join('');
  const tabsHtml = partOrders.map((pt, i) => `<div class="cs-tabs-part" data-part="${pt.key}"${hideAttr(i)}>${pt.order.map((s) => `<a href="#${s.key}">${s.label}</a>`).join('')}</div>`).join('');
  const partSwitch = hasParts ? `
      <div class="cs-parts reveal" role="tablist" aria-label="페이지 나누기">
        ${partOrders.map((pt, i) => `<button type="button" role="tab" class="cs-part-btn" data-part="${pt.key}" aria-selected="${pt.key === firstPart}"><b>${pt.label}</b>${pt.desc ? `<span>${pt.desc}</span>` : ''}</button>`).join('')}
      </div>` : '';

  // 신한 SOL페이 묶음: Figma 슬라이드처럼 왼쪽 글 + 오른쪽 프로젝트 색 화면
  const split = String(p.group).startsWith('신한');
  const backLink = !fromResearch && WORK.some((g) => g.items.some((i) => i.id === p.id))
    ? `<a class="back" href="work.html">${ICON.back} 프로젝트 목록</a>`
    : `<a class="back" href="research.html">${ICON.back} 리서치 목록</a>`;
  const heroText = `
      <div class="cs-hero">
        ${backLink}
        ${p.groupLabel ? `<p class="cs-group reveal">${p.groupLabel}</p>` : p.group ? `<p class="cs-group reveal">${p.showName ? `${p.groupShort || p.group} - ${p.shortName || p.title}` : p.group}</p>` : ''}
        <h1 class="reveal">${p.headline}</h1>
        <p class="cs-summary reveal">${withTodo(p.summary)}</p>
        <div class="cs-tags reveal">${p.tags.map((t) => `<span class="tag">${t}</span>`).join('')}</div>
      </div>`;
  const splitVisual = p.cover
    ? `<div class="device browser"><div class="browser-bar"><i></i><i></i><i></i></div><div class="screen"><img src="${p.cover.src}" alt="${p.title} 화면"></div></div>
       ${p.cover.caption ? `<p class="cs-split-caption">${p.cover.caption}</p>` : ''}`
    : `<img src="${p.thumb}" alt="${p.title} 대표 이미지">`;
  const splitHero = split ? `
    <section class="cs-split" style="--split-bg:${(p.cover && p.cover.bg) || p.coverBg || '#002188'}">
      <div class="cs-split-text">${heroText}</div>
      <div class="cs-split-visual reveal">${splitVisual}</div>
    </section>` : '';

  document.getElementById('case').innerHTML = `${splitHero}
    <div class="wrap">
      ${split ? '' : `<div class="cs-hero">
        ${backLink}
        ${p.groupLabel ? `<p class="cs-group reveal">${p.groupLabel}</p>` : p.group ? `<p class="cs-group reveal">${p.showName ? `${p.groupShort || p.group} - ${p.shortName || p.title}` : p.group}</p>` : ''}
        <h1 class="reveal">${p.headline}</h1>
        <p class="cs-summary reveal">${withTodo(p.summary)}</p>
        <div class="cs-tags reveal">${p.tags.map((t) => `<span class="tag">${t}</span>`).join('')}</div>
      </div>

      ${cover}`}

      <dl class="cs-meta reveal">
        <div class="meta-facts">
          ${p.period ? `<div><dt>Period</dt><dd>${withTodo(p.period)}</dd></div>` : ''}
          <div><dt>Type</dt><dd>${withTodo(p.type)}</dd></div>
          <div><dt>Role</dt><dd>${withTodo(p.role)}</dd></div>
          <div><dt>Team</dt><dd>${p.team === '' ? '—' : withTodo(p.team)}</dd></div>
          ${links.length ? `<div><dt>Link</dt><dd>${links.map((l) => `<a class="chip" href="${l.url}" target="_blank" rel="noopener">${l.label} ${ICON.out}</a>`).join(' ')}</dd></div>` : ''}
        </div>
        <div class="meta-contrib"><dt>Contribution</dt><dd>${metaList(p.contribution)}</dd></div>
      </dl>

      ${partSwitch}

      <nav class="cs-tabs" aria-label="케이스스터디 목차">${tabsHtml}</nav>

      <div class="cs-layout">
        <aside class="cs-toc" aria-label="케이스스터디 목차">
          ${tocHtml}
        </aside>
        <article>${sections}</article>
      </div>

      <nav class="cs-pager" aria-label="다른 프로젝트">
        ${prev ? `<a class="pager-prev" href="project.html?id=${prev.id}"><small>← 이전 ${unit}</small><strong>${prev.title}</strong></a>` : ''}
        ${next ? `<a class="pager-next" href="project.html?id=${next.id}"><small>다음 ${unit} →</small><strong>${next.title}</strong></a>` : ''}
      </nav>
    </div>`;

  const blocks = document.querySelectorAll('.cs-section > .blk');
  blocks.forEach((el) => el.classList.add('reveal'));
  initReveal();
  initScrollSpy([...document.querySelectorAll('.cs-toc a'), ...document.querySelectorAll('.cs-tabs a')], 160);
  initLightbox();
  initCarousels();
  // 탭 블록 전환
  document.querySelectorAll('.blk-tabs').forEach((box) => {
    const btns = [...box.querySelectorAll('.tab-btn')];
    const panels = [...box.querySelectorAll('.tab-panel')];
    btns.forEach((btn, i) => btn.addEventListener('click', () => {
      btns.forEach((b, j) => b.setAttribute('aria-selected', String(j === i)));
      panels.forEach((p, j) => (p.hidden = j !== i));
    }));
  });

  // 큰 탭(서비스/연구) 전환: 해당 부분의 본문·목차만 보여줘요
  const showPart = (key, scroll) => {
    document.querySelectorAll('[data-part]').forEach((el) => {
      if (el.classList.contains('cs-part-btn')) el.setAttribute('aria-selected', String(el.dataset.part === key));
      else el.hidden = el.dataset.part !== key;
    });
    initReveal();
    if (scroll) document.querySelector('.cs-parts').scrollIntoView({ behavior: 'smooth' });
    window.dispatchEvent(new Event('scroll'));
  };
  document.querySelectorAll('.cs-part-btn').forEach((b) => b.addEventListener('click', () => showPart(b.dataset.part, true)));

  // 본문 안 링크(#svcFlow 등)가 닫힌 탭에 있으면 그 탭을 먼저 열고 이동해요
  document.querySelectorAll('.cs-part a[href^="#"]').forEach((a) => a.addEventListener('click', (e) => {
    const target = document.getElementById(a.getAttribute('href').slice(1));
    if (!target) return;
    e.preventDefault();
    const part = target.closest('.cs-part');
    if (part && part.hidden) showPart(part.dataset.part, false);
    history.replaceState(null, '', a.getAttribute('href'));
    target.scrollIntoView({ behavior: 'smooth' });
    // data-slide가 있으면 그 구역 슬라이드를 해당 화면으로 넘겨 둬요
    const track = a.dataset.slide && target.querySelector('.car-track');
    if (track) {
      const slide = track.children[Number(a.dataset.slide) - 1];
      const per = matchMedia('(max-width: 760px)').matches ? 1 : 2;
      const first = track.children[Math.floor((Number(a.dataset.slide) - 1) / per) * per];
      if (slide && first) track.scrollTo({ left: first.offsetLeft - track.children[0].offsetLeft });
    }
  }));

  // 해시(#research 등)로 들어온 경우 렌더 후 해당 섹션으로 이동 (다른 부분에 있으면 그 부분을 먼저 열어요)
  if (location.hash) {
    const target = document.getElementById(location.hash.slice(1));
    const part = target && target.closest('.cs-part');
    if (part && part.hidden) showPart(part.dataset.part, false);
    if (target) requestAnimationFrame(() => target.scrollIntoView());
  }
}

function initCarousels() {
  // 한 번에 넘기는 장 수: 모바일 1장, PC 2장 (CSS의 장 크기와 같아요)
  const perPage = () => (matchMedia('(max-width: 760px)').matches ? 1 : 2);
  document.querySelectorAll('.blk-carousel').forEach((box) => {
    const track = box.querySelector('.car-track');
    const n = track.children.length;
    const count = box.querySelector('.car-count b');
    const btns = box.querySelectorAll('.car-btn');
    const gap = () => parseFloat(getComputedStyle(track).columnGap) || 0;
    const step = () => track.clientWidth + gap();
    const pages = () => Math.ceil(n / perPage());
    const page = () => Math.min(Math.round(track.scrollLeft / step()), pages() - 1);
    const update = () => {
      const per = perPage();
      const p = page();
      const first = p * per + 1;
      const last = Math.min(first + per - 1, n);
      count.textContent = first === last ? first : `${first}–${last}`;
      btns[0].disabled = p <= 0;
      btns[1].disabled = p >= pages() - 1;
    };
    const goTo = (p) => {
      const t = Math.min(Math.max(p, 0), pages() - 1);
      track.scrollTo({ left: t * step(), behavior: 'smooth' });
    };
    btns.forEach((b) => b.addEventListener('click', () => goTo(page() + Number(b.dataset.dir))));
    track.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', () => { goTo(page()); update(); });
    track.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowRight') { e.preventDefault(); goTo(page() + 1); }
      if (e.key === 'ArrowLeft') { e.preventDefault(); goTo(page() - 1); }
    });
    // PC: 마우스로 끌어서 넘기기 (조금만 끌어도 한 장씩 넘어가요)
    let down = null;
    track.addEventListener('pointerdown', (e) => {
      if (e.pointerType !== 'mouse') return;
      down = { x: e.clientX, left: track.scrollLeft, page: page() };
      track.classList.add('is-drag');
    });
    window.addEventListener('pointermove', (e) => {
      if (!down) return;
      track.scrollLeft = down.left - (e.clientX - down.x);
    });
    window.addEventListener('pointerup', (e) => {
      if (!down) return;
      const dx = e.clientX - down.x;
      const from = down.page;
      down = null;
      track.classList.remove('is-drag');
      goTo(dx < -40 ? from + 1 : dx > 40 ? from - 1 : from);
    });
    update();
  });
}

function initLightbox() {
  const lb = document.getElementById('lightbox');
  const img = lb.querySelector('img');
  const close = () => {
    lb.classList.remove('open');
    document.body.style.overflow = '';
  };
  document.querySelectorAll('.blk-figure .frame img, .blk-cards .c-img').forEach((el) => {
    el.addEventListener('click', () => {
      img.src = el.src;
      img.alt = el.alt;
      lb.classList.add('open');
      document.body.style.overflow = 'hidden';
    });
  });
  lb.addEventListener('click', close);
  document.addEventListener('keydown', (e) => e.key === 'Escape' && close());
}

function renderNotFound() {
  document.getElementById('case').innerHTML = `
    <div class="wrap" style="padding:160px 24px">
      <h1 style="font-size:32px">프로젝트를 찾을 수 없어요.</h1>
      <p style="margin-top:16px;color:var(--text-2)"><a class="em" href="work.html">프로젝트 목록으로 돌아가기 →</a></p>
    </div>`;
}

document.addEventListener('DOMContentLoaded', () => {
  const id = new URLSearchParams(location.search).get('id');
  const p = PROJECTS.find((x) => x.id === id);
  p ? renderCase(p) : renderNotFound();
});
